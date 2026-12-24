<script lang="ts">
  import { onMount } from 'svelte';
  import type { DesktopController } from '../controller.svelte';
  import { arrangePositions, workspaceSize } from '../icon-layout';

  let { controller }: { controller: DesktopController } = $props();
  let menu: HTMLElement;
  let left = $state(0);
  let top = $state(0);

  const menuState = $derived(controller.contextMenu);
  const app = $derived(menuState.appId ? controller.appFor(menuState.appId) : undefined);
  const isPinned = $derived(Boolean(menuState.appId && controller.prefs.pinnedAppIds.includes(menuState.appId)));

  function arrange(mode: 'top' | 'left' | 'right'): void {
    const ids = controller.desktopIconIds;
    controller.saveIconPositions(arrangePositions(ids, mode));
    controller.closePanels();
  }

  function canMove(delta: number): boolean {
    const id = menuState.appId;
    if (!id) return false;
    if (menuState.source === 'desktop') {
      const index = controller.prefs.desktopAppIds.indexOf(id);
      const target = index + delta;
      return index >= 0 && target >= 0 && target < controller.prefs.desktopAppIds.length;
    }
    if (isPinned) {
      const index = controller.prefs.pinnedAppIds.indexOf(id);
      const target = index + delta;
      return index >= 0 && target >= 0 && target < controller.prefs.pinnedAppIds.length;
    }
    const index = controller.windows.findIndex(win => win.id === menuState.windowId || win.appId === id);
    const target = index + delta;
    return index >= 0 && target >= 0 && target < controller.windows.length;
  }

  function move(delta: number): void {
    const id = menuState.appId;
    if (!id) return;
    controller.moveAppIcon(id, menuState.source || 'desktop', delta, menuState.windowId || '');
  }

  function removeFromTaskbar(): void {
    const id = menuState.appId;
    if (!id) return;
    controller.unpinApp(id);
    controller.closePanels();
    controller.showToast((app?.name || 'App') + ' removed from taskbar');
  }

  function refresh(): void {
    controller.closePanels();
    void controller.refreshDesktopItems();
    controller.showToast('Refreshed');
  }

  function openApp(): void {
    if (!menuState.appId) return;
    controller.openApp(menuState.appId);
  }

  function openFullscreen(): void {
    if (!menuState.appId) return;
    controller.openAppFullscreen(menuState.appId);
  }

  onMount(() => {
    const area = workspaceSize();
    const width = menu?.offsetWidth || 210;
    const height = menu?.offsetHeight || 260;
    left = Math.round(Math.max(6, Math.min(menuState.x, area.width - width - 6)));
    top = Math.round(Math.max(6, Math.min(menuState.y, area.height - height - 6)));
  });
</script>

<section class="os-context-menu" id="os-context" bind:this={menu} role="menu" style={`left:${left}px;top:${top}px`}>
  {#if menuState.appId && app}
    <div class="os-context-title">{app.name}</div>
    <button type="button" role="menuitem" onclick={openApp}>Open app</button>
    <button type="button" role="menuitem" onclick={openFullscreen}>Open app in fullscreen</button>
    {#if menuState.source === 'desktop' && !isPinned}
      <button type="button" role="menuitem" onclick={() => { controller.pinApp(menuState.appId!); controller.closePanels(); }}>Add to taskbar</button>
    {/if}
    <div class="os-context-divider"></div>
    {#if menuState.source === 'taskbar'}
      <button type="button" role="menuitem" disabled={!canMove(-1)} onclick={() => move(-1)}>Move left</button>
      <button type="button" role="menuitem" disabled={!canMove(1)} onclick={() => move(1)}>Move right</button>
    {/if}
    <button type="button" role="menuitem" onclick={refresh}>Refresh</button>
    <div class="os-context-divider"></div>
    <button type="button" role="menuitem" disabled={!isPinned} onclick={removeFromTaskbar}>Remove from taskbar</button>
    {#if menuState.source === 'desktop'}
      <button type="button" role="menuitem" class="os-context-danger" onclick={() => { controller.removeDesktopApp(menuState.appId!); controller.closePanels(); }}>Remove from Desktop</button>
    {/if}
  {:else}
    <button type="button" role="menuitem" onclick={() => arrange('top')}>Arrange icons to top</button>
    <button type="button" role="menuitem" onclick={() => arrange('left')}>Arrange icons to left</button>
    <button type="button" role="menuitem" onclick={() => arrange('right')}>Arrange icons to right</button>
    <div class="os-context-divider"></div>
    <button type="button" role="menuitem" onclick={() => { controller.closePanels(); controller.openApp('settings'); }}>Open Settings</button>
    <button type="button" role="menuitem" onclick={() => { controller.closePanels(); controller.openApp('settings'); }}>Change wallpaper</button>
    <button type="button" role="menuitem" onclick={refresh}>Refresh desktop</button>
  {/if}
</section>
