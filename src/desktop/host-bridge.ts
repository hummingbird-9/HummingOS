import type { HostBridge, HostBridgeMessages, HostBridgeStorage } from '../sdk/host';
import type { Permission } from '../applications/hmng/manifest';
import type { StorageLike } from '../applications/registry/types';

export interface AppHostBridgeContext {
  app: { id: string; name: string; version: string };
  permissions: Permission[];
  storage: StorageLike | null;
  theme(): string;
  onThemeChange(callback: (theme: string) => void): () => void;
  notify(title: string, body?: string): void;
  download(name: string, blob: Blob): void;
  openApp(appId: string): void;
  account(): Promise<{ displayName: string; avatarDataUrl?: string } | null>;
  messages: HostBridgeMessages;
  window: {
    setTitle(title: string): void;
    minimize(): void;
    maximize(): void;
    restore(): void;
    close(): void;
    resize(width: number, height: number): void;
  };
}

export function createAppHostBridge(context: AppHostBridgeContext): HostBridge {
  const storage = context.storage;
  const prefix = context.app.id + ':';
  const appStorage: HostBridgeStorage = {
    async get(key) {
      if (!storage) return null;
      const row = (await storage.storeGet('appData', prefix + String(key))) as { value?: unknown } | undefined;
      return row ? row.value : null;
    },
    async set(key, value) {
      if (!storage) return;
      await storage.storePut('appData', { key: prefix + String(key), value: value === undefined ? null : value, updated: Date.now() });
    },
    async delete(key) {
      if (!storage) return;
      await storage.storeDelete('appData', prefix + String(key));
    },
    async keys() {
      if (!storage) return [];
      const rows = (await storage.storeGetAll('appData')) as Array<{ key?: string }>;
      return rows.filter(row => typeof row.key === 'string' && row.key.startsWith(prefix)).map(row => String(row.key).slice(prefix.length)).sort();
    },
    async clear() {
      if (!storage) return;
      const rows = (await storage.storeGetAll('appData')) as Array<{ key?: string }>;
      for (const row of rows) {
        if (typeof row.key === 'string' && row.key.startsWith(prefix)) await storage.storeDelete('appData', row.key);
      }
    }
  };

  return {
    app: context.app,
    permissions: context.permissions.slice(),
    storage: appStorage,
    files: {
      async read(path) {
        if (!storage) return null;
        const blob = await storage.appReadFile(context.app.id, path);
        return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
      },
      async write(path, data) {
        if (!storage) return;
        const content = typeof data === 'string' ? new Blob([data], { type: 'text/plain' }) : new Blob([data as BlobPart]);
        await storage.appWriteFile(context.app.id, path, content);
      },
      async list(prefixPath = '') {
        if (!storage) return [];
        const files = await storage.appListFiles(context.app.id);
        const clean = String(prefixPath || '').replace(/^\/+/, '');
        return clean ? files.filter(file => file.startsWith(clean)) : files;
      },
      async remove(path) {
        if (!storage) return;
        await storage.appRemoveFile(context.app.id, path);
      }
    },
    notify: (title, body) => context.notify(title, body),
    download: (name, blob) => context.download(name, blob),
    clipboard: {
      async readText() {
        if (!navigator.clipboard?.readText) throw new Error('Clipboard read access is not available in this browser.');
        return navigator.clipboard.readText();
      },
      async writeText(text) {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard write access is not available in this browser.');
        await navigator.clipboard.writeText(String(text));
      }
    },
    window: context.window,
    openApp: appId => context.openApp(appId),
    theme: () => context.theme(),
    onThemeChange: callback => context.onThemeChange(callback),
    account: () => context.account(),
    messages: context.messages
  };
}
