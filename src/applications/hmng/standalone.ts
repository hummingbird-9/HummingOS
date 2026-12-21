import { launchHmngApp, type LaunchedApp } from './runtime';
import type { HostBridge } from '../../sdk/host';

export interface StandaloneLaunchOptions {
  url?: string;
  bytes?: Uint8Array;
  container: HTMLElement | string;
  title?: string;
}

function resolveContainer(container: HTMLElement | string): HTMLElement {
  if (typeof container === 'string') {
    const found = document.querySelector(container);
    if (!found) throw new Error(`Standalone HummingOS runner: container "${container}" was not found.`);
    return found as HTMLElement;
  }
  return container;
}

function createStandaloneHost(appId: string, container: HTMLElement): HostBridge {
  const kvPrefix = `hmng.standalone.${appId}.kv.`;
  const fsPrefix = `hmng.standalone.${appId}.fs.`;
  const media = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  const theme = () => (media && media.matches ? 'night' : 'light');
  const readKeys = (): string[] => {
    const keys: string[] = [];
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (key && key.startsWith(kvPrefix)) keys.push(key.slice(kvPrefix.length));
    }
    return keys;
  };
  const toast = (title: string, body?: string) => {
    const element = document.createElement('div');
    element.setAttribute('role', 'status');
    element.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:2147483647;max-width:320px;padding:10px 14px;border-radius:8px;background:#1c1f26;color:#f2f3f5;font:13px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35)';
    element.textContent = body ? `${title} — ${body}` : title;
    document.body.appendChild(element);
    setTimeout(() => element.remove(), 3200);
  };
  return {
    app: { id: appId, name: appId, version: '0.0.0' },
    permissions: [],
    storage: {
      get(key) {
        try {
          const raw = localStorage.getItem(kvPrefix + key);
          return raw === null ? null : JSON.parse(raw);
        } catch {
          return null;
        }
      },
      set(key, value) {
        localStorage.setItem(kvPrefix + key, JSON.stringify(value === undefined ? null : value));
      },
      delete(key) {
        localStorage.removeItem(kvPrefix + key);
      },
      keys() {
        return readKeys();
      },
      clear() {
        for (const key of readKeys()) localStorage.removeItem(kvPrefix + key);
      }
    },
    files: {
      read(path) {
        const raw = localStorage.getItem(fsPrefix + path);
        if (raw === null) return null;
        if (raw.startsWith('b64:')) {
          const binary = atob(raw.slice(4));
          const bytes = new Uint8Array(binary.length);
          for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
          return bytes;
        }
        return new TextEncoder().encode(raw.slice(4));
      },
      write(path, data) {
        if (typeof data === 'string') {
          localStorage.setItem(fsPrefix + path, 'txt:' + data);
          return;
        }
        let binary = '';
        for (let index = 0; index < data.length; index++) binary += String.fromCharCode(data[index]);
        localStorage.setItem(fsPrefix + path, 'b64:' + btoa(binary));
      },
      list(prefix = '') {
        const entries: string[] = [];
        for (let index = 0; index < localStorage.length; index++) {
          const key = localStorage.key(index);
          if (key && key.startsWith(fsPrefix)) {
            const path = key.slice(fsPrefix.length);
            if (!prefix || path.startsWith(prefix)) entries.push(path);
          }
        }
        return entries.sort();
      },
      remove(path) {
        localStorage.removeItem(fsPrefix + path);
      }
    },
    notify: toast,
    download(name, blob) {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    },
    clipboard: {
      async readText() {
        if (!navigator.clipboard?.readText) throw new Error('Clipboard access is not available.');
        return navigator.clipboard.readText();
      },
      async writeText(text) {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is not available.');
        await navigator.clipboard.writeText(text);
      }
    },
    window: {
      setTitle(title) {
        document.title = title || 'HummingOS application';
      },
      minimize() {},
      maximize() {},
      restore() {},
      close() {
        container.style.display = 'none';
      },
      resize(width, height) {
        const frame = container.querySelector('iframe');
        if (frame) {
          frame.style.width = `${width}px`;
          frame.style.height = `${height}px`;
        }
      }
    },
    openApp(appId) {
      console.info(`[HummingOS standalone] Application requested to open "${appId}".`);
    },
    theme,
    onThemeChange(callback) {
      if (!media) return () => {};
      const listener = () => callback(theme());
      media.addEventListener('change', listener);
      return () => media.removeEventListener('change', listener);
    },
    async account() {
      return null;
    },
    messages: {
      send(target, payload) {
        console.info('[HummingOS standalone] App message', target, payload);
      },
      subscribe() {
        return () => {};
      }
    }
  };
}

function sharedModuleUrl(name: string): string | null {
  if (name === '@hummingos/react') {
    try {
      return new URL('assets/platform/react.js', document.baseURI).href;
    } catch {
      return null;
    }
  }
  return null;
}

export async function launchStandalone(options: StandaloneLaunchOptions): Promise<LaunchedApp> {
  const container = resolveContainer(options.container);
  let bytes = options.bytes;
  if (!bytes) {
    if (!options.url) throw new Error('Standalone HummingOS runner needs a URL or package bytes.');
    const response = await fetch(options.url);
    if (!response.ok) throw new Error(`Could not load ${options.url}: HTTP ${response.status}`);
    bytes = new Uint8Array(await response.arrayBuffer());
  }
  if (!container.style.minHeight && container.clientHeight < 60) container.style.minHeight = '420px';
  const host = createStandaloneHost('standalone', container);
  const launched = await launchHmngApp({
    packageBytes: bytes,
    container,
    host,
    permissions: undefined,
    title: options.title,
    sharedModules: name => sharedModuleUrl(name),
    dialogMessage: (title, text) => host.notify(title, text)
  });
  host.app = { id: launched.manifest.id, name: launched.manifest.name, version: launched.manifest.version };
  return launched;
}

declare global {
  interface Window {
    HummingOSStandalone?: {
      launch: (options: StandaloneLaunchOptions) => Promise<LaunchedApp>;
    };
  }
}

if (typeof window !== 'undefined') {
  window.HummingOSStandalone = { launch: launchStandalone };
}

export default { launch: launchStandalone };
