export interface ConsoleFile {
  id: string;
  name: string;
  mime?: string;
  size?: number;
  updated?: number;
  content?: string;
}

export interface ConsoleVfsEntry {
  name: string;
  kind: 'file' | 'dir';
  path: string;
  backend?: string;
  size?: number;
  updated?: number;
}

export interface ConsoleStorage {
  readFile(id: string): Promise<string | Blob>;
  writeFile(entry: { id?: string; name: string; content: unknown; mime?: string; updated?: number }): Promise<Partial<ConsoleFile> & Record<string, unknown>>;
  createFile(name: string, content: string): Promise<ConsoleFile>;
  deleteFile(id: string): Promise<void>;
  vfsList?(path?: string): Promise<ConsoleVfsEntry[]>;
  vfsReadText?(path: string): Promise<string>;
  vfsReadBlob?(path: string): Promise<Blob>;
  vfsWriteText?(path: string, text: string): Promise<unknown>;
  vfsWriteBlob?(path: string, blob: Blob): Promise<unknown>;
  vfsMakeDir?(path: string): Promise<unknown>;
  vfsDelete?(path: string): Promise<unknown>;
  opfsAvailable?: boolean;
}

export interface ConsoleBootEntry {
  time?: string;
  level?: string;
  message?: string;
  detail?: string;
}

export interface ConsoleAppInfo {
  id: string;
  name: string;
}

export interface ConsoleApi {
  storage: ConsoleStorage | null;
  getFiles(): ConsoleFile[];
  setFiles(files: ConsoleFile[]): void;
  apps: ConsoleAppInfo[];
  bootLog: ConsoleBootEntry[];
  mode: string;
  openApp(id: string): void;
  minimizeSelf(): void;
  showToast(message: string): void;
  getTheme(): string;
  read(key: string, fallback: unknown): unknown;
  write(key: string, value: unknown): boolean;
  download(name: string, content: unknown): void;
}

export interface ConsoleRunRequest {
  kind: 'nano';
  args: string[];
  cwd: string;
}

export type ConsoleEntryKind = 'command' | 'result' | 'error' | 'muted' | 'hummingfetch';

export interface ConsoleEntry {
  id: number;
  kind: ConsoleEntryKind;
  text: string;
  promptPath?: string;
}
