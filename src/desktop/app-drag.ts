import type { AppRecord } from '../applications/registry/types';
import { appIconFallbackSource, appIconSource } from '../applications/registry/types';
import type { DesktopController } from './controller.svelte';
import { ICON_HEIGHT, ICON_WIDTH, clampIconPosition } from './icon-layout';

export type AppDropZone = 'taskbar' | 'desktop' | 'none';

export interface AppDragOptions {
  source: 'launcher' | 'taskbar';
  onMove?: (zone: AppDropZone, clientX: number, clientY: number) => void;
  onDrop?: (zone: AppDropZone, clientX: number, clientY: number) => void;
}

let dragEndedAt = 0;

export function consumeAppDragClick(): boolean {
  if (performance.now() - dragEndedAt >= 400) return false;
  dragEndedAt = 0;
  return true;
}

function dropZone(clientX: number, clientY: number, source: 'launcher' | 'taskbar'): AppDropZone {
  const taskbar = document.querySelector<HTMLElement>('.os-taskbar')?.getBoundingClientRect();
  if (taskbar && clientX >= taskbar.left - 8 && clientX <= taskbar.right + 8 && clientY >= taskbar.top - 10 && clientY <= taskbar.bottom + 8) {
    return 'taskbar';
  }
  const workspace = document.querySelector<HTMLElement>('#os-workspace')?.getBoundingClientRect();
  if (workspace && clientX >= workspace.left && clientX <= workspace.right && clientY >= workspace.top && clientY <= workspace.bottom) {
    if (source === 'launcher') {
      const launcher = document.querySelector<HTMLElement>('#os-launcher')?.getBoundingClientRect();
      if (launcher && clientX >= launcher.left && clientX <= launcher.right && clientY >= launcher.top && clientY <= launcher.bottom) return 'none';
    }
    return 'desktop';
  }
  return 'none';
}

export function desktopDropPoint(controller: DesktopController, clientX: number, clientY: number): { x: number; y: number } {
  const workspace = document.querySelector<HTMLElement>('#os-workspace')?.getBoundingClientRect();
  const scale = controller.uiScale || 1;
  const left = workspace ? workspace.left : 0;
  const top = workspace ? workspace.top : 0;
  return clampIconPosition((clientX - left) / scale - ICON_WIDTH / 2, (clientY - top) / scale - ICON_HEIGHT / 2, ICON_WIDTH, ICON_HEIGHT);
}

export function beginAppDrag(event: PointerEvent, app: AppRecord, controller: DesktopController, options: AppDragOptions): void {
  if (event.button !== 0) return;
  const startX = event.clientX;
  const startY = event.clientY;
  const pointerId = event.pointerId;
  let ghost: HTMLDivElement | null = null;
  let dragged = false;

  function setDragging(active: boolean): void {
    document.querySelector<HTMLElement>('.os-root')?.classList.toggle('os-app-dragging', active);
  }

  function setTaskbarTarget(active: boolean): void {
    document.querySelector<HTMLElement>('.os-taskbar')?.classList.toggle('os-app-drop-target', active && options.source === 'launcher');
  }

  function move(ev: PointerEvent): void {
    if (ev.pointerId !== pointerId) return;
    if (!dragged && Math.hypot(ev.clientX - startX, ev.clientY - startY) < 6) return;
    if (!dragged) {
      dragged = true;
      setDragging(true);
      const icon = appIconSource(app, controller.prefs.hummingbirdIcons) || appIconFallbackSource(app);
      ghost = document.createElement('div');
      ghost.className = 'os-app-drag-ghost' + (controller.prefs.taskbarDragTransparent ? ' is-transparent' : '');
      const image = document.createElement('img');
      image.src = icon;
      image.alt = '';
      image.draggable = false;
      ghost.append(image);
      document.body.append(ghost);
    }
    ev.preventDefault();
    if (ghost) {
      ghost.style.left = ev.clientX + 'px';
      ghost.style.top = ev.clientY + 'px';
    }
    const zone = dropZone(ev.clientX, ev.clientY, options.source);
    setTaskbarTarget(zone === 'taskbar');
    options.onMove?.(zone, ev.clientX, ev.clientY);
  }

  function finish(ev: PointerEvent, cancelled: boolean): void {
    if (ev.pointerId !== pointerId) return;
    window.removeEventListener('pointermove', move, true);
    window.removeEventListener('pointerup', finishUp, true);
    window.removeEventListener('pointercancel', finishCancel, true);
    setDragging(false);
    if (!dragged) return;
    dragEndedAt = performance.now();
    setTaskbarTarget(false);
    ghost?.remove();
    ghost = null;
    if (!cancelled) options.onDrop?.(dropZone(ev.clientX, ev.clientY, options.source), ev.clientX, ev.clientY);
  }

  function finishUp(ev: PointerEvent): void {
    finish(ev, false);
  }

  function finishCancel(ev: PointerEvent): void {
    finish(ev, true);
  }

  window.addEventListener('pointermove', move, true);
  window.addEventListener('pointerup', finishUp, true);
  window.addEventListener('pointercancel', finishCancel, true);
}
