import type { HmngManifest, Permission } from '../hmng/manifest';

export type AppCategory = 'Development' | 'Graphics' | 'Help' | 'Internet' | 'Multimedia' | 'Office' | 'System' | 'Utilities';
export const APP_CATEGORIES: AppCategory[] = ['Development', 'Graphics', 'Help', 'Internet', 'Multimedia', 'Office', 'System', 'Utilities'];

export type AppRuntime = 'builtin' | 'html' | 'hmng';
export type BuiltinComponent = 'browser' | 'files' | 'editor' | 'calculator' | 'console' | 'settings' | 'games' | 'studio';

export interface AppWindowOptions {
  width: number;
  height: number;
  minWidth?: number;
  minHeight?: number;
  resizable?: boolean;
}

export interface AppRecord {
  id: string;
  name: string;
  description: string;
  icon: string;
  iconFallback?: string;
  mark: string;
  category: AppCategory;
  runtime: AppRuntime;
  component?: BuiltinComponent;
  entry?: string;
  window: AppWindowOptions;
  version: string;
  permissions: Permission[];
  grantedPermissions?: Permission[];
  source: 'builtin' | 'installed' | 'custom';
  favorite: boolean;
  files?: Record<string, string>;
  html?: string;
  packageSize?: number;
  installedAt?: number;
  updatedAt?: number;
  publisher?: string;
  signed?: boolean;
  manifest?: HmngManifest;
  status?: 'installing' | 'installed';
}

export interface StorageLike {
  opfsAvailable?: boolean;
  storeGet(store: string, key: string): Promise<unknown>;
  storeGetAll(store: string): Promise<unknown[]>;
  storePut(store: string, value: unknown): Promise<unknown>;
  storeDelete(store: string, key: string): Promise<void>;
  appWritePackage(appId: string, content: Blob | Uint8Array): Promise<{ backend: string; path: string; size: number }>;
  appReadPackage(appId: string): Promise<Blob | null>;
  appWriteFile(appId: string, path: string, content: Blob | Uint8Array | string): Promise<{ backend: string; path: string; size: number }>;
  appReadFile(appId: string, path: string): Promise<Blob | null>;
  appListFiles(appId: string): Promise<string[]>;
  appRemoveFile(appId: string, path: string): Promise<void>;
  appRemoveAll(appId: string): Promise<void>;
  storageEstimate?(): Promise<{ usage?: number; quota?: number } | null>;
  getSystemMetadata?(key: string, fallback?: unknown): Promise<unknown>;
  setSystemMetadata?(key: string, value: unknown): Promise<unknown>;
  setAppState?(key: string, value: unknown): Promise<boolean>;
  getAppState?(key: string, fallback?: unknown): Promise<unknown>;
}

export function appIconFolder(app: AppRecord): string {
  if (app.runtime === 'builtin' && app.component) {
    return app.id === 'browser' ? 'HummingWeb' : app.component.charAt(0).toUpperCase() + app.component.slice(1);
  }
  return app.id.replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'app';
}

export function appIconSource(app: AppRecord | null | undefined, hummingbird = false): string {
  if (!app) return '';
  const base = app.icon || app.iconFallback || `./assets/apps/${appIconFolder(app)}/img/icon.png`;
  if (hummingbird && app.runtime === 'builtin' && /\/icon\.png$/i.test(base)) {
    return base.replace(/\/icon\.png$/i, '/icon-humming.png');
  }
  return base;
}

export function appIconFallbackSource(app: AppRecord | null | undefined): string {
  if (!app) return '';
  const base = app.icon || app.iconFallback || `./assets/apps/${appIconFolder(app)}/img/icon.png`;
  if (app.runtime === 'builtin' && /\/icon-humming\.png$/i.test(base)) {
    return base.replace(/\/icon-humming\.png$/i, '/icon.png');
  }
  return base;
}
