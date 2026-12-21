import { describe, expect, it } from 'vitest';
import { checkCompatibility, detectWasmFeatures, describeWasmFeatures, selectEntry, type WasmFeatures } from '../../src/applications/hmng/capabilities';
import { HmngError, isHmngError } from '../../src/applications/hmng/errors';
import type { HmngManifest } from '../../src/applications/hmng/manifest';

function manifest(overrides: Partial<HmngManifest> = {}): HmngManifest {
  return {
    format: 'hmng',
    formatVersion: 1,
    id: 'com.example.caps',
    name: 'Caps',
    version: '1.0.0',
    entry: { html: 'app/index.html' },
    runtimes: ['html'],
    permissions: [],
    ...overrides
  } as HmngManifest;
}

describe('WebAssembly capability detection', () => {
  it('detects core, SIMD and GC in the Node runtime with real binary probes', () => {
    const features = detectWasmFeatures(true);
    expect(features.core).toBe(true);
    expect(features.simd).toBe(true);
    expect(features.gc).toBe(true);
    expect(typeof features.exceptions).toBe('boolean');
    expect(typeof features.threads).toBe('boolean');
    expect(typeof features.componentModel).toBe('boolean');
    expect(features.threads).toBe(false);
    expect(describeWasmFeatures(features).join('\n')).toContain('WebAssembly core: yes');
    expect(detectWasmFeatures()).toEqual(features);
  });

  it('selects the wasm-gc entry variant only when GC is supported', () => {
    const entry = {
      variant: {
        default: { html: 'app/index.html' },
        'wasm-gc': { html: 'app/index-gc.html' }
      }
    };
    const withGc = selectEntry(entry, { core: true, gc: true, simd: true, threads: false, exceptions: true, componentModel: false, memory64: false, crossOriginIsolated: false });
    expect(withGc).toEqual({ kind: 'html', path: 'app/index-gc.html' });
    const withoutGc = selectEntry(entry, { core: true, gc: false, simd: true, threads: false, exceptions: false, componentModel: false, memory64: false, crossOriginIsolated: false });
    expect(withoutGc).toEqual({ kind: 'html', path: 'app/index.html' });
    expect(selectEntry({ module: 'app/main.js' }, { core: true, gc: false, simd: false, threads: false, exceptions: false, componentModel: false, memory64: false, crossOriginIsolated: false })).toEqual({ kind: 'module', path: 'app/main.js' });
    expect(selectEntry({ worker: 'app/worker.js' }, { core: true, gc: false, simd: false, threads: false, exceptions: false, componentModel: false, memory64: false, crossOriginIsolated: false })).toEqual({ kind: 'worker', path: 'app/worker.js' });
    try {
      selectEntry({}, { core: true, gc: false, simd: false, threads: false, exceptions: false, componentModel: false, memory64: false, crossOriginIsolated: false });
      throw new Error('expected failure');
    } catch (error) {
      expect(isHmngError(error)).toBe(true);
    }
  });

  it('reports missing capabilities with clear messages and allows fallback variants', () => {
    const noGc: WasmFeatures = { core: true, gc: false, simd: true, threads: false, exceptions: false, componentModel: false, memory64: false, crossOriginIsolated: false };
    const needsGc = manifest({ runtimes: ['html', 'wasm-gc'], capabilities: { wasm: { gc: true } } });
    const missing = checkCompatibility(needsGc, noGc);
    expect(missing.ok).toBe(false);
    expect(missing.missing).toContain('wasm-gc');
    expect(missing.messages.join(' ')).toContain('GC');

    const withFallback = manifest({
      runtimes: ['html', 'wasm-gc'],
      capabilities: { wasm: { gc: true } },
      entry: {
        variant: {
          default: { html: 'app/index.html' },
          'wasm-gc': { html: 'app/index-gc.html' }
        }
      }
    });
    const fallback = checkCompatibility(withFallback, noGc);
    expect(fallback.ok).toBe(true);
    expect(fallback.messages.join(' ')).toContain('fallback');

    const unknownRuntime = manifest({ requiredRuntimes: ['quantum'] });
    expect(checkCompatibility(unknownRuntime, noGc).ok).toBe(false);

    const future = manifest({ compatibility: { minRuntime: '99.0.0' } });
    expect(checkCompatibility(future, noGc).missing).toContain('runtime');

    expect(checkCompatibility(manifest(), noGc).ok).toBe(true);

    const noCore: WasmFeatures = { ...noGc, core: false };
    const wasmRequired = manifest({ runtimes: ['html', 'wasm'], requiredRuntimes: ['wasm'] });
    expect(checkCompatibility(wasmRequired, noCore).missing).toContain('wasm');
  });
});
