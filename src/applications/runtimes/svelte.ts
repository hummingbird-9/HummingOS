import { launchHmngApp, launchHtmlApp } from '../hmng/runtime';
import { HmngError } from '../hmng/errors';
import type { RuntimeAdapter, RuntimeLaunchOptions } from './types';

export async function launchSvelteRuntime(options: RuntimeLaunchOptions) {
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
  throw new HmngError('HMNG_BAD_REQUEST', `Svelte application "${app.id}" has no runnable content.`);
}

export const svelteRuntimeAdapter: RuntimeAdapter = {
  id: 'svelte',
  label: 'Svelte application',
  description: 'Runs Svelte applications compiled to JavaScript and packaged as HMNG executables.',
  supports(app) {
    return app.runtime === 'svelte';
  },
  launch: launchSvelteRuntime
};
