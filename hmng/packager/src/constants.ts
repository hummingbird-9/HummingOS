export const HMNG_MIMETYPE = 'application/x-hummingos-package';
export const HMNG_FORMAT_VERSION = 1;

export const HMNG_PATHS = {
  mimetype: 'mimetype',
  manifest: 'hmng.json',
  moduleIndex: 'index/modules.json',
  integrity: 'integrity.json',
  signature: 'META-INF/signature.json'
} as const;

export interface HmngLimits {
  maxEntries: number;
  maxEntrySize: number;
  maxTotalSize: number;
  maxCompressionRatio: number;
  maxManifestSize: number;
  maxPackageSize: number;
}

export const DEFAULT_LIMITS: HmngLimits = {
  maxEntries: 4096,
  maxEntrySize: 128 * 1024 * 1024,
  maxTotalSize: 384 * 1024 * 1024,
  maxCompressionRatio: 200,
  maxManifestSize: 2 * 1024 * 1024,
  maxPackageSize: 512 * 1024 * 1024
};

export const PERMISSIONS = [
  'storage',
  'files.read',
  'files.write',
  'notifications',
  'clipboard.read',
  'clipboard.write',
  'downloads',
  'network',
  'windows',
  'apps',
  'account',
  'fullscreen'
] as const;

export const CATEGORIES = [
  'Development',
  'Graphics',
  'Help',
  'Internet',
  'Multimedia',
  'Office',
  'System',
  'Utilities'
] as const;

export const KNOWN_RUNTIMES = [
  'html',
  'css',
  'esm',
  'javascript',
  'react',
  'svelte',
  'lit',
  'webcomponents',
  'wasm',
  'wasm-gc',
  'wasm-simd',
  'wasm-threads',
  'wasm-exceptions',
  'wasm-component',
  'worker'
] as const;

export const MODULE_TYPES = [
  'html',
  'css',
  'esm',
  'script',
  'worker',
  'wasm',
  'wasm-gc',
  'wasmgc',
  'wasm-component',
  'webcomponent',
  'json',
  'asset'
] as const;
