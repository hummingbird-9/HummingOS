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

const HIDDEN_NAMES = new Set(['.keep', '.DS_Store', 'Thumbs.db']);
const BASE_DIR_PATHS = new Set(CONSOLE_BASE_DIRS.map(path => normalizeFsPath(path)));
const unifyPromises = new WeakMap<DesktopController, Promise<void>>();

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

function canUseSharedStorage(storage: StorageBackend | null): storage is StorageBackend {
  return Boolean(storage && typeof storage.vfsList === 'function' && (typeof storage.vfsWriteBlob === 'function' || typeof storage.vfsWriteText === 'function'));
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

export function isTerminalPath(path: string): boolean {
  const clean = normalizeFsPath(path);
  return clean === FS_HOME || clean.startsWith(FS_HOME + '/') || ['/tmp', '/etc', '/usr', '/var', '/apps'].some(root => clean === root || clean.startsWith(root + '/'));
}

function shouldHide(path: string): boolean {
  if (path === '/home/Workspace' || path.startsWith('/home/Workspace/')) return true;
  if (path === '/system' || path.startsWith('/system/')) return true;
  const name = fsBaseName(path);
  return HIDDEN_NAMES.has(name);
}

function isWorkspaceFile(path: string): boolean {
  return fsParent(path) === FS_WORKSPACE;
}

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

function dataUrlToBlob(content: string): Blob | null {
  const match = /^data:([^;,]+)?(;base64)?,(.*)$/is.exec(content);
  if (!match) return null;
  try {
    const mime = match[1] || 'application/octet-stream';
    if (match[2]) {
      const binary = atob(match[3]);
      const bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
      return new Blob([bytes], { type: mime });
    }
    return new Blob([decodeURIComponent(match[3])], { type: mime });
  } catch {
    return null;
  }
}

async function migrateLegacyTerminalStorage(controller: DesktopController): Promise<void> {
  const storage = backend(controller);
  if (!canUseSharedStorage(storage)) return;
  const legacy = readTerminalVfs(controller);
  const filePaths = Object.keys(legacy.files);
  if (!filePaths.length && !legacy.directories.length) return;

  const migratedDirs = new Set<string>();
  const migratedFiles = new Set<string>();

  if (typeof storage.vfsMakeDir === 'function') {
    for (const dir of legacy.directories) {
      if (BASE_DIR_PATHS.has(dir) || dir === '/' || dir === FS_WORKSPACE) {
        migratedDirs.add(dir);
        continue;
      }
      try {
        await storage.vfsMakeDir(dir);
        migratedDirs.add(dir);
      } catch {}
    }
  }

  for (const path of filePaths) {
    const content = legacy.files[path];
    if (path === FS_WORKSPACE) {
      migratedFiles.add(path);
      continue;
    }
    if (isWorkspaceFile(path)) {
      const name = fsBaseName(path);
      if (!name || name === '/') {
        migratedFiles.add(path);
        continue;
      }
      const existing = controller.files.find(file => file.name === name);
      if (existing) {
        migratedFiles.add(path);
        continue;
      }
      try {
        await controller.createWorkspaceFile(name, content);
        migratedFiles.add(path);
      } catch {}
      continue;
    }
    const textFile = isTextFileName(path);
    const dataBlob = content.startsWith('data:') ? dataUrlToBlob(content) : null;
    if (!textFile && !dataBlob && typeof storage.vfsReadBlob === 'function') {
      try {
        const existing = await storage.vfsReadBlob(path);
        if (existing && existing.size > 0) {
          migratedFiles.add(path);
          continue;
        }
      } catch {}
    }
    try {
      const mime = dataBlob?.type || guessFileMime(path) || (textFile ? 'text/plain' : 'application/octet-stream');
      const blob = dataBlob || new Blob([content], { type: textFile ? 'text/plain' : mime });
      if (typeof storage.vfsWriteBlob === 'function') await storage.vfsWriteBlob(path, blob);
      else if (typeof storage.vfsWriteText === 'function') await storage.vfsWriteText(path, content);
      else continue;
      migratedFiles.add(path);
    } catch {}
  }

  const leftoverFiles: Record<string, string> = {};
  for (const [path, content] of Object.entries(legacy.files)) {
    if (!migratedFiles.has(path)) leftoverFiles[path] = content;
  }
  const leftoverDirs = legacy.directories.filter(dir => !migratedDirs.has(dir));
  if (Object.keys(leftoverFiles).length !== filePaths.length || leftoverDirs.length !== legacy.directories.length) {
    saveTerminalVfs(controller, { directories: leftoverDirs, files: leftoverFiles, history: legacy.history });
  }
}

export function ensureUnifiedFiles(controller: DesktopController): Promise<void> {
  const existing = unifyPromises.get(controller);
  if (existing) return existing;
  const promise = Promise.resolve().then(() => migrateLegacyTerminalStorage(controller)).catch(error => {
    console.warn('[HummingOS] File storage migration failed', error);
    unifyPromises.delete(controller);
  });
  unifyPromises.set(controller, promise);
  return promise;
}

async function listStorageRows(controller: DesktopController, folder: string): Promise<Array<{ name: string; kind: 'file' | 'dir'; path: string; backend?: string; size?: number; updated?: number }>> {
  const storage = backend(controller);
  if (!storage?.vfsList) return [];
  try {
    const base = folder === '/' ? '' : folder.slice(1);
    const rows = await storage.vfsList(base);
    return (rows || []).map(row => {
      const path = normalizeFsPath(row.path || (folder === '/' ? row.name : folder + '/' + row.name));
      return {
        name: row.name,
        kind: row.kind === 'dir' ? 'dir' : 'file',
        path,
        backend: row.backend || (storage.opfsAvailable ? 'opfs' : 'indexeddb'),
        size: row.size,
        updated: row.updated
      };
    });
  } catch {
    return [];
  }
}

export async function listSystemDir(controller: DesktopController, rawPath: string): Promise<SystemEntry[]> {
  await ensureUnifiedFiles(controller);
  const current = normalizeFsPath(rawPath);
  const entries = new Map<string, SystemEntry>();
  const storage = backend(controller);
  const shared = canUseSharedStorage(storage);
  const vfs = readTerminalVfs(controller);

  const putDir = (path: string, source: SystemEntry['source'], kindBackend: string) => {
    const clean = normalizeFsPath(path);
    if (clean === current || fsParent(clean) !== current || shouldHide(clean)) return;
    if (!entries.has(clean)) entries.set(clean, { key: source + ':dir:' + clean, name: fsBaseName(clean), kind: 'dir', path: clean, source, backend: kindBackend });
  };
  const putFile = (entry: SystemEntry) => {
    const clean = normalizeFsPath(entry.path);
    if (fsParent(clean) !== current || shouldHide(clean)) return;
    entries.set(clean, { ...entry, path: clean });
  };

  const defaultDirBackend = shared ? (storage.opfsAvailable ? 'opfs' : 'indexeddb') : 'shared';
  for (const dir of CONSOLE_BASE_DIRS.map(normalizeFsPath)) putDir(dir, 'vfs', defaultDirBackend);

  if (shared) {
    for (const row of await listStorageRows(controller, current)) {
      if (shouldHide(row.path)) continue;
      if (row.kind === 'dir') putDir(row.path, 'vfs', row.backend || defaultDirBackend);
      else putFile({
        key: 'vfs:file:' + row.path,
        name: fsBaseName(row.path),
        kind: 'file',
        path: row.path,
        source: 'vfs',
        backend: row.backend || defaultDirBackend,
        size: row.size || 0,
        updated: row.updated || 0,
        mime: guessFileMime(row.path)
      });
    }
  } else {
    for (const dir of vfs.directories) putDir(dir, 'terminal', 'terminal');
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
  }

  if (current === FS_WORKSPACE) {
    for (const file of controller.files) {
      const path = joinFsPath(current, file.name);
      putFile(workspaceEntry(path, file, storage));
    }
  } else if (shared) {
    for (const [path, content] of Object.entries(vfs.files)) {
      if (entries.has(path)) continue;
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
    for (const dir of vfs.directories) putDir(dir, 'terminal', 'terminal');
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
  if (storage?.vfsReadText) {
    try {
      return await storage.vfsReadText(entry.path);
    } catch (error) {
      const vfs = readTerminalVfs(controller);
      if (Object.prototype.hasOwnProperty.call(vfs.files, entry.path)) return vfs.files[entry.path];
      throw error;
    }
  }
  const vfs = readTerminalVfs(controller);
  if (Object.prototype.hasOwnProperty.call(vfs.files, entry.path)) return vfs.files[entry.path];
  if (entry.path === FS_WORKSPACE) return '';
  throw new Error('File not found: ' + entry.path);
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
  if (storage?.vfsReadBlob) {
    try {
      return await storage.vfsReadBlob(entry.path);
    } catch (error) {
      const vfs = readTerminalVfs(controller);
      if (Object.prototype.hasOwnProperty.call(vfs.files, entry.path)) {
        return new Blob([vfs.files[entry.path]], { type: entry.mime || guessFileMime(entry.name) });
      }
      throw error;
    }
  }
  const vfs = readTerminalVfs(controller);
  if (Object.prototype.hasOwnProperty.call(vfs.files, entry.path)) {
    return new Blob([vfs.files[entry.path]], { type: entry.mime || guessFileMime(entry.name) });
  }
  throw new Error('File not found: ' + entry.path);
}

function removeLegacyPath(controller: DesktopController, clean: string, isDir = false): void {
  const vfs = readTerminalVfs(controller);
  let changed = false;
  if (Object.prototype.hasOwnProperty.call(vfs.files, clean)) {
    delete vfs.files[clean];
    changed = true;
  }
  if (isDir) {
    for (const path of Object.keys(vfs.files)) {
      if (path.startsWith(clean + '/')) {
        delete vfs.files[path];
        changed = true;
      }
    }
    const dirs = vfs.directories.filter(dir => dir !== clean && !dir.startsWith(clean + '/'));
    if (dirs.length !== vfs.directories.length) {
      vfs.directories = dirs;
      changed = true;
    }
  }
  if (changed) saveTerminalVfs(controller, vfs);
}

export async function writeSystemText(
  controller: DesktopController,
  target: { path: string; source?: SystemEntry['source']; workspaceId?: string; mime?: string },
  content: string
): Promise<{ backend: string }> {
  await ensureUnifiedFiles(controller);
  const path = normalizeFsPath(target.path);
  const storage = backend(controller);
  if (target.source === 'workspace' || target.workspaceId || isWorkspaceFile(path)) {
    const existing = target.workspaceId
      ? controller.files.find(item => item.id === target.workspaceId)
      : controller.files.find(item => item.name === fsBaseName(path));
    if (existing) {
      await controller.saveWorkspaceFile({ id: existing.id, name: existing.name || fsBaseName(path), content, mime: target.mime || existing.mime || guessFileMime(path) });
    } else {
      await controller.createWorkspaceFile(fsBaseName(path), content);
    }
    controller.systemFilesChanged();
    return { backend: storage?.opfsAvailable ? 'opfs' : 'indexeddb' };
  }
  if (canUseSharedStorage(storage)) {
    const mime = target.mime || guessFileMime(path) || 'text/plain';
    let result: { backend?: string } | undefined;
    if (typeof storage.vfsWriteBlob === 'function') {
      result = await storage.vfsWriteBlob(path, new Blob([content], { type: mime }));
    } else if (typeof storage.vfsWriteText === 'function') {
      result = await storage.vfsWriteText(path, content);
    }
    removeLegacyPath(controller, path);
    controller.systemFilesChanged();
    return { backend: String(result?.backend || (storage.opfsAvailable ? 'opfs' : 'indexeddb')) };
  }
  const vfs = readTerminalVfs(controller);
  vfs.files[path] = content;
  saveTerminalVfs(controller, vfs);
  controller.systemFilesChanged();
  return { backend: 'terminal' };
}

export async function writeSystemBlob(controller: DesktopController, path: string, blob: Blob): Promise<{ backend: string }> {
  await ensureUnifiedFiles(controller);
  const clean = normalizeFsPath(path);
  const storage = backend(controller);
  if (canUseSharedStorage(storage) && typeof storage.vfsWriteBlob === 'function') {
    const result = await storage.vfsWriteBlob(clean, blob);
    removeLegacyPath(controller, clean);
    controller.systemFilesChanged();
    return { backend: String(result?.backend || (storage.opfsAvailable ? 'opfs' : 'indexeddb')) };
  }
  if (canUseSharedStorage(storage) && typeof storage.vfsWriteText === 'function' && (blob.type.startsWith('text/') || isTextFileName(clean))) {
    return writeSystemText(controller, { path: clean, mime: blob.type || guessFileMime(clean) }, await blob.text());
  }
  if (typeof storage?.vfsWriteText === 'function' && (blob.type.startsWith('text/') || isTextFileName(clean))) {
    return writeSystemText(controller, { path: clean, mime: blob.type || guessFileMime(clean) }, await blob.text());
  }
  throw new Error('File storage is not available.');
}

export async function createSystemTextFile(controller: DesktopController, path: string, content = ''): Promise<SystemEntry> {
  await ensureUnifiedFiles(controller);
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
  await ensureUnifiedFiles(controller);
  const clean = normalizeFsPath(path);
  if (clean === '/' || clean === FS_HOME) throw new Error('A folder name is required.');
  const storage = backend(controller);
  if (canUseSharedStorage(storage) && typeof storage.vfsMakeDir === 'function') {
    await storage.vfsMakeDir(clean);
    removeLegacyPath(controller, clean, true);
    controller.systemFilesChanged();
    return;
  }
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
}

export async function deleteSystemEntry(controller: DesktopController, entry: SystemEntry): Promise<void> {
  await ensureUnifiedFiles(controller);
  const clean = normalizeFsPath(entry.path);
  if (entry.source === 'workspace' && entry.workspaceId) {
    await controller.deleteWorkspaceFile(entry.workspaceId);
    controller.systemFilesChanged();
    return;
  }
  if (entry.kind === 'dir' && BASE_DIR_PATHS.has(clean)) throw new Error('System folders cannot be deleted.');
  const storage = backend(controller);
  if (canUseSharedStorage(storage) && typeof storage.vfsDelete === 'function') {
    await storage.vfsDelete(clean);
    removeLegacyPath(controller, clean, entry.kind === 'dir');
    controller.systemFilesChanged();
    return;
  }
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
  } else if (isWorkspaceFile(normalizeFsPath(item.originalPath))) {
    const existing = controller.files.find(file => file.name === item.name);
    if (existing) await controller.saveWorkspaceFile({ id: existing.id, name: existing.name, content: item.content, mime: item.mime || guessFileMime(item.name) });
    else await controller.createWorkspaceFile(item.name, item.content);
    controller.systemFilesChanged();
  } else {
    await writeSystemText(controller, { path: item.originalPath }, item.content);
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
  await ensureUnifiedFiles(controller);
  const found = new Map<string, SystemEntry>();
  const storage = backend(controller);
  const shared = canUseSharedStorage(storage);

  if (shared && storage.vfsList) {
    const walk = async (dir: string, depth: number) => {
      if (depth > 6) return;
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
  for (const file of controller.files) {
    const path = joinFsPath(FS_WORKSPACE, file.name);
    found.set(path, workspaceEntry(path, file, storage));
  }
  const vfs = readTerminalVfs(controller);
  for (const [path, content] of Object.entries(vfs.files)) {
    if (found.has(path) || shouldHide(path)) continue;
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
