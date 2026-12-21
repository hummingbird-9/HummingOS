import { launchHmngApp, launchHtmlApp } from '../hmng/runtime';
import { HmngError } from '../hmng/errors';
import type { RuntimeAdapter, RuntimeLaunchOptions } from './types';

export async function launchWebComponentRuntime(options: RuntimeLaunchOptions) {
  const { app, container, host } = options;
  if (app.packageBytes instanceof Uint8Array) {
    return launchHmngApp({
      packageBytes: app.packageBytes,
      container,
      appId: app.id,
      title: options.title || app.name || app.id,
      permissions: options.permissions ?? app.permissions,
      host,
      sharedModules: options.sharedModules,
      dialogMessage: options.dialogMessage,
      fetch: options.fetch,
      onError: options.onError,
      onDispose: options.onDispose
    });
  }
  if (typeof app.html === 'string' && app.html.trim()) {
    return launchHtmlApp({
      html: app.html,
      files: app.files,
      htmlBasePath: app.entry || 'app/index.html',
      container,
      appId: app.id,
      title: options.title || app.name || app.id,
      permissions: options.permissions ?? app.permissions,
      window: app.window,
      host,
      dialogMessage: options.dialogMessage,
      fetch: options.fetch,
      onError: options.onError,
      onDispose: options.onDispose
    });
  }
  throw new HmngError('HMNG_BAD_REQUEST', `Web Component application "${app.id}" has no runnable content.`);
}

export const webComponentRuntimeAdapter: RuntimeAdapter = {
  id: 'webcomponents',
  label: 'Web Component application',
  description: 'Runs standard Web Components and Lit components in a sandboxed frame.',
  supports(app) {
    return app.runtime === 'webcomponents' || app.runtime === 'lit' || app.runtime === 'webcomponent';
  },
  launch: launchWebComponentRuntime
};
