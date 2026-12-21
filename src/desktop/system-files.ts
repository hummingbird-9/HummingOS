import type { DesktopController } from './controller.svelte';
import { CONSOLE_BASE_DIRS } from './apps/console/shell';
import { extensionOf, fileTypeLabel, guessFileMime, isImageFileName, isTextFileName, fileVisualKind } from './file-types';

export const FS_HOME = '/home/hummingbird';
export const FS_WORKSPACE = FS_HOME + '/Workspace';
export const FS_TERMINAL_KEY = 'hummingos.terminal.fs.v1';
export const FS_TRASH_KEY = 'hummingos.files.trash.v1';
export const FS_RECENT_KEY = 'hummingos.files.recent.v1';

export interface SystemEntry {
  key: string;
  name: string;
  kind: 'file' | 'dir';
  path: string;
  source: 'terminal' | 'vfs' | 'workspace';
  backend: string;
  size?: number;
  updated?: number;
  workspaceId?: string;
  mime?: string;
}

export interface TerminalVfs {
  directories: string[];
  files: Record<string, string>;
  history: string[];
}

export interface TrashItem {
  id: string;
  name: string;
  originalPath: string;
  source: 'terminal' | 'vfs' | 'workspace';
  workspaceId?: string;
  mime?: string;
  encoding: 'text' | 'base64';
  content: string;
  deletedAt: number;
}

interface StorageBackend {
  vfsList?: (path?: string) => Promise<Array<{ key?: string; name: string; kind: 'file' | 'dir'; path: string; backend?: string; size?: number; updated?: number; indexedId?: string }>>;
  vfsReadText?: (path: string) => Promise<string>;
  vfsReadBlob?: (path: string) => Promise<Blob>;
  vfsWriteText?: (path: string, text: string) => Promise<{ backend?: string; size?: number }>;
  vfsWriteBlob?: (path: string, blob: Blob) => Promise<{ backend?: string; size?: number }>;
  vfsMakeDir?: (path: string) => Promise<unknown>;
  vfsDelete?: (path: string) => Promise<unknown>;
  readFile?: (id: string) => Promise<string | Blob>;
  opfsAvailable?: boolean;
}

const TERMINAL_WRITE_ROOTS = [FS_HOME, '/tmp', '/etc', '/usr', '/var'];
const HIDDEN_NAMES = new Set(['.keep', '.DS_Store', 'Thumbs.db']);

export function normalizeFsPath(raw: unknown): string {
  const parts: string[] = [];
  for (const part of String(raw ?? '').replace(/\\/g, '/').split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') parts.pop();
    else parts.push(part);
  }
  return '/' + parts.join('/');
}

export function joinFsPath(base: string, name: string): string {
  return normalizeFsPath(base + '/' + name);
}

export function fsParent(path: string): string {
  const clean = normalizeFsPath(path);
  if (clean === '/') return '/';
  const index = clean.lastIndexOf('/');
  return index <= 0 ? '/' : clean.slice(0, index);
}

export function fsBaseName(path: string): string {
  const clean = normalizeFsPath(path);
  if (clean === '/') return '/';
  return clean.slice(clean.lastIndexOf('/') + 1);
}

function backend(controller: DesktopController): StorageBackend | null {
  return controller.storage as unknown as StorageBackend | null;
}

export function readTerminalVfs(controller: DesktopController): TerminalVfs {
  const raw = controller.readLocal(FS_TERMINAL_KEY, { directories: [], files: {}, history: [] }) as Partial<TerminalVfs> | null;
  const directories: string[] = [];
  if (Array.isArray(raw?.directories)) {
    for (const item of raw.directories) {
      const path = normalizeFsPath(item);
      if (!directories.includes(path)) directories.push(path);
    }
  }
  const files: Record<string, string> = {};
  if (raw?.files && typeof raw.files === 'object') {
    for (const [key, value] of Object.entries(raw.files)) {
      if (typeof value === 'string') files[normalizeFsPath(key)] = value;
    }
  }
  return {
    directories,
    files,
    history: Array.isArray(raw?.history) ? raw.history.map(String) : []
  };
}

function saveTerminalVfs(controller: DesktopController, vfs: TerminalVfs): void {
  controller.writeLocal(FS_TERMINAL_KEY, { directories: vfs.directories, files: vfs.files, history: vfs.history });
}

export function terminalDirectories(vfs: TerminalVfs): string[] {
  return Array.from(new Set([...CONSOLE_BASE_DIRS.map(normalizeFsPath), ...vfs.directories.map(normalizeFsPath)]));
}

function isWorkspaceLocation(path: string): boolean {
  return normalizeFsPath(path) === FS_WORKSPACE;
}

export function isTerminalPath(path: string): boolean {
  const clean = normalizeFsPath(path);
  return TERMINAL_WRITE_ROOTS.some(root => clean === root || clean.startsWith(root + '/'));
}

const isTerminalWritePath = isTerminalPath;

function workspaceEntry(path: string, file: DesktopController['files'][number], storage: StorageBackend | null): SystemEntry {
  return {
    key: 'workspace:file:' + (file.id || path),
    name: file.name,
    kind: 'file',
    path,
    source: 'workspace',
    backend: storage?.opfsAvailable ? 'opfs' : 'indexeddb',
    size: file.size,
    updated: file.updated,
    workspaceId: file.id,
    mime: file.mime
  };
}

function shouldHide(path: string): boolean {
  if (path === '/home/Workspace' || path.startsWith('/home/Workspace/')) return true;
  if (path === '/system' || path.startsWith('/system/')) return true;
  const name = fsBaseName(path);
  return HIDDEN_NAMES.has(name);
}

export async function listSystemDir(controller: DesktopController, rawPath: string): Promise<SystemEntry[]> {
  const current = normalizeFsPath(rawPath);
  const entries = new Map<string, SystemEntry>();
  const vfs = readTerminalVfs(controller);
  const storage = backend(controller);

  const putDir = (path: string, source: SystemEntry['source'], kindBackend: string) => {
    const clean = normalizeFsPath(path);
    if (clean === current || fsParent(clean) !== current || shouldHide(clean)) return;
    entries.set(clean, { key: source + ':dir:' + clean, name: fsBaseName(clean), kind: 'dir', path: clean, source, backend: kindBackend });
  };
  const putFile = (entry: SystemEntry) => {
    const clean = normalizeFsPath(entry.path);
    if (fsParent(clean) !== current || shouldHide(clean)) return;
    entries.set(clean, { ...entry, path: clean });
  };

  for (const dir of terminalDirectories(vfs)) putDir(dir, 'terminal', 'terminal');
  for (const [path, content] of Object.entries(vfs.files)) {
    putFile({
      key: 'terminal:file:' + path,
      name: fsBaseName(path),
      kind: 'file',
      path,
      source: 'terminal',
      backend: 'terminal',
      size: new Blob([content]).size,
      updated: 0,
      mime: guessFileMime(path)
    });
  }

  if (storage?.vfsList) {
    try {
      const base = current === '/' ? '' : current.slice(1);
      const rows = await storage.vfsList(base);
      for (const row of rows || []) {
        if (!row || !row.name) continue;
        const path = normalizeFsPath(row.path || (current === '/' ? row.name : current + '/' + row.name));
        if (shouldHide(path)) continue;
        if (row.kind === 'dir') {
          putDir(path, 'vfs', row.backend || (storage.opfsAvailable ? 'opfs' : 'indexeddb'));
        } else if (!entries.has(path)) {
          putFile({
            key: 'vfs:file:' + path,
            name: fsBaseName(path),
            kind: 'file',
            path,
            source: 'vfs',
            backend: row.backend || (storage.opfsAvailable ? 'opfs' : 'indexeddb'),
            size: row.size || 0,
            updated: row.updated || 0,
            mime: guessFileMime(path)
          });
        }
      }
    } catch {}
  }

  if (isWorkspaceLocation(current)) {
    for (const file of controller.files) {
      const path = joinFsPath(current, file.name);
      putFile(workspaceEntry(path, file, storage));
    }
  }

  return [...entries.values()].sort((a, b) => {
    if (a.kind !== b.kind) return a.kind === 'dir' ? -1 : 1;
    return a.name.localeCompare(b.name, undefined, { sensitivity: 'base' });
  });
}

export async function readSystemText(controller: DesktopController, entry: SystemEntry): Promise<string> {
  const storage = backend(controller);
  if (entry.source === 'workspace' && entry.workspaceId) {
    const file = controller.files.find(item => item.id === entry.workspaceId);
    if (typeof file?.content === 'string') return file.content;
    if (storage?.readFile) {
      try {
        const data = await storage.readFile(entry.workspaceId);
        if (typeof data === 'string') return data;
        if (data instanceof Blob) return data.text();
      } catch {}
    }
    return controller.readWorkspaceContent(entry.workspaceId);
  }
  if (entry.source === 'terminal') {
    const vfs = readTerminalVfs(controller);
    if (Object.prototype.hasOwnProperty.call(vfs.files, entry.path)) return vfs.files[entry.path];
    throw new Error('File not found: ' + entry.path);
  }
  if (!storage?.vfsReadText) throw new Error('File storage is not available.');
  return storage.vfsReadText(entry.path);
}

export async function readSystemBlob(controller: DesktopController, entry: SystemEntry): Promise<Blob> {
  const storage = backend(controller);
  if (entry.source === 'workspace' && entry.workspaceId) {
    const file = controller.files.find(item => item.id === entry.workspaceId);
    if (storage?.readFile) {
      try {
        const data = await storage.readFile(entry.workspaceId);
        if (data instanceof Blob) return data;
        if (typeof data === 'string') return new Blob([data], { type: entry.mime || guessFileMime(entry.name) });
      } catch {}
    }
    if (typeof file?.content === 'string') return new Blob([file.content], { type: entry.mime || guessFileMime(entry.name) });
    const text = await readSystemText(controller, entry);
    return new Blob([text], { type: entry.mime || guessFileMime(entry.name) });
  }
  if (entry.source === 'terminal') {
    return new Blob([await readSystemText(controller, entry)], { type: entry.mime || guessFileMime(entry.name) });
  }
  if (!storage?.vfsReadBlob) throw new Error('File storage is not available.');
  return storage.vfsReadBlob(entry.path);
}

async function ensureTerminalParent(vfs: TerminalVfs, path: string): Promise<void> {
  const dirs = terminalDirectories(vfs);
  const missing: string[] = [];
  let parent = fsParent(path);
  while (parent !== '/' && !dirs.includes(parent)) {
    missing.unshift(parent);
    parent = fsParent(parent);
  }
  for (const dir of missing) if (!vfs.directories.includes(dir)) vfs.directories.push(dir);
}

export async function writeSystemText(
  controller: DesktopController,
  target: { path: string; source?: SystemEntry['source']; workspaceId?: string; mime?: string },
  content: string
): Promise<{ backend: string }> {
  const path = normalizeFsPath(target.path);
  const storage = backend(controller);
  if (target.source === 'workspace' && target.workspaceId) {
    const file = controller.files.find(item => item.id === target.workspaceId);
    await controller.saveWorkspaceFile({ id: target.workspaceId, name: file?.name || fsBaseName(path), content, mime: target.mime || file?.mime || guessFileMime(path) });
    controller.systemFilesChanged();
    return { backend: storage?.opfsAvailable ? 'opfs' : 'indexeddb' };
  }
  if (target.source === 'terminal' || (target.source !== 'vfs' && isTerminalWritePath(path))) {
    const vfs = readTerminalVfs(controller);
    await ensureTerminalParent(vfs, path);
    vfs.files[path] = content;
    saveTerminalVfs(controller, vfs);
    controller.systemFilesChanged();
    return { backend: 'terminal' };
  }
  if (!storage?.vfsWriteText) throw new Error('File storage is not available.');
  const result = await storage.vfsWriteText(path, content);
  controller.systemFilesChanged();
  return { backend: String(result?.backend || 'vfs') };
}

export async function writeSystemBlob(controller: DesktopController, path: string, blob: Blob): Promise<{ backend: string }> {
  const clean = normalizeFsPath(path);
  const storage = backend(controller);
  if (!storage?.vfsWriteBlob) {
    if (storage?.vfsWriteText && (blob.type.startsWith('text/') || isTextFileName(clean))) {
      return writeSystemText(controller, { path: clean, source: 'vfs' }, await blob.text());
    }
    throw new Error('Binary storage is not available.');
  }
  const result = await storage.vfsWriteBlob(clean, blob);
  controller.systemFilesChanged();
  return { backend: String(result?.backend || 'vfs') };
}

export async function createSystemTextFile(controller: DesktopController, path: string, content = ''): Promise<SystemEntry> {
  const clean = normalizeFsPath(path);
  if (fsParent(clean) === FS_WORKSPACE) {
    const item = await controller.createWorkspaceFile(fsBaseName(clean), content);
    controller.systemFilesChanged();
    return workspaceEntry(clean, item, backend(controller));
  }
  const result = await writeSystemText(controller, { path: clean }, content);
  return {
    key: (result.backend === 'terminal' ? 'terminal' : 'vfs') + ':file:' + clean,
    name: fsBaseName(clean),
    kind: 'file',
    path: clean,
    source: result.backend === 'terminal' ? 'terminal' : 'vfs',
    backend: result.backend,
    size: new Blob([content]).size,
    updated: Date.now(),
    mime: guessFileMime(clean)
  };
}

export async function createSystemFolder(controller: DesktopController, path: string): Promise<void> {
  const clean = normalizeFsPath(path);
  if (clean === '/') throw new Error('A folder name is required.');
  const storage = backend(controller);
  if (isTerminalWritePath(clean) || CONSOLE_BASE_DIRS.map(normalizeFsPath).includes(fsParent(clean))) {
    const vfs = readTerminalVfs(controller);
    const dirs = terminalDirectories(vfs);
    const missing: string[] = [];
    let current = clean;
    while (current !== '/' && !dirs.includes(current)) {
      missing.unshift(current);
      current = fsParent(current);
    }
    for (const dir of missing) if (!vfs.directories.includes(dir)) vfs.directories.push(dir);
    saveTerminalVfs(controller, vfs);
    controller.systemFilesChanged();
    return;
  }
  if (!storage?.vfsMakeDir) throw new Error('File storage is not available.');
  await storage.vfsMakeDir(clean);
  controller.systemFilesChanged();
}

export async function deleteSystemEntry(controller: DesktopController, entry: SystemEntry): Promise<void> {
  const clean = normalizeFsPath(entry.path);
  if (entry.source === 'workspace' && entry.workspaceId) {
    await controller.deleteWorkspaceFile(entry.workspaceId);
    controller.systemFilesChanged();
    return;
  }
  if (entry.source === 'terminal' || (entry.kind === 'dir' && isTerminalWritePath(clean))) {
    const vfs = readTerminalVfs(controller);
    if (entry.kind === 'dir') {
      if (CONSOLE_BASE_DIRS.map(normalizeFsPath).includes(clean)) throw new Error('System folders cannot be deleted.');
      vfs.directories = vfs.directories.filter(dir => dir !== clean && !dir.startsWith(clean + '/'));
      for (const filePath of Object.keys(vfs.files)) {
        if (filePath.startsWith(clean + '/')) delete vfs.files[filePath];
      }
    } else {
      delete vfs.files[clean];
    }
    saveTerminalVfs(controller, vfs);
    controller.systemFilesChanged();
    return;
  }
  const storage = backend(controller);
  if (!storage?.vfsDelete) throw new Error('File storage is not available.');
  await storage.vfsDelete(clean);
  controller.systemFilesChanged();
}

export function readTrash(controller: DesktopController): TrashItem[] {
  const raw = controller.readLocal(FS_TRASH_KEY, []) as unknown;
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is TrashItem => Boolean(item && typeof item === 'object' && typeof (item as TrashItem).originalPath === 'string' && typeof (item as TrashItem).content === 'string'));
}

function saveTrash(controller: DesktopController, items: TrashItem[]): void {
  controller.writeLocal(FS_TRASH_KEY, items);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
}

function base64ToBlob(content: string, mime: string): Blob {
  const binary = atob(content);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return new Blob([bytes], { type: mime || 'application/octet-stream' });
}

export async function moveEntryToTrash(controller: DesktopController, entry: SystemEntry): Promise<boolean> {
  if (entry.kind !== 'file') return false;
  const id = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  const text = isTextFileName(entry.name) || entry.source === 'workspace' || Boolean(entry.mime?.startsWith('text/'));
  let item: TrashItem;
  if (text) {
    item = {
      id,
      name: entry.name,
      originalPath: entry.path,
      source: entry.source,
      workspaceId: entry.workspaceId,
      mime: entry.mime,
      encoding: 'text',
      content: await readSystemText(controller, entry),
      deletedAt: Date.now()
    };
  } else {
    const blob = await readSystemBlob(controller, entry);
    if (blob.size > 2 * 1024 * 1024) return false;
    item = {
      id,
      name: entry.name,
      originalPath: entry.path,
      source: entry.source,
      workspaceId: entry.workspaceId,
      mime: entry.mime || blob.type,
      encoding: 'base64',
      content: bytesToBase64(new Uint8Array(await blob.arrayBuffer())),
      deletedAt: Date.now()
    };
  }
  saveTrash(controller, [item, ...readTrash(controller)]);
  await deleteSystemEntry(controller, entry);
  return true;
}

export async function restoreTrashItem(controller: DesktopController, item: TrashItem): Promise<void> {
  if (item.encoding === 'base64') {
    await writeSystemBlob(controller, item.originalPath, base64ToBlob(item.content, item.mime || guessFileMime(item.name)));
  } else if (fsParent(item.originalPath) === FS_WORKSPACE) {
    await controller.createWorkspaceFile(item.name, item.content);
    controller.systemFilesChanged();
  } else {
    await writeSystemText(controller, { path: item.originalPath, source: item.source === 'vfs' ? 'vfs' : undefined }, item.content);
  }
  saveTrash(controller, readTrash(controller).filter(entry => entry.id !== item.id));
}

export async function deleteTrashItem(controller: DesktopController, item: TrashItem): Promise<void> {
  saveTrash(controller, readTrash(controller).filter(entry => entry.id !== item.id));
}

export function readRecentLocations(controller: DesktopController): string[] {
  const raw = controller.readLocal(FS_RECENT_KEY, []) as unknown;
  if (!Array.isArray(raw)) return [];
  return raw.filter((item): item is string => typeof item === 'string').map(normalizeFsPath);
}

export function recordRecentLocation(controller: DesktopController, path: string): void {
  const clean = normalizeFsPath(path);
  const next = [clean, ...readRecentLocations(controller).filter(item => item !== clean)].slice(0, 16);
  controller.writeLocal(FS_RECENT_KEY, next);
}

export async function listRecentFiles(controller: DesktopController, limit = 100): Promise<SystemEntry[]> {
  const found = new Map<string, SystemEntry>();
  const vfs = readTerminalVfs(controller);
  for (const [path, content] of Object.entries(vfs.files)) {
    found.set(path, {
      key: 'terminal:file:' + path,
      name: fsBaseName(path),
      kind: 'file',
      path,
      source: 'terminal',
      backend: 'terminal',
      size: new Blob([content]).size,
      updated: 0,
      mime: guessFileMime(path)
    });
  }
  const storage = backend(controller);
  for (const file of controller.files) {
    const path = joinFsPath(FS_WORKSPACE, file.name);
    found.set(path, workspaceEntry(path, file, storage));
  }
  if (storage?.vfsList) {
    const walk = async (dir: string, depth: number) => {
      if (depth > 4) return;
      let rows: Awaited<ReturnType<NonNullable<StorageBackend['vfsList']>>> = [];
      try { rows = await storage.vfsList!(dir === '/' ? '' : dir.slice(1)); } catch { return; }
      for (const row of rows || []) {
        if (!row || !row.name) continue;
        const path = normalizeFsPath(row.path || (dir === '/' ? row.name : dir + '/' + row.name));
        if (shouldHide(path)) continue;
        if (row.kind === 'dir') await walk(path, depth + 1);
        else if (!found.has(path)) {
          found.set(path, {
            key: 'vfs:file:' + path,
            name: fsBaseName(path),
            kind: 'file',
            path,
            source: 'vfs',
            backend: row.backend || 'opfs',
            size: row.size || 0,
            updated: row.updated || 0,
            mime: guessFileMime(path)
          });
        }
      }
    };
    await walk('/', 0);
  }
  return [...found.values()]
    .sort((a, b) => (Number(b.updated) || 0) - (Number(a.updated) || 0) || a.name.localeCompare(b.name))
    .slice(0, limit);
}

export function describeEntry(entry: SystemEntry): string {
  return entry.kind === 'dir' ? 'Folder' : fileTypeLabel(entry.name, entry.kind) + (entry.size ? ' · ' + formatSize(entry.size) : '');
}

function formatSize(bytes: number): string {
  const n = Number(bytes) || 0;
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  return (n / 1048576).toFixed(1) + ' MB';
}

export function entryExtension(entry: SystemEntry): string {
  return extensionOf(entry.name);
}

export function entryVisualKind(entry: SystemEntry): string {
  return fileVisualKind(entry.name, entry.kind);
}

export function entryIsText(entry: SystemEntry): boolean {
  return entry.kind === 'file' && (entry.source === 'workspace' || isTextFileName(entry.name) || Boolean(entry.mime?.startsWith('text/')));
}

export function entryIsImage(entry: SystemEntry): boolean {
  return entry.kind === 'file' && isImageFileName(entry.name);
}
