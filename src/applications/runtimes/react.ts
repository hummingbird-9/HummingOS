import { HmngError } from '../hmng/errors';
import { launchHmngApp, launchHtmlApp, type SharedModuleResolver } from '../hmng/runtime';
import type { RuntimeAdapter, RuntimeLaunchOptions } from './types';

export const SHARED_REACT_MODULE = '@hummingos/react';

const runtimeCache = new Map<string, Promise<string>>();

export function loadReactRuntime(url: string | (() => string | Promise<string>)): Promise<string> {
  const key = typeof url === 'string' ? url : 'lazy:react';
  const cached = runtimeCache.get(key);
  if (cached) return cached;
  const promise = Promise.resolve()
    .then(() => (typeof url === 'function' ? url() : url))
    .then(resolved => {
      if (!resolved || typeof resolved !== 'string') throw new HmngError('HMNG_UNSUPPORTED_RUNTIME', 'The shared React runtime URL is not available.');
      return resolved;
    });
  runtimeCache.set(key, promise);
  promise.catch(() => runtimeCache.delete(key));
  return promise;
}

export function clearReactRuntimeCache(): void {
  runtimeCache.clear();
}

export function createSharedModuleUrlResolver(moduleUrls: Record<string, string>): SharedModuleResolver {
  return async name => (moduleUrls[name] ? moduleUrls[name] : null);
}

function withShared(shared: SharedModuleResolver | undefined, moduleUrl: () => Promise<string>): SharedModuleResolver {
  if (typeof shared === 'function') {
    return async name => {
      if (name === SHARED_REACT_MODULE) return moduleUrl();
      return shared(name);
    };
  }
  return async name => {
    if (name === SHARED_REACT_MODULE) return moduleUrl();
    return shared && typeof shared === 'object' && shared[name] ? String(shared[name]) : null;
  };
}

export async function launchReactRuntime(options: RuntimeLaunchOptions) {
  const { app, container, host } = options;
  if (app.packageBytes instanceof Uint8Array) {
    const reactSource = async (): Promise<string> => {
      if (typeof options.sharedModules === 'function') {
        const direct = await options.sharedModules(SHARED_REACT_MODULE);
        if (direct) return direct;
      } else if (options.sharedModules && typeof options.sharedModules === 'object' && options.sharedModules[SHARED_REACT_MODULE]) {
        return String(options.sharedModules[SHARED_REACT_MODULE]);
      }
      const record = options.sharedModules as Record<string, string> | undefined;
      const fallback = record?.url || '';
      return loadReactRuntime(() => {
        if (fallback) return fallback;
        throw new HmngError('HMNG_UNSUPPORTED_RUNTIME', 'The shared React runtime is not available. Add ./assets/platform/react.js to this HummingOS build.');
      });
    };
    return launchHmngApp({
      packageBytes: app.packageBytes,
      container,
      appId: app.id,
      title: options.title || app.name || app.id,
      permissions: options.permissions ?? app.permissions,
      host,
      sharedModules: withShared(options.sharedModules, reactSource),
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
  throw new HmngError('HMNG_BAD_REQUEST', `React application "${app.id}" has neither an HMNG package nor HTML content.`);
}

export const reactRuntimeAdapter: RuntimeAdapter = {
  id: 'react',
  label: 'React application',
  description: 'Runs a compiled React application. React and ReactDOM load on demand from the shared runtime.',
  supports(app) {
    return app.runtime === 'react';
  },
  launch: launchReactRuntime
};
