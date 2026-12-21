import { mount, unmount } from 'svelte';
import AppStudio from './AppStudio.svelte';
import type { StudioHost } from './host';
import studioCss from './studio.css?inline';

const STYLE_ID = 'hummingos-app-studio-style';
let mounted = 0;

function ensureStyle() {
  if (typeof document === 'undefined') return;
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = studioCss;
    document.head.append(style);
  }
  mounted += 1;
}

function releaseStyle() {
  mounted = Math.max(0, mounted - 1);
  if (mounted === 0) document.getElementById(STYLE_ID)?.remove();
}

export function mountAppStudio(target: HTMLElement, host: StudioHost): { destroy(): void } {
  ensureStyle();
  const instance = mount(AppStudio, { target, props: { host } });
  let destroyed = false;
  return {
    destroy() {
      if (destroyed) return;
      destroyed = true;
      try {
        unmount(instance);
      } catch {}
      try {
        target.replaceChildren();
      } catch {}
      releaseStyle();
    }
  };
}

export type { StudioAppInfo, StudioFileRecord, StudioHost, StudioInstallResult, StudioPreview, StudioSaveRequest } from './host';
