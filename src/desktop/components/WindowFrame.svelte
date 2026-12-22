<script lang="ts">
  import { onDestroy } from 'svelte';
  import type { DesktopController, WindowRecord } from '../controller.svelte';
  import AppIcon from './AppIcon.svelte';
  import { appIconSource } from '../../applications/registry/types';
  import AppView from './AppView.svelte';

  let { controller, win }: { controller: DesktopController; win: WindowRecord } = $props();

  const app = $derived(controller.appFor(win.appId));
  let section: HTMLElement;
  let dragging = $state(false);
  let observer: ResizeObserver | null = null;
  let lastSynced = { width: win.width, height: win.height };

  function startDrag(event: PointerEvent): void {
    if (event.button !== 0 || win.maximized) return;
    const target = event.target as HTMLElement;
    if (target.closest('button') || target.closest('.humming-browser-tab') || target.closest('.humming-browser-tabbar')) return;
    controller.focusWindow(win.id);
    const bar = event.currentTarget as HTMLElement;
    const origin = { x: event.clientX, y: event.clientY, left: win.left, top: win.top };
    dragging = true;
    try { bar.setPointerCapture(event.pointerId); } catch {}
    const move = (pointer: PointerEvent) => {
      if (pointer.pointerId !== event.pointerId) return;
      const scale = controller.uiScale || 1;
      controller.moveWindow(win.id, origin.left + (pointer.clientX - origin.x) / scale, origin.top + (pointer.clientY - origin.y) / scale);
    };
    const end = (pointer: PointerEvent) => {
      if (pointer.pointerId !== event.pointerId) return;
      dragging = false;
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', end);
      bar.removeEventListener('pointercancel', end);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', end);
    bar.addEventListener('pointercancel', end);
  }

  function startResizeObserver(): void {
    if (typeof ResizeObserver === 'undefined' || !section) return;
    observer = new ResizeObserver(() => {
      if (!section || win.maximized) return;
      const rect = section.getBoundingClientRect();
      const scale = controller.uiScale || 1;
      const width = Math.round(rect.width / scale);
      const height = Math.round(rect.height / scale);
      if (Math.abs(width - win.width) < 2 && Math.abs(height - win.height) < 2) return;
      if (width === lastSynced.width && height === lastSynced.height) return;
      lastSynced = { width, height };
      controller.resizeWindow(win.id, width, height);
    });
    observer.observe(section);
  }

  $effect(() => {
    if (section && !observer) startResizeObserver();
  });

  onDestroy(() => {
    observer?.disconnect();
    observer = null;
  });
</script>

<section
  bind:this={section}
  class="os-window"
  class:maximized={win.maximized}
  class:minimized={win.minimized}
  class:dragging
  data-app={win.appId}
  data-window={win.id}
  role="dialog"
  aria-label={win.title}
  style={`left:${win.left}px;top:${win.top}px;width:${win.width}px;height:${win.height}px;z-index:${win.z};min-width:${Math.min(win.width, Math.max(290, app?.window.minWidth || 0))}px;min-height:${Math.min(win.height, Math.max(210, app?.window.minHeight || 0))}px`}
  onpointerdown={() => controller.focusWindow(win.id)}
>
  <header class="os-window-titlebar" onpointerdown={startDrag} ondblclick={event => { if (!(event.target as HTMLElement).closest('button,.humming-browser-tab,.humming-browser-tabbar')) controller.toggleMaximize(win.id); }}>
    <div class="os-window-caption">
      {#if app}<span class="os-window-app-icon" data-app-icon={win.appId}><AppIcon {app} hummingbird={controller.prefs.hummingbirdIcons} /></span>{/if}
      <strong>{win.title}</strong>
    </div>
    <div class="os-window-controls">
      <button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize" onclick={event => { event.stopPropagation(); controller.minimizeWindow(win.id); }}><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 5h8" stroke="currentColor" stroke-width="1.4"/></svg></button>
      <button type="button" data-window-action="maximize" title={win.maximized ? 'Restore' : 'Maximize'} aria-label={win.maximized ? 'Restore' : 'Maximize'} onclick={event => { event.stopPropagation(); controller.toggleMaximize(win.id); }}><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></button>
      <button type="button" data-window-action="close" class="close" title="Close" aria-label="Close" onclick={event => { event.stopPropagation(); controller.closeWindow(win.id); }}><svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 1.5l7 7M8.5 1.5l-7 7" stroke="currentColor" stroke-width="1.4"/></svg></button>
    </div>
  </header>
  <div class="os-window-body" id={`body-${win.id}`}>
    <AppView {controller} {win} {app} />
  </div>
</section>
