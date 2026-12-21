import type { Permission } from '../applications/hmng/manifest';

export interface HostBridgeApp {
  id: string;
  name: string;
  version: string;
}

export interface HostBridgeStorage {
  get(key: string): Promise<unknown> | unknown;
  set(key: string, value: unknown): Promise<void> | void;
  delete(key: string): Promise<void> | void;
  keys(): Promise<string[]> | string[];
  clear(): Promise<void> | void;
}

export interface HostBridgeFiles {
  read(path: string): Promise<Uint8Array | null> | Uint8Array | null;
  write(path: string, data: Uint8Array | string): Promise<void> | void;
  list(prefix?: string): Promise<string[]> | string[];
  remove(path: string): Promise<void> | void;
}

export interface HostBridgeWindow {
  setTitle(title: string): void;
  minimize(): void;
  maximize(): void;
  restore(): void;
  close(): void;
  resize(width: number, height: number): void;
}

export interface HostBridgeMessages {
  send(targetAppId: string, payload: unknown): void;
  subscribe(callback: (from: string, payload: unknown) => void): () => void;
}

export interface HostBridgeAccount {
  displayName: string;
  avatarDataUrl?: string;
}

export interface HostBridge {
  app: HostBridgeApp;
  permissions: Permission[];
  storage: HostBridgeStorage;
  files: HostBridgeFiles;
  notify(title: string, body?: string): void;
  download(name: string, blob: Blob): void;
  clipboard: {
    readText(): Promise<string>;
    writeText(text: string): Promise<void>;
  };
  window: HostBridgeWindow;
  openApp(appId: string): void;
  theme(): string;
  onThemeChange(callback: (theme: string) => void): () => void;
  account(): Promise<HostBridgeAccount | null>;
  messages: HostBridgeMessages;
}
