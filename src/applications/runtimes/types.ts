import type { Permission } from '../hmng/manifest';
import type { LaunchedApp, LaunchExtras, SharedModuleResolver } from '../hmng/runtime';
import type { HostBridge } from '../../sdk/host';

export type RuntimeKind = 'builtin' | 'html' | 'hmng' | 'react' | 'svelte' | 'webcomponents' | 'wasm';

export interface RuntimeAppInfo {
  id: string;
  name?: string;
  version?: string;
  runtime: RuntimeKind | string;
  entry?: string;
  packageBytes?: Uint8Array;
  html?: string;
  files?: Record<string, Uint8Array | string>;
  permissions?: Permission[];
  window?: { width?: number; height?: number };
}

export interface RuntimeLaunchOptions extends LaunchExtras {
  app: RuntimeAppInfo;
  container: HTMLElement;
  host: HostBridge;
  permissions?: Permission[];
  sharedModules?: SharedModuleResolver;
  title?: string;
}

export interface RuntimeAdapter {
  id: RuntimeKind;
  label: string;
  description: string;
  supports(app: RuntimeAppInfo): boolean;
  launch(options: RuntimeLaunchOptions): Promise<LaunchedApp>;
}
