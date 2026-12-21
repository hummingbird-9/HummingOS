import { HmngError, errorMessage } from '../hmng/errors';
import { launchHmngApp } from '../hmng/runtime';
import {
  checkCompatibility,
  describeWasmFeatures,
  detectWasmFeatures,
  requiredRuntimesFor,
  selectEntry,
  type WasmFeatures
} from '../hmng/capabilities';
import type { RuntimeAdapter, RuntimeLaunchOptions } from './types';

export { checkCompatibility, describeWasmFeatures, detectWasmFeatures, requiredRuntimesFor, selectEntry };
export type { WasmFeatures };

export interface InstantiatedWasm {
  instance: WebAssembly.Instance;
  module: WebAssembly.Module;
}

export async function loadWasmModule(bytes: Uint8Array, imports: WebAssembly.Imports = {}): Promise<InstantiatedWasm> {
  if (typeof WebAssembly === 'undefined') {
    throw new HmngError('HMNG_CAPABILITY', 'WebAssembly is not available in this browser.');
  }
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  try {
    const module = await WebAssembly.compile(copy.buffer);
    const instance = await WebAssembly.instantiate(module, imports);
    return { instance, module };
  } catch (error) {
    throw new HmngError('HMNG_CAPABILITY', `The WebAssembly module could not be compiled: ${errorMessage(error)}`);
  }
}

export async function loadWasmFromUrl(url: string, imports: WebAssembly.Imports = {}): Promise<InstantiatedWasm> {
  const response = await fetch(url);
  if (!response.ok) throw new HmngError('HMNG_BAD_REQUEST', `Could not load WebAssembly module ${url}: HTTP ${response.status}`);
  return loadWasmModule(new Uint8Array(await response.arrayBuffer()), imports);
}

export async function launchWasmRuntime(options: RuntimeLaunchOptions) {
  const { app, container, host } = options;
  if (!(app.packageBytes instanceof Uint8Array)) {
    throw new HmngError('HMNG_BAD_REQUEST', `WebAssembly application "${app.id}" needs an HMNG package with an HTML or module entry.`);
  }
  return launchHmngApp({
    packageBytes: app.packageBytes,
    container,
    appId: app.id,
    title: options.title || app.name || app.id,
    permissions: options.permissions ?? app.permissions,
    host,
    sharedModules: options.sharedModules,
    dialogMessage: options.dialogMessage,
    fetch: options.fetch,
    onError: options.onError,
    onDispose: options.onDispose
  });
}

export const wasmRuntimeAdapter: RuntimeAdapter = {
  id: 'wasm',
  label: 'WebAssembly application',
  description: 'Runs applications with WebAssembly or WasmGC modules after checking browser support.',
  supports(app) {
    return app.runtime === 'wasm';
  },
  launch: launchWasmRuntime
};
