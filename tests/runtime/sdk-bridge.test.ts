// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { buildClientSdkSource } from '../../src/sdk/client-source';
import { createBridgeHost, isHostAllowed } from '../../src/sdk/bridge-host';
import type { HostBridge } from '../../src/sdk/host';
import type { Permission } from '../../src/applications/hmng/manifest';

function makeHost(calls: string[]): HostBridge {
  return {
    app: { id: 'com.example.sdk', name: 'SDK Test', version: '1.0.0' },
    permissions: [],
    storage: {
      get: vi.fn(async key => (key === 'alpha' ? 42 : undefined)),
      set: vi.fn(async (key, value) => {
        calls.push(`set:${key}:${String(value)}`);
      }),
      delete: vi.fn(),
      keys: vi.fn(async () => ['alpha']),
      clear: vi.fn()
    },
    files: {
      read: vi.fn(async () => new Uint8Array([1, 2, 3])),
      write: vi.fn(),
      list: vi.fn(async () => ['a.txt']),
      remove: vi.fn()
    },
    notify: vi.fn((title: string, body?: string) => {
      calls.push(`notify:${title}:${body || ''}`);
    }),
    download: vi.fn(),
    clipboard: {
      readText: vi.fn(async () => 'clip'),
      writeText: vi.fn(async () => {})
    },
    window: {
      setTitle: vi.fn((title: string) => calls.push(`title:${title}`)),
      minimize: vi.fn(),
      maximize: vi.fn(),
      restore: vi.fn(),
      close: vi.fn(),
      resize: vi.fn()
    },
    openApp: vi.fn(),
    theme: () => 'night',
    onThemeChange: () => () => {},
    account: async () => ({ displayName: 'Tester' }),
    messages: {
      send: vi.fn(),
      subscribe: () => () => {}
    }
  };
}

function makeFrameHost(permissions: Permission[], calls: string[] = []) {
  const iframe = document.createElement('iframe');
  document.body.appendChild(iframe);
  const host = makeHost(calls);
  const replies: Array<Record<string, unknown>> = [];
  iframe.contentWindow?.addEventListener('message', event => {
    const data = (event as MessageEvent).data as Record<string, unknown>;
    if (data && data.__hummingosReply) replies.push(data);
  });
  const bridge = createBridgeHost({
    iframe,
    token: 'test-token',
    app: host.app,
    host,
    permissions,
    extras: { wasmFeatures: () => ({ core: true, gc: true }) }
  });
  const send = (method: string, params: Record<string, unknown> = {}, id = 1) => {
    const event = new MessageEvent('message', { data: { __hummingos: true, token: 'test-token', id, method, params } });
    Object.defineProperty(event, 'source', { value: iframe.contentWindow });
    window.dispatchEvent(event);
  };
  const waitForReply = async (id = 1): Promise<Record<string, unknown>> => {
    for (let attempt = 0; attempt < 200; attempt++) {
      const found = replies.find(reply => reply.id === id);
      if (found) return found;
      await new Promise(resolve => setTimeout(resolve, 5));
    }
    throw new Error(`No reply for request ${id}`);
  };
  return { iframe, host, bridge, replies, send, waitForReply };
}

describe('client SDK source', () => {
  it('generates a frame client that defines window.hummingos and embeds only the allowed config', () => {
    const source = buildClientSdkSource({
      token: 'tok-123',
      app: { id: 'com.example.client', name: 'Client', version: '2.0.0' },
      permissions: ['storage', 'notifications'],
      theme: 'night',
      wasmFeatures: { core: true, gc: true }
    });
    expect(source).toContain('window.hummingos = Object.freeze(api)');
    expect(source).toContain('window.HummingOS = window.hummingos');
    expect(source).toContain('"token":"tok-123"');
    expect(source).toContain('"permissions":["storage","notifications"]');
    expect(source).toContain('hmngUrl');
    expect(source).not.toContain('__HUMMINGOS_CONFIG__');
    expect(source).not.toContain('</script');
    for (const method of ['storage.get', 'fs.readFile', 'downloads.save', 'clipboard.readText', 'network.fetch', 'account.get', 'permissions.request', 'wasm.features', 'window.setTitle']) {
      expect(source).toContain(method);
    }
    expect(() => new Function(source)).not.toThrow();
  });

  it('escapes angle brackets in the embedded config', () => {
    const source = buildClientSdkSource({ token: '</script><script>alert(1)</script>', app: { id: 'x', name: '</script>', version: '1.0.0' }, permissions: [] });
    expect(source).not.toContain('</script><script>');
    expect(source).toContain('\\u003c/script>');
  });
});

describe('bridge host permission enforcement', () => {
  it('denies undeclared permissions and reports a typed error', async () => {
    const calls: string[] = [];
    const { host, send, waitForReply, bridge, iframe } = makeFrameHost([], calls);
    send('notify', { title: 'Hi', body: 'Body' });
    const reply = await waitForReply(1);
    expect(reply.ok).toBe(false);
    expect((reply.error as Record<string, unknown>).code).toBe('HMNG_PERMISSION_DENIED');
    expect(host.notify).not.toHaveBeenCalled();
    bridge.dispose();
    iframe.remove();
  });

  it('allows granted permissions and own-window controls', async () => {
    const calls: string[] = [];
    const { host, send, waitForReply, bridge, iframe } = makeFrameHost(['notifications', 'storage'], calls);
    send('notify', { title: 'Hello', body: 'World' }, 1);
    expect((await waitForReply(1)).ok).toBe(true);
    expect(host.notify).toHaveBeenCalledWith('Hello', 'World');

    send('storage.get', { key: 'alpha' }, 2);
    const stored = await waitForReply(2);
    expect(stored).toEqual({ __hummingosReply: true, token: 'test-token', id: 2, ok: true, result: { value: 42 } });

    send('window.setTitle', { title: 'New title' }, 3);
    expect((await waitForReply(3)).ok).toBe(true);
    expect(calls).toContain('title:New title');

    send('downloads.save', { name: 'x.txt', data: 'hi' }, 4);
    const denied = await waitForReply(4);
    expect(denied.ok).toBe(false);
    expect((denied.error as Record<string, unknown>).code).toBe('HMNG_PERMISSION_DENIED');

    bridge.setPermissions(['storage']);
    send('notify', { title: 'Again' }, 5);
    const revoked = await waitForReply(5);
    expect(revoked.ok).toBe(false);
    bridge.dispose();
    iframe.remove();
  });

  it('ignores messages from other sources or with a bad token', async () => {
    const calls: string[] = [];
    const { host, waitForReply, bridge, iframe, replies } = makeFrameHost(['notifications'], calls);
    const foreign = new MessageEvent('message', { data: { __hummingos: true, token: 'test-token', id: 9, method: 'notify', params: { title: 'x' } } });
    Object.defineProperty(foreign, 'source', { value: window });
    window.dispatchEvent(foreign);
    const badToken = new MessageEvent('message', { data: { __hummingos: true, token: 'wrong', id: 10, method: 'notify', params: { title: 'x' } } });
    Object.defineProperty(badToken, 'source', { value: iframe.contentWindow });
    window.dispatchEvent(badToken);
    await new Promise(resolve => setTimeout(resolve, 30));
    expect(host.notify).not.toHaveBeenCalled();
    expect(replies.length).toBe(0);
    try {
      await waitForReply(9);
    } catch {
      // expected: no reply
    }
    bridge.dispose();
    iframe.remove();
  });

  it('checks host allowlists with exact and wildcard patterns', () => {
    expect(isHostAllowed('api.example.com', ['api.example.com'])).toBe(true);
    expect(isHostAllowed('cdn.example.com', ['*.example.com'])).toBe(true);
    expect(isHostAllowed('example.com', ['*.example.com'])).toBe(true);
    expect(isHostAllowed('evil-example.com', ['*.example.com'])).toBe(false);
    expect(isHostAllowed('example.com.evil.net', ['*.example.com'])).toBe(false);
  });

  it('returns window features and permission request results', async () => {
    const calls: string[] = [];
    const { send, waitForReply, bridge, iframe } = makeFrameHost([], calls);
    send('wasm.features', {}, 1);
    expect((await waitForReply(1)).result).toEqual({ features: { core: true, gc: true } });
    send('permissions.request', { permission: 'network' }, 2);
    expect((await waitForReply(2)).result).toMatchObject({ granted: false });
    send('unknown.method', {}, 3);
    expect(((await waitForReply(3)).error as Record<string, unknown>).code).toBe('HMNG_BAD_REQUEST');
    bridge.dispose();
    iframe.remove();
  });
});
