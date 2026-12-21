import { htmlRuntimeAdapter } from './html';
import { hmngRuntimeAdapter } from './hmng';
import { reactRuntimeAdapter } from './react';
import { svelteRuntimeAdapter } from './svelte';
import { wasmRuntimeAdapter } from './wasm';
import { webComponentRuntimeAdapter } from './webcomponents';
import type { RuntimeAdapter, RuntimeAppInfo, RuntimeKind } from './types';

export const runtimeAdapters: RuntimeAdapter[] = [
  htmlRuntimeAdapter,
  hmngRuntimeAdapter,
  reactRuntimeAdapter,
  svelteRuntimeAdapter,
  webComponentRuntimeAdapter,
  wasmRuntimeAdapter
];

export function selectRuntimeAdapter(app: RuntimeAppInfo): RuntimeAdapter {
  const adapter = runtimeAdapters.find(candidate => candidate.supports(app));
  if (adapter) return adapter;
  if (typeof app.html === 'string') return htmlRuntimeAdapter;
  if (app.packageBytes instanceof Uint8Array) return hmngRuntimeAdapter;
  return htmlRuntimeAdapter;
}

export function runtimeLabel(kind: RuntimeKind | string): string {
  const adapter = runtimeAdapters.find(candidate => candidate.id === kind);
  return adapter ? adapter.label : String(kind || 'Application');
}

export type { RuntimeAdapter, RuntimeAppInfo, RuntimeKind, RuntimeLaunchOptions } from './types';
export { htmlRuntimeAdapter, hmngRuntimeAdapter, reactRuntimeAdapter, svelteRuntimeAdapter, webComponentRuntimeAdapter, wasmRuntimeAdapter };
