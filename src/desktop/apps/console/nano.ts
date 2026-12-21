import type { ConsoleShell } from './shell';

interface NanoHooks {
  readByte(): Promise<number>;
  readPending(): number;
  write(fd: number, bytes: Uint8Array): void;
}

interface NanoModule {
  FS: {
    mkdirTree(path: string): void;
    chdir(path: string): void;
    writeFile(path: string, data: string | Uint8Array): void;
    readFile(path: string, options?: { encoding?: string }): string | Uint8Array;
    readdir(path: string): string[];
    stat(path: string): { mode: number };
    isDir(mode: number): boolean;
    unlink(path: string): void;
    rmdir(path: string): void;
  };
  TTY?: { default_tty_ops?: { ioctl_tiocgwinsz?: () => number[] } };
  callMain(args: string[]): unknown;
  _nano_send_winch?: () => void;
}

interface XtermTerminal {
  open(element: HTMLElement): void;
  focus(): void;
  write(data: string): void;
  paste(data: string): void;
  getSelection(): string;
  dispose(): void;
  loadAddon(addon: unknown): void;
  onData(callback: (data: string) => void): { dispose(): void };
  onResize(callback: (size: { cols: number; rows: number }) => void): { dispose(): void };
  resize(cols: number, rows: number): void;
  cols: number;
  rows: number;
}

interface FitAddonInstance {
  fit(): void;
  proposeDimensions?(): { cols: number; rows: number } | undefined;
}

declare global {
  interface Window {
    createNanoModule?: (options: Record<string, unknown>) => Promise<NanoModule>;
    Terminal?: new (options: Record<string, unknown>) => XtermTerminal;
    FitAddon?: { FitAddon?: new () => FitAddonInstance } | (new () => FitAddonInstance);
  }
}

export interface NanoExitInfo {
  exitCode: number;
  message: string;
  changed: string[];
}

export interface NanoSessionHandle {
  focus(): void;
  paste(text: string): void;
  getSelection(): string;
  kill(): void;
}

function assetUrl(path: string): string {
  return new URL(path, document.baseURI).href;
}

let terminalAssets: Promise<void> | null = null;
let nanoFactory: Promise<void> | null = null;

function loadScript(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(`script[data-humming-asset="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') { resolve(); return; }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Could not load ' + src)), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.dataset.hummingAsset = src;
    script.async = true;
    script.onload = () => { script.dataset.loaded = 'true'; resolve(); };
    script.onerror = () => reject(new Error('Could not load ' + src));
    document.head.append(script);
  });
}

function loadStyle(href: string): Promise<void> {
  return new Promise(resolve => {
    if (document.querySelector(`link[data-humming-asset="${href}"]`)) { resolve(); return; }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset.hummingAsset = href;
    link.onload = () => resolve();
    link.onerror = () => resolve();
    document.head.append(link);
  });
}

function loadTerminalAssets(): Promise<void> {
  if (!terminalAssets) {
    terminalAssets = (async () => {
      const css = loadStyle(assetUrl('./assets/xterm/xterm.css'));
      await loadScript(assetUrl('./assets/xterm/xterm.js'));
      await loadScript(assetUrl('./assets/xterm/addon-fit.js'));
      await css;
      if (!window.Terminal) throw new Error('The terminal emulator did not load.');
    })().catch(error => {
      terminalAssets = null;
      throw error;
    });
  }
  return terminalAssets;
}

function loadNanoFactory(): Promise<void> {
  if (!nanoFactory) {
    nanoFactory = loadScript(assetUrl('./assets/nano/nano.js')).then(() => {
      if (!window.createNanoModule) throw new Error('The GNU nano module did not load.');
    }).catch(error => {
      nanoFactory = null;
      throw error;
    });
  }
  return nanoFactory;
}

let activeHooks: NanoHooks | null = null;

async function createNanoInstance(): Promise<NanoModule> {
  await loadNanoFactory();
  return window.createNanoModule!({
    nanoHooks: {
      readByte: () => activeHooks ? activeHooks.readByte() : Promise.resolve(-1),
      readPending: () => activeHooks ? activeHooks.readPending() : -1,
      write: (fd: number, bytes: Uint8Array) => activeHooks?.write(fd, bytes)
    },
    locateFile: (file: string) => assetUrl('./assets/nano/' + file)
  });
}

export async function launchNano(options: {
  shell: ConsoleShell;
  args: string[];
  cwd: string;
  mount: HTMLElement;
  onExit: (info: NanoExitInfo) => void;
}): Promise<NanoSessionHandle> {
  const { shell, mount, onExit } = options;
  await Promise.all([loadTerminalAssets(), loadNanoFactory()]);
  const TerminalCtor = window.Terminal;
  if (!TerminalCtor) throw new Error('The terminal emulator did not load.');
  const fitGlobal = window.FitAddon;
  const FitCtor = typeof fitGlobal === 'function' ? fitGlobal : fitGlobal?.FitAddon;
  if (!FitCtor) throw new Error('The terminal fit add-on did not load.');

  const term = new TerminalCtor({
    allowProposedApi: true,
    cursorBlink: true,
    cursorStyle: 'block',
    fontFamily: '"DejaVu Sans Mono", "Cascadia Mono", Consolas, "Liberation Mono", monospace',
    fontSize: 14,
    lineHeight: 1.05,
    scrollback: 200,
    theme: {
      background: '#101418',
      foreground: '#d7dee6',
      cursor: '#f2f6fa',
      cursorAccent: '#101418',
      selectionBackground: '#36506b',
      black: '#1b2026',
      red: '#e06c75',
      green: '#98c379',
      yellow: '#e5c07b',
      blue: '#61afef',
      magenta: '#c678dd',
      cyan: '#56b6c2',
      white: '#d7dee6',
      brightBlack: '#5c6370',
      brightRed: '#ef7b84',
      brightGreen: '#b3d98c',
      brightYellow: '#f0d08c',
      brightBlue: '#7cc0f5',
      brightMagenta: '#d59be6',
      brightCyan: '#72cdd8',
      brightWhite: '#f0f4f8'
    }
  });
  const fitAddon = new FitCtor();
  term.loadAddon(fitAddon);
  term.open(mount);
  const fit = (): void => {
    try { fitAddon.fit(); } catch {}
  };
  fit();
  requestAnimationFrame(fit);

  const mod = await createNanoInstance();

  const baseline = await shell.nanoMirror();
  const syncRoots = shell.nanoSyncRoots();
  const directories = new Set(baseline.directories);
  try { mod.FS.mkdirTree('/home/hummingbird'); } catch {}
  for (const dir of baseline.directories) {
    try { mod.FS.mkdirTree(dir); } catch {}
  }
  for (const [path, content] of Object.entries(baseline.files)) {
    try {
      if (mod.FS.readFile(path, { encoding: 'utf8' }) !== content) mod.FS.writeFile(path, content);
    } catch {
      try { mod.FS.writeFile(path, content); } catch {}
    }
  }
  let cwd = options.cwd || '/home/hummingbird';
  try { mod.FS.chdir(cwd); } catch { cwd = '/home/hummingbird'; try { mod.FS.chdir(cwd); } catch {} }

  if (mod.TTY?.default_tty_ops) {
    mod.TTY.default_tty_ops.ioctl_tiocgwinsz = () => [term.rows, term.cols];
  }

  const queue: number[] = [];
  const waiters: Array<(value: number) => void> = [];
  let finished = false;
  let running = false;
  let enteredAlt = false;
  let exitTimer: ReturnType<typeof setTimeout> | null = null;
  let finishTimer: ReturnType<typeof setTimeout> | null = null;
  const decoder = new TextDecoder('utf-8');
  const inputEncoder = new TextEncoder();
  const dataDisposable = { dispose() {} } as { dispose(): void };
  const resizeDisposable = { dispose() {} } as { dispose(): void };
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => scheduleFit()) : null;
  let fitFrame = 0;

  function scheduleFit(): void {
    if (finished) return;
    if (fitFrame) cancelAnimationFrame(fitFrame);
    fitFrame = requestAnimationFrame(() => {
      fitFrame = 0;
      fit();
    });
  }

  function pushBytes(text: string): void {
    if (finished) return;
    for (const byte of inputEncoder.encode(text)) {
      if (waiters.length) {
        const resolve = waiters.shift()!;
        resolve(byte);
      } else {
        queue.push(byte);
      }
    }
  }

  function interruptRead(): void {
    if (waiters.length) {
      const resolve = waiters.shift()!;
      resolve(-2);
    }
  }

  const hooks: NanoHooks = {
    readByte() {
      if (queue.length) return Promise.resolve(queue.shift()!);
      if (finished) return Promise.resolve(-1);
      return new Promise<number>(resolve => waiters.push(resolve));
    },
    readPending() {
      return queue.length ? queue.shift()! : -1;
    },
    write(_fd, bytes) {
      const text = decoder.decode(bytes, { stream: true });
      if (!text) return;
      if (text.includes('\x1b[?1049h')) enteredAlt = true;
      term.write(text);
      if (enteredAlt && text.includes('\x1b[?1049l') && !exitTimer && !finished) {
        exitTimer = setTimeout(() => { void finish(0, ''); }, 60);
      }
    }
  };
  activeHooks = hooks;

  dataDisposable.dispose = term.onData((data: string) => pushBytes(data)).dispose;
  resizeDisposable.dispose = term.onResize(() => {
    if (!running || finished) return;
    try { mod._nano_send_winch?.(); } catch {}
    interruptRead();
  }).dispose;
  if (observer) observer.observe(mount);

  async function syncBack(): Promise<{ changed: string[]; removed: string[] }> {
    const changed: string[] = [];
    const removed: string[] = [];
    const seenDirs = new Set<string>();
    const seenFiles = new Map<string, string>();
    const walk = (dir: string): void => {
      let names: string[] = [];
      try { names = mod.FS.readdir(dir); } catch { return; }
      for (const name of names) {
        if (name === '.' || name === '..') continue;
        const full = dir === '/' ? '/' + name : dir + '/' + name;
        let stat: { mode: number };
        try { stat = mod.FS.stat(full); } catch { continue; }
        if (mod.FS.isDir(stat.mode)) {
          if (!seenDirs.has(full)) {
            seenDirs.add(full);
            walk(full);
          }
        } else {
          try {
            const data = mod.FS.readFile(full, { encoding: 'utf8' });
            if (typeof data === 'string') seenFiles.set(full, data);
          } catch {}
        }
      }
    };
    for (const root of syncRoots) {
      try { if (mod.FS.isDir(mod.FS.stat(root).mode)) walk(root); } catch {}
    }
    for (const dir of seenDirs) {
      if (directories.has(dir)) continue;
      if (dir === '/home/hummingbird' || dir === '/home/hummingbird/Workspace' || dir === '/tmp') continue;
      await shell.nanoMakeDir(dir);
    }
    for (const [path, content] of seenFiles) {
      if (path.endsWith('.swp') || /\/\.[^/]+\.swp$/.test(path)) continue;
      if (Object.prototype.hasOwnProperty.call(baseline.files, path) && baseline.files[path] === content) continue;
      try {
        await shell.nanoWrite(path, content);
        changed.push(path);
      } catch {}
    }
    for (const path of Object.keys(baseline.files)) {
      if (seenFiles.has(path)) continue;
      if (!syncRoots.some(root => path === root || path.startsWith(root + '/'))) continue;
      try {
        await shell.nanoDelete(path);
        removed.push(path);
      } catch {}
    }
    return { changed, removed };
  }

  async function finish(exitCode: number, message: string): Promise<void> {
    if (finished) return;
    finished = true;
    running = false;
    if (exitTimer) clearTimeout(exitTimer);
    if (finishTimer) clearTimeout(finishTimer);
    if (fitFrame) cancelAnimationFrame(fitFrame);
    observer?.disconnect();
    try { dataDisposable.dispose(); } catch {}
    try { resizeDisposable.dispose(); } catch {}
    for (const resolve of waiters.splice(0)) resolve(-1);
    if (activeHooks === hooks) activeHooks = null;
    let changed: string[] = [];
    try {
      const result = await syncBack();
      changed = [...result.changed, ...result.removed];
    } catch {}
    try { term.write('\r\n'); } catch {}
    await new Promise(resolve => setTimeout(resolve, 30));
    try { term.dispose(); } catch {}
    onExit({ exitCode, message, changed });
  }

  try {
    term.focus();
  } catch {}
  const resolvedArgs = shell.nanoResolveArgs(options.args);
  running = true;
  try {
    mod.callMain(resolvedArgs);
  } catch (error) {
    await finish(1, error instanceof Error ? error.message : String(error));
    return { focus() {}, paste() {}, getSelection() { return ''; }, kill() {} };
    }
  finishTimer = setTimeout(() => {
    if (finished || appearedBusy()) return;
    void finish(1, enteredAlt ? '' : 'GNU nano exited before the interface opened.');
  }, 1200);

  function appearedBusy(): boolean {
    if (enteredAlt) return true;
    return waiters.length > 0 || queue.length > 0;
  }

  return {
    focus() {
      try { term.focus(); } catch {}
    },
    paste(text: string) {
      try { term.paste(text); } catch { pushBytes(text); }
    },
    getSelection() {
      try { return term.getSelection(); } catch { return ''; }
    },
    kill() {
      if (finished) return;
      finished = true;
      running = false;
      for (const resolve of waiters.splice(0)) resolve(-1);
      if (activeHooks === hooks) activeHooks = null;
      observer?.disconnect();
      void syncBack().catch(() => {}).finally(() => {
        try { term.dispose(); } catch {}
      });
    }
  };
}
