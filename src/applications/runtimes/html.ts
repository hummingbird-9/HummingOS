import { HmngError } from '../hmng/errors';
import { launchHtmlApp } from '../hmng/runtime';
import type { RuntimeAdapter, RuntimeLaunchOptions } from './types';

export async function launchHtmlRuntime(options: RuntimeLaunchOptions) {
  const { app, container, host } = options;
  if (typeof app.html !== 'string' || !app.html.trim()) {
    throw new HmngError('HMNG_BAD_REQUEST', `HTML application "${app.id}" has no HTML content to launch.`);
  }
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

export const htmlRuntimeAdapter: RuntimeAdapter = {
  id: 'html',
  label: 'HTML application',
  description: 'Runs a self-contained HTML, CSS and JavaScript application in a sandboxed frame.',
  supports(app) {
    return app.runtime === 'html' || (app.runtime === 'custom' && typeof app.html === 'string');
  },
  launch: launchHtmlRuntime
};
