import fs from 'node:fs';
import path from 'node:path';
import { createPackage, type HmngEntry, type HmngManifest, type ModuleDescriptor, type Permission } from '@hummingos/hmng-packager';
import { loadConfig, loadPackageJson, type HmngConfig, type ProjectEntryConfig } from './config';
import { BUILTIN_ADAPTERS, type CompilerAdapter } from './adapters';
import type { AdapterReport, BuildContext, BuildReport, ModuleRecord, ScriptRef } from './adapters/types';

export const HMNGC_VERSION = '1.0.0';

const IGNORED_DIRS = new Set(['node_modules', '.git', 'dist', 'target', '.hmngc-out', '.vite', 'coverage', '.svelte-kit', '.idea', '.vscode']);
const SOURCE_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.mts', '.cts', '.svelte']);
const ASSET_EXTENSIONS = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.ico', '.bmp', '.avif',
  '.woff', '.woff2', '.ttf', '.otf', '.eot',
  '.mp3', '.wav', '.ogg', '.oga', '.m4a', '.flac',
  '.mp4', '.webm', '.ogv', '.mov',
  '.json', '.txt', '.xml', '.csv', '.yaml', '.yml', '.html?', '.md'
]);
const SKIPPED_ROOT_FILES = new Set(['hmng.config.json', 'hmng.config', 'package.json', 'package-lock.json', 'pnpm-lock.yaml', 'tsconfig.json', 'vite.config.ts', 'vite.config.js']);
const encoder = new TextEncoder();
const decoder = new TextDecoder();

export function listProjectFiles(root: string): string[] {
  const files: string[] = [];
  const walk = (dir: string, prefix: string) => {
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const entry of entries) {
      if (entry.name.startsWith('.') && entry.name !== '.well-known') continue;
      if (entry.isDirectory()) {
        if (IGNORED_DIRS.has(entry.name)) continue;
        walk(path.join(dir, entry.name), `${prefix}${entry.name}/`);
      } else if (entry.isFile()) {
        files.push(`${prefix}${entry.name}`);
      }
    }
  };
  walk(root, '');
  return files.sort();
}

export interface BuildOptions {
  out?: string;
  minify?: boolean;
  adapters?: CompilerAdapter[];
  log?: (message: string) => void;
  now?: () => Date;
}

function cleanRelPath(value: string): string {
  const normalized = value.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '');
  if (!normalized || normalized.split('/').some(segment => segment === '..' || segment === '' || segment === '.')) {
    throw new Error(`Invalid output path: ${value}`);
  }
  return normalized;
}

function mapProjectEntry(entry: ProjectEntryConfig): HmngEntry {
  const result: HmngEntry = {};
  if (entry.html) result.html = `app/${cleanRelPath(entry.html)}`;
  if (entry.module) result.module = `app/${cleanRelPath(entry.module)}`;
  if (entry.worker) result.worker = `app/${cleanRelPath(entry.worker)}`;
  if (entry.variant) {
    result.variant = {};
    for (const [name, variant] of Object.entries(entry.variant)) {
      const mapped: { html?: string; module?: string; worker?: string } = {};
      if (variant.html) mapped.html = `app/${cleanRelPath(variant.html)}`;
      if (variant.module) mapped.module = `app/${cleanRelPath(variant.module)}`;
      if (variant.worker) mapped.worker = `app/${cleanRelPath(variant.worker)}`;
      result.variant[name] = mapped;
    }
  }
  return result;
}

export async function buildProject(projectDir: string, options: BuildOptions = {}): Promise<BuildReport> {
  const started = Date.now();
  const root = path.resolve(projectDir);
  if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) throw new Error(`Project directory was not found: ${root}`);
  const config: HmngConfig = loadConfig(root);
  const packageJson = loadPackageJson(root);
  const minify = options.minify ?? config.build?.minify ?? true;
  const files = listProjectFiles(root);
  const log = options.log ?? (() => {});
  const textCache = new Map<string, string>();
  const readText = (rel: string): string => {
    const cached = textCache.get(rel);
    if (cached !== undefined) return cached;
    let text = '';
    try {
      text = fs.readFileSync(path.join(root, rel), 'utf8');
    } catch {
      text = '';
    }
    textCache.set(rel, text);
    return text;
  };
  const sourceFiles = () => files.filter(file => SOURCE_EXTENSIONS.has(path.extname(file).toLowerCase()) && !file.startsWith('public/') && !file.startsWith('wasm/'));
  let reactSource: boolean | null = null;
  let customElements: boolean | null = null;

  const out = new Map<string, Uint8Array>();
  const ctx: BuildContext = {
    root,
    config,
    packageJson,
    files,
    out,
    scripts: [] as ScriptRef[],
    modules: [] as ModuleRecord[],
    runtimes: new Set<string>(),
    imports: { ...(config.imports ?? {}) },
    dependencies: new Map(),
    languages: new Set<string>(),
    capabilitiesWasm: { gc: false, simd: false, threads: false, exceptions: false, componentModel: false },
    warnings: [],
    minify,
    entryModuleOut: null,
    log,
    addFile(relPath, data) {
      const rel = cleanRelPath(relPath);
      out.set(rel, typeof data === 'string' ? encoder.encode(data) : data);
    },
    readFile(relPath) {
      const rel = cleanRelPath(relPath);
      if (out.has(rel)) return out.get(rel)!;
      const abs = path.join(root, rel);
      if (fs.existsSync(abs) && fs.statSync(abs).isFile()) return new Uint8Array(fs.readFileSync(abs));
      return null;
    },
    addModule(module) {
      ctx.modules.push(module);
    },
    addRuntime(runtime) {
      ctx.runtimes.add(runtime);
    },
    addLanguage(language) {
      ctx.languages.add(language);
    },
    addDependency(name, depOptions = {}) {
      const existing = ctx.dependencies.get(name);
      ctx.dependencies.set(name, { name, version: depOptions.version ?? existing?.version, shared: depOptions.shared ?? existing?.shared });
    },
    addWarning(message) {
      ctx.warnings.push(message);
      log(`warning: ${message}`);
    },
    hasReactSource() {
      if (reactSource !== null) return reactSource;
      reactSource = sourceFiles().some(file => {
        if (file.startsWith('wasm/')) return false;
        return /(?:from\s*|import\s*\(\s*|require\s*\(\s*)['"]react(?:\/[^'"]*)?['"]/.test(readText(file));
      });
      return reactSource;
    },
    hasSvelte() {
      return sourceFiles().some(file => file.endsWith('.svelte'));
    },
    hasCustomElements() {
      if (customElements !== null) return customElements;
      customElements = sourceFiles().some(file => /customElements\s*\.\s*define\s*\(/.test(readText(file)));
      return customElements;
    },
    escapeRegExp(value) {
      return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
  };

  const adaptersUsed: AdapterReport[] = [];
  const adapters = options.adapters ?? BUILTIN_ADAPTERS;
  for (const adapter of adapters) {
    let detected = false;
    try {
      detected = await adapter.detect(ctx);
    } catch (error) {
      throw new Error(`Adapter ${adapter.id} failed during detection: ${error instanceof Error ? error.message : String(error)}`);
    }
    if (!detected) continue;
    const adapterStarted = Date.now();
    log(`adapter ${adapter.id}: ${adapter.name}`);
    const result = await adapter.build(ctx);
    for (const warning of result?.warnings ?? []) ctx.addWarning(warning);
    adaptersUsed.push({ id: adapter.id, name: adapter.name, languages: adapter.languages, durationMs: Date.now() - adapterStarted });
  }

  if (!out.size) throw new Error('The project produced no output files. Check hmng.config.json and your sources.');

  if (config.entry.worker && !out.has(config.entry.worker)) {
    const workerRel = cleanRelPath(config.entry.worker);
    if (!files.includes(workerRel)) throw new Error(`hmng.config.json: entry.worker file was not found: ${workerRel}`);
    ctx.addFile(workerRel, new Uint8Array(fs.readFileSync(path.join(root, workerRel))));
    ctx.addModule({ id: `entry.${path.basename(workerRel).replace(/\.[^.]+$/, '')}`, type: 'worker', path: workerRel, entry: true });
    ctx.addRuntime('worker');
  }

  for (const file of files) {
    if (!file.startsWith('public/') && (file.startsWith('src/') || file.startsWith('styles/') || file.startsWith('wasm/'))) continue;
    if (SKIPPED_ROOT_FILES.has(file) || /\.d\.ts$/i.test(file) || /^readme\.md$/i.test(file)) continue;
    if (file.endsWith('.wasm')) continue;
    const extension = path.extname(file).toLowerCase();
    const isPublic = file.startsWith('public/');
    const target = isPublic ? file.slice('public/'.length) : file;
    if (out.has(target)) continue;
    if (isPublic) {
      if (SOURCE_EXTENSIONS.has(extension) || file.endsWith('.html')) continue;
      ctx.addFile(target, new Uint8Array(fs.readFileSync(path.join(root, file))));
      continue;
    }
    if (SOURCE_EXTENSIONS.has(extension)) continue;
    if (file.endsWith('.html')) continue;
    if (!ASSET_EXTENSIONS.has(extension)) continue;
    const inAssetFolder = /^(assets|resources|images|fonts|media|locales|data|modules)\//.test(file);
    if (!inAssetFolder && ![config.icon].includes(file)) continue;
    ctx.addFile(target, new Uint8Array(fs.readFileSync(path.join(root, file))));
  }

  if (config.icon) {
    const iconRel = cleanRelPath(config.icon);
    if (!files.includes(iconRel)) throw new Error(`hmng.config.json: icon file was not found: ${iconRel}`);
    if (!out.has(iconRel)) ctx.addFile(iconRel, new Uint8Array(fs.readFileSync(path.join(root, iconRel))));
  }

  for (const variant of Object.values(config.entry.variant ?? {})) {
    if (variant.module && !out.has(variant.module) && files.includes(variant.module)) {
      ctx.addFile(variant.module, new Uint8Array(fs.readFileSync(path.join(root, variant.module))));
    }
  }

  const entry = mapProjectEntry(config.entry);
  if (ctx.entryModuleOut) {
    entry.module = `app/${ctx.entryModuleOut}`;
    if (entry.variant) {
      for (const variant of Object.values(entry.variant)) {
        if (variant.module && !config.entry.module) variant.module = `app/${ctx.entryModuleOut}`;
      }
    }
  }
  const entryCandidates: string[] = [];
  for (const candidate of [entry.html, entry.module, entry.worker]) if (candidate) entryCandidates.push(candidate);
  for (const variant of Object.values(entry.variant ?? {})) {
    for (const candidate of [variant.html, variant.module, variant.worker]) if (candidate) entryCandidates.push(candidate);
  }
  for (const candidate of entryCandidates) {
    const rel = candidate.replace(/^app\//, '');
    if (!out.has(rel)) throw new Error(`The entry file was not produced by the build: ${candidate}`);
  }

  const moduleByPath = new Map<string, ModuleDescriptor>();
  for (const module of ctx.modules) {
    const packagePath = `app/${cleanRelPath(module.path)}`;
    if (!out.has(cleanRelPath(module.path))) continue;
    moduleByPath.set(packagePath, {
      id: module.id,
      type: module.type,
      path: packagePath,
      ...(module.language ? { language: module.language } : {}),
      ...(module.entry ? { entry: true } : {}),
      ...(module.dependencies?.length ? { dependencies: module.dependencies } : {}),
      ...(module.features && Object.keys(module.features).length ? { features: module.features } : {})
    });
  }
  const modules = [...moduleByPath.values()].sort((a, b) => a.path.localeCompare(b.path));

  const runtimes = new Set(ctx.runtimes);
  if (!runtimes.size) runtimes.add(entry.html ? 'html' : 'esm');
  const wasmFlags = ctx.capabilitiesWasm;
  const hasWasm = Object.values(wasmFlags).some(Boolean);
  const permissions = [...new Set(config.permissions)] as Permission[];
  const dependencies = [...ctx.dependencies.values()].map(dep => ({ ...dep, version: dep.version, shared: dep.shared }));
  const appFiles: Record<string, Uint8Array> = {};
  for (const [rel, data] of out) appFiles[`app/${rel}`] = data;

  const manifestInput: Record<string, unknown> = {
    id: config.id,
    name: config.name,
    version: config.version,
    description: config.description,
    author: config.author,
    license: config.license,
    homepage: config.homepage,
    category: config.category,
    icon: config.icon ? `app/${cleanRelPath(config.icon)}` : undefined,
    entry,
    runtimes: [...runtimes].sort(),
    requiredRuntimes: config.requiredRuntimes,
    window: config.window,
    permissions,
    network: config.network,
    capabilities: hasWasm ? { wasm: { ...wasmFlags } } : undefined,
    compatibility: config.compatibility ?? { minRuntime: '1.0.0' },
    imports: Object.keys(ctx.imports).length ? ctx.imports : undefined,
    dependencies: dependencies.length ? dependencies : undefined,
    source: { languages: [...ctx.languages].sort(), adapters: adaptersUsed.map(adapter => adapter.id) },
    build: { compiler: 'hmngc', compilerVersion: HMNGC_VERSION, builtAt: (options.now?.() ?? new Date()).toISOString() }
  };
  for (const key of Object.keys(manifestInput)) if (manifestInput[key] === undefined) delete manifestInput[key];

  const { bytes, manifest } = createPackage({
    manifest: manifestInput as unknown as Partial<HmngManifest> & { id: string; name: string; version: string; entry: HmngEntry },
    files: appFiles,
    modules,
    compress: true
  });

  const defaultOutName = `${config.name.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'app'}.hmng`;
  const outFile = options.out ? path.resolve(options.out) : path.resolve(root, config.build?.out ?? defaultOutName);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, bytes);

  const totalUncompressedSize = Object.values(appFiles).reduce((sum, data) => sum + data.byteLength, 0);
  const targets = ['es2022'];
  if (manifest.runtimes.includes('wasm') || hasWasm) targets.push('wasm32');
  if (manifest.runtimes.includes('wasm-gc')) targets.push('wasm-gc');
  const report: BuildReport = {
    ok: true,
    projectDir: root,
    outFile,
    packageSize: bytes.byteLength,
    totalUncompressedSize,
    id: manifest.id,
    name: manifest.name,
    version: manifest.version,
    adapters: adaptersUsed,
    languages: [...ctx.languages].sort(),
    targets,
    runtimes: manifest.runtimes,
    modules,
    dependencies,
    imports: manifest.imports ?? {},
    compatibility: { formatVersion: manifest.formatVersion, minRuntime: manifest.compatibility?.minRuntime ?? '1.0.0', wasm: { ...wasmFlags } },
    files: Object.keys(appFiles).sort().map(file => ({ path: file, size: appFiles[file].byteLength })),
    warnings: ctx.warnings,
    buildTimeMs: Date.now() - started
  };
  return report;
}

export { decoder as buildTextDecoder, encoder as buildTextEncoder };
