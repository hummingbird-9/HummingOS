<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import type { DesktopController, WindowRecord } from '../controller.svelte';
  import { registerBrowser, unregisterBrowser, type BrowserCommands } from '../browser-bus';

  let { controller, win }: { controller: DesktopController; win: WindowRecord } = $props();

  let frame: HTMLIFrameElement;
  const HUMINGWEB_VERSION = 'hummingweb-theme-20261222-45';

  function call(name: string, ...args: unknown[]): boolean {
    try {
      const target = frame?.contentWindow as unknown as Record<string, unknown> | null;
      if (target && typeof target[name] === 'function') {
        (target[name] as (...values: unknown[]) => unknown)(...args);
        return true;
      }
    } catch {}
    try {
      frame?.contentWindow?.postMessage({ type: 'hummingos-browser-command', action: name, detail: args[0] }, location.origin);
    } catch {}
    return false;
  }

  const commands: BrowserCommands = {
    newTab: () => call('HummingWebOpenTab', ''),
    reopenTab: () => call('HummingWebReopenClosedTab'),
    closeTab: () => call('HummingWebCloseActiveTab'),
    focusAddress: () => call('HummingWebFocusAddress'),
    bookmark: () => call('HummingWebBookmark'),
    history: () => call('HummingWebHistory'),
    back: () => call('HummingWebGoBack'),
    forward: () => call('HummingWebGoForward'),
    reload: () => call('HummingWebReload'),
    cycle: delta => call('HummingWebCycleTab', delta)
  };

  function postTheme(): void {
    try {
      const target = frame?.contentWindow as unknown as { postMessage?: (message: unknown, targetOrigin: string) => void } | null;
      target?.postMessage?.({ type: 'hummingos-theme', theme: controller.prefs.theme }, location.origin);
    } catch {}
  }

  function onMessage(event: MessageEvent): void {
    if (event.source !== frame?.contentWindow) return;
    const data = event.data as { type?: string } | null;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'humming-extension-log') console.debug('[HummingWeb extension]', data);
    if (data.type === 'hummingos-theme-request') postTheme();
    if (data.type === 'hummingos-browser-focus') controller.focusWindow(win.id);
    if (data.type === 'hummingos-browser-close-window') controller.closeWindow(win.id);
  }

  $effect(() => {
    void controller.prefs.theme;
    postTheme();
  });

  onMount(() => {
    registerBrowser(win.id, commands);
    window.addEventListener('message', onMessage);
  });

  onDestroy(() => {
    unregisterBrowser(win.id);
    window.removeEventListener('message', onMessage);
    try {
      if (frame) frame.src = 'about:blank';
    } catch {}
  });
</script>

<iframe
  bind:this={frame}
  class="hummingweb-app-frame"
  title="HummingWeb Browser"
  src={`./assets/apps/HummingWeb/index.html?v=${HUMINGWEB_VERSION}`}
  loading="eager"
  allow="fullscreen; autoplay; clipboard-read; clipboard-write"
  onload={postTheme}
></iframe>
