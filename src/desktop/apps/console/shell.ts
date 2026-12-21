import { HUMMINGFETCH_ASCII } from './ascii';
import type { ConsoleApi, ConsoleBootEntry, ConsoleEntry, ConsoleFile } from './types';

export const CONSOLE_VFS_KEY = 'hummingos.terminal.fs.v1';
export const CONSOLE_HOME = '/home/hummingbird';
export const CONSOLE_WORKSPACE = CONSOLE_HOME + '/Workspace';

export const CONSOLE_BASE_DIRS = [
  '/', '/home', CONSOLE_HOME, CONSOLE_WORKSPACE,
  CONSOLE_HOME + '/Downloads', CONSOLE_HOME + '/Documents', CONSOLE_HOME + '/Desktop',
  CONSOLE_HOME + '/Pictures', CONSOLE_HOME + '/Music', CONSOLE_HOME + '/Videos',
  '/tmp', '/etc', '/usr', '/usr/bin', '/var', '/apps'
];

const COMMAND_NAMES = [
  'help', 'man', 'pwd', 'cd', 'ls', 'tree', 'cat', 'head', 'tail', 'wc', 'grep', 'find',
  'mkdir', 'touch', 'rm', 'rmdir', 'cp', 'mv', 'echo', 'printf', 'clear', 'reset', 'date',
  'cal', 'whoami', 'hostname', 'uname', 'env', 'export', 'history', 'which', 'whereis',
  'file', 'stat', 'du', 'df', 'free', 'uptime', 'hummingfetch', 'neofetch', 'apps', 'files',
  'open', 'version', 'ping', 'sudo', 'pacman', 'git', 'nano', 'exit'
];

interface SavedVfs {
  directories: string[];
  files: Record<string, string>;
  history: string[];
}

export interface ConsoleRunRequest {
  kind: 'nano';
  args: string[];
  cwd: string;
}

export interface ConsoleSubmitResult {
  entries: ConsoleEntry[];
  clear: boolean;
  showBanner?: boolean;
  empty?: boolean;
  error?: boolean;
  run?: ConsoleRunRequest;
}

export interface ConsoleCompletion {
  value: string;
  cursor: number;
  printed?: string;
}

let entrySerial = 0;
function nextEntryId(): number {
  entrySerial += 1;
  return entrySerial;
}

function makeId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function entry(kind: ConsoleEntry['kind'], text: string): ConsoleEntry {
  return { id: nextEntryId(), kind, text };
}

export function formatBootEntry(item: ConsoleBootEntry): string {
  return '[' + String(item?.time || '') + '] ' + String(item?.level || 'INFO').toUpperCase() + ' ' + String(item?.message || '') + (item?.detail ? '  ' + String(item.detail) : '');
}

export class ConsoleShell {
  readonly api: ConsoleApi;
  readonly home = CONSOLE_HOME;
  readonly workspace = CONSOLE_WORKSPACE;
  readonly baseDirs = CONSOLE_BASE_DIRS;
  readonly commandNames = COMMAND_NAMES;
  readonly startedAt = Date.now();
  private vfs: SavedVfs;
  private environment: Record<string, string>;
  private cwdPath = CONSOLE_HOME;
  private previousCwd = CONSOLE_HOME;
  private historyIndex = 0;
  private storageIndex = new Map<string, 'file' | 'dir'>();
  private storageSizes = new Map<string, number>();
  private storageSynced = false;
  private storageReady: Promise<void> | null = null;

  constructor(api: ConsoleApi) {
    this.api = api;
    const saved = (api.read(CONSOLE_VFS_KEY, { directories: [], files: {}, history: [] }) || {}) as Partial<SavedVfs>;
    this.vfs = {
      directories: Array.isArray(saved.directories) ? [...saved.directories] : [],
      files: saved.files && typeof saved.files === 'object' ? { ...saved.files } : {},
      history: Array.isArray(saved.history) ? [...saved.history] : []
    };
    this.historyIndex = this.vfs.history.length;
    this.environment = {
      HOME: CONSOLE_HOME,
      USER: 'hummingbird',
      SHELL: '/bin/hummingbird-shell',
      PATH: '/usr/local/bin:/usr/bin:/bin',
      HOSTNAME: 'hummingos'
    };
  }

  get cwd(): string { return this.cwdPath; }
  get history(): string[] { return this.vfs.history; }
  get files(): ConsoleFile[] { return this.api.getFiles(); }

  promptPath(): string {
    const cwd = this.cwdPath;
    return cwd === CONSOLE_HOME ? '~' : cwd.startsWith(CONSOLE_HOME + '/') ? '~' + cwd.slice(CONSOLE_HOME.length) : cwd;
  }

  private parentPath(path: string): string | null {
    return path === '/' ? null : (path.slice(0, path.lastIndexOf('/')) || '/');
  }

  private baseName(path: string): string {
    return path === '/' ? '/' : path.slice(path.lastIndexOf('/') + 1);
  }

  private useSharedStorage(): boolean {
    const storage = this.api.storage;
    if (!storage) return false;
    return typeof storage.vfsList === 'function'
      && typeof storage.vfsReadText === 'function'
      && (typeof storage.vfsWriteText === 'function' || typeof storage.vfsWriteBlob === 'function')
      && typeof storage.vfsDelete === 'function'
      && typeof storage.vfsMakeDir === 'function';
  }

  private normalizePath(raw: string): string {
    const parts: string[] = [];
    for (const part of String(raw || '').replace(/\\/g, '/').split('/')) {
      if (!part || part === '.') continue;
      if (part === '..') parts.pop();
      else parts.push(part);
    }
    return '/' + parts.join('/');
  }

  private async refreshSharedIndex(): Promise<void> {
    const storage = this.api.storage;
    if (!storage || !this.useSharedStorage() || !storage.vfsList) {
      this.storageIndex = new Map();
      this.storageSizes = new Map();
      this.storageSynced = true;
      return;
    }
    const index = new Map<string, 'file' | 'dir'>();
    const sizes = new Map<string, number>();
    const walk = async (dir: string, depth: number): Promise<void> => {
      if (depth > 8) return;
      let rows: Awaited<ReturnType<NonNullable<typeof storage.vfsList>>> = [];
      try { rows = await storage.vfsList!(dir === '/' ? '' : dir.slice(1)); } catch { return; }
      for (const row of rows || []) {
        if (!row || !row.name) continue;
        const name = String(row.name);
        if (name === '.keep' || name === '.DS_Store' || name === 'Thumbs.db') continue;
        const path = this.normalizePath(row.path || (dir === '/' ? name : dir + '/' + name));
        if (!path || path === '/system' || path.startsWith('/system/')) continue;
        const kind = row.kind === 'dir' ? 'dir' : 'file';
        index.set(path, kind);
        if (kind === 'file') sizes.set(path, Number(row.size) || 0);
        if (kind === 'dir') await walk(path, depth + 1);
      }
    };
    await walk('/', 0);
    this.storageIndex = index;
    this.storageSizes = sizes;
    this.storageSynced = true;
  }

  private async syncShared(force = false): Promise<void> {
    if (!this.useSharedStorage()) return;
    if (!this.storageReady || force) {
      this.storageReady = this.refreshSharedIndex().catch(error => {
        this.storageReady = null;
        throw error;
      });
    }
    await this.storageReady;
  }

  private isDirectory(path: string): boolean {
    if (CONSOLE_BASE_DIRS.includes(path)) return true;
    if (this.useSharedStorage()) return this.storageIndex.get(path) === 'dir' || this.storageSynced === false && this.vfs.directories.includes(path);
    return this.vfs.directories.includes(path);
  }

  private saveVfs(): void {
    this.vfs.history = this.vfs.history.slice(-300);
    if (this.useSharedStorage()) {
      const saved = (this.api.read(CONSOLE_VFS_KEY, { directories: [], files: {} }) || {}) as Partial<SavedVfs>;
      const legacyDirectories = Array.isArray(saved.directories) ? saved.directories : [];
      const legacyFiles = saved.files && typeof saved.files === 'object' ? saved.files : {};
      this.api.write(CONSOLE_VFS_KEY, { directories: legacyDirectories, files: legacyFiles, history: this.vfs.history });
      return;
    }
    this.api.write(CONSOLE_VFS_KEY, { directories: this.vfs.directories, files: this.vfs.files, history: this.vfs.history });
  }

  resolvePath(value: unknown): string {
    let path = String(value === undefined || value === null ? '' : value).trim() || this.cwdPath;
    if (path === '~') path = CONSOLE_HOME;
    else if (path.startsWith('~/')) path = CONSOLE_HOME + path.slice(1);
    path = path.split('$HOME').join(CONSOLE_HOME).split('$PWD').join(this.cwdPath).split('$USER').join('hummingbird');
    const parts: string[] = path.startsWith('/') ? [] : this.cwdPath.split('/').filter(Boolean);
    for (const part of path.split('/')) {
      if (!part || part === '.') continue;
      if (part === '..') parts.pop();
      else parts.push(part);
    }
    return '/' + parts.join('/');
  }

  private workspaceMetadata(path: string): ConsoleFile | null {
    if (this.parentPath(path) !== CONSOLE_WORKSPACE) return null;
    return this.api.getFiles().find(file => file.name === this.baseName(path)) || null;
  }

  private exists(path: string): boolean {
    if (this.isDirectory(path)) return true;
    if (this.useSharedStorage()) {
      if (this.storageIndex.get(path) === 'file') return true;
      if (!this.storageSynced && Object.prototype.hasOwnProperty.call(this.vfs.files, path)) return true;
    } else if (Object.prototype.hasOwnProperty.call(this.vfs.files, path)) return true;
    return Boolean(this.workspaceMetadata(path));
  }

  private directoryEntries(path: string): string[] {
    if (!this.isDirectory(path)) throw new Error("ls: cannot access '" + path + "': No such file or directory");
    const entries = new Map<string, string>();
    const shared = this.useSharedStorage();
    if (!shared) {
      for (const directory of [...CONSOLE_BASE_DIRS, ...this.vfs.directories]) {
        if (this.parentPath(directory) === path) entries.set(this.baseName(directory) + '/', 'directory');
      }
    } else {
      for (const directory of CONSOLE_BASE_DIRS) {
        if (this.parentPath(directory) === path) entries.set(this.baseName(directory) + '/', 'directory');
      }
      for (const [entryPath, kind] of this.storageIndex) {
        if (this.parentPath(entryPath) !== path) continue;
        entries.set(this.baseName(entryPath) + (kind === 'dir' ? '/' : ''), kind === 'dir' ? 'directory' : 'file');
      }
    }
    if (!shared) {
      for (const filePath of Object.keys(this.vfs.files)) {
        if (this.parentPath(filePath) === path) entries.set(this.baseName(filePath), 'file');
      }
    }
    if (path === CONSOLE_WORKSPACE) {
      for (const file of this.api.getFiles()) entries.set(file.name, 'file');
    }
    return [...entries].sort((a, b) => a[1] === b[1] ? a[0].localeCompare(b[0]) : a[1] === 'directory' ? -1 : 1).map(item => item[0]);
  }

  tokenize(source: string): string[] {
    const matches = source.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || [];
    return matches.map(raw => {
      let value = raw;
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
      return value.split('$HOME').join(CONSOLE_HOME).split('$PWD').join(this.cwdPath).split('$USER').join('hummingbird');
    });
  }

  historyUp(): string | null {
    if (!this.vfs.history.length) return null;
    this.historyIndex = Math.max(0, this.historyIndex - 1);
    return this.vfs.history[this.historyIndex] || '';
  }

  historyDown(): string | null {
    if (!this.vfs.history.length) return null;
    this.historyIndex = Math.min(this.vfs.history.length, this.historyIndex + 1);
    return this.vfs.history[this.historyIndex] || '';
  }

  complete(value: string, cursor: number): ConsoleCompletion {
    if (this.useSharedStorage() && !this.storageSynced) void this.syncShared(true).catch(() => {});
    const before = value.slice(0, cursor);
    const word = before.split(/\s+/).pop() || '';
    let matches: string[] = [];
    try { matches = this.directoryEntries(this.cwdPath).filter(item => item.toLowerCase().startsWith(word.toLowerCase())); } catch { matches = []; }
    if (matches.length === 1) {
      const start = cursor - word.length;
      return { value: value.slice(0, start) + matches[0] + value.slice(cursor), cursor: start + matches[0].length };
    }
    if (matches.length > 1) return { value, cursor, printed: matches.join('  ') };
    return { value, cursor };
  }

  private async readVirtualFile(path: string): Promise<string> {
    const file = this.workspaceMetadata(path);
    if (file) {
      if (typeof file.content === 'string') return file.content;
      const storage = this.api.storage;
      if (storage) {
        const value = await storage.readFile(file.id);
        return typeof value === 'string' ? value : await value.text();
      }
      return '';
    }
    if (this.useSharedStorage()) {
      const storage = this.api.storage!;
      try {
        const value = await storage.vfsReadText!(path);
        this.storageIndex.set(path, 'file');
        return value;
      } catch {
        const saved = (this.api.read(CONSOLE_VFS_KEY, { files: {} }) || {}) as Partial<SavedVfs>;
        if (saved.files && typeof saved.files[path] === 'string') return saved.files[path];
        throw new Error('cat: ' + path + ': No such file or directory');
      }
    }
    if (Object.prototype.hasOwnProperty.call(this.vfs.files, path)) return String(this.vfs.files[path]);
    throw new Error('cat: ' + path + ': No such file or directory');
  }

  private async writeVirtualFile(path: string, content: unknown, append = false): Promise<void> {
    if (this.isDirectory(path)) throw new Error(path + ': Is a directory');
    const value = (append && this.exists(path) ? await this.readVirtualFile(path) : '') + String(content);
    if (this.parentPath(path) === CONSOLE_WORKSPACE) {
      const files = this.api.getFiles();
      const oldFile = files.find(file => file.name === this.baseName(path)) || null;
      const storage = this.api.storage;
      if (oldFile && storage) {
        const metadata = await storage.writeFile({ id: oldFile.id, name: oldFile.name, content: value, mime: oldFile.mime || 'text/plain', updated: Date.now() });
        Object.assign(oldFile, metadata, { content: value });
      } else if (oldFile) {
        oldFile.content = value;
        oldFile.updated = Date.now();
        this.api.write('hummingos.desktop.files.v1', files);
      } else {
        const file = storage
          ? await storage.createFile(this.baseName(path), value)
          : { id: makeId(), name: this.baseName(path), content: value, mime: 'text/plain', updated: Date.now() };
        file.content = value;
        files.unshift(file);
      }
      this.api.setFiles(files);
    } else if (this.useSharedStorage()) {
      const storage = this.api.storage!;
      if (typeof storage.vfsWriteText === 'function') await storage.vfsWriteText(path, value);
      else if (typeof storage.vfsWriteBlob === 'function') await storage.vfsWriteBlob(path, new Blob([value], { type: 'text/plain' }));
      this.storageIndex.set(path, 'file');
      this.storageSizes.set(path, new Blob([value]).size);
      let parent = this.parentPath(path);
      while (parent && parent !== '/' && !this.isDirectory(parent)) {
        this.storageIndex.set(parent, 'dir');
        parent = this.parentPath(parent);
      }
    } else {
      this.vfs.files[path] = value;
      this.saveVfs();
    }
  }

  private async removeVirtualFile(path: string): Promise<void> {
    const file = this.workspaceMetadata(path);
    if (file) {
      const files = this.api.getFiles();
      const index = files.findIndex(item => item.id === file.id);
      if (index >= 0) files.splice(index, 1);
      this.api.setFiles(files);
      if (this.api.storage) await this.api.storage.deleteFile(file.id);
      else this.api.write('hummingos.desktop.files.v1', files);
    } else if (this.useSharedStorage()) {
      if (typeof this.api.storage!.vfsDelete === 'function') await this.api.storage!.vfsDelete(path);
      this.storageIndex.delete(path);
      this.storageSizes.delete(path);
    } else {
      delete this.vfs.files[path];
    }
    this.saveVfs();
  }

  private async removeDirectoryTree(path: string): Promise<void> {
    let children: string[] = [];
    try { children = this.directoryEntries(path); } catch { children = []; }
    for (const child of children) {
      const name = child.replace(/\/$/, '');
      const full = path === '/' ? '/' + name : path + '/' + name;
      if (this.isDirectory(full)) await this.removeDirectoryTree(full);
      else await this.removeVirtualFile(full);
    }
    if (!CONSOLE_BASE_DIRS.includes(path) && path !== '/') {
      if (this.useSharedStorage() && typeof this.api.storage!.vfsDelete === 'function') {
        try { await this.api.storage!.vfsDelete(path); } catch {}
      }
      this.storageIndex.delete(path);
      this.storageSizes.delete(path);
      this.vfs.directories = this.vfs.directories.filter(dir => dir !== path && !dir.startsWith(path + '/'));
    }
  }

  private async makeDirectory(path: string, recursive: boolean): Promise<void> {
    let current = '';
    const parts = path.split('/').filter(Boolean);
    for (let index = 0; index < parts.length; index++) {
      current += '/' + parts[index];
      if (this.isDirectory(current)) continue;
      if (this.exists(current)) throw new Error("mkdir: cannot create directory '" + current + "': File exists");
      if (!recursive && index !== parts.length - 1) throw new Error("mkdir: cannot create directory '" + path + "': No such file or directory");
      const parent = this.parentPath(current);
      if (!parent || !this.isDirectory(parent)) throw new Error("mkdir: cannot create directory '" + path + "': No such file or directory");
      if (this.useSharedStorage()) {
        if (typeof this.api.storage!.vfsMakeDir === 'function') await this.api.storage!.vfsMakeDir(current);
        this.storageIndex.set(current, 'dir');
      } else {
        this.vfs.directories.push(current);
      }
    }
    this.saveVfs();
  }

  private async executeCommand(rawArgs: string[]): Promise<string> {
    const args = [...rawArgs];
    if (!args.length) return '';
    const command = args.shift() as string;
    const options = args.filter(value => value.startsWith('-')).join('');
    const operands = args.filter(value => !value.startsWith('-'));
    const first = operands[0];

    if (command === 'help' || command === 'man') {
      return 'Navigation: cd [dir], pwd, ls [-la] [path], tree [path]\nFiles: cat, head, tail, wc, grep, find, touch, mkdir [-p], rm [-r], rmdir, cp, mv\nEditor: nano [options] [file...] (GNU nano 9.4, WebAssembly)\nShell: echo, printf, history, clear, redirection (>, >>)\nSystem: date, cal, whoami, hostname, uname, env, export, uptime, df, free, hummingfetch\nApps: apps, open [app], files, version, exit\nWorkspace files are stored in ~/Workspace. This browser terminal does not execute host binaries.';
    }
    if (command === 'pwd') return this.cwdPath;
    if (command === 'cd') {
      const rawTarget = args[0];
      const target = rawTarget === '-' ? this.previousCwd : this.resolvePath(rawTarget || CONSOLE_HOME);
      if (!this.isDirectory(target)) return 'cd: ' + (rawTarget || CONSOLE_HOME) + ': No such file or directory';
      this.previousCwd = this.cwdPath;
      this.cwdPath = target;
      return '';
    }
    if (command === 'ls') {
      const paths = operands.length ? operands.map(value => this.resolvePath(value)) : [this.cwdPath];
      return paths.map(path => {
        const entries = this.directoryEntries(path);
        if (options.includes('a')) entries.unshift('../', './');
        return paths.length > 1 ? path + ':\n' + entries.join('  ') : entries.join('  ');
      }).join('\n');
    }
    if (command === 'tree') {
      const rootPath = this.resolvePath(first || this.cwdPath);
      const rows = [rootPath];
      const walk = (path: string, prefix: string, depth: number): void => {
        if (depth > 5) return;
        const entries = this.directoryEntries(path);
        entries.forEach((child, index) => {
          const last = index === entries.length - 1;
          const folder = child.endsWith('/');
          rows.push(prefix + (last ? '└── ' : '├── ') + child);
          if (folder) walk(this.resolvePath(path === '/' ? '/' + child.slice(0, -1) : path + '/' + child.slice(0, -1)), prefix + (last ? '    ' : '│   '), depth + 1);
        });
      };
      walk(rootPath, '', 0);
      return rows.join('\n');
    }
    if (command === 'cat' || command === 'less') {
      if (!operands.length) return command + ': missing file operand';
      const outputLines: string[] = [];
      for (const value of operands) outputLines.push(await this.readVirtualFile(this.resolvePath(value)));
      return outputLines.join('\n');
    }
    if (command === 'head' || command === 'tail' || command === 'wc') {
      if (!first) return command + ': missing file operand';
      const content = await this.readVirtualFile(this.resolvePath(first));
      const lines = content.split('\n');
      if (command === 'head') return lines.slice(0, 10).join('\n');
      if (command === 'tail') return lines.slice(-10).join('\n');
      return lines.length + ' lines  ' + content.split(/\s+/).filter(Boolean).length + ' words  ' + content.length + ' bytes  ' + first;
    }
    if (command === 'grep') {
      if (operands.length < 2) return 'grep: usage: grep [pattern] [file]';
      return (await this.readVirtualFile(this.resolvePath(operands[1]))).split('\n').filter(line => line.includes(operands[0])).join('\n');
    }
    if (command === 'find') {
      const rootPath = this.resolvePath(operands[0] || this.cwdPath);
      const nameAt = args.indexOf('-name');
      const pattern = nameAt >= 0 ? args[nameAt + 1] || '*' : '*';
      const found: string[] = [];
      const scan = (path: string): void => {
        for (const child of this.directoryEntries(path)) {
          const folder = child.endsWith('/');
          const name = child.replace(/\/$/, '');
          const next = this.resolvePath(path === '/' ? '/' + name : path + '/' + name);
          if (pattern === '*' || name.includes(pattern.replace(/\*/g, ''))) found.push(next);
          if (folder) scan(next);
        }
      };
      scan(rootPath);
      return found.join('\n');
    }
    if (command === 'mkdir') {
      if (!operands.length) return 'mkdir: missing operand';
      for (const value of operands) await this.makeDirectory(this.resolvePath(value), options.includes('p'));
      return '';
    }
    if (command === 'touch') {
      if (!operands.length) return 'touch: missing file operand';
      for (const value of operands) {
        const target = this.resolvePath(value);
        if (!this.exists(target)) await this.writeVirtualFile(target, '', false);
      }
      return '';
    }
    if (command === 'rm' || command === 'rmdir') {
      if (!operands.length) return command + ': missing operand';
      for (const raw of operands) {
        const target = this.resolvePath(raw);
        if (target === '/' || target === '/home' || target === CONSOLE_HOME) throw new Error('refusing to remove protected directory ' + target);
        if (this.isDirectory(target)) {
          const children = this.directoryEntries(target);
          if (children.length && !options.includes('r')) throw new Error("rm: cannot remove '" + raw + "': Is a directory (use -r)");
          if (command === 'rmdir' && children.length) throw new Error("rmdir: failed to remove '" + raw + "': Directory not empty");
          if (this.useSharedStorage()) {
            await this.removeDirectoryTree(target);
          } else {
            for (const child of children) {
              const full = this.resolvePath(target === '/' ? '/' + child.replace(/\/$/, '') : target + '/' + child.replace(/\/$/, ''));
              if (this.isDirectory(full)) {
                if (this.directoryEntries(full).length) throw new Error('rm: nested directory removal is not supported by this virtual shell');
                this.vfs.directories = this.vfs.directories.filter(path => path !== full);
              } else await this.removeVirtualFile(full);
            }
            this.vfs.directories = this.vfs.directories.filter(path => path !== target);
          }
        } else if (this.exists(target)) {
          await this.removeVirtualFile(target);
        } else if (!options.includes('f')) {
          throw new Error("rm: cannot remove '" + raw + "': No such file or directory");
        }
      }
      this.saveVfs();
      return '';
    }
    if (command === 'cp' || command === 'mv') {
      if (operands.length < 2) return command + ': missing file operand';
      const source = this.resolvePath(operands[0]);
      const destinationPath = this.resolvePath(operands[1]);
      const destination = this.isDirectory(destinationPath) ? this.resolvePath(destinationPath + '/' + this.baseName(source)) : destinationPath;
      await this.writeVirtualFile(destination, await this.readVirtualFile(source), false);
      if (command === 'mv') await this.removeVirtualFile(source);
      return '';
    }
    if (command === 'echo') return args.join(' ');
    if (command === 'printf') return args.join(' ').split('\\n').join('\n').split('\\t').join('\t');
    if (command === 'clear' || command === 'reset') return '__CLEAR__';
    if (command === 'date') return new Date().toString();
    if (command === 'cal') {
      const now = new Date();
      const year = now.getFullYear();
      const month = now.getMonth();
      const offset = new Date(year, month, 1).getDay();
      const count = new Date(year, month + 1, 0).getDate();
      let calendar = 'Su Mo Tu We Th Fr Sa\n' + '   '.repeat(offset);
      for (let day = 1; day <= count; day++) {
        calendar += String(day).padStart(2, ' ') + ' ';
        if ((offset + day) % 7 === 0) calendar += '\n';
      }
      return now.toLocaleString(undefined, { month: 'long', year: 'numeric' }) + '\n' + calendar;
    }
    if (command === 'whoami') return 'hummingbird';
    if (command === 'hostname') return 'hummingos';
    if (command === 'uname') return args.includes('-a') ? 'HummingOS hummingos browser-runtime x86_64 JavaScript-userspace' : 'HummingOS';
    if (command === 'env') return Object.entries({ ...this.environment, PWD: this.cwdPath }).map(([key, value]) => key + '=' + value).join('\n');
    if (command === 'export') {
      for (const item of args) {
        const at = item.indexOf('=');
        if (at > 0) this.environment[item.slice(0, at)] = item.slice(at + 1);
      }
      return '';
    }
    if (command === 'history') return this.vfs.history.map((line, index) => String(index + 1).padStart(4, ' ') + '  ' + line).join('\n');
    if (command === 'which' || command === 'whereis') return operands.map(item => COMMAND_NAMES.includes(item) ? '/usr/bin/' + item : item + ': not found').join('\n');
    if (command === 'apps') return this.api.apps.map(item => item.id + '  ' + item.name).join('\n');
    if (command === 'files') return this.api.getFiles().map(item => item.name).join('\n') || 'No workspace files.';
    if (command === 'open') {
      if (!first) return 'open: missing application name';
      if (!this.api.apps.some(item => item.id === first)) return 'open: application not found: ' + first;
      this.api.openApp(first);
      return 'Opening ' + first;
    }
    if (command === 'version') return 'HummingOS JavaScript desktop';
    if (command === 'uptime') {
      const seconds = Math.floor((Date.now() - this.startedAt) / 1000);
      return 'up ' + Math.floor(seconds / 3600) + ' hours, ' + Math.floor(seconds % 3600 / 60) + ' minutes';
    }
    if (command === 'hummingfetch' || command === 'neofetch') {
      const hasNav = typeof navigator !== 'undefined';
      const nav = (hasNav ? navigator : {}) as unknown as Record<string, any>;
      const agent = String(nav.userAgent || '');
      const browserName = /Edg\//.test(agent) ? 'Microsoft Edge' : /Firefox\//.test(agent) ? 'Firefox' : /Chrome\//.test(agent) ? 'Chromium' : /Safari\//.test(agent) ? 'Safari' : 'Unknown browser';
      const hasScreen = typeof screen !== 'undefined';
      const display = ((hasScreen ? (screen as Screen).width : undefined) || 'unknown') + ' × ' + ((hasScreen ? (screen as Screen).height : undefined) || 'unknown') + ' CSS px';
      const threads = nav.hardwareConcurrency ? nav.hardwareConcurrency + ' logical threads' : 'not exposed';
      const memory = nav.deviceMemory ? nav.deviceMemory + ' GiB reported' : 'not exposed';
      const sessionSeconds = Math.max(0, Math.floor((Date.now() - this.startedAt) / 1000));
      const session = sessionSeconds < 60 ? sessionSeconds + ' seconds' : Math.floor(sessionSeconds / 60) + 'm ' + (sessionSeconds % 60) + 's';
      const details = [
        'hummingbird@hummingos',
        '----------------------',
        'OS: HummingOS JavaScript Desktop',
        'Release: Browser-hosted desktop',
        'Host: ' + (nav.userAgentData?.platform || nav.platform || 'Browser device'),
        'Kernel: Browser JavaScript runtime',
        'Shell: HummingOS virtual shell',
        'Terminal: HummingOS Console',
        'Display: ' + display,
        'Browser: ' + browserName,
        'CPU: ' + threads,
        'Memory: ' + memory,
        'Desktop: HummingOS window manager',
        'Theme: ' + this.api.getTheme(),
        'Storage: OPFS + IndexedDB',
        'Filesystem: Virtual shell + Workspace',
        'Workspace: ' + CONSOLE_WORKSPACE,
        'Applications: ' + this.api.apps.length + ' available',
        'Session: ' + session,
        'Mode: JavaScript userspace'
      ];
      const art = HUMMINGFETCH_ASCII.split('\n');
      while (art.length && !art[0].trim()) art.shift();
      for (let index = 0; index < art.length; index++) art[index] = art[index].replace(/\s+$/, '');
      const column = Math.max(...art.map(line => line.length)) + 4;
      return Array.from({ length: Math.max(art.length, details.length) }, (_, index) =>
        (art[index] || '').padEnd(column) + (details[index] || '')
      ).join('\n');
    }
    if (command === 'df' || command === 'du' || command === 'free') {
      let estimate: { usage?: number; quota?: number } | null = null;
      try {
        const nav = typeof navigator !== 'undefined' ? navigator : null;
        estimate = (await nav?.storage?.estimate?.()) || null;
      } catch { estimate = null; }
      if (!estimate) return 'Browser storage estimate is unavailable.';
      const mb = (value: unknown) => (Number(value || 0) / 1048576).toFixed(1) + ' MiB';
      return 'Origin storage used: ' + mb(estimate.usage) + ' / ' + mb(estimate.quota);
    }
    if (command === 'file') return operands.map(raw => {
      const path = this.resolvePath(raw);
      return this.exists(path) ? (this.isDirectory(path) ? 'directory: ' : 'regular file: ') + path : "cannot open '" + raw + "': No such file";
    }).join('\n');
    if (command === 'stat') {
      const stats: string[] = [];
      for (const raw of operands) {
        const path = this.resolvePath(raw);
        const file = this.workspaceMetadata(path);
        if (!this.exists(path)) {
          stats.push("stat: cannot stat '" + raw + "': No such file or directory");
          continue;
        }
        let size = file?.size ?? (this.vfs.files[path] || '').length;
        if (!this.isDirectory(path) && this.useSharedStorage()) {
          const known = this.storageSizes.get(path);
          if (known != null) size = known;
          else {
            try { size = new Blob([await this.readVirtualFile(path)]).size; } catch {}
          }
        }
        stats.push('  File: ' + path + '\n  Type: ' + (this.isDirectory(path) ? 'directory' : 'regular file') + '\n  Size: ' + size + ' bytes');
      }
      return stats.join('\n\n');
    }
    if (command === 'ping') return 'ping: raw ICMP sockets are unavailable in browser JavaScript mode';
    if (command === 'sudo') return 'sudo: elevated host access is not available in the HummingOS JavaScript runtime';
    if (command === 'pacman') return 'pacman: package management is not connected in the JavaScript desktop';
    if (command === 'git') return 'git: Git is not installed in this JavaScript shell';
    if (command === 'exit') {
      this.api.minimizeSelf();
      return 'Leaving terminal.';
    }
    return command + ': command not found. Type \'help\' for available commands.';
  }

  nanoResolveArgs(args: string[]): string[] {
    const resolved: string[] = [];
    let literal = false;
    for (const arg of args) {
      if (!literal && arg === '--') { literal = true; resolved.push(arg); continue; }
      if (!literal && (arg.startsWith('-') || arg.startsWith('+'))) { resolved.push(arg); continue; }
      resolved.push(this.resolvePath(arg));
    }
    return resolved;
  }

  async nanoMirror(): Promise<{ directories: string[]; files: Record<string, string> }> {
    const shared = this.useSharedStorage();
    const directoryList = new Set<string>(CONSOLE_BASE_DIRS);
    if (shared) {
      try { await this.syncShared(true); } catch {}
      for (const [path, kind] of this.storageIndex) if (kind === 'dir') directoryList.add(path);
    } else {
      for (const dir of this.vfs.directories) directoryList.add(dir);
    }
    const files: Record<string, string> = {};
    if (shared) {
      const textPath = /\.(txt|md|json|html?|css|js|mjs|cjs|ts|tsx|jsx|csv|tsv|xml|svg|log|ya?ml|toml|ini|conf|cfg|env|sh|bash|zsh|py|c|h|cc|cpp|hpp|rs|go|java|sql|desktop|service|rules|nanorc)$|\/(\.env|\.bashrc|\.zshrc|\.profile|hosts|fstab|passwd|profile|readme|license)$/i;
      for (const [path, kind] of this.storageIndex) {
        if (kind !== 'file') continue;
        if (path === '/etc' || path.startsWith('/etc/')) continue;
        if (!textPath.test(path)) continue;
        const size = this.storageSizes.get(path);
        if (size != null && size > 2 * 1024 * 1024) continue;
        try { files[path] = await this.api.storage!.vfsReadText!(path); } catch {}
      }
    } else {
      for (const [path, content] of Object.entries(this.vfs.files)) files[path] = String(content);
    }
    for (const file of this.api.getFiles()) {
      const textLike = typeof file.content === 'string' || /^text\//i.test(file.mime || '') || /\.(txt|md|json|html?|css|js|mjs|ts|csv|xml|svg|log|yaml|yml|toml|ini|conf|sh|py|c|h|cpp|rs|go|nanorc)$/i.test(file.name || '');
      if (!textLike) continue;
      const path = CONSOLE_WORKSPACE + '/' + file.name;
      if (Object.prototype.hasOwnProperty.call(files, path)) continue;
      try {
        files[path] = typeof file.content === 'string' ? file.content : await this.readVirtualFile(path);
      } catch {}
    }
    return { directories: [...directoryList], files };
  }

  nanoSyncRoots(): string[] {
    const roots = new Set<string>([CONSOLE_HOME, '/tmp']);
    if (this.useSharedStorage()) {
      for (const [path, kind] of this.storageIndex) {
        if (kind !== 'file') continue;
        const parent = this.parentPath(path);
        if (parent && parent.startsWith('/') && !['/apps', '/system', '/etc', '/usr', '/usr/bin'].some(root => parent === root || parent.startsWith(root + '/'))) roots.add(parent);
      }
      return [...roots];
    }
    for (const path of Object.keys(this.vfs.files)) {
      const parent = this.parentPath(path);
      if (parent && parent.startsWith('/') && !['/etc', '/usr', '/usr/bin'].includes(parent)) roots.add(parent);
    }
    return [...roots];
  }

  async nanoWrite(path: string, content: string): Promise<void> {
    await this.writeVirtualFile(path, content, false);
  }

  async nanoDelete(path: string): Promise<void> {
    await this.removeVirtualFile(path);
  }

  async nanoMakeDir(path: string): Promise<void> {
    if (!this.isDirectory(path)) await this.makeDirectory(path, true);
  }

  async submit(sourceText: string): Promise<ConsoleSubmitResult> {
    const source = String(sourceText ?? '').trim();
    if (!source) return { entries: [], clear: false, empty: true };
    this.vfs.history.push(source);
    this.historyIndex = this.vfs.history.length;
    this.saveVfs();
    try { await this.syncShared(true); } catch {}
    const tokens = this.tokenize(source);
    const redirectAt = tokens.findIndex(item => item === '>' || item === '>>');
    let redirectPath = '';
    let append = false;
    if (redirectAt >= 0) {
      append = tokens[redirectAt] === '>>';
      redirectPath = tokens[redirectAt + 1] || '';
      tokens.splice(redirectAt);
    }
    const commandName = tokens[0];
    if (commandName === 'nano') {
      return { entries: [], clear: false, run: { kind: 'nano', args: tokens.slice(1), cwd: this.cwdPath } };
    }
    const clears = commandName === 'clear' || commandName === 'reset';
    const entries: ConsoleEntry[] = [];
    try {
      let result = await this.executeCommand(tokens);
      if (redirectAt >= 0) {
        if (!redirectPath) throw new Error('syntax error: missing file name after redirection');
        await this.writeVirtualFile(this.resolvePath(redirectPath), result, append);
        result = '';
      }
      if (result === '__CLEAR__') return { entries: [], clear: true };
      if (result) entries.push(entry(commandName === 'hummingfetch' || commandName === 'neofetch' ? 'hummingfetch' : 'result', result));
    } catch (error) {
      entries.push(entry('error', error instanceof Error ? error.message : String(error)));
      return { entries, clear: false, error: true };
    }
    return { entries, clear: clears };
  }
}

export function createConsoleShell(api: ConsoleApi): ConsoleShell {
  return new ConsoleShell(api);
}
