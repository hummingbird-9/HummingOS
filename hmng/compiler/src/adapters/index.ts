import type { CompilerAdapter } from './types';
import { htmlAdapter } from './html';
import { wasmAdapter } from './wasm';
import { svelteAdapter } from './svelte';
import { webcomponentsAdapter } from './webcomponents';
import { esbuildAdapter } from './esbuild';

export const BUILTIN_ADAPTERS: CompilerAdapter[] = [htmlAdapter, wasmAdapter, svelteAdapter, webcomponentsAdapter, esbuildAdapter];

export function createAdapterRegistry(extra: CompilerAdapter[] = []): Map<string, CompilerAdapter> {
  const registry = new Map<string, CompilerAdapter>();
  for (const adapter of [...BUILTIN_ADAPTERS, ...extra]) registerAdapter(registry, adapter);
  return registry;
}

export function registerAdapter(registry: Map<string, CompilerAdapter>, adapter: CompilerAdapter): void {
  if (!adapter || typeof adapter.id !== 'string' || !adapter.id) throw new Error('A compiler adapter needs a non-empty id.');
  if (typeof adapter.detect !== 'function' || typeof adapter.build !== 'function') throw new Error(`Compiler adapter "${adapter.id}" needs detect() and build() functions.`);
  registry.set(adapter.id, adapter);
}

export type { CompilerAdapter, BuildContext, AdapterResult } from './types';
export { htmlAdapter, wasmAdapter, svelteAdapter, webcomponentsAdapter, esbuildAdapter };
