<script lang="ts">
  import type { DesktopController, WindowRecord } from '../controller.svelte';
  import type { AppRecord } from '../../applications/registry/types';
  import BrowserApp from '../apps/BrowserApp.svelte';
  import FilesApp from '../apps/FilesApp.svelte';
  import TextEditorApp from '../apps/TextEditorApp.svelte';
  import CalculatorApp from '../apps/CalculatorApp.svelte';
  import ConsoleApp from '../apps/console/ConsoleApp.svelte';
  import SettingsApp from '../apps/SettingsApp.svelte';
  import GamesApp from '../apps/GamesApp.svelte';
  import StudioApp from '../apps/StudioApp.svelte';
  import ExternalApp from './ExternalApp.svelte';
  import type { ConsoleApi } from '../apps/console/types';

  let { controller, win, app }: { controller: DesktopController; win: WindowRecord; app: AppRecord | undefined } = $props();

  let filesVersion = $state(0);
  $effect(() => {
    void controller.files.length;
    filesVersion += 1;
  });

  const NOTIFY_STORAGE_METHODS = new Set(['writeFile', 'createFile', 'importFile', 'deleteFile', 'vfsWriteBlob', 'vfsWriteText', 'vfsMakeDir', 'vfsDelete']);
  const wrappedStorage = (raw: NonNullable<ConsoleApi['storage']>): NonNullable<ConsoleApi['storage']> => new Proxy(raw, {
    get(target, property) {
      const value = (target as unknown as Record<string | symbol, unknown>)[property];
      if (typeof value !== 'function') return value;
      if (NOTIFY_STORAGE_METHODS.has(String(property))) {
        return async (...args: unknown[]) => {
          const result = await (value as (...items: unknown[]) => Promise<unknown>).apply(target, args);
          controller.systemFilesChanged();
          return result;
        };
      }
      return value.bind(target);
    }
  });

  const consoleApi: ConsoleApi = {
    storage: null,
    getFiles: () => controller.files.map(file => ({ id: file.id, name: file.name, mime: file.mime, size: file.size, updated: file.updated, content: file.content })),
    setFiles: files => { controller.files = files.map(file => ({ ...file })); controller.systemFilesChanged(); },
    get apps() { return controller.apps.map(item => ({ id: item.id, name: item.name })); },
    bootLog: controller.bootLog,
    mode: controller.mode,
    openApp: id => controller.openApp(id),
    minimizeSelf: () => controller.minimizeWindow(win.id),
    showToast: message => controller.showToast(message),
    getTheme: () => controller.prefs.theme,
    read: (key, fallback) => controller.readLocal(key, fallback),
    write: (key, value) => controller.writeLocal(key, value),
    download: (name, content) => controller.downloadBlob(name, new Blob([content as BlobPart], { type: 'text/plain;charset=utf-8' }))
  };

  $effect(() => {
    const storage = controller.storage as unknown as ConsoleApi['storage'];
    if (storage && typeof storage.readFile === 'function') consoleApi.storage = wrappedStorage(storage);
  });
</script>

{#if app?.runtime === 'builtin'}
  {#if app.component === 'browser'}
    <BrowserApp {controller} {win} />
  {:else if app.component === 'files'}
    <FilesApp {controller} {win} />
  {:else if app.component === 'editor'}
    <TextEditorApp {controller} {win} />
  {:else if app.component === 'calculator'}
    <CalculatorApp />
  {:else if app.component === 'console'}
    {#key win.id}
      <ConsoleApp api={consoleApi} />
    {/key}
  {:else if app.component === 'settings'}
    <SettingsApp {controller} />
  {:else if app.component === 'games'}
    <GamesApp {controller} {win} />
  {:else if app.component === 'studio'}
    <StudioApp {controller} {win} />
  {/if}
{:else if app}
  <ExternalApp {controller} {win} {app} />
{:else}
  <div class="os-app-missing">This application is not available.</div>
{/if}
