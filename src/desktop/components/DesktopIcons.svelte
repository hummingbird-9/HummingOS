<script lang="ts">
  import { onDestroy, onMount, untrack } from 'svelte';
  import type { DesktopController } from '../controller.svelte';
  import AppIcon from './AppIcon.svelte';
  import { appIconSource } from '../../applications/registry/types';
  import { fileTypeImage } from '../file-types';
  import { ICON_HEIGHT, ICON_WIDTH, clampIconPosition, resolveIconPositions, type IconPoint } from '../icon-layout';

  let { controller }: { controller: DesktopController } = $props();

  const ids = $derived(controller.desktopIconIds);
  let dragId = $state<string | null>(null);
  let localPositions = $state<Record<string, IconPoint>>({});
  let drag = $state<{ id: string; pointerId: number; startX: number; startY: number; originX: number; originY: number; moved: boolean } | null>(null);
  let suppressClick: string | null = null;
  let suppressTimer: ReturnType<typeof setTimeout> | null = null;
  let root: HTMLDivElement;

  function samePositions(a: Record<string, IconPoint>, b: Record<string, IconPoint>): boolean {
    return ids.every(id => a[id] && b[id] && a[id].x === b[id].x && a[id].y === b[id].y);
  }

  $effect(() => {
    const next = resolveIconPositions(ids, controller.iconPositions);
    if (!samePositions(next, untrack(() => localPositions))) localPositions = next;
  });

  $effect(() => {
    void controller.prefs.zoomLevel;
    requestAnimationFrame(() => { if (!drag) clampAll(); });
  });

  function commit(next: Record<string, IconPoint>): void {
    localPositions = next;
    controller.saveIconPositions(next);
  }

  function onPointerDown(event: PointerEvent, id: string): void {
    if (event.button !== 0) return;
    event.stopPropagation();
    const origin = localPositions[id] || { x: 16, y: 16 };
    drag = { id, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, originX: origin.x, originY: origin.y, moved: false };
    dragId = id;
    try { (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId); } catch {}
  }

  function desktopAppId(id: string): string | null {
    const item = controller.desktopVfsItems.find(entry => entry.id === id);
    if (item?.kind === 'app' && item.appId && controller.appFor(item.appId)) return item.appId;
    return controller.appFor(id) ? id : null;
  }

  function isOverTaskbar(clientX: number, clientY: number): boolean {
    const rect = document.querySelector<HTMLElement>('.os-taskbar')?.getBoundingClientRect();
    return Boolean(rect && rect.width > 0 && rect.height > 0 &&
      clientX >= rect.left - 8 && clientX <= rect.right + 8 &&
      clientY >= rect.top - 10 && clientY <= rect.bottom + 8);
  }

  function setTaskbarDropTarget(active: boolean): void {
    document.querySelector<HTMLElement>('.os-taskbar')?.classList.toggle('os-app-drop-target', active);
  }

  function suppressDraggedClick(id: string): void {
    suppressClick = id;
    if (suppressTimer) clearTimeout(suppressTimer);
    suppressTimer = setTimeout(() => { suppressClick = null; }, 450);
  }

  function onPointerMove(event: PointerEvent): void {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const scale = controller.uiScale || 1;
    const dx = (event.clientX - drag.startX) / scale;
    const dy = (event.clientY - drag.startY) / scale;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    if (!drag.moved) {
      drag = { ...drag, moved: true };
    }
    event.preventDefault();
    const appId = desktopAppId(drag.id);
    const overTaskbar = Boolean(appId && isOverTaskbar(event.clientX, event.clientY));
    setTaskbarDropTarget(overTaskbar);
    if (overTaskbar) return;
    const point = clampIconPosition(drag.originX + dx, drag.originY + dy, ICON_WIDTH, ICON_HEIGHT);
    localPositions = { ...localPositions, [drag.id]: point };
  }

  function onPointerUp(event: PointerEvent): void {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const finished = drag;
    drag = null;
    dragId = null;
    try { (event.currentTarget as HTMLElement).releasePointerCapture(event.pointerId); } catch {}
    setTaskbarDropTarget(false);
    if (finished.moved) {
      const appId = event.type === 'pointercancel' ? null : desktopAppId(finished.id);
      if (appId && isOverTaskbar(event.clientX, event.clientY)) {
        localPositions = { ...localPositions, [finished.id]: { x: finished.originX, y: finished.originY } };
        const wasPinned = controller.prefs.pinnedAppIds.includes(appId);
        controller.pinApp(appId);
        const name = controller.appFor(appId)?.name || 'App';
        controller.showToast(name + (wasPinned ? ' is already on taskbar' : ' added to taskbar'));
        suppressDraggedClick(finished.id);
        return;
      }
      commit({ ...localPositions });
      suppressDraggedClick(finished.id);
    }
  }

  function onClick(event: MouseEvent, id: string, fileItem = false): void {
    if (suppressClick === id) {
      event.preventDefault();
      event.stopPropagation();
      suppressClick = null;
      if (suppressTimer) { clearTimeout(suppressTimer); suppressTimer = null; }
      return;
    }
    if (fileItem) {
      const item = controller.desktopVfsItems.find(entry => entry.id === id);
      if (item) void controller.openDesktopItem(item);
      return;
    }
    controller.openApp(id);
  }

  function onContext(event: MouseEvent, id: string): void {
    event.preventDefault();
    event.stopPropagation();
    const area = document.querySelector<HTMLElement>('#os-workspace')?.getBoundingClientRect();
    const scale = controller.uiScale || 1;
    controller.openIconContextMenu(
      id,
      'desktop',
      area ? (event.clientX - area.left) / scale : event.clientX,
      area ? (event.clientY - area.top) / scale : event.clientY
    );
  }

  function onVfsContext(event: MouseEvent, item: typeof controller.desktopVfsItems[number]): void {
    event.preventDefault();
    event.stopPropagation();
    if (item.kind !== 'app' || !item.appId) return;
    const area = document.querySelector<HTMLElement>('#os-workspace')?.getBoundingClientRect();
    const scale = controller.uiScale || 1;
    controller.openIconContextMenu(
      item.appId,
      'desktop',
      area ? (event.clientX - area.left) / scale : event.clientX,
      area ? (event.clientY - area.top) / scale : event.clientY
    );
  }

  function clampAll(): void {
    const next: Record<string, IconPoint> = {};
    for (const id of ids) {
      const current = localPositions[id] || { x: 16, y: 16 };
      next[id] = clampIconPosition(current.x, current.y, ICON_WIDTH, ICON_HEIGHT);
    }
    if (!samePositions(next, localPositions)) commit(next);
  }

  onMount(() => {
    window.addEventListener('resize', clampAll);
  });

  onDestroy(() => {
    window.removeEventListener('resize', clampAll);
    setTaskbarDropTarget(false);
    if (suppressTimer) clearTimeout(suppressTimer);
  });
</script>

<div class="os-desktop-icons" bind:this={root}>
  {#each controller.desktopApps as app (app.id)}
    {@const point = localPositions[app.id] || { x: 16, y: 16 }}
    <button
      class="os-desktop-icon"
      class:dragging={dragId === app.id}
      data-desktop-app={app.id}
      style={`left:${point.x}px;top:${point.y}px`}
      onpointerdown={event => onPointerDown(event, app.id)}
      onpointermove={onPointerMove}
      onpointerup={onPointerUp}
      onpointercancel={onPointerUp}
      ondragstart={event => event.preventDefault()}
      onclick={event => onClick(event, app.id)}
      oncontextmenu={event => onContext(event, app.id)}
      aria-label={app.name}
    >
      <span class="os-app-icon" data-app-icon={app.id}><AppIcon app={app} hummingbird={controller.prefs.hummingbirdIcons} /></span>
      <small>{app.name}</small>
    </button>
  {/each}
  {#each controller.desktopVfsItems as item (item.id)}
    {@const point = localPositions[item.id] || { x: 16, y: 16 }}
    {@const shortcutApp = item.kind === 'app' ? controller.appFor(item.appId || '') : undefined}
    <button
      class="os-desktop-icon"
      class:dragging={dragId === item.id}
      data-desktop-file={item.path}
      data-desktop-kind={item.kind}
      style={`left:${point.x}px;top:${point.y}px`}
      onpointerdown={event => onPointerDown(event, item.id)}
      onpointermove={onPointerMove}
      onpointerup={onPointerUp}
      onpointercancel={onPointerUp}
      ondragstart={event => event.preventDefault()}
      onclick={event => onClick(event, item.id, true)}
      oncontextmenu={event => onVfsContext(event, item)}
      aria-label={item.name}
    >
      <span class="os-app-icon os-desktop-vfs-icon" data-app-icon={item.kind === 'app' ? item.appId : item.id}>
        {#if shortcutApp}
          <AppIcon app={shortcutApp} hummingbird={controller.prefs.hummingbirdIcons} />
        {:else}
          <img class="os-desktop-file-image" src={fileTypeImage(item.name)} alt={item.name} draggable="false" />
        {/if}
      </span>
      <small>{item.name}</small>
    </button>
  {/each}
</div>
