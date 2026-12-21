// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { createHmng } from '../../src/applications/hmng/create';
import { launchHmngApp, launchHtmlApp } from '../../src/applications/hmng/runtime';
import { HmngError, isHmngError } from '../../src/applications/hmng/errors';
import type { HostBridge } from '../../src/sdk/host';
import type { Permission } from '../../src/applications/hmng/manifest';
import { selectRuntimeAdapter, runtimeAdapters } from '../../src/applications/runtimes';
import { loadWasmModule } from '../../src/applications/runtimes/wasm';

function fakeHost(permissions: Permission[] = []): HostBridge {
  return {
    app: { id: 'com.example.host', name: 'Host', version: '1.0.0' },
    permissions,
    storage: {
      get: async () => null,
      set: async () => {},
      delete: async () => {},
      keys: async () => [],
      clear: async () => {}
    },
    files: {
      read: async () => null,
      write: async () => {},
      list: async () => [],
      remove: async () => {}
    },
    notify: vi.fn(),
    download: vi.fn(),
    clipboard: { readText: async () => '', writeText: async () => {} },
    window: { setTitle: vi.fn(), minimize: vi.fn(), maximize: vi.fn(), restore: vi.fn(), close: vi.fn(), resize: vi.fn() },
    openApp: vi.fn(),
    theme: () => 'light',
    onThemeChange: () => () => {},
    account: async () => null,
    messages: { send: vi.fn(), subscribe: () => () => {} }
  };
}

function container(): HTMLElement {
  const element = document.createElement('div');
  document.body.appendChild(element);
  return element;
}

async function samplePackage(extraFiles: Record<string, string> = {}, manifest: Record<string, unknown> = {}) {
  return createHmng({
    manifest: {
      id: 'com.example.launch',
      name: 'Launch Test',
      version: '1.0.0',
      permissions: ['storage', 'notifications', 'network'],
      ...manifest
    },
    files: {
      'app/index.html':
        '<!doctype html><html><head><meta http-equiv="Content-Security-Policy" content="default-src *"><link rel="stylesheet" href="./style.css"><link rel="icon" href="icon.svg"></head><body><img src="./logo.svg" alt=""><script type="module" src="./main.js"></script><script>window.inlineRan = true;</script></body></html>',
      'app/style.css': '.logo{background:url("./logo.svg")}',
      'app/main.js': "import { answer } from './lib.js'; document.body.dataset.answer = String(answer);",
      'app/lib.js': 'export const answer = 42;',
      'app/logo.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
      'app/icon.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
      ...extraFiles
    }
  });
}

describe('HMNG runtime launch', () => {
  it('launches a packaged app in a sandboxed iframe with CSP, VFS, SDK and rewritten content', async () => {
    const created = await samplePackage();
    const mount = container();
    const launched = await launchHmngApp({
      packageBytes: created.bytes,
      container: mount,
      appId: 'com.example.launch',
      host: fakeHost(['storage', 'notifications', 'network']),
      permissions: ['storage']
    });
    expect(launched.manifest.id).toBe('com.example.launch');
    expect(launched.launchTimeMs).toBeGreaterThanOrEqual(0);
    expect(launched.features.core).toBe(true);
    expect(mount.contains(launched.iframe)).toBe(true);
    const iframe = launched.iframe;
    expect(iframe.getAttribute('sandbox')).toBe('allow-scripts allow-forms allow-modals allow-popups allow-downloads');
    expect(iframe.getAttribute('sandbox')).not.toContain('allow-same-origin');
    const srcdoc = iframe.getAttribute('srcdoc') || iframe.srcdoc;
    expect(srcdoc).toContain('Content-Security-Policy');
    expect(srcdoc).toContain("default-src 'none'");
    expect(srcdoc).toContain("connect-src blob: data:");
    expect(srcdoc).not.toContain('default-src *');
    expect(srcdoc).not.toContain('<base');
    expect(srcdoc).toContain('id="hmng-vfs"');
    expect(srcdoc).toContain('data-hmng="bootstrap"');
    expect(srcdoc).toContain('data-hmng="sdk"');
    expect(srcdoc).toContain('window.hummingos = Object.freeze(api)');
    expect(srcdoc).toContain('"permissions":["storage"]');
    expect(srcdoc).toContain('<style data-hmng-href="./style.css">');
    expect(srcdoc).toContain('data:image/svg+xml;base64,');
    expect(srcdoc).toContain('type="module"');
    expect(srcdoc).toContain("import { answer } from 'hmng:/app/lib.js'");
    expect(srcdoc).not.toContain('src="./main.js"');
    expect(srcdoc).toContain('window.inlineRan = true');
    expect(srcdoc).not.toContain('script-src https://evil');
    expect(iframe.srcdoc.length).toBeGreaterThan(500);

    launched.setPermissions(['storage', 'notifications']);
    launched.sendEvent('ping', { ok: true });
    launched.dispose();
    expect(mount.contains(iframe)).toBe(false);
    expect(mount.children.length).toBe(0);
    mount.remove();
  });

  it('uses a dedicated browser page when the entry is a module', async () => {
    const created = await createHmng({
      manifest: { id: 'com.example.mod', name: 'Module App', version: '1.0.0', entry: { module: 'app/boot.js' } },
      files: { 'app/boot.js': 'document.getElementById("hmng-root").textContent = "booted";' }
    });
    const mount = container();
    const launched = await launchHmngApp({ packageBytes: created.bytes, container: mount, host: fakeHost() });
    const srcdoc = launched.iframe.srcdoc;
    expect(srcdoc).toContain('id="hmng-root"');
    expect(srcdoc).toContain('import \'hmng:/app/boot.js\'');
    launched.dispose();
    mount.remove();
  });

  it('maps shared modules from manifest imports and rejects missing ones', async () => {
    const created = await createHmng({
      manifest: { id: 'com.example.shared', name: 'Shared', version: '1.0.0', imports: { react: '@hummingos/react' }, permissions: [] },
      files: {
        'app/index.html': '<!doctype html><div id="root"></div><script type="module" src="main.js"></script>',
        'app/main.js': "import React from 'react'; console.log(React);"
      }
    });
    const mount = container();
    await expect(
      launchHmngApp({ packageBytes: created.bytes, container: mount, host: fakeHost() })
    ).rejects.toMatchObject({ code: 'HMNG_UNSUPPORTED_RUNTIME' });
    expect(mount.children.length).toBe(0);
    const launched = await launchHmngApp({
      packageBytes: created.bytes,
      container: mount,
      host: fakeHost(),
      sharedModules: { '@hummingos/react': 'https://example.test/assets/platform/react.js' }
    });
    expect(launched.iframe.srcdoc).toContain('https://example.test/assets/platform/react.js');
    expect(launched.iframe.srcdoc).toContain('"react":"https://example.test/assets/platform/react.js"');
    launched.dispose();
    mount.remove();
  });

  it('grants network access only when the permission is enabled', async () => {
    const created = await samplePackage({ 'app/x.txt': 'x' });
    const mount = container();
    const limited = await launchHmngApp({ packageBytes: created.bytes, container: mount, host: fakeHost(), permissions: [] });
    const limitedDoc = limited.iframe.srcdoc;
    expect(limitedDoc).toContain('connect-src blob: data:;');
    expect(limitedDoc).not.toContain('connect-src blob: data: https:');
    limited.dispose();
    const full = await launchHmngApp({ packageBytes: created.bytes, container: mount, host: fakeHost(), permissions: ['network'] });
    const fullDoc = full.iframe.srcdoc;
    expect(fullDoc).toContain('connect-src blob: data: https: http:');
    full.dispose();
    mount.remove();
  });

  it('rejects corrupted packages and bad requests with HmngError', async () => {
    const created = await samplePackage();
    const bytes = created.bytes.slice();
    bytes[bytes.length - 30] ^= 0xff;
    const mount = container();
    try {
      await launchHmngApp({ packageBytes: bytes, container: mount, host: fakeHost() });
      throw new Error('expected failure');
    } catch (error) {
      expect(isHmngError(error)).toBe(true);
      expect((error as HmngError).code).toMatch(/^HMNG_/);
    }
    expect(mount.children.length).toBe(0);
    await expect(launchHmngApp({ packageBytes: new Uint8Array(10), container: mount, host: fakeHost() })).rejects.toMatchObject({ name: 'HmngError' });
    mount.remove();
  });

  it('launches standalone HTML applications through the same sandbox', async () => {
    const mount = container();
    const launched = await launchHtmlApp({
      html: '<!doctype html><html><head><style>body{color:red}</style></head><body><h1>Standalone</h1><button id="b">Go</button></body></html>',
      container: mount,
      appId: 'custom-demo',
      title: 'Custom Demo',
      host: fakeHost(),
      permissions: []
    });
    expect(launched.iframe.srcdoc).toContain('<h1>Standalone</h1>');
    expect(launched.iframe.srcdoc).toContain('window.hummingos = Object.freeze(api)');
    expect(launched.iframe.getAttribute('sandbox')).not.toContain('allow-same-origin');
    expect(launched.manifest.id).toBe('custom-demo');
    launched.dispose();
    expect(mount.children.length).toBe(0);
    mount.remove();
  });

  it('serves package files through the VFS payload, including wasm modules', async () => {
    const wasmBytes = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00]);
    const created = await createHmng({
      manifest: { id: 'com.example.wasm', name: 'Wasm App', version: '1.0.0', permissions: [] },
      files: {
        'app/index.html': '<!doctype html><script type="module" src="main.js"></script>',
        'app/main.js': 'const bytes = await fetch("hmng:/app/engine.wasm").then(r => r.arrayBuffer()); const { instance } = await WebAssembly.instantiate(bytes); console.log(instance);',
        'app/engine.wasm': wasmBytes
      }
    });
    expect(created.moduleIndex.modules.some(module => module.type === 'wasm' && module.path === 'app/engine.wasm')).toBe(true);
    const mount = container();
    const launched = await launchHmngApp({ packageBytes: created.bytes, container: mount, host: fakeHost() });
    expect(launched.iframe.srcdoc).toContain('"app/engine.wasm":{"encoding":"base64","data":"AGFzbQEAAAA=","mime":"application/wasm"}');
    launched.dispose();
    mount.remove();
    const instantiated = await loadWasmModule(wasmBytes);
    expect(instantiated.instance).toBeTruthy();
  });
});

describe('runtime adapter registry', () => {
  it('selects adapters by application runtime and metadata', () => {
    expect(runtimeAdapters.length).toBeGreaterThanOrEqual(6);
    expect(selectRuntimeAdapter({ id: 'a', runtime: 'hmng' }).id).toBe('hmng');
    expect(selectRuntimeAdapter({ id: 'a', runtime: 'react' }).id).toBe('react');
    expect(selectRuntimeAdapter({ id: 'a', runtime: 'svelte' }).id).toBe('svelte');
    expect(selectRuntimeAdapter({ id: 'a', runtime: 'webcomponents' }).id).toBe('webcomponents');
    expect(selectRuntimeAdapter({ id: 'a', runtime: 'wasm', packageBytes: new Uint8Array([0]) }).id).toBe('hmng');
    expect(selectRuntimeAdapter({ id: 'a', runtime: 'html', html: '<h1>x</h1>' }).id).toBe('html');
    expect(selectRuntimeAdapter({ id: 'a', runtime: 'builtin' }).id).toBe('html');
  });
});
