import { getContext, setContext } from 'svelte';
import type { DesktopController } from './controller.svelte';

const KEY = Symbol('hummingos-desktop-controller');

export function setDesktopContext(controller: DesktopController): void {
  setContext(KEY, controller);
}

export function getDesktop(): DesktopController {
  const controller = getContext<DesktopController | undefined>(KEY);
  if (!controller) throw new Error('HummingOS desktop context is missing.');
  return controller;
}
