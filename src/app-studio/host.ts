export interface StudioAppInfo {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  version: string;
  source: 'builtin' | 'installed' | 'custom';
  runtime: string;
  editable: boolean;
}

export interface StudioFileRecord {
  name: string;
  kind: 'text' | 'image' | 'binary';
  content?: string;
  url?: string;
}

export interface StudioSaveRequest {
  id?: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  files: Record<string, string>;
}

export interface StudioInstallResult {
  installed: boolean;
  id?: string;
  name?: string;
  error?: string;
}

export interface StudioPreview {
  showHtml(html: string): void;
  showHmng(bytes: Uint8Array): Promise<void>;
  dispose(): void;
}

export interface StudioHost {
  listApps(): Promise<StudioAppInfo[]> | StudioAppInfo[];
  readAppFiles(appId: string): Promise<{ info: StudioAppInfo; files: StudioFileRecord[] } | null>;
  saveWebApp(request: StudioSaveRequest): Promise<StudioAppInfo>;
  deleteApp(appId: string): Promise<void>;
  openApp(appId: string): void;
  installHmng(bytes: Uint8Array, fileName: string): Promise<StudioInstallResult>;
  exportFile(name: string, bytes: Uint8Array, mime: string): void;
  createPreview(container: HTMLElement): StudioPreview;
  showToast(message: string): void;
}
