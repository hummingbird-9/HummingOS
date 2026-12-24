<script lang="ts">
  import type { DesktopController } from '../controller.svelte';
  import { THEMES } from '../controller.svelte';
  import type { AppRecord } from '../../applications/registry/types';
  import { beginAppDrag, consumeAppDragClick, desktopDropPoint } from '../app-drag';
  import AppIcon from './AppIcon.svelte';

  let { controller }: { controller: DesktopController } = $props();
  const themeLabel = $derived(THEMES.find(theme => theme.id === controller.prefs.theme)?.label || controller.prefs.theme);

  function openTaskbarMenu(event: MouseEvent): void {
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, input, select, textarea, a')) return;
    if (event.type === 'contextmenu') event.preventDefault();
    event.stopPropagation();

    const workspace = document.querySelector<HTMLElement>('#os-workspace')?.getBoundingClientRect();
    const scale = controller.uiScale || 1;
    const x = workspace ? (event.clientX - workspace.left) / scale : event.clientX;
    const y = workspace ? (event.clientY - workspace.top) / scale : event.clientY;
    controller.openTaskbarOptionsMenu(Math.max(6, x), Math.max(6, y));
  }

  function reorderPinned(id: string, clientX: number): void {
    const buttons = Array.from(document.querySelectorAll<HTMLElement>('.os-pinned-apps button[data-open-app]'));
    const others = buttons.filter(button => button.dataset.openApp !== id);
    let index = others.findIndex(button => {
      const rect = button.getBoundingClientRect();
      return clientX < rect.left + rect.width / 2;
    });
    if (index < 0) index = others.length;
    const without = controller.prefs.pinnedAppIds.filter(appId => appId !== id);
    const next = [...without.slice(0, index), id, ...without.slice(index)];
    controller.reorderPinnedApps(next, false);
  }

  function startPinDrag(event: PointerEvent, app: AppRecord): void {
    if (event.button !== 0) return;
    try { (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId); } catch {}
    beginAppDrag(event, app, controller, {
      source: 'taskbar',
      onMove: (_zone, clientX, clientY) => {
        const bar = document.querySelector<HTMLElement>('.os-taskbar')?.getBoundingClientRect();
        if (bar && clientY >= bar.top - 16 && clientY <= bar.bottom + 10) reorderPinned(app.id, clientX);
      },
      onDrop: (zone, clientX, clientY) => {
        controller.reorderPinnedApps(controller.prefs.pinnedAppIds, true);
        if (zone === 'desktop') {
          controller.unpinApp(app.id, false);
          controller.addDesktopApp(app.id, desktopDropPoint(controller, clientX, clientY));
          controller.showToast(app.name + ' moved to Desktop');
        }
      }
    });
  }

  function openPinned(app: AppRecord): void {
    if (consumeAppDragClick()) return;
    controller.openApp(app.id);
  }

  function openAppMenu(event: MouseEvent, appId: string, windowId = ''): void {
    event.preventDefault();
    event.stopPropagation();
    const area = document.querySelector<HTMLElement>('#os-workspace')?.getBoundingClientRect();
    const scale = controller.uiScale || 1;
    controller.openIconContextMenu(
      appId,
      'taskbar',
      area ? (event.clientX - area.left) / scale : event.clientX,
      area ? (event.clientY - area.top) / scale : event.clientY,
      windowId
    );
  }
</script>

<nav class="os-taskbar" data-mode={controller.prefs.taskbarMode} data-liquid={String(controller.prefs.taskbarLiquidGlass)} aria-label="Home taskbar" onclick={openTaskbarMenu} oncontextmenu={openTaskbarMenu}>
  <button class="os-start-button" type="button" aria-label="Applications" onclick={() => controller.toggleLauncher()}><img src="./assets/humming.png" alt="" /></button>
  <span class="os-task-separator"></span>
  <div class="os-pinned-apps">
    {#each controller.pinnedApps as app (app.id)}
      <button type="button" data-open-app={app.id} title={app.name} aria-label={app.name} onpointerdown={event => startPinDrag(event, app)} onclick={() => openPinned(app)} oncontextmenu={event => openAppMenu(event, app.id)}>
        <span class="os-pinned-icon" data-app-icon={app.id}><AppIcon app={app} hummingbird={controller.prefs.hummingbirdIcons} /></span>
      </button>
    {/each}
  </div>
  <span class="os-task-separator"></span>
  <div class="os-running-apps" id="os-running-apps">
    {#each controller.windows as win (win.id)}
      {@const app = controller.appFor(win.appId)}
      <button type="button" class="os-running-item" class:active={win.id === controller.focusedId} class:minimized={win.minimized} data-task-window={win.id} title={win.title} onclick={() => controller.toggleTaskbarWindow(win.id)} oncontextmenu={event => openAppMenu(event, win.appId, win.id)}>
        {#if app}<span class="os-task-icon" data-app-icon={win.appId}><AppIcon app={app} hummingbird={controller.prefs.hummingbirdIcons} /></span>{/if}
        <small>{win.title}</small>
      </button>
    {/each}
  </div>
  <div class="os-tray">
    <button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle onclick={() => controller.toggleTheme()}>{themeLabel}</button>
    <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle onclick={() => controller.toggleDate()}>{controller.clock.date}</button>
    <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle onclick={() => controller.toggleQuick()}>
      <strong>{controller.clock.time}</strong>
    </button>
  </div>
</nav>
