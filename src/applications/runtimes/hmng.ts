import { HmngError } from '../hmng/errors';
import { launchHmngApp } from '../hmng/runtime';
import type { RuntimeAdapter, RuntimeLaunchOptions } from './types';

export async function launchHmngRuntime(options: RuntimeLaunchOptions) {
  const { app, container, host } = options;
  if (!(app.packageBytes instanceof Uint8Array)) {
    throw new HmngError('HMNG_BAD_REQUEST', `Application "${app.id}" does not include HMNG package bytes.`);
  }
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

export const hmngRuntimeAdapter: RuntimeAdapter = {
  id: 'hmng',
  label: 'HMNG executable',
  description: 'Validates and runs a self-contained .hmng application package with its declared permissions.',
  supports(app) {
    return app.runtime === 'hmng' || app.packageBytes instanceof Uint8Array;
  },
  launch: launchHmngRuntime
};
