<script lang="ts">
  import { onMount } from 'svelte';
  import { setDesktopContext } from './context';
  import type { DesktopController, WindowRecord } from './controller.svelte';
  import { wallpaperImageCss, wallpaperInfo } from './controller.svelte';
  import { browserCommandsFor } from './browser-bus';
  import IslandTopBar from './components/IslandTopBar.svelte';
  import DesktopIcons from './components/DesktopIcons.svelte';
  import WindowFrame from './components/WindowFrame.svelte';
  import Launcher from './components/Launcher.svelte';
  import QuickPanel from './components/QuickPanel.svelte';
  import DatePanel from './components/DatePanel.svelte';
  import FlurryBackground from './components/FlurryBackground.svelte';
  import ContextMenu from './components/ContextMenu.svelte';
  import Taskbar from './components/Taskbar.svelte';
  import LockScreen from './components/LockScreen.svelte';
  import Overlays from './components/Overlays.svelte';
  import SignInDialog from './components/SignInDialog.svelte';

  let { controller }: { controller: DesktopController } = $props();
  setDesktopContext(controller);

  let root: HTMLElement;
  let workspace: HTMLDivElement;
  let taskbarRevealed = $state(false);
  let superKeyHandled = false;
  let browserWaitTimer: ReturnType<typeof setInterval> | null = null;

  const canonicalWallpaper = $derived(wallpaperInfo(controller.prefs.wallpaper).id);

  function closePanelsFromPointer(event: PointerEvent): void {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (controller.launcherOpen && !target.closest('#os-launcher') && !target.closest('.os-start-button')) controller.launcherOpen = false;
    if (controller.quickOpen && !target.closest('#os-quick') && !target.closest('.os-tray') && !target.closest('.os-island-topbar') && !target.closest('.os-top-button')) controller.quickOpen = false;
    if (controller.dateOpen && !target.closest('#os-date') && !target.closest('.os-tray') && !target.closest('.os-island-topbar')) controller.dateOpen = false;
    if (controller.contextMenu.open && !target.closest('#os-context')) controller.contextMenu.open = false;
  }

  function onWorkspaceContextMenu(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (!target) return;
    if (target.closest('.os-context-menu')) { event.preventDefault(); return; }
    if (target.closest('.os-window') || target.closest('.os-desktop-icon') || target.closest('.os-launcher') || target.closest('.os-quick-panel')) return;
    event.preventDefault();
    controller.closePanels();
    const area = workspace.getBoundingClientRect();
    const scale = controller.uiScale;
    controller.openContextMenu(Math.max(6, (event.clientX - area.left) / scale), Math.max(6, (event.clientY - area.top) / scale));
  }

  function onWindowBlur(): void {
    if (controller.lock.visible) return;
    setTimeout(() => {
      const active = document.activeElement as HTMLElement | null;
      const winEl = active?.closest?.('.os-window') as HTMLElement | null;
      const id = winEl?.dataset.window;
      if (id && controller.focusedId !== id) controller.focusWindow(id);
    }, 0);
  }

  function taskbarRevealZone(event: PointerEvent): boolean {
    const bar = root?.querySelector<HTMLElement>('.os-taskbar');
    const rect = bar?.getBoundingClientRect();
    const height = rect?.height || 48;
    const slack = 4;
    if (event.clientY < window.innerHeight - height - slack) return false;
    if (controller.prefs.taskbarMode === 'floating') {
      if (!rect) return false;
      return event.clientX >= rect.left - slack && event.clientX <= rect.right + slack;
    }
    return true;
  }

  function onPointerMove(event: PointerEvent): void {
    if (!controller.prefs.taskbarAutoHide) {
      if (taskbarRevealed) taskbarRevealed = false;
      return;
    }
    if (taskbarRevealZone(event)) taskbarRevealed = true;
    else if (!(event.target as HTMLElement | null)?.closest('.os-taskbar')) taskbarRevealed = false;
  }

  function hexToHue(value: string): number {
    const match = /^#([0-9a-f]{6})$/i.exec(String(value || ''));
    if (!match) return 140;
    const num = parseInt(match[1], 16);
    const r = ((num >> 16) & 255) / 255;
    const g = ((num >> 8) & 255) / 255;
    const b = (num & 255) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const delta = max - min;
    if (!delta) return 140;
    let hue = 0;
    if (max === r) hue = ((g - b) / delta) % 6;
    else if (max === g) hue = (b - r) / delta + 2;
    else hue = (r - g) / delta + 4;
    return Math.round((hue * 60 + 360) % 360);
  }

  function isReservedShortcut(event: KeyboardEvent): boolean {
    const key = String(event.key || '').toLowerCase();
    const modified = event.ctrlKey || event.metaKey;
    if (modified && ['t', 'w', 'n', 'l', 'r', 'd', 'h', 'tab', 'u', 'p', 'o', '+', '-', '0', '=', '_'].includes(key)) return true;
    if (modified && /^[1-9]$/.test(key)) return true;
    if (modified && event.shiftKey && ['i', 'j', 'c'].includes(key)) return true;
    if (event.key === 'F5' || event.key === 'F12') return true;
    if (event.altKey && ['ArrowLeft', 'ArrowRight', 'F4'].includes(event.key)) return true;
    return false;
  }

  function isHomeKey(event: KeyboardEvent): boolean {
    const key = String(event.key || '').toLowerCase();
    return ['meta', 'os', 'super', 'hyper'].includes(key) || ['MetaLeft', 'MetaRight', 'OSLeft', 'OSRight', 'Super_L', 'Super_R', 'Hyper_L', 'Hyper_R'].includes(event.code);
  }

  function isTerminalShortcut(event: KeyboardEvent): boolean {
    if (!event.ctrlKey || !event.altKey || event.metaKey) return false;
    return String(event.key || '').toLowerCase() === 't' || event.code === 'KeyT';
  }

  function openTerminalShortcut(): void {
    if (controller.lock.visible) return;
    controller.openApp('console');
  }

  const boundFrameDocs = new WeakMap<Window, Document>();
  let frameScanTimer: ReturnType<typeof setInterval> | null = null;

  function homeKeyDown(repeat: boolean): void {
    if (controller.lock.visible) {
      if (!repeat) superKeyHandled = true;
      return;
    }
    if (!repeat) {
      superKeyHandled = true;
      controller.toggleLauncher();
    }
  }

  function homeKeyUp(): void {
    if (controller.lock.visible) {
      superKeyHandled = false;
      return;
    }
    if (!superKeyHandled) controller.toggleLauncher();
    superKeyHandled = false;
  }

  function frameKeyDown(event: KeyboardEvent): void {
    if (isHomeKey(event)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      homeKeyDown(event.repeat);
      return;
    }
    if (isTerminalShortcut(event)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      openTerminalShortcut();
      return;
    }
    if (isReservedShortcut(event)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      shortcuts(event);
    }
  }

  function frameKeyUp(event: KeyboardEvent): void {
    if (!isHomeKey(event)) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    homeKeyUp();
  }

  function bindFrameKeys(win: Window): void {
    let doc: Document;
    try {
      doc = win.document;
    } catch {
      return;
    }
    if (!doc || boundFrameDocs.get(win) === doc) return;
    boundFrameDocs.set(win, doc);
    try {
      win.addEventListener('keydown', frameKeyDown, true);
      win.addEventListener('keyup', frameKeyUp, true);
    } catch {}
  }

  function scanFrames(doc: Document, depth = 0): void {
    if (depth > 6) return;
    let frames: HTMLIFrameElement[];
    try {
      frames = Array.from(doc.querySelectorAll('iframe'));
    } catch {
      return;
    }
    for (const iframe of frames) {
      let win: Window | null = null;
      try {
        win = iframe.contentWindow;
      } catch {}
      if (!win) continue;
      bindFrameKeys(win);
      try {
        const inner = win.document;
        if (inner) scanFrames(inner, depth + 1);
      } catch {}
    }
  }

  function onForeignHomeKey(event: Event): void {
    const detail = (event as CustomEvent<{ phase?: string; repeat?: boolean } | null>).detail;
    if (!detail) return;
    if (detail.phase === 'down') homeKeyDown(Boolean(detail.repeat));
    else if (detail.phase === 'up') homeKeyUp();
    else if (detail.phase === 'terminal') openTerminalShortcut();
  }

  function sendBrowserShortcut(win: WindowRecord, event: KeyboardEvent): void {
    const commands = browserCommandsFor(win.id);
    if (!commands) return;
    const key = String(event.key || '').toLowerCase();
    const modified = event.ctrlKey || event.metaKey;
    if (modified && (key === 't' || key === 'n')) {
      if (key === 't' && event.shiftKey) commands.reopenTab();
      else commands.newTab();
      return;
    }
    if (modified && key === 'w') { commands.closeTab(); return; }
    if (modified && key === 'l') { commands.focusAddress(); return; }
    if (modified && key === 'd') { commands.bookmark(); return; }
    if (modified && key === 'h') { commands.history(); return; }
    if (modified && key === 'r') { commands.reload(); return; }
    if (modified && key === 'tab') { commands.cycle(event.shiftKey ? -1 : 1); return; }
    if (event.key === 'F5') { commands.reload(); return; }
    if (event.altKey && event.key === 'ArrowLeft') { commands.back(); return; }
    if (event.altKey && event.key === 'ArrowRight') { commands.forward(); return; }
  }

  function waitForBrowser(winId: string, reopen: boolean): void {
    if (browserWaitTimer) clearInterval(browserWaitTimer);
    let tries = 0;
    browserWaitTimer = setInterval(() => {
      tries += 1;
      const commands = browserCommandsFor(winId);
      if (commands) {
        if (browserWaitTimer) clearInterval(browserWaitTimer);
        browserWaitTimer = null;
        if (reopen) commands.reopenTab();
        else commands.newTab();
      } else if (tries > 100) {
        if (browserWaitTimer) clearInterval(browserWaitTimer);
        browserWaitTimer = null;
      }
    }, 100);
  }

  function openBrowserNewTab(reopen = false): void {
    const existing = controller.windows.find(win => win.appId === 'browser');
    if (existing) {
      controller.focusWindow(existing.id);
      const commands = browserCommandsFor(existing.id);
      if (commands) {
        if (reopen) commands.reopenTab();
        else commands.newTab();
        return;
      }
      waitForBrowser(existing.id, reopen);
      return;
    }
    controller.openApp('browser');
    const opened = controller.windows.find(win => win.appId === 'browser');
    if (opened) waitForBrowser(opened.id, reopen);
  }

  function openBrowserAddress(): void {
    const existing = controller.windows.find(win => win.appId === 'browser');
    if (existing) {
      controller.focusWindow(existing.id);
      const commands = browserCommandsFor(existing.id);
      if (commands) {
        commands.focusAddress();
        return;
      }
    }
    controller.openApp('browser');
    const opened = controller.windows.find(win => win.appId === 'browser');
    if (!opened) return;
    let tries = 0;
    if (browserWaitTimer) clearInterval(browserWaitTimer);
    browserWaitTimer = setInterval(() => {
      tries += 1;
      const commands = browserCommandsFor(opened.id);
      if (commands) {
        if (browserWaitTimer) clearInterval(browserWaitTimer);
        browserWaitTimer = null;
        commands.focusAddress();
      } else if (tries > 100) {
        if (browserWaitTimer) clearInterval(browserWaitTimer);
        browserWaitTimer = null;
      }
    }, 100);
  }

  function refreshDesktop(): void {
    void controller.refreshDesktopItems();
    controller.showToast('Desktop refreshed');
  }

  function shortcuts(event: KeyboardEvent): void {
    if (isHomeKey(event)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      homeKeyDown(event.repeat);
      return;
    }
    if (controller.lock.visible) return;
    const key = String(event.key || '').toLowerCase();
    const letterT = key === 't' || event.code === 'KeyT';
    if (isTerminalShortcut(event)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      openTerminalShortcut();
      return;
    }
    const inNano = Boolean((event.target as HTMLElement | null)?.closest?.('.console-nano-shell'));
    if (inNano) return;
    if (event.key === 'Escape') {
      if (controller.aboutOpen) controller.closeAbout();
      controller.closePanels();
      return;
    }
    const win = controller.focusedWindow;
    const modified = event.ctrlKey || event.metaKey;
    if (modified && letterT && !event.altKey) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      openBrowserNewTab(event.shiftKey);
      return;
    }
    if (modified && !event.altKey && key === 'n') {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (win?.appId === 'browser') sendBrowserShortcut(win, event);
      else openBrowserNewTab(false);
      return;
    }
    const devtools = event.shiftKey && ['i', 'j', 'c'].includes(key);
    if (modified && (isReservedShortcut(event) || devtools)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (key === 'w') {
        if (win?.appId === 'browser') sendBrowserShortcut(win, event);
        else if (win) controller.closeWindow(win.id);
        return;
      }
      if (key === 'l') {
        if (win?.appId === 'browser') sendBrowserShortcut(win, event);
        else openBrowserAddress();
        return;
      }
      if (key === 'r') {
        if (win?.appId === 'browser') sendBrowserShortcut(win, event);
        else refreshDesktop();
        return;
      }
      if (devtools) return;
      if (win?.appId === 'browser') sendBrowserShortcut(win, event);
      return;
    }
    if (event.key === 'F5') {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (win?.appId === 'browser') sendBrowserShortcut(win, event);
      else refreshDesktop();
      return;
    }
    if (event.key === 'F12') {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      return;
    }
    if (event.altKey && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (win?.appId === 'browser') sendBrowserShortcut(win, event);
      return;
    }
    if (event.altKey && event.key === 'F4' && win) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      controller.closeWindow(win.id);
    }
  }

  function homeKeyRelease(event: KeyboardEvent): void {
    if (!isHomeKey(event)) return;
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    homeKeyUp();
  }

  function activity(): void {
    controller.noteActivity();
  }

  onMount(() => {
    try {
      if ('serviceWorker' in navigator) {
        const swUrl = new URL('./sw.js', document.baseURI).href;
        const swScope = new URL('./', document.baseURI).href;
        navigator.serviceWorker.register(swUrl, { scope: swScope }).catch(() => {});
      }
    } catch {}
    document.addEventListener('keydown', shortcuts, true);
    document.addEventListener('keyup', homeKeyRelease, true);
    window.addEventListener('pointerdown', activity, true);
    window.addEventListener('blur', onWindowBlur);
    window.addEventListener('hummingos-home-key', onForeignHomeKey);
    const onFrameLoad = () => scanFrames(document);
    document.addEventListener('load', onFrameLoad, true);
    frameScanTimer = setInterval(() => scanFrames(document), 400);
    scanFrames(document);
    return () => {
      document.removeEventListener('keydown', shortcuts, true);
      document.removeEventListener('keyup', homeKeyRelease, true);
      window.removeEventListener('pointerdown', activity, true);
      window.removeEventListener('blur', onWindowBlur);
      window.removeEventListener('hummingos-home-key', onForeignHomeKey);
      document.removeEventListener('load', onFrameLoad, true);
      if (frameScanTimer) clearInterval(frameScanTimer);
      frameScanTimer = null;
      if (browserWaitTimer) clearInterval(browserWaitTimer);
    };
  });
</script>

<section
  bind:this={root}
  class="os-root"
  class:os-taskbar-revealed={taskbarRevealed}
  data-theme={controller.prefs.theme}
  data-wallpaper={canonicalWallpaper}
  data-reduce-motion={String(controller.prefs.reduceMotion || !controller.prefs.animations)}
  data-taskbar-autohide={String(controller.prefs.taskbarAutoHide)}
  data-taskbar-mode={controller.prefs.taskbarMode}
  data-taskbar-liquid={String(controller.prefs.taskbarLiquidGlass)}
  data-taskbar-icons={controller.prefs.taskbarIconSize}
  data-taskbar-drag-transparent={String(controller.prefs.taskbarDragTransparent)}
  data-island-topbar={String(controller.prefs.taskbarMode === 'floating' && controller.prefs.islandTopBar)}
  data-desktop-icons={String(controller.prefs.showDesktopIcons)}
  data-monochrome-icons={String(controller.prefs.monochromeIcons)}
  data-monochrome-tint={String(controller.prefs.monochromeIcons && controller.prefs.monochromeIconTint)}
  style={`--taskbar-alpha:${Math.max(0.1, 1 - controller.taskbarTransparencyEffective / 100)};--topbar-alpha:${Math.max(0.1, 1 - controller.prefs.topBarTransparency / 100)};--accent:${controller.prefs.accentColor};--ui-scale:${controller.uiScale};--font-scale:${controller.prefs.fontScale / 100};--app-corner-radius:${Math.max(0, Math.min(24, Number(controller.prefs.appCornerRadius) || 0))}px;--popup-corner-radius:${Math.max(0, Math.min(24, Number(controller.prefs.popupCornerRadius) || 0))}px;--app-icon-radius:${Math.max(0, Math.min(50, Math.round(Number(controller.prefs.appIconRadius) || 0)))}%;--app-icon-size:${Math.max(24, Math.min(64, Math.round(Number(controller.prefs.appIconSize) || 38)))}px;--mono-icon-hue:${hexToHue(controller.prefs.monochromeIconColor)}deg;--wallpaper-image:${wallpaperImageCss(controller.prefs.wallpaper)}`}
  onpointerdowncapture={closePanelsFromPointer}
  onpointermove={onPointerMove}
  onpointerleave={() => { taskbarRevealed = false; }}
  onkeydown={activity}
  oncontextmenu={event => { if (controller.lock.visible) event.preventDefault(); }}
>
  <div class="os-wallpaper"></div>
  {#if canonicalWallpaper === 'flurry'}
    <FlurryBackground active={!controller.prefs.reduceMotion && controller.prefs.animations} />
  {/if}
  {#if controller.prefs.taskbarMode === 'floating' && controller.prefs.islandTopBar}
    <IslandTopBar {controller} />
  {/if}
  <div class="os-workspace" id="os-workspace" bind:this={workspace} oncontextmenu={onWorkspaceContextMenu}>
    <DesktopIcons {controller} />
    <div class="os-window-layer" id="os-window-layer">
      {#each controller.windows as win (win.id)}
        <WindowFrame {controller} {win} />
      {/each}
    </div>
    {#if controller.launcherOpen}
      <Launcher {controller} />
    {/if}
    {#if controller.quickOpen}
      <QuickPanel {controller} />
    {/if}
    {#if controller.dateOpen}
      <DatePanel {controller} />
    {/if}
    {#if controller.contextMenu.open}
      <ContextMenu {controller} />
    {/if}
  </div>
  <Taskbar {controller} />
  {#if controller.lock.visible}
    <LockScreen {controller} />
  {/if}
  {#if controller.signInPromptOpen}
    <SignInDialog {controller} />
  {/if}
  <Overlays {controller} />
  <div class="os-toast" class:visible={controller.toast.visible} class:os-toast-error={controller.toast.tone === 'error'} id="os-toast" role="status">{controller.toast.message}</div>
</section>
