import { HmngError } from './errors';
import { HMNG_RUNTIME_VERSION, collectEntryPaths, type HmngEntry, type HmngManifest, type HmngModuleIndex } from './manifest';
import { compareSemver } from './util';

export interface WasmFeatures {
  core: boolean;
  gc: boolean;
  simd: boolean;
  threads: boolean;
  exceptions: boolean;
  componentModel: boolean;
  memory64: boolean;
  crossOriginIsolated: boolean;
}

const HEADER = [0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00];

const PROBE_CORE = [...HEADER];

const PROBE_SIMD = [
  ...HEADER,
  0x01, 0x05, 0x01, 0x60, 0x00, 0x01, 0x7b,
  0x03, 0x02, 0x01, 0x00,
  0x0a, 0x16, 0x01, 0x14, 0x00, 0xfd, 0x0c,
  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  0x0b
];

const PROBE_GC = [
  ...HEADER,
  0x01, 0x0a, 0x02,
  0x5f, 0x01, 0x7f, 0x00,
  0x60, 0x00, 0x01, 0x64, 0x00,
  0x03, 0x02, 0x01, 0x01,
  0x0a, 0x09, 0x01, 0x07, 0x00, 0x41, 0x2a, 0xfb, 0x00, 0x00, 0x0b
];

const PROBE_THREADS = [
  ...HEADER,
  0x05, 0x04, 0x01, 0x03, 0x01, 0x01
];

const PROBE_EXCEPTIONS = [
  ...HEADER,
  0x01, 0x04, 0x01, 0x60, 0x00, 0x00,
  0x03, 0x02, 0x01, 0x00,
  0x0d, 0x03, 0x01, 0x00, 0x00,
  0x0a, 0x06, 0x01, 0x04, 0x00, 0x08, 0x00, 0x0b
];

const PROBE_COMPONENT = [0x00, 0x61, 0x73, 0x6d, 0x0d, 0x00, 0x01, 0x00];

const PROBE_MEMORY64 = [
  ...HEADER,
  0x05, 0x03, 0x01, 0x04, 0x01
];

function validateProbe(bytes: number[]): boolean {
  try {
    if (typeof WebAssembly === 'undefined' || typeof WebAssembly.validate !== 'function') return false;
    return WebAssembly.validate(new Uint8Array(bytes));
  } catch {
    return false;
  }
}

let cachedFeatures: WasmFeatures | null = null;

export function detectWasmFeatures(force = false): WasmFeatures {
  if (cachedFeatures && !force) return cachedFeatures;
  const hasWasm = typeof WebAssembly !== 'undefined';
  const sharedMemory = typeof SharedArrayBuffer !== 'undefined';
  const isolated = typeof globalThis !== 'undefined' && (globalThis as unknown as { crossOriginIsolated?: boolean }).crossOriginIsolated === true;
  const features: WasmFeatures = {
    core: hasWasm && validateProbe(PROBE_CORE),
    gc: hasWasm && validateProbe(PROBE_GC),
    simd: hasWasm && validateProbe(PROBE_SIMD),
    threads: hasWasm && sharedMemory && isolated && validateProbe(PROBE_THREADS),
    exceptions: hasWasm && validateProbe(PROBE_EXCEPTIONS),
    componentModel: hasWasm && validateProbe(PROBE_COMPONENT),
    memory64: hasWasm && validateProbe(PROBE_MEMORY64),
    crossOriginIsolated: isolated
  };
  cachedFeatures = features;
  return features;
}

export type SelectedEntry = { kind: 'html' | 'module' | 'worker'; path: string };

export function selectEntry(entry: HmngEntry, features: WasmFeatures): SelectedEntry {
  if (entry.variant && Object.keys(entry.variant).length) {
    const order: string[] = [];
    if (features.gc) order.push('wasm-gc');
    if (features.simd) order.push('simd');
    if (features.threads) order.push('threads');
    order.push('default', 'no-wasm-gc');
    for (const key of order) {
      const variant = entry.variant[key];
      if (!variant) continue;
      if (variant.html) return { kind: 'html', path: variant.html };
      if (variant.module) return { kind: 'module', path: variant.module };
    }
    for (const variant of Object.values(entry.variant)) {
      if (variant.html) return { kind: 'html', path: variant.html };
      if (variant.module) return { kind: 'module', path: variant.module };
    }
    throw new HmngError('HMNG_CAPABILITY', 'No entry variant matches the capabilities of this browser.');
  }
  if (entry.html) return { kind: 'html', path: entry.html };
  if (entry.module) return { kind: 'module', path: entry.module };
  if (entry.worker) return { kind: 'worker', path: entry.worker };
  throw new HmngError('HMNG_MANIFEST_INVALID', 'The manifest does not define an entry point.');
}

export interface CompatibilityResult {
  ok: boolean;
  missing: string[];
  messages: string[];
}

const RUNTIME_FEATURE_REQUIREMENTS: Record<string, keyof WasmFeatures> = {
  wasm: 'core',
  'wasm-gc': 'gc',
  'wasm-simd': 'simd',
  'wasm-threads': 'threads',
  'wasm-exceptions': 'exceptions',
  'wasm-component': 'componentModel'
};

const SUPPORTED_RUNTIMES = new Set([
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
]);

export function requiredRuntimesFor(manifest: HmngManifest, moduleIndex?: HmngModuleIndex): string[] {
  if (manifest.requiredRuntimes?.length) return manifest.requiredRuntimes;
  const required = new Set<string>();
  if (manifest.entry.html) required.add('html');
  if (manifest.entry.module || manifest.entry.worker) required.add('esm');
  if (manifest.entry.worker) required.add('worker');
  if (manifest.entry.variant) {
    for (const variant of Object.values(manifest.entry.variant)) {
      if (variant.html) required.add('html');
      if (variant.module) required.add('esm');
    }
  }
  for (const module of moduleIndex?.modules || []) {
    if (module.type.startsWith('wasm')) required.add('wasm');
    if (module.type === 'wasm-gc' || module.type === 'wasmgc') required.add('wasm-gc');
    if (module.type === 'wasm-component') required.add('wasm-component');
    if (module.type === 'webcomponent') required.add('webcomponents');
  }
  return Array.from(required);
}

export function checkCompatibility(manifest: HmngManifest, features: WasmFeatures, moduleIndex?: HmngModuleIndex): CompatibilityResult {
  const missing: string[] = [];
  const messages: string[] = [];
  const hasFallbackVariant = Boolean(manifest.entry.variant && (manifest.entry.variant.default || manifest.entry.variant['no-wasm-gc']));

  if (manifest.compatibility?.minRuntime) {
    if (compareSemver(HMNG_RUNTIME_VERSION, manifest.compatibility.minRuntime) < 0) {
      missing.push('runtime');
      messages.push(`This application needs HummingOS runtime ${manifest.compatibility.minRuntime} or newer.`);
    }
  }

  for (const runtime of requiredRuntimesFor(manifest, moduleIndex)) {
    if (runtime in RUNTIME_FEATURE_REQUIREMENTS) {
      const feature = RUNTIME_FEATURE_REQUIREMENTS[runtime];
      if (!features[feature]) {
        const label = runtime === 'wasm' ? 'WebAssembly' : runtime.replace('wasm-', 'WebAssembly ').toUpperCase();
        if (hasFallbackVariant && runtime !== 'wasm') {
          messages.push(`${label} is not available in this browser; the fallback build will be used.`);
          continue;
        }
        missing.push(runtime);
        const reason = runtime === 'wasm-threads' && !features.crossOriginIsolated
          ? 'it needs a cross-origin isolated page for shared memory'
          : 'this browser does not support it';
        messages.push(`This application needs ${label}, but ${reason}.`);
      }
      continue;
    }
    if (!SUPPORTED_RUNTIMES.has(runtime)) {
      missing.push(runtime);
      messages.push(`This application needs the "${runtime}" runtime, which this version of HummingOS does not support.`);
    }
  }

  const caps = manifest.capabilities?.wasm;
  if (caps) {
    const checks: Array<[string, boolean | undefined, string]> = [
      ['wasm-gc', caps.gc, 'WebAssembly GC'],
      ['wasm-simd', caps.simd, 'WebAssembly SIMD'],
      ['wasm-threads', caps.threads, 'WebAssembly threads'],
      ['wasm-exceptions', caps.exceptions, 'WebAssembly exception handling'],
      ['wasm-component', caps.componentModel, 'WebAssembly component model']
    ];
    for (const [runtime, wanted, label] of checks) {
      if (!wanted) continue;
      const feature = RUNTIME_FEATURE_REQUIREMENTS[runtime];
      if (features[feature]) continue;
      if (missing.includes(runtime)) continue;
      if (hasFallbackVariant) {
        messages.push(`${label} is not available in this browser; the fallback build will be used.`);
      } else {
        missing.push(runtime);
        messages.push(`This application needs ${label}, which this browser does not support.`);
      }
    }
  }

  return { ok: missing.length === 0, missing, messages };
}

export function entryExistsInFiles(manifest: HmngManifest, files: Record<string, Uint8Array>): boolean {
  return collectEntryPaths(manifest.entry).every(path => Boolean(files[path]));
}

export function describeWasmFeatures(features: WasmFeatures): string[] {
  const rows: string[] = [];
  rows.push(`WebAssembly core: ${features.core ? 'yes' : 'no'}`);
  rows.push(`WebAssembly GC: ${features.gc ? 'yes' : 'no'}`);
  rows.push(`WebAssembly SIMD: ${features.simd ? 'yes' : 'no'}`);
  rows.push(`WebAssembly threads: ${features.threads ? 'yes' : features.crossOriginIsolated ? 'not supported by browser' : 'unavailable without cross-origin isolation'}`);
  rows.push(`WebAssembly exceptions: ${features.exceptions ? 'yes' : 'no'}`);
  rows.push(`WebAssembly component model: ${features.componentModel ? 'yes' : 'no'}`);
  rows.push(`WebAssembly memory64: ${features.memory64 ? 'yes' : 'no'}`);
  return rows;
}
