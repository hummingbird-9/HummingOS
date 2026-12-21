<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import type { DesktopController, WindowRecord } from '../controller.svelte';
  import type { AppRecord } from '../../applications/registry/types';
  import type { StudioAppInfo, StudioFileRecord, StudioHost, StudioInstallResult, StudioPreview, StudioSaveRequest } from '../../app-studio/host';
  import { launchHmngApp, type LaunchedApp } from '../../applications/hmng/runtime';
  import { injectPreviewTheme, themeBackground, themeMode } from '../../applications/hmng/theme';
  import type { HostBridge } from '../../sdk/host';
  import { parseHmng } from '../../applications/hmng/archive';
  import { loadPlatformModule } from '../platform-loader';

  let { controller, win }: { controller: DesktopController; win: WindowRecord } = $props();

  let container: HTMLDivElement;
  let loading = $state(true);
  let error = $state('');
  let instance: { destroy(): void } | null = null;
  let disposed = false;
  const previewDisposers = new Set<() => void>();

  const BUILTIN_FOLDERS: Record<string, string> = {
    browser: 'HummingWeb',
    files: 'Files',
    calculator: 'Calculator',
    console: 'Console',
    settings: 'Settings',
    about: 'About',
    appstudio: 'Studio'
  };

  function toInfo(app: AppRecord): StudioAppInfo {
    return {
      id: app.id,
      name: app.name,
      description: app.description,
      category: app.category,
      icon: app.icon || app.iconFallback || '',
      version: app.version,
      source: app.source === 'builtin' ? 'builtin' : app.source,
      runtime: app.runtime,
      editable: app.runtime === 'html'
    };
  }

  function fileKind(name: string): 'text' | 'image' | 'binary' {
    if (/\.(png|jpe?g|webp|gif|ico|svg)$/i.test(name)) return 'image';
    if (/\.(wasm|woff2?|ttf|mp3|mp4|wav|ogg)$/i.test(name)) return 'binary';
    return 'text';
  }

  function decodeText(bytes: Uint8Array): string {
    return new TextDecoder().decode(bytes);
  }

  function previewHost(appId: string, title: string): HostBridge {
    const kv = new Map<string, unknown>();
    const files = new Map<string, Uint8Array>();
    return {
      app: { id: appId, name: title, version: 'preview' },
      permissions: [],
      storage: {
        get: key => kv.has(key) ? kv.get(key) : null,
        set: (key, value) => { kv.set(key, value); },
        delete: key => { kv.delete(key); },
        keys: () => Array.from(kv.keys()),
        clear: () => { kv.clear(); }
      },
      files: {
        read: path => files.get(path) || null,
        write: (path, data) => { files.set(path, typeof data === 'string' ? new TextEncoder().encode(data) : data); },
        list: prefix => Array.from(files.keys()).filter(path => !prefix || path.startsWith(prefix)),
        remove: path => { files.delete(path); }
      },
      notify: (heading, body) => controller.notify(heading, body),
      download: (name, blob) => controller.downloadBlob(name, blob),
      clipboard: {
        readText: async () => navigator.clipboard?.readText ? navigator.clipboard.readText() : '',
        writeText: async text => { if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(String(text)); }
      },
      window: { setTitle: () => {}, minimize: () => {}, maximize: () => {}, restore: () => {}, close: () => {}, resize: () => {} },
      openApp: id => controller.openApp(id),
      theme: () => controller.prefs.theme,
      onThemeChange: callback => controller.onThemeChange(callback),
      account: async () => null,
      messages: { send: () => {}, subscribe: () => () => {} }
    };
  }

  function createPreview(target: HTMLElement): StudioPreview {
    let htmlFrame: HTMLIFrameElement | null = null;
    let launched: LaunchedApp | null = null;
    let themeOff: (() => void) | null = null;
    let disposedPreview = false;
    const clear = () => {
      if (htmlFrame) { htmlFrame.remove(); htmlFrame = null; }
      if (themeOff) { try { themeOff(); } catch {} themeOff = null; }
      if (launched) { try { launched.dispose(); } catch {} launched = null; }
      target.replaceChildren();
    };
    const preview: StudioPreview = {
      showHtml(html: string) {
        if (disposedPreview) return;
        clear();
        const mode = themeMode(controller.prefs.theme);
        htmlFrame = document.createElement('iframe');
        htmlFrame.className = 'aw-preview-frame';
        htmlFrame.title = 'App preview';
        htmlFrame.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals allow-popups');
        htmlFrame.style.cssText = `display:block;width:100%;height:100%;border:0;background:${themeBackground(mode)};color-scheme:${mode}`;
        const syncTheme = (theme: string) => {
          const next = themeMode(theme);
          if (!htmlFrame) return;
          htmlFrame.style.background = themeBackground(next);
          htmlFrame.style.colorScheme = next;
          try { htmlFrame.contentWindow?.postMessage({ __hummingosTheme: true, theme: next }, '*'); } catch {}
        };
        htmlFrame.srcdoc = injectPreviewTheme(html, mode);
        htmlFrame.addEventListener('load', () => syncTheme(controller.prefs.theme));
        themeOff = controller.onThemeChange(syncTheme);
        target.append(htmlFrame);
      },
      async showHmng(bytes: Uint8Array) {
        if (disposedPreview) return;
        clear();
        try {
          const parsed = await parseHmng(bytes);
          if (disposedPreview) return;
          const host = previewHost(parsed.manifest.id, parsed.manifest.name);
          host.permissions = parsed.manifest.permissions.slice();
          launched = await launchHmngApp({
            packageBytes: bytes,
            container: target,
            appId: parsed.manifest.id,
            title: parsed.manifest.name,
            permissions: parsed.manifest.permissions.slice(),
            host,
            sharedModules: controller.resolveSharedModule,
            dialogMessage: (heading, text) => controller.notify(heading, text),
            onError: message => console.error('[HummingOS App Studio preview] ' + message)
          });
          if (disposedPreview) { launched.dispose(); launched = null; }
        } catch (caught) {
          throw caught instanceof Error ? caught : new Error(String(caught));
        }
      },
      dispose() {
        disposedPreview = true;
        clear();
        previewDisposers.delete(disposeSelf);
      }
    };
    const disposeSelf = () => preview.dispose();
    previewDisposers.add(disposeSelf);
    return preview;
  }

  const host: StudioHost = {
    listApps: () => controller.apps.map(toInfo),
    async readAppFiles(appId: string): Promise<{ info: StudioAppInfo; files: StudioFileRecord[] } | null> {
      const app = controller.appFor(appId);
      if (!app) return null;
      const info = toInfo(app);
      try {
        if (app.runtime === 'html') {
          const files: StudioFileRecord[] = [];
          for (const [name, content] of Object.entries(app.files || {})) {
            if (typeof content === 'string') files.push({ name, kind: fileKind(name), content });
          }
          if (!files.length && typeof app.html === 'string') files.push({ name: 'index.html', kind: 'text', content: app.html });
          return { info, files };
        }
        if (app.runtime === 'hmng' && controller.storage?.appReadPackage) {
          const blob = await controller.storage.appReadPackage(app.id);
          if (blob) {
            const parsed = await parseHmng(new Uint8Array(await blob.arrayBuffer()));
            const files: StudioFileRecord[] = [];
            for (const [path, data] of Object.entries(parsed.files)) {
              const name = path.replace(/^app\//, '');
              const kind = fileKind(name);
              files.push(kind === 'text' ? { name, kind, content: decodeText(data) } : { name, kind });
            }
            return { info, files };
          }
        }
        const folder = BUILTIN_FOLDERS[app.id];
        if (folder) {
          const response = await fetch(`./assets/apps/${folder}/index.html?v=${encodeURIComponent(controller.version)}`, { cache: 'no-cache' });
          if (!response.ok) return { info, files: [] };
          const files: StudioFileRecord[] = [{ name: 'index.html', kind: 'text', content: await response.text() }];
          const icon = app.icon || app.iconFallback || '';
          if (icon && !/^data:/i.test(icon)) {
            const iconName = icon.split('/').slice(-2).join('/');
            files.push({ name: iconName, kind: 'image', url: icon });
          }
          return { info, files };
        }
        return { info, files: [] };
      } catch (caught) {
        console.warn('[HummingOS App Studio] Could not read app files', appId, caught);
        return { info, files: [] };
      }
    },
    async saveWebApp(request: StudioSaveRequest): Promise<StudioAppInfo> {
      const record = await controller.installer.installHtml({
        id: request.id,
        name: request.name,
        description: request.description,
        category: request.category,
        icon: request.icon,
        files: request.files
      }, { source: 'custom' });
      await controller.refreshApps();
      return toInfo(controller.appFor(record.id) || record);
    },
    async deleteApp(appId: string): Promise<void> {
      const app = controller.appFor(appId);
      if (!app || app.source === 'builtin') throw new Error('Built-in applications cannot be removed.');
      const open = controller.windows.find(item => item.appId === appId && item.id !== win.id);
      if (open) controller.closeWindow(open.id);
      await controller.installer.uninstall(appId);
      await controller.refreshApps();
    },
    openApp(appId: string): void {
      controller.openApp(appId);
    },
    async installHmng(bytes: Uint8Array, fileName: string): Promise<StudioInstallResult> {
      return controller.promptInstallHmng(bytes, fileName);
    },
    exportFile(name: string, bytes: Uint8Array, mime: string): void {
      controller.downloadBytes(name, bytes, mime);
    },
    createPreview,
    showToast(message: string): void {
      controller.showToast(message);
    }
  };

  onMount(async () => {
    try {
      const module = await loadPlatformModule('studio', controller.version);
      if (disposed) return;
      if (typeof module.mountAppStudio !== 'function') throw new Error('The App Studio module did not load correctly.');
      instance = module.mountAppStudio(container, host);
      loading = false;
    } catch (caught) {
      if (disposed) return;
      loading = false;
      error = caught instanceof Error ? caught.message : String(caught);
      console.error('[HummingOS] App Studio could not load', caught);
    }
  });

  onDestroy(() => {
    disposed = true;
    for (const dispose of Array.from(previewDisposers)) {
      try { dispose(); } catch {}
    }
    previewDisposers.clear();
    try { instance?.destroy(); } catch {}
    instance = null;
  });
</script>

<div class="studio-host-wrap">
  <div class="studio-host" bind:this={container}></div>
  {#if loading && !error}
    <div class="hmng-overlay" role="status">Loading App Studio…</div>
  {/if}
  {#if error}
    <div class="hmng-error" role="alert">
      <b>App Studio could not start</b>
      <p>{error}</p>
      <button type="button" onclick={() => controller.closeWindow(win.id)}>Close window</button>
    </div>
  {/if}
</div>
