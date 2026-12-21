import type { HmngManifest, Permission } from '../hmng/manifest';

export type AppCategory = 'Development' | 'Graphics' | 'Help' | 'Internet' | 'Multimedia' | 'Office' | 'System' | 'Utilities';
export const APP_CATEGORIES: AppCategory[] = ['Development', 'Graphics', 'Help', 'Internet', 'Multimedia', 'Office', 'System', 'Utilities'];

export type AppRuntime = 'builtin' | 'html' | 'hmng';
export type BuiltinComponent = 'browser' | 'files' | 'calculator' | 'console' | 'settings' | 'about' | 'studio';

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

export function appIconSource(app: AppRecord | null | undefined): string {
  if (!app) return '';
  return app.icon || app.iconFallback || '';
}

export function appInitial(app: AppRecord | null | undefined): string {
  if (!app) return 'A';
  const mark = String(app.mark || app.name || 'A').trim();
  return (mark.charAt(0) || 'A').toUpperCase();
}
