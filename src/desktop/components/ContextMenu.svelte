<script lang="ts">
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

  $effect(() => {
    const x = menuState.x;
    const y = menuState.y;
    const preferAbove = menuState.source === 'taskbar-options';
    if (!menuState.open) return;
    requestAnimationFrame(() => {
      if (!menu || !controller.contextMenu.open) return;
      const area = workspaceSize();
      const width = menu.offsetWidth || 210;
      const height = menu.offsetHeight || 260;
      const desiredTop = preferAbove ? y - height - 8 : y;
      const maxTop = Math.max(6, area.height - height - 6);
      left = Math.round(Math.max(6, Math.min(x, area.width - width - 6)));
      top = Math.round(Math.max(6, Math.min(desiredTop, maxTop)));
    });
  });

  function setTaskbarTransparency(value: number): void {
    controller.prefs.taskbarTransparencyCustom = true;
    controller.prefs.taskbarTransparency = Math.max(0, Math.min(90, Math.round(Number(value) || 0)));
  }

  function openSettings(): void {
    controller.closePanels();
    controller.openApp('settings');
  }
</script>

<section class="os-context-menu" class:os-taskbar-options-menu={menuState.source === 'taskbar-options'} id="os-context" bind:this={menu} role="menu" style={`left:${left}px;top:${top}px`}>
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
  {:else if menuState.source === 'taskbar-options'}
    <label class="os-taskbar-context-option">
      <span>Automatically hide</span>
      <input type="checkbox" checked={controller.prefs.taskbarAutoHide} onchange={event => controller.setPref('taskbarAutoHide', (event.currentTarget as HTMLInputElement).checked)} />
    </label>
    <label class="os-taskbar-context-option os-taskbar-context-stacked">
      <span>Transparency <small>{controller.taskbarTransparencyEffective}%</small></span>
      <input type="range" min="0" max="90" step="1" value={controller.taskbarTransparencyEffective} oninput={event => setTaskbarTransparency(Number((event.currentTarget as HTMLInputElement).value))} onchange={() => controller.savePrefs()} />
    </label>
    <label class="os-taskbar-context-option">
      <span>Liquid glass</span>
      <input type="checkbox" checked={controller.prefs.taskbarLiquidGlass} onchange={event => controller.setPref('taskbarLiquidGlass', (event.currentTarget as HTMLInputElement).checked)} />
    </label>
    <label class="os-taskbar-context-option">
      <span>Position</span>
      <select value={controller.prefs.taskbarMode} onchange={event => controller.setPref('taskbarMode', (event.currentTarget as HTMLSelectElement).value as 'docked' | 'floating')}>
        <option value="docked">Docked</option>
        <option value="floating">Floating island</option>
      </select>
    </label>
    {#if controller.prefs.taskbarMode === 'floating'}
      <label class="os-taskbar-context-option">
        <span>Island top bar</span>
        <input type="checkbox" checked={controller.prefs.islandTopBar} onchange={event => controller.setPref('islandTopBar', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      {#if controller.prefs.islandTopBar}
        <label class="os-taskbar-context-option os-taskbar-context-stacked">
          <span>Top bar transparency <small>{controller.prefs.topBarTransparency}%</small></span>
          <input type="range" min="0" max="90" step="1" value={controller.prefs.topBarTransparency} oninput={event => { controller.prefs.topBarTransparency = Number((event.currentTarget as HTMLInputElement).value); }} onchange={() => controller.savePrefs()} />
        </label>
      {/if}
    {/if}
    <label class="os-taskbar-context-option">
      <span>Icon size</span>
      <select value={controller.prefs.taskbarIconSize} onchange={event => controller.setPref('taskbarIconSize', (event.currentTarget as HTMLSelectElement).value as 'small' | 'normal' | 'large')}>
        <option value="small">Small</option>
        <option value="normal">Normal</option>
        <option value="large">Large</option>
      </select>
    </label>
    <label class="os-taskbar-context-option">
      <span>Show seconds</span>
      <input type="checkbox" checked={controller.prefs.taskbarShowSeconds} onchange={event => controller.setPref('taskbarShowSeconds', (event.currentTarget as HTMLInputElement).checked)} />
    </label>
    <label class="os-taskbar-context-option">
      <span>Transparent while dragging</span>
      <input type="checkbox" checked={controller.prefs.taskbarDragTransparent} onchange={event => controller.setPref('taskbarDragTransparent', (event.currentTarget as HTMLInputElement).checked)} />
    </label>
    <div class="os-context-divider"></div>
    <button type="button" role="menuitem" onclick={openSettings}>Open Settings</button>
  {:else}
    <button type="button" role="menuitem" onclick={() => arrange('top')}>Arrange icons to top</button>
    <button type="button" role="menuitem" onclick={() => arrange('left')}>Arrange icons to left</button>
    <button type="button" role="menuitem" onclick={() => arrange('right')}>Arrange icons to right</button>
    <div class="os-context-divider"></div>
    <button type="button" role="menuitem" onclick={() => { controller.closePanels(); controller.openApp('settings'); }}>Change wallpaper</button>
    <button type="button" role="menuitem" onclick={refresh}>Refresh desktop</button>
    <div class="os-context-divider"></div>
    <button type="button" role="menuitem" onclick={openSettings}>Open Settings</button>
  {/if}
</section>
