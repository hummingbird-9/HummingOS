<script lang="ts">
  import { onMount } from 'svelte';
  import { setDesktopContext } from './context';
  import type { DesktopController, WindowRecord } from './controller.svelte';
  import { wallpaperInfo, wallpaperUrl } from './controller.svelte';
  import { browserCommandsFor } from './browser-bus';
  import TopBar from './components/TopBar.svelte';
  import DesktopIcons from './components/DesktopIcons.svelte';
  import WindowFrame from './components/WindowFrame.svelte';
  import Launcher from './components/Launcher.svelte';
  import QuickPanel from './components/QuickPanel.svelte';
  import ContextMenu from './components/ContextMenu.svelte';
  import Taskbar from './components/Taskbar.svelte';
  import LockScreen from './components/LockScreen.svelte';
  import Overlays from './components/Overlays.svelte';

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
    if (controller.quickOpen && !target.closest('#os-quick') && !target.closest('.os-tray') && !target.closest('.os-top-button')) controller.quickOpen = false;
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
    controller.openContextMenu(Math.max(6, event.clientX - area.left), Math.max(6, event.clientY - area.top));
  }

  function onPointerMove(event: PointerEvent): void {
    if (!controller.prefs.taskbarAutoHide || controller.prefs.taskbarMode === 'floating') {
      if (taskbarRevealed) taskbarRevealed = false;
      return;
    }
    if (event.clientY >= window.innerHeight - 9) taskbarRevealed = true;
    else if (!(event.target as HTMLElement | null)?.closest('.os-taskbar')) taskbarRevealed = false;
  }

  function isHomeKey(event: KeyboardEvent): boolean {
    const key = String(event.key || '').toLowerCase();
    return ['meta', 'os', 'super', 'hyper'].includes(key) || ['MetaLeft', 'MetaRight', 'OSLeft', 'OSRight', 'Super_L', 'Super_R', 'Hyper_L', 'Hyper_R'].includes(event.code);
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

  function shortcuts(event: KeyboardEvent): void {
    if (controller.lock.visible) {
      if (isHomeKey(event)) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();
        if (!event.repeat) superKeyHandled = true;
      }
      return;
    }
    if (isHomeKey(event)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (!event.repeat) {
        superKeyHandled = true;
        controller.toggleLauncher();
      }
      return;
    }
    if (event.key === 'Escape') {
      controller.closePanels();
      return;
    }
    const win = controller.focusedWindow;
    const modified = event.ctrlKey || event.metaKey;
    const key = String(event.key || '').toLowerCase();
    const letterT = key === 't' || event.code === 'KeyT';
    if (event.ctrlKey && event.altKey && letterT && !event.metaKey) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      controller.openApp('console');
      return;
    }
    if (modified && letterT && !event.altKey) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      openBrowserNewTab(event.shiftKey);
      return;
    }
    const reserved = new Set(['n', 'w', 'l', 'r', 'tab', 'd', 'h']);
    const devtools = event.shiftKey && ['i', 'j', 'c'].includes(key);
    if (modified && (reserved.has(key) || devtools)) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (win?.appId === 'browser') sendBrowserShortcut(win, event);
      return;
    }
    if (event.key === 'F5' || event.key === 'F12') {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      if (win?.appId === 'browser') sendBrowserShortcut(win, event);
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
    if (controller.lock.visible) {
      superKeyHandled = false;
      return;
    }
    if (!superKeyHandled) controller.toggleLauncher();
    superKeyHandled = false;
  }

  function activity(): void {
    controller.noteActivity();
  }

  onMount(() => {
    document.addEventListener('keydown', shortcuts, true);
    document.addEventListener('keyup', homeKeyRelease, true);
    window.addEventListener('pointerdown', activity, true);
    return () => {
      document.removeEventListener('keydown', shortcuts, true);
      document.removeEventListener('keyup', homeKeyRelease, true);
      window.removeEventListener('pointerdown', activity, true);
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
  data-launcher-shape={controller.prefs.launcherShape}
  data-desktop-icons={String(controller.prefs.showDesktopIcons)}
  style={`--taskbar-alpha:${1 - controller.prefs.taskbarTransparency / 100};--accent:${controller.prefs.accentColor};--ui-scale:${controller.prefs.zoomLevel / 100};--font-scale:${controller.prefs.fontScale / 100};--wallpaper-image:url("${wallpaperUrl(controller.prefs.wallpaper)}")`}
  onpointerdowncapture={closePanelsFromPointer}
  onpointermove={onPointerMove}
  onpointerleave={() => { taskbarRevealed = false; }}
  onkeydown={activity}
  oncontextmenu={event => { if (controller.lock.visible) event.preventDefault(); }}
>
  <div class="os-wallpaper"></div>
  <TopBar {controller} />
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
    {#if controller.contextMenu.open}
      <ContextMenu {controller} />
    {/if}
  </div>
  <Taskbar {controller} />
  {#if controller.lock.visible}
    <LockScreen {controller} />
  {/if}
  {#if controller.signInPromptOpen}
    <div class="os-signin-scrim" role="presentation">
      <section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in required">
        <h2>Sign in to continue</h2>
        <p class="os-dialog-sub">{controller.startupSignInRequired ? 'Sign in to use HummingOS. Create a local account to continue.' : 'Sign in with a local account to open this area.'}</p>
        <div class="os-dialog-actions">
          <button type="button" class="os-dialog-cancel" onclick={() => controller.closeSignInPrompt()}>Cancel</button>
          <button type="button" class="os-dialog-primary" onclick={() => { controller.closeSignInPrompt(); controller.switchAccount(); }}>Sign in</button>
        </div>
      </section>
    </div>
  {/if}
  <Overlays {controller} />
  <div class="os-toast" class:visible={controller.toast.visible} class:os-toast-error={controller.toast.tone === 'error'} id="os-toast" role="status">{controller.toast.message}</div>
</section>
