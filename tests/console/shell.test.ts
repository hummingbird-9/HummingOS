import { describe, expect, it, vi } from 'vitest';
import { createConsoleShell, formatBootEntry, CONSOLE_VFS_KEY } from '../../src/desktop/apps/console/shell';
import type { ConsoleApi, ConsoleFile } from '../../src/desktop/apps/console/types';

function makeApi(overrides: Partial<ConsoleApi> = {}) {
  const saved: Record<string, unknown> = {};
  let files: ConsoleFile[] = [];
  let toast: string[] = [];
  let opened: string[] = [];
  let minimized = 0;
  let downloads: { name: string; content: unknown }[] = [];
  let serial = 0;
  const blobData = new Map<string, string>();
  const storage = {
    opfsAvailable: true,
    async readFile(id: string) {
      return blobData.get(id) ?? '';
    },
    async writeFile(entry: { id?: string; name: string; content: unknown; mime?: string; updated?: number }) {
      const id = entry.id || 'f' + (++serial);
      const text = String(entry.content ?? '');
      blobData.set(id, text);
      return { id, name: entry.name, size: text.length, updated: entry.updated ?? Date.now(), mime: entry.mime || 'text/plain' };
    },
    async createFile(name: string, content: string) {
      const id = 'f' + (++serial);
      blobData.set(id, content);
      return { id, name, content, mime: 'text/plain', size: content.length, updated: Date.now() };
    },
    async deleteFile(id: string) {
      blobData.delete(id);
    }
  };
  const api: ConsoleApi = {
    storage,
    getFiles: () => files,
    setFiles: (next) => { files = next; },
    apps: [
      { id: 'browser', name: 'Browser' },
      { id: 'files', name: 'Files' },
      { id: 'settings', name: 'Settings' }
    ],
    bootLog: [{ time: '10:00:00', level: 'info', message: 'Boot sequence entered', detail: 'mode=javascript-only' }],
    mode: 'javascript',
    openApp: (id) => { opened.push(id); },
    minimizeSelf: () => { minimized += 1; },
    showToast: (message) => { toast.push(message); },
    getTheme: () => 'light',
    read: (key, fallback) => (Object.prototype.hasOwnProperty.call(saved, key) ? JSON.parse(JSON.stringify(saved[key])) : fallback),
    write: (key, value) => { saved[key] = JSON.parse(JSON.stringify(value)); return true; },
    download: (name, content) => { downloads.push({ name, content }); },
    ...overrides
  };
  return {
    api,
    saved,
    blobData,
    get files() { return files; },
    get toast() { return toast; },
    get opened() { return opened; },
    get minimized() { return minimized; },
    get downloads() { return downloads; }
  };
}

describe('ConsoleShell', () => {
  it('starts in the home directory and lists base directories', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    expect(shell.promptPath()).toBe('~');
    expect((await shell.submit('pwd')).entries[0].text).toBe('/home/hummingbird');
    const ls = (await shell.submit('ls')).entries[0].text;
    expect(ls).toContain('Workspace/');
    expect(ls).toContain('Downloads/');
  });

  it('changes directory and handles cd back with -', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    await shell.submit('cd Workspace');
    expect(shell.promptPath()).toBe('~/Workspace');
    expect((await shell.submit('pwd')).entries[0].text).toBe('/home/hummingbird/Workspace');
    await shell.submit('cd -');
    expect((await shell.submit('pwd')).entries[0].text).toBe('/home/hummingbird');
    const missing = await shell.submit('cd /nowhere');
    expect(missing.entries[0].text).toBe('cd: /nowhere: No such file or directory');
  });

  it('creates directories and files in the virtual shell and redirection appends', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    await shell.submit('mkdir docs');
    await shell.submit('touch docs/note.txt');
    await shell.submit('echo hello > docs/note.txt');
    expect((await shell.submit('cat docs/note.txt')).entries[0].text).toBe('hello');
    await shell.submit('echo world >> docs/note.txt');
    expect((await shell.submit('cat docs/note.txt')).entries[0].text).toBe('helloworld');
    expect((await shell.submit('ls docs')).entries[0].text).toContain('note.txt');
    const saved = ctx.saved[CONSOLE_VFS_KEY] as { directories: string[]; files: Record<string, string>; history: string[] };
    expect(saved.directories).toContain('/home/hummingbird/docs');
    expect(saved.files['/home/hummingbird/docs/note.txt']).toBe('helloworld');
    expect(saved.history).toContain('cat docs/note.txt');
  });

  it('mkdir -p creates parents and rm removes files and directories', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    const failed = await shell.submit('mkdir a/b');
    expect(failed.error).toBe(true);
    expect(failed.entries[0].text).toContain('No such file or directory');
    await shell.submit('mkdir -p a/b');
    await shell.submit('echo data > a/b/file.txt');
    expect((await shell.submit('ls a/b')).entries[0].text).toContain('file.txt');
    const rmDir = await shell.submit('rm a/b');
    expect(rmDir.error).toBe(true);
    expect(rmDir.entries[0].text).toContain('Is a directory');
    await shell.submit('rm -r a/b');
    await shell.submit('rm a');
    expect((await shell.submit('ls a')).error).toBe(true);
  });

  it('copies and moves files', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    await shell.submit('echo one > one.txt');
    await shell.submit('cp one.txt two.txt');
    expect((await shell.submit('cat two.txt')).entries[0].text).toBe('one');
    await shell.submit('mv two.txt three.txt');
    expect((await shell.submit('cat three.txt')).entries[0].text).toBe('one');
    expect((await shell.submit('cat two.txt')).error).toBe(true);
  });

  it('protects root, home and /home from removal', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    for (const path of ['/', '/home', '/home/hummingbird']) {
      const result = await shell.submit('rm -r ' + path);
      expect(result.error).toBe(true);
      expect(result.entries[0].text).toContain('refusing to remove protected directory');
    }
  });

  it('maps ~/Workspace files to the desktop workspace and storage', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    await shell.submit('cd Workspace');
    await shell.submit('echo workspace data > notes.txt');
    expect(ctx.files).toHaveLength(1);
    expect(ctx.files[0].name).toBe('notes.txt');
    expect(ctx.files[0].content).toBe('workspace data');
    expect(ctx.blobData.get(ctx.files[0].id)).toBe('workspace data');
    expect((await shell.submit('cat notes.txt')).entries[0].text).toBe('workspace data');
    expect((await shell.submit('ls')).entries[0].text).toContain('notes.txt');
    expect((await shell.submit('files')).entries[0].text).toBe('notes.txt');
    await shell.submit('rm notes.txt');
    expect(ctx.files).toHaveLength(0);
    expect((await shell.submit('files')).entries[0].text).toBe('No workspace files.');
  });

  it('handles head, tail, wc, grep and find', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    await shell.submit('mkdir work');
    await shell.submit('printf line1\\nline2\\nline3 > work/many.txt');
    expect((await shell.submit('cat work/many.txt')).entries[0].text).toBe('line1\nline2\nline3');
    expect((await shell.submit('head work/many.txt')).entries[0].text).toBe('line1\nline2\nline3');
    expect((await shell.submit('tail work/many.txt')).entries[0].text).toBe('line1\nline2\nline3');
    expect((await shell.submit('wc work/many.txt')).entries[0].text).toBe('3 lines  3 words  17 bytes  work/many.txt');
    expect((await shell.submit('grep line2 work/many.txt')).entries[0].text).toBe('line2');
    const found = (await shell.submit('find work -name many.txt')).entries[0].text;
    expect(found).toContain('/home/hummingbird/work/many.txt');
  });

  it('keeps shell history and supports up/down navigation', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    await shell.submit('whoami');
    await shell.submit('hostname');
    expect(shell.historyUp()).toBe('hostname');
    expect(shell.historyUp()).toBe('whoami');
    expect(shell.historyUp()).toBe('whoami');
    expect(shell.historyDown()).toBe('hostname');
    expect(shell.historyDown()).toBe('');
    const history = (await shell.submit('history')).entries[0].text;
    expect(history).toContain('   1  whoami');
    expect(history).toContain('   2  hostname');
  });

  it('completes a unique directory entry and lists ambiguous ones', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    await shell.submit('mkdir alpha');
    await shell.submit('touch zeta.txt');
    const done = shell.complete('cat ze', 6);
    expect(done.value).toBe('cat zeta.txt');
    expect(done.cursor).toBe(12);
    const dir = shell.complete('cd al', 5);
    expect(dir.value).toBe('cd alpha/');
    expect(dir.cursor).toBe(9);
    const ambiguous = shell.complete('cd ', 3);
    expect(ambiguous.printed).toBeDefined();
    expect(ambiguous.value).toBe('cd ');
  });

  it('prints help and system information', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    const help = (await shell.submit('help')).entries[0].text;
    expect(help).toContain('Navigation: cd [dir], pwd, ls [-la] [path], tree [path]');
    expect(help).toContain('Workspace files are stored in ~/Workspace');
    expect((await shell.submit('whoami')).entries[0].text).toBe('hummingbird');
    expect((await shell.submit('hostname')).entries[0].text).toBe('hummingos');
    expect((await shell.submit('uname')).entries[0].text).toBe('HummingOS');
    expect((await shell.submit('uname -a')).entries[0].text).toContain('JavaScript-userspace');
    const env = (await shell.submit('env')).entries[0].text;
    expect(env).toContain('HOME=/home/hummingbird');
    expect(env).toContain('PWD=/home/hummingbird');
    await shell.submit('export FOO=bar');
    expect((await shell.submit('env')).entries[0].text).toContain('FOO=bar');
    expect((await shell.submit('which cat')).entries[0].text).toBe('/usr/bin/cat');
    expect((await shell.submit('which nothing')).entries[0].text).toBe('nothing: not found');
    expect((await shell.submit('version')).entries[0].text).toBe('HummingOS JavaScript desktop');
  });

  it('renders hummingfetch with artwork, theme and application count', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    const result = await shell.submit('hummingfetch');
    expect(result.entries[0].kind).toBe('hummingfetch');
    const text = result.entries[0].text;
    expect(text).toContain('hummingbird@hummingos');
    expect(text).toContain('Theme: light');
    expect(text).toContain('Applications: 3 available');
    expect(text).toContain('Workspace: /home/hummingbird/Workspace');
  });

  it('lists apps, opens an app and reports unknown apps', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    const apps = (await shell.submit('apps')).entries[0].text;
    expect(apps).toBe('browser  Browser\nfiles  Files\nsettings  Settings');
    expect((await shell.submit('open files')).entries[0].text).toBe('Opening files');
    expect(ctx.opened).toEqual(['files']);
    expect((await shell.submit('open unknown')).entries[0].text).toBe('open: application not found: unknown');
  });

  it('minimizes the window on exit and reports stub commands honestly', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    expect((await shell.submit('exit')).entries[0].text).toBe('Leaving terminal.');
    expect(ctx.minimized).toBe(1);
    expect((await shell.submit('sudo ls')).entries[0].text).toContain('elevated host access is not available');
    expect((await shell.submit('git status')).entries[0].text).toBe('git: Git is not installed in this JavaScript shell');
    expect((await shell.submit('pacman -S vim')).entries[0].text).toContain('package management is not connected');
    expect((await shell.submit('ping example.com')).entries[0].text).toContain('raw ICMP sockets are unavailable');
    expect((await shell.submit('bogus')).entries[0].text).toBe("bogus: command not found. Type 'help' for available commands.");
  });

  it('returns clear results for clear, reset and empty input', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    expect((await shell.submit('   ')).empty).toBe(true);
    const cleared = await shell.submit('clear');
    expect(cleared.clear).toBe(true);
    expect(cleared.entries).toHaveLength(0);
    const reset = await shell.submit('reset');
    expect(reset.clear).toBe(true);
    expect((await shell.submit('echo ok')).entries[0].text).toBe('ok');
  });

  it('reports redirection syntax errors and quoted arguments', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    const bad = await shell.submit('echo hi >');
    expect(bad.error).toBe(true);
    expect(bad.entries[0].text).toBe('syntax error: missing file name after redirection');
    await shell.submit('echo "hello world" > greeting.txt');
    expect((await shell.submit('cat greeting.txt')).entries[0].text).toBe('hello world');
  });

  it('computes date, calendar, stat, file, df and uptime', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    expect((await shell.submit('date')).entries[0].text.length).toBeGreaterThan(10);
    expect((await shell.submit('cal')).entries[0].text).toContain('Su Mo Tu We Th Fr Sa');
    await shell.submit('echo abc > f.txt');
    const stat = (await shell.submit('stat f.txt')).entries[0].text;
    expect(stat).toContain('File: /home/hummingbird/f.txt');
    expect(stat).toContain('Size: 3 bytes');
    expect((await shell.submit('file f.txt')).entries[0].text).toBe('regular file: /home/hummingbird/f.txt');
    expect((await shell.submit('file nope')).entries[0].text).toBe("cannot open 'nope': No such file");
    const df = (await shell.submit('df')).entries[0].text;
    expect(df.length).toBeGreaterThan(0);
    expect((await shell.submit('uptime')).entries[0].text).toContain('up 0 hours');
  });

  it('expands $HOME and $USER tokens', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    expect(shell.tokenize('echo $HOME $USER')).toEqual(['echo', '/home/hummingbird', 'hummingbird']);
    await shell.submit('echo content > $HOME/test.txt');
    expect((await shell.submit('cat $HOME/test.txt')).entries[0].text).toBe('content');
  });

  it('formats boot log entries like the desktop console', () => {
    expect(formatBootEntry({ time: '10:00:00', level: 'info', message: 'Boot sequence entered', detail: 'mode=javascript-only' }))
      .toBe('[10:00:00] INFO Boot sequence entered  mode=javascript-only');
    expect(formatBootEntry({})).toBe('[] INFO ');
  });

  it('works without storage or navigator storage estimates', async () => {
    const ctx = makeApi({ storage: null });
    const shell = createConsoleShell(ctx.api);
    await shell.submit('cd Workspace');
    await shell.submit('echo plain > plain.txt');
    expect(ctx.files).toHaveLength(1);
    expect(ctx.files[0].name).toBe('plain.txt');
    expect((await shell.submit('cat plain.txt')).entries[0].text).toBe('plain');
    await shell.submit('rm plain.txt');
    expect(ctx.files).toHaveLength(0);
    const df = await shell.submit('df');
    expect(df.entries[0].text.length).toBeGreaterThan(0);
  });

  it('replays submitted source through submit without mutating the caller array', async () => {
    const ctx = makeApi();
    const shell = createConsoleShell(ctx.api);
    const result = await shell.submit('open files');
    expect(result.entries).toHaveLength(1);
    expect(ctx.opened).toEqual(['files']);
    const spy = vi.spyOn(ctx.api, 'read');
    createConsoleShell(ctx.api);
    expect(spy).toHaveBeenCalledWith(CONSOLE_VFS_KEY, { directories: [], files: {}, history: [] });
  });
});
