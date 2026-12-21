import { HmngError, errorMessage, isHmngError } from '../applications/hmng/errors';
import type { Permission } from '../applications/hmng/manifest';
import { base64ToBytes, bytesToBase64 } from '../applications/hmng/util';
import type { HostBridge, HostBridgeApp } from './host';

export interface BridgeFetchResult {
  ok: boolean;
  status: number;
  statusText: string;
  url: string;
  headers: Array<[string, string]>;
  bytes: Uint8Array;
}

export interface BridgeHostExtras {
  wasmFeatures?: () => Promise<Record<string, unknown>> | Record<string, unknown>;
  fetch?: (url: string, init: { method: string; headers: Record<string, string>; body: string | null }) => Promise<BridgeFetchResult>;
  dialogMessage?: (title: string, text: string) => void | Promise<void>;
  allowedHosts?: string[];
  maxFetchBytes?: number;
}

export interface BridgeHostOptions {
  iframe: HTMLIFrameElement;
  token: string;
  app: HostBridgeApp;
  host: HostBridge;
  permissions: Permission[];
  extras?: BridgeHostExtras;
}

export interface BridgeHost {
  attach(iframe: HTMLIFrameElement, token: string): void;
  setPermissions(permissions: Permission[]): void;
  sendEvent(name: string, detail?: unknown): void;
  dispose(): void;
}

const DEFAULT_MAX_FETCH_BYTES = 32 * 1024 * 1024;

export function isHostAllowed(hostname: string, patterns: string[]): boolean {
  const host = String(hostname || '').toLowerCase();
  return patterns.some(raw => {
    const pattern = String(raw || '').toLowerCase().trim();
    if (!pattern) return false;
    if (pattern.startsWith('*.')) {
      const suffix = pattern.slice(1);
      const base = pattern.slice(2);
      return host.endsWith(suffix) || host === base;
    }
    return host === pattern;
  });
}

async function defaultFetch(url: string, init: { method: string; headers: Record<string, string>; body: string | null }): Promise<BridgeFetchResult> {
  const method = (init.method || 'GET').toUpperCase();
  const response = await fetch(url, {
    method,
    headers: init.headers,
    body: method === 'GET' || method === 'HEAD' ? undefined : init.body ?? undefined
  });
  const bytes = new Uint8Array(await response.arrayBuffer());
  const headers: Array<[string, string]> = [];
  response.headers.forEach((value, key) => headers.push([key, value]));
  return { ok: response.ok, status: response.status, statusText: response.statusText, url: response.url || url, headers, bytes };
}

export function createBridgeHost(options: BridgeHostOptions): BridgeHost {
  const { host } = options;
  const extras = options.extras || {};
  let iframeRef = options.iframe;
  let tokenRef = options.token;
  let permitted = new Set<string>(options.permissions || []);
  let disposed = false;

  const source = () => {
    try {
      return iframeRef.contentWindow;
    } catch {
      return null;
    }
  };

  const post = (message: Record<string, unknown>) => {
    if (disposed) return;
    const target = source();
    if (!target) return;
    try {
      target.postMessage(message, '*');
    } catch {
      // The frame is gone; the host will dispose this bridge.
    }
  };

  const sendEvent = (name: string, detail?: unknown) => {
    post({ __hummingosEvent: true, token: tokenRef, name, detail: detail === undefined ? null : detail });
  };

  const requirePermission = (permission: Permission) => {
    if (!permitted.has(permission)) {
      throw new HmngError('HMNG_PERMISSION_DENIED', `Permission "${permission}" is not granted to "${options.app.name}". Enable it in HummingOS application settings.`);
    }
  };

  const dispatch = async (method: string, params: Record<string, unknown>): Promise<unknown> => {
    switch (method) {
      case 'window.setTitle':
        host.window.setTitle(String(params.title ?? '').slice(0, 120));
        return true;
      case 'window.minimize':
        host.window.minimize();
        return true;
      case 'window.maximize':
        host.window.maximize();
        return true;
      case 'window.restore':
        host.window.restore();
        return true;
      case 'window.close':
        host.window.close();
        return true;
      case 'window.resize': {
        const width = Math.max(160, Math.min(8192, Math.round(Number(params.width) || 0)));
        const height = Math.max(160, Math.min(8192, Math.round(Number(params.height) || 0)));
        if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
          throw new HmngError('HMNG_BAD_REQUEST', 'Window size must be a positive number.');
        }
        host.window.resize(width, height);
        return true;
      }
      case 'notify':
        requirePermission('notifications');
        host.notify(String(params.title ?? '').slice(0, 120), params.body === undefined || params.body === null ? undefined : String(params.body).slice(0, 400));
        return true;
      case 'storage.get': {
        requirePermission('storage');
        const value = await host.storage.get(String(params.key ?? ''));
        return { value: value === undefined ? null : value };
      }
      case 'storage.set':
        requirePermission('storage');
        await host.storage.set(String(params.key ?? ''), params.value === undefined ? null : params.value);
        return true;
      case 'storage.delete':
        requirePermission('storage');
        await host.storage.delete(String(params.key ?? ''));
        return true;
      case 'storage.keys':
        requirePermission('storage');
        return { keys: await host.storage.keys() };
      case 'storage.clear':
        requirePermission('storage');
        await host.storage.clear();
        return true;
      case 'fs.readFile': {
        requirePermission('storage');
        const data = await host.files.read(String(params.path ?? ''));
        if (data === null || data === undefined) return { data: null };
        const bytes = data instanceof Uint8Array ? data : new Uint8Array(data as ArrayBufferLike);
        return { data: bytesToBase64(bytes) };
      }
      case 'fs.writeFile': {
        requirePermission('storage');
        const path = String(params.path ?? '');
        const raw = params.data === undefined || params.data === null ? '' : String(params.data);
        const content = params.encoding === 'base64' ? base64ToBytes(raw) : raw;
        await host.files.write(path, content);
        return true;
      }
      case 'fs.list':
        requirePermission('storage');
        return { entries: await host.files.list(params.prefix ? String(params.prefix) : undefined) };
      case 'fs.remove':
        requirePermission('storage');
        await host.files.remove(String(params.path ?? ''));
        return true;
      case 'downloads.save': {
        requirePermission('downloads');
        const raw = params.data === undefined || params.data === null ? '' : String(params.data);
        const bytes = params.encoding === 'base64' ? base64ToBytes(raw) : new TextEncoder().encode(raw);
        const blob = new Blob([bytes as unknown as BlobPart], { type: String(params.mime || 'application/octet-stream') });
        host.download(String(params.name || 'download').replace(/[\\/:*?"<>|]/g, '_'), blob);
        return true;
      }
      case 'clipboard.readText':
        requirePermission('clipboard.read');
        return { text: await host.clipboard.readText() };
      case 'clipboard.writeText':
        requirePermission('clipboard.write');
        await host.clipboard.writeText(String(params.text ?? ''));
        return true;
      case 'apps.open':
        requirePermission('apps');
        host.openApp(String(params.appId ?? ''));
        return true;
      case 'apps.send':
        requirePermission('apps');
        host.messages.send(String(params.targetAppId ?? ''), params.payload === undefined ? null : params.payload);
        return true;
      case 'account.get':
        requirePermission('account');
        return { account: await host.account() };
      case 'theme.get':
        return { theme: host.theme() };
      case 'permissions.request': {
        const permission = String(params.permission || '');
        const granted = permitted.has(permission);
        return granted
          ? { granted: true }
          : { granted: false, reason: 'Permissions are granted by the user when the application is installed. Enable this permission in HummingOS application settings.' };
      }
      case 'wasm.features':
        return { features: extras.wasmFeatures ? await extras.wasmFeatures() : { core: typeof WebAssembly !== 'undefined' } };
      case 'network.fetch': {
        requirePermission('network');
        let target: URL;
        try {
          target = new URL(String(params.url ?? ''));
        } catch {
          throw new HmngError('HMNG_BAD_REQUEST', 'Network requests need an absolute http or https URL.');
        }
        if (target.protocol !== 'http:' && target.protocol !== 'https:') {
          throw new HmngError('HMNG_PERMISSION_DENIED', `The "${target.protocol}" URL scheme is not allowed for network requests.`);
        }
        if (extras.allowedHosts && extras.allowedHosts.length && !isHostAllowed(target.hostname, extras.allowedHosts)) {
          throw new HmngError('HMNG_PERMISSION_DENIED', `"${target.hostname}" is not in the allowed host list of this application.`);
        }
        const headers: Record<string, string> = {};
        if (params.headers && typeof params.headers === 'object') {
          for (const [key, value] of Object.entries(params.headers as Record<string, unknown>)) headers[key] = String(value);
        }
        const init = {
          method: String(params.method || 'GET').toUpperCase(),
          headers,
          body: params.body === null || params.body === undefined ? null : String(params.body)
        };
        const result = extras.fetch ? await extras.fetch(target.href, init) : await defaultFetch(target.href, init);
        const maxBytes = extras.maxFetchBytes || DEFAULT_MAX_FETCH_BYTES;
        if (result.bytes.byteLength > maxBytes) {
          throw new HmngError('HMNG_BAD_REQUEST', 'The network response is too large for a sandboxed application.');
        }
        return {
          ok: result.ok,
          status: result.status,
          statusText: result.statusText,
          url: result.url,
          headers: result.headers,
          body: bytesToBase64(result.bytes)
        };
      }
      case 'dialog.message': {
        const title = String(params.title ?? '').slice(0, 120);
        const text = String(params.text ?? '').slice(0, 2000);
        if (extras.dialogMessage) await extras.dialogMessage(title, text);
        else host.notify(title || options.app.name, text);
        return { ok: true };
      }
      default:
        throw new HmngError('HMNG_BAD_REQUEST', `Unknown HummingOS SDK method: "${method}".`);
    }
  };

  const onMessage = (event: MessageEvent) => {
    if (disposed) return;
    const target = source();
    if (!target || event.source !== target) return;
    const data = event.data as Record<string, unknown> | null;
    if (!data || typeof data !== 'object' || data.__hummingos !== true) return;
    if (data.token !== tokenRef) return;
    const id = data.id;
    const method = String(data.method || '');
    const params = (data.params && typeof data.params === 'object' ? data.params : {}) as Record<string, unknown>;
    Promise.resolve()
      .then(() => dispatch(method, params))
      .then(
        result => post({ __hummingosReply: true, token: tokenRef, id, ok: true, result: result === undefined ? null : result }),
        error =>
          post({
            __hummingosReply: true,
            token: tokenRef,
            id,
            ok: false,
            error: { message: errorMessage(error), code: isHmngError(error) ? error.code : 'HMNG_ERROR' }
          })
      );
  };

  window.addEventListener('message', onMessage);

  const unsubscribers: Array<() => void> = [];
  try {
    if (typeof host.onThemeChange === 'function') {
      const off = host.onThemeChange(theme => sendEvent('theme', { theme }));
      if (typeof off === 'function') unsubscribers.push(off);
    }
  } catch {
    // Theme change subscription is optional.
  }
  try {
    if (host.messages && typeof host.messages.subscribe === 'function') {
      const off = host.messages.subscribe((from, payload) => sendEvent('app-message', { from, payload }));
      if (typeof off === 'function') unsubscribers.push(off);
    }
  } catch {
    // App message subscription is optional.
  }

  return {
    attach(nextIframe: HTMLIFrameElement, nextToken: string) {
      iframeRef = nextIframe;
      tokenRef = nextToken;
    },
    setPermissions(permissions: Permission[]) {
      permitted = new Set<string>(permissions || []);
      sendEvent('permissions', { permissions: Array.from(permitted) });
    },
    sendEvent,
    dispose() {
      if (disposed) return;
      disposed = true;
      window.removeEventListener('message', onMessage);
      for (const off of unsubscribers.splice(0)) {
        try {
          off();
        } catch {
          // Ignore cleanup errors from host callbacks.
        }
      }
    }
  };
}
