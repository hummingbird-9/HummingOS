import { mount, unmount } from 'svelte';
import DesktopApp from './DesktopApp.svelte';
import { DesktopController, type StartDesktopOptions } from './controller.svelte';
import type { Permission } from '../applications/hmng/manifest';

export interface StartedDesktop {
  controller: DesktopController;
  destroy(): void;
}

function installGlobalApi(controller: DesktopController): void {
  const api = {
    listApps() {
      return controller.apps.filter(app => app.id !== 'computer').map(app => ({
        id: app.id,
        mark: app.mark,
        name: app.name,
        desc: app.description,
        icon: app.icon || app.iconFallback || '',
        folder: app.source === 'builtin' ? app.id : '',
        custom: app.source === 'custom',
        discovered: app.source === 'installed',
        runtime: app.runtime,
        version: app.version
      }));
    },
    getInstalledApps() {
      return controller.apps.filter(app => app.source !== 'builtin');
    },
    openApp(appId: string) {
      controller.openApp(appId);
    },
    installHmng(bytes: Uint8Array, fileName?: string) {
      return controller.promptInstallHmng(bytes, fileName);
    },
    installHtml(html: string, fileName?: string) {
      return controller.installHtmlText(html, fileName);
    },
    lockScreen() {
      void controller.lockDesktop('signin');
    },
    logout() {
      controller.logout();
    },
    returnToStartup() {
      controller.returnToStartup();
    },
    verifyPackage(bytes: Uint8Array) {
      return controller.verifyPackage(bytes);
    },
    setPermissions(appId: string, permissions: Permission[]) {
      return controller.setAppPermissions(appId, permissions);
    },
    getController() {
      return controller;
    }
  };
  (window as unknown as { HummingOSDesktop?: typeof api }).HummingOSDesktop = api;
}

export function startDesktop(options: StartDesktopOptions = {}): StartedDesktop {
  const controller = new DesktopController(options);
  controller.startClock();
  const target = document.querySelector('#app') || document.body;
  document.documentElement.classList.add('os-desktop-active');
  let app: Record<string, any> | null = null;
  try {
    target.replaceChildren();
    app = mount(DesktopApp, { target, props: { controller } }) as Record<string, any>;
  } catch (error) {
    console.error('[HummingOS] The desktop could not be mounted', error);
    throw error;
  }
  installGlobalApi(controller);
  return {
    controller,
    destroy() {
      try {
        if (app) unmount(app);
      } catch {}
      controller.destroy();
      document.documentElement.classList.remove('os-desktop-active');
    }
  };
}

export { DesktopController };
export type { StartDesktopOptions };
