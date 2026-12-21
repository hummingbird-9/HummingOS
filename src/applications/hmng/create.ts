import { zipSync } from 'fflate';
import { HmngError } from './errors';
import {
  HMNG_FORMAT_VERSION,
  HMNG_MIMETYPE,
  HmngModuleIndexSchema,
  ModuleDescriptorSchema,
  collectEntryPaths,
  isTextMediaType,
  mediaTypeForPath,
  validateManifest,
  type AssetDescriptor,
  type HmngEntry,
  type HmngIntegrity,
  type HmngManifest,
  type HmngModuleIndex,
  type ModuleDescriptor,
  type ModuleType
} from './manifest';
import { assertSafePackagePath, basename, decodeText, encodeText, sha256Hex, slugify } from './util';

export interface CreateHmngInput {
  manifest: Partial<HmngManifest> & { id: string; name: string; version: string; entry?: HmngEntry };
  files: Record<string, Uint8Array | string>;
  modules?: ModuleDescriptor[];
  compress?: boolean;
  sign?: (integrityBytes: Uint8Array, integrity: HmngIntegrity) => Promise<Uint8Array | string> | Uint8Array | string;
}

export interface CreateHmngResult {
  bytes: Uint8Array;
  manifest: HmngManifest;
  moduleIndex: HmngModuleIndex;
  integrity: HmngIntegrity;
  contentHash: string;
}

const RESERVED_PREFIXES = ['app/', 'index/', 'META-INF/'];
const RESERVED_NAMES = new Set(['mimetype', 'hmng.json', 'integrity.json']);

export function normalizePackagePath(path: string): string {
  let value = String(path || '').replace(/\\/g, '/');
  while (value.startsWith('./')) value = value.slice(2);
  value = value.replace(/^\/+/, '');
  if (!value) return value;
  if (RESERVED_NAMES.has(value) || RESERVED_PREFIXES.some(prefix => value.startsWith(prefix))) return value;
  return 'app/' + value;
}

function normalizeEntry(entry: HmngEntry | undefined, files: Record<string, Uint8Array>): HmngEntry {
  if (entry && typeof entry === 'object') {
    const normalized: HmngEntry = {};
    if (entry.html) normalized.html = normalizePackagePath(entry.html);
    if (entry.module) normalized.module = normalizePackagePath(entry.module);
    if (entry.worker) normalized.worker = normalizePackagePath(entry.worker);
    if (entry.variant) {
      normalized.variant = {};
      for (const [key, value] of Object.entries(entry.variant)) {
        normalized.variant[key] = {
          ...(value.html ? { html: normalizePackagePath(value.html) } : {}),
          ...(value.module ? { module: normalizePackagePath(value.module) } : {})
        };
      }
    }
    return normalized;
  }
  if (Object.prototype.hasOwnProperty.call(files, 'app/index.html')) return { html: 'app/index.html' };
  const htmlFile = Object.keys(files).find(path => path.startsWith('app/') && /\.html?$/i.test(path));
  if (htmlFile) return { html: htmlFile };
  const moduleFile = Object.keys(files).find(path => path.startsWith('app/') && /\.m?js$/i.test(path));
  if (moduleFile) return { module: moduleFile };
  throw new HmngError('HMNG_MANIFEST_INVALID', 'Cannot find an entry file. Add app/index.html or set manifest.entry.');
}

function moduleTypeForFile(path: string, modules: ModuleDescriptor[]): ModuleType | null {
  const explicit = modules.find(module => module.path === path);
  if (explicit) return explicit.type;
  const lower = path.toLowerCase();
  if (/\.html?$/.test(lower)) return 'html';
  if (lower.endsWith('.css')) return 'css';
  if (/\.m?js$/.test(lower)) return 'esm';
  if (lower.endsWith('.wasm')) return 'wasm';
  if (lower.endsWith('.json')) return 'json';
  return null;
}

function bareImportsIn(source: string): string[] {
  const found = new Set<string>();
  const patterns = [/\bfrom\s*['"]([^'"]+)['"]/g, /\bimport\s*\(\s*['"]([^'"]+)['"]\s*\)/g, /\bimport\s+['"]([^'"]+)['"]/g];
  for (const pattern of patterns) {
    let match: RegExpExecArray | null;
    while ((match = pattern.exec(source))) found.add(match[1]);
  }
  return Array.from(found);
}

function inferRuntimes(manifest: HmngManifest, modules: ModuleDescriptor[]): string[] {
  const runtimes = new Set<string>();
  const entry = manifest.entry;
  const hasHtml = collectEntryPaths(entry).some(path => /\.html?$/i.test(path)) || Boolean(entry.html);
  if (hasHtml) runtimes.add('html');
  if (entry.module || entry.worker) runtimes.add('esm');
  for (const module of modules) {
    switch (module.type) {
      case 'html':
        runtimes.add('html');
        break;
      case 'css':
        runtimes.add('css');
        break;
      case 'esm':
      case 'script':
        runtimes.add('esm');
        runtimes.add('javascript');
        break;
      case 'worker':
        runtimes.add('esm');
        runtimes.add('worker');
        break;
      case 'wasm':
        runtimes.add('wasm');
        if (module.features?.simd) runtimes.add('wasm-simd');
        if (module.features?.threads) runtimes.add('wasm-threads');
        if (module.features?.exceptions) runtimes.add('wasm-exceptions');
        break;
      case 'wasm-gc':
      case 'wasmgc':
        runtimes.add('wasm');
        runtimes.add('wasm-gc');
        break;
      case 'wasm-component':
        runtimes.add('wasm');
        runtimes.add('wasm-component');
        break;
      case 'webcomponent':
        runtimes.add('webcomponents');
        runtimes.add('esm');
        break;
      default:
        break;
    }
  }
  for (const specifier of Object.keys(manifest.imports || {})) {
    if (/^react(-dom)?(\/|$)/.test(specifier)) runtimes.add('react');
    if (/^svelte(\/|$)/.test(specifier)) runtimes.add('svelte');
    if (/^lit(\/|$)/.test(specifier)) runtimes.add('lit');
  }
  if (manifest.dependencies?.some(dep => dep.name === 'react')) runtimes.add('react');
  if (!runtimes.size) runtimes.add('esm');
  return Array.from(runtimes);
}

export async function createHmng(input: CreateHmngInput): Promise<CreateHmngResult> {
  if (!input || !input.manifest || !input.files) throw new HmngError('HMNG_MANIFEST_INVALID', 'createHmng needs a manifest and files.');
  const appFiles: Record<string, Uint8Array> = {};
  for (const [rawPath, content] of Object.entries(input.files)) {
    const path = normalizePackagePath(rawPath);
    assertSafePackagePath(path, 'file path');
    if (!path.startsWith('app/')) {
      throw new HmngError('HMNG_UNSAFE_PATH', `Application files must be under app/: "${rawPath}".`);
    }
    const lower = path.toLowerCase();
    if (Object.keys(appFiles).some(existing => existing.toLowerCase() === lower)) {
      throw new HmngError('HMNG_DUPLICATE_ENTRY', `Duplicate file path: "${path}".`);
    }
    appFiles[path] = typeof content === 'string' ? encodeText(content) : new Uint8Array(content);
  }
  if (!Object.keys(appFiles).length) throw new HmngError('HMNG_MANIFEST_INVALID', 'No application files were provided.');

  const entry = normalizeEntry(input.manifest.entry, appFiles);
  for (const path of collectEntryPaths(entry)) {
    if (!appFiles[path]) throw new HmngError('HMNG_MISSING_ENTRY', `Entry file is missing from the package: "${path}".`);
  }

  const providedModules: ModuleDescriptor[] = [];
  for (const rawModule of input.modules || []) {
    const path = normalizePackagePath(rawModule.path);
    const parsed = ModuleDescriptorSchema.safeParse({ ...rawModule, path });
    if (!parsed.success) {
      throw new HmngError('HMNG_MANIFEST_INVALID', `Invalid module descriptor: ${parsed.error.issues.map(issue => issue.message).join('; ')}`);
    }
    providedModules.push(parsed.data);
  }

  const entryPaths = new Set(collectEntryPaths(entry));
  const usedIds = new Set<string>();
  const modules: ModuleDescriptor[] = [];
  const modulePaths = new Set<string>();
  for (const rawModule of providedModules) {
    if (!appFiles[rawModule.path]) throw new HmngError('HMNG_MISSING_ENTRY', `Module file is missing: "${rawModule.path}".`);
    if (modulePaths.has(rawModule.path)) continue;
    let id = rawModule.id;
    let counter = 2;
    while (usedIds.has(id)) id = `${rawModule.id}-${counter++}`;
    usedIds.add(id);
    modulePaths.add(rawModule.path);
    modules.push({ ...rawModule, id, entry: rawModule.entry ?? entryPaths.has(rawModule.path) });
  }

  const resolveAliases: Record<string, string> = {};
  for (const [specifier, shared] of Object.entries(input.manifest.imports || {})) {
    if (typeof shared === 'string' && shared.trim()) resolveAliases[specifier] = shared.trim();
  }

  for (const path of Object.keys(appFiles).sort()) {
    if (modulePaths.has(path)) continue;
    const type = moduleTypeForFile(path, providedModules);
    if (!type) continue;
    let id = slugify(basename(path), 'module');
    let counter = 2;
    while (usedIds.has(id)) id = `${slugify(basename(path), 'module')}-${counter++}`;
    usedIds.add(id);
    const descriptor: ModuleDescriptor = { id, type, path };
    if (entryPaths.has(path)) descriptor.entry = true;
    if (type === 'esm' || type === 'webcomponent') {
      const deps = bareImportsIn(decodeText(appFiles[path])).filter(name => name in resolveAliases);
      if (deps.length) descriptor.dependencies = deps;
      if (path.toLowerCase().endsWith('.ts') || path.toLowerCase().endsWith('.tsx')) descriptor.language = 'typescript';
    }
    modules.push(descriptor);
  }

  const assets: AssetDescriptor[] = [];
  for (const path of Object.keys(appFiles).sort()) {
    if (modules.some(module => module.path === path)) continue;
    const mediaType = mediaTypeForPath(path);
    if (path.toLowerCase().endsWith('.wasm')) {
      let id = slugify(basename(path), 'wasm');
      let counter = 2;
      while (usedIds.has(id)) id = `${slugify(basename(path), 'wasm')}-${counter++}`;
      usedIds.add(id);
      modules.push({ id, type: 'wasm', path });
      continue;
    }
    assets.push({ path, mediaType, size: appFiles[path].byteLength });
  }

  const manifest: HmngManifest = {
    ...input.manifest,
    format: 'hmng',
    formatVersion: HMNG_FORMAT_VERSION,
    permissions: input.manifest.permissions ? [...input.manifest.permissions] : [],
    entry,
    runtimes: input.manifest.runtimes?.length ? [...input.manifest.runtimes] : [],
    createdAt: input.manifest.createdAt || new Date().toISOString(),
    ...(input.manifest.icon ? { icon: normalizePackagePath(input.manifest.icon) } : {}),
    ...(input.manifest.imports ? { imports: resolveAliases } : {}),
    ...(input.sign && !input.manifest.signature ? { signature: { path: 'META-INF/signature.json' } } : {})
  } as HmngManifest;
  if (!manifest.runtimes.length) manifest.runtimes = inferRuntimes(manifest, modules);
  if (manifest.icon && !appFiles[manifest.icon]) {
    throw new HmngError('HMNG_MISSING_ENTRY', `Icon file is missing: "${manifest.icon}".`);
  }

  const validation = validateManifest(manifest);
  if (!validation.ok || !validation.manifest) {
    throw new HmngError('HMNG_MANIFEST_INVALID', `The manifest is not valid: ${validation.errors.join('; ')}`);
  }
  const finalManifest = validation.manifest;

  const moduleIndexResult = HmngModuleIndexSchema.safeParse({
    format: 1,
    entry: finalManifest.entry,
    modules,
    assets,
    packages: Object.keys(resolveAliases)
  });
  if (!moduleIndexResult.success) {
    throw new HmngError('HMNG_MANIFEST_INVALID', `The module index is not valid: ${moduleIndexResult.error.issues.map(issue => issue.message).join('; ')}`);
  }
  const moduleIndex = moduleIndexResult.data;

  const manifestBytes = encodeText(JSON.stringify(finalManifest, null, 2));
  const indexBytes = encodeText(JSON.stringify(moduleIndex, null, 2));
  const files: Record<string, { size: number; sha256: string }> = {};
  const record = async (path: string, data: Uint8Array) => {
    files[path] = { size: data.byteLength, sha256: await sha256Hex(data) };
  };
  await record('hmng.json', manifestBytes);
  await record('index/modules.json', indexBytes);
  for (const path of Object.keys(appFiles).sort()) await record(path, appFiles[path]);
  const integrity: HmngIntegrity = { algorithm: 'sha256', files };
  const integrityBytes = encodeText(JSON.stringify(integrity, null, 2));
  const contentHash = await sha256Hex(integrityBytes);

  let signatureBytes: Uint8Array | null = null;
  if (input.sign) {
    const signed = await input.sign(integrityBytes, integrity);
    signatureBytes = typeof signed === 'string' ? encodeText(signed) : new Uint8Array(signed);
  }

  const mimeBytes = encodeText(HMNG_MIMETYPE);
  const level = input.compress === false ? 0 : 6;
  const zippable: Record<string, [Uint8Array, { level?: number }]> = {
    mimetype: [mimeBytes, { level: 0 }],
    'hmng.json': [manifestBytes, { level }],
    'index/modules.json': [indexBytes, { level }],
    'integrity.json': [integrityBytes, { level }]
  };
  if (signatureBytes) zippable['META-INF/signature.json'] = [signatureBytes, { level }];
  for (const path of Object.keys(appFiles).sort()) {
    const compressed = isTextMediaType(path) ? level : level;
    zippable[path] = [appFiles[path], { level: compressed }];
  }
  const bytes = zipSync(zippable as Parameters<typeof zipSync>[0], { level });
  return { bytes, manifest: finalManifest, moduleIndex, integrity, contentHash };
}
