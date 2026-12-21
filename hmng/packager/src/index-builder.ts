import { HmngError } from './errors';
import type { AssetDescriptor, HmngEntry, HmngManifest, ModuleDescriptor, ModuleIndex } from './types';

const MEDIA_TYPES: Record<string, string> = {
  '.html': 'text/html',
  '.htm': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.txt': 'text/plain',
  '.md': 'text/markdown',
  '.xml': 'application/xml',
  '.csv': 'text/csv'
};

export function extensionOf(path: string): string {
  const file = path.split('/').pop() ?? path;
  const dot = file.lastIndexOf('.');
  return dot >= 0 ? file.slice(dot).toLowerCase() : '';
}

export function mediaTypeForPath(path: string): string {
  return MEDIA_TYPES[extensionOf(path)] ?? 'application/octet-stream';
}

export function inferModuleType(path: string): string | null {
  const extension = extensionOf(path);
  if (extension === '.html' || extension === '.htm') return 'html';
  if (extension === '.css') return 'css';
  if (extension === '.js' || extension === '.mjs') return 'esm';
  if (extension === '.json') return 'json';
  if (extension === '.wasm') {
    if (path.endsWith('.gc.wasm') || /(^|\/)wasm-?gc\//i.test(path)) return 'wasm-gc';
    return 'wasm';
  }
  if (extension === '.svg' || ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.ico'].includes(extension)) return 'asset';
  if (['.woff', '.woff2', '.ttf', '.otf'].includes(extension)) return 'asset';
  if (['.mp3', '.wav', '.ogg', '.mp4', '.webm'].includes(extension)) return 'asset';
  if (['.txt', '.md', '.xml', '.csv', '.yaml', '.yml', '.toml'].includes(extension)) return 'asset';
  return 'asset';
}

export function languageForPath(path: string): string | undefined {
  const extension = extensionOf(path);
  if (extension === '.js' || extension === '.mjs') return 'javascript';
  if (extension === '.ts' || extension === '.mts') return 'typescript';
  if (extension === '.wasm') return 'webassembly';
  if (extension === '.html' || extension === '.htm') return 'html';
  if (extension === '.css') return 'css';
  return undefined;
}

export function stableStringify(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(item => stableStringify(item)).join(',')}]`;
  if (value && typeof value === 'object') {
    const keys = Object.keys(value as Record<string, unknown>).sort();
    return `{${keys
      .filter(key => (value as Record<string, unknown>)[key] !== undefined)
      .map(key => `${JSON.stringify(key)}:${stableStringify((value as Record<string, unknown>)[key])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value ?? null);
}

export function entryPaths(entry: HmngEntry): string[] {
  const paths: string[] = [];
  if (entry.html) paths.push(entry.html);
  if (entry.module) paths.push(entry.module);
  if (entry.worker) paths.push(entry.worker);
  if (entry.variant) {
    for (const variant of Object.values(entry.variant)) {
      if (variant.html) paths.push(variant.html);
      if (variant.module) paths.push(variant.module);
      if (variant.worker) paths.push(variant.worker);
    }
  }
  return paths;
}

export function defaultRequiredRuntimes(manifest: Pick<HmngManifest, 'entry'>, modules: ModuleDescriptor[]): string[] {
  const required = new Set<string>();
  if (manifest.entry.html || manifest.entry.variant && Object.values(manifest.entry.variant).some(item => item.html)) required.add('html');
  if (manifest.entry.module || manifest.entry.variant && Object.values(manifest.entry.variant).some(item => item.module)) required.add('esm');
  if (manifest.entry.worker || manifest.entry.variant && Object.values(manifest.entry.variant).some(item => item.worker)) required.add('worker');
  if (modules.some(module => module.type.startsWith('wasm'))) required.add('wasm');
  return [...required];
}

function moduleIdFor(path: string, used: Set<string>): string {
  let base = path.replace(/^app\//, '').toLowerCase().replace(/[^a-z0-9._-]+/g, '.').replace(/^[^a-z0-9]+/, '').replace(/\.+$/, '');
  if (!base) base = 'file';
  base = base.slice(0, 56);
  let id = base;
  let counter = 2;
  while (used.has(id)) id = `${base}-${counter++}`;
  used.add(id);
  return id;
}

export interface BuildIndexInput {
  manifest: Pick<HmngManifest, 'entry' | 'imports'>;
  files: Record<string, Uint8Array>;
  modules?: ModuleDescriptor[];
  assets?: AssetDescriptor[];
}

export function buildModuleIndex(input: BuildIndexInput): ModuleIndex {
  const entries = new Set(entryPaths(input.manifest.entry));
  const explicitModules = new Map<string, ModuleDescriptor>();
  for (const module of input.modules ?? []) explicitModules.set(module.path, module);
  const explicitAssets = new Map<string, AssetDescriptor>();
  for (const asset of input.assets ?? []) explicitAssets.set(asset.path, asset);

  const used = new Set<string>();
  const modules: ModuleDescriptor[] = [];
  const assets: AssetDescriptor[] = [];
  const covered = new Set<string>();

  for (const path of Object.keys(input.files).sort()) {
    const explicit = explicitModules.get(path);
    if (explicit) {
      const id = explicit.id;
      if (used.has(id)) throw new HmngError('HMNG_INDEX_INVALID', `Duplicate module id: ${id}`);
      used.add(id);
      modules.push({ ...explicit, entry: explicit.entry ?? entries.has(path) });
      covered.add(path);
      continue;
    }
    const type = inferModuleType(path) ?? 'asset';
    if (type === 'asset') {
      const explicitAsset = explicitAssets.get(path);
      assets.push({
        path,
        mediaType: explicitAsset?.mediaType ?? mediaTypeForPath(path),
        size: explicitAsset?.size ?? input.files[path].byteLength
      });
      covered.add(path);
      continue;
    }
    const id = moduleIdFor(path, used);
    const language = languageForPath(path);
    modules.push({ id, type, path, ...(language ? { language } : {}), ...(entries.has(path) ? { entry: true } : {}) });
  }

  for (const module of input.modules ?? []) {
    if (!covered.has(module.path)) {
      throw new HmngError('HMNG_INDEX_INVALID', `Module path does not exist in the package: ${module.path}`);
    }
  }
  for (const asset of input.assets ?? []) {
    if (!covered.has(asset.path)) {
      if (!input.files[asset.path]) throw new HmngError('HMNG_INDEX_INVALID', `Asset path does not exist in the package: ${asset.path}`);
      assets.push({ ...asset, size: asset.size ?? input.files[asset.path].byteLength });
    }
  }
  assets.sort((a, b) => a.path.localeCompare(b.path));

  return {
    format: 1,
    entry: input.manifest.entry,
    modules,
    assets,
    packages: Object.keys(input.manifest.imports ?? {}).sort()
  };
}

export function validateModuleIndex(index: ModuleIndex, manifest: Pick<HmngManifest, 'entry' | 'imports' | 'runtimes'>, files: Record<string, Uint8Array>): void {
  for (const path of entryPaths(manifest.entry)) {
    if (!files[path]) throw new HmngError('HMNG_MISSING_ENTRY', `The manifest entry file is missing from the package: ${path}`);
  }
  if (stableStringify(index.entry) !== stableStringify(manifest.entry)) {
    throw new HmngError('HMNG_INDEX_INVALID', 'The module index entry does not match the manifest entry.');
  }
  const ids = new Set<string>();
  for (const module of index.modules) {
    if (ids.has(module.id)) throw new HmngError('HMNG_INDEX_INVALID', `Duplicate module id in the module index: ${module.id}`);
    ids.add(module.id);
    if (!files[module.path]) throw new HmngError('HMNG_INDEX_INVALID', `The module index references a missing file: ${module.path}`);
    if (module.integrity && !/^sha256-[0-9a-f]{64}$/.test(module.integrity)) {
      throw new HmngError('HMNG_INDEX_INVALID', `Invalid module integrity value for ${module.id}.`);
    }
  }
  for (const asset of index.assets) {
    if (!files[asset.path]) throw new HmngError('HMNG_INDEX_INVALID', `The module index references a missing asset: ${asset.path}`);
  }
  const imports = manifest.imports ?? {};
  for (const name of index.packages) {
    if (!imports[name]) throw new HmngError('HMNG_INDEX_INVALID', `Shared package "${name}" is not mapped in manifest.imports.`);
  }
  for (const runtime of defaultRequiredRuntimes(manifest, index.modules)) {
    if (!manifest.runtimes.includes(runtime)) {
      throw new HmngError('HMNG_MANIFEST_INVALID', `The manifest runtimes list must include "${runtime}", which the package entry requires.`);
    }
  }
  for (const runtime of manifest.runtimes) {
    if (typeof runtime !== 'string' || !/^[a-z0-9][a-z0-9-]*$/.test(runtime)) {
      throw new HmngError('HMNG_MANIFEST_INVALID', `Invalid runtime name: ${String(runtime)}`);
    }
  }
}
