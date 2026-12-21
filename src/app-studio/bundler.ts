import * as esbuild from 'esbuild-wasm';
import type { Dependency } from './types';
import { rawSvelteSource, resolveSvelteSpecifier } from './svelte-runtime';

export interface BundleOptions {
  files: Record<string, string>;
  compiledSvelte: Record<string, string>;
  entry: string;
  sharedImports: Record<string, string>;
  dependencies: Dependency[];
  jsxInject: boolean;
  minify?: boolean;
  onProgress?: (message: string) => void;
}

export interface BundleOutput {
  ok: boolean;
  js: string;
  css: string;
  errors: string[];
  warnings: string[];
  externalUsed: string[];
  fetchedDependencies: string[];
}

const KNOWN_SHARED: Record<string, string> = {
  'react': '@hummingos/react',
  'react-dom': '@hummingos/react',
  'react-dom/client': '@hummingos/react',
  'react/jsx-runtime': '@hummingos/react',
  'react/jsx-dev-runtime': '@hummingos/react',
  'lit': '@hummingos/lit'
};

export function sharedModuleName(specifier: string): string | null {
  const direct = KNOWN_SHARED[specifier];
  if (direct) return direct;
  if (specifier.startsWith('react-dom/')) return '@hummingos/react';
  if (specifier.startsWith('react/')) return '@hummingos/react';
  return null;
}

let initPromise: Promise<void> | null = null;

export function ensureEsbuild(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      if (typeof window === 'undefined') {
        await (esbuild as unknown as { initialize: (options: Record<string, unknown>) => Promise<void> }).initialize({ worker: false });
      } else {
        const wasmURL = new URL('./assets/platform/esbuild.wasm', document.baseURI).href;
        await (esbuild as unknown as { initialize: (options: Record<string, unknown>) => Promise<void> }).initialize({ wasmURL, worker: false });
      }
    })().catch(error => {
      initPromise = null;
      throw error;
    });
  }
  return initPromise;
}

const memoryDeps = new Map<string, string>();
const DB_NAME = 'hummingos-studio-deps';
const DB_STORE = 'deps';

function openDepsDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise(resolve => {
    try {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function readCachedDependency(key: string): Promise<string | null> {
  if (memoryDeps.has(key)) return memoryDeps.get(key) || null;
  const db = await openDepsDb();
  if (!db) return null;
  const text = await new Promise<string | null>(resolve => {
    try {
      const tx = db.transaction(DB_STORE, 'readonly');
      const request = tx.objectStore(DB_STORE).get(key);
      request.onsuccess = () => resolve(typeof request.result === 'string' ? request.result : null);
      request.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  db.close();
  if (text) memoryDeps.set(key, text);
  return text;
}

async function writeCachedDependency(key: string, text: string): Promise<void> {
  memoryDeps.set(key, text);
  const db = await openDepsDb();
  if (!db) return;
  await new Promise<void>(resolve => {
    try {
      const tx = db.transaction(DB_STORE, 'readwrite');
      tx.objectStore(DB_STORE).put(text, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
      tx.onabort = () => resolve();
    } catch {
      resolve();
    }
  });
  db.close();
}

export function dependencyUrl(specifier: string, dependencies: Dependency[]): string | null {
  const entry = dependencies.find(dep => specifier === dep.name || specifier.startsWith(dep.name + '/'));
  if (!entry) return null;
  const subpath = specifier === entry.name ? '' : specifier.slice(entry.name.length + 1);
  const version = String(entry.version || 'latest').replace(/^v/, '');
  const base = `https://cdn.jsdelivr.net/npm/${entry.name}@${version}`;
  return subpath ? `${base}/${subpath}/+esm` : `${base}/+esm`;
}

const VIRTUAL_SHIMS: Record<string, string> = {
  'esm-env': 'export const DEV = false; export const BROWSER = true; export const NODE = false; export const SSR = false; export const TEST = false; export const RAF = typeof requestAnimationFrame === "function" ? requestAnimationFrame.bind(globalThis) : (cb) => setTimeout(cb, 16);',
  'trusted-types': 'export default {};',
  'react-shim': 'import React from "react"; export { React }; export default React;',
  'empty': 'export {};'
};

function loaderFor(path: string): string {
  const lower = path.toLowerCase();
  if (lower.endsWith('.svelte')) return 'js';
  if (lower.endsWith('.tsx')) return 'tsx';
  if (lower.endsWith('.ts') || lower.endsWith('.mts')) return 'ts';
  if (lower.endsWith('.jsx')) return 'jsx';
  if (lower.endsWith('.json')) return 'json';
  if (lower.endsWith('.css')) return 'css';
  if (lower.endsWith('.txt')) return 'text';
  return 'js';
}

function normalizePath(path: string): string {
  return path.replace(/\\/g, '/').replace(/^\.\//, '');
}

export async function bundleProject(options: BundleOptions): Promise<BundleOutput> {
  const output: BundleOutput = {
    ok: false, js: '', css: '', errors: [], warnings: [],
    externalUsed: [], fetchedDependencies: []
  };

  const projectFiles = new Map<string, string>();
  for (const [name, content] of Object.entries(options.files)) {
    const path = normalizePath(name);
    if (typeof content !== 'string') continue;
    projectFiles.set('/project/' + path, content);
  }
  for (const [name, content] of Object.entries(options.compiledSvelte)) {
    projectFiles.set('/project/' + normalizePath(name), content);
  }
  const externals = new Set(Object.keys(options.sharedImports));
  const projectEntries = Array.from(projectFiles.keys());

  const resolveProjectFile = (candidate: string): string | null => {
    if (projectFiles.has(candidate)) return candidate;
    const suffixes = ['', '.ts', '.tsx', '.js', '.jsx', '.mjs', '.json', '.svelte', '.css'];
    for (const suffix of suffixes) {
      if (suffix && projectFiles.has(candidate + suffix)) return candidate + suffix;
    }
    for (const suffix of ['.ts', '.tsx', '.js', '.jsx', '.mjs']) {
      if (projectFiles.has(candidate + '/index' + suffix)) return candidate + '/index' + suffix;
    }
    return null;
  };

  const plugin: esbuild.Plugin = {
    name: 'hummingos-studio',
    setup(build) {
      build.onResolve({ filter: /.*/ }, args => {
        const spec = args.path;
        if (args.kind === 'entry-point') {
          const raw = normalizePath(spec).replace(/^\/+/, '');
          if (raw.startsWith('virtual/')) return { path: raw.slice('virtual/'.length), namespace: 'virtual' };
          const relative = raw.startsWith('project/') ? raw.slice('project/'.length) : raw;
          const resolved = resolveProjectFile('/project/' + relative);
          if (!resolved) return { errors: [{ text: `Entry file not found: ${spec}` }] };
          return { path: resolved, namespace: 'project' };
        }
        if (spec.startsWith('/virtual/')) {
          return { path: spec.slice('/virtual/'.length), namespace: 'virtual' };
        }
        if (spec === 'esm-env' || spec === 'trusted-types') {
          return { path: spec, namespace: 'virtual' };
        }
        if (spec === '#client/constants') {
          return { path: 'internal/client/constants.js', namespace: 'svelte-raw' };
        }
        if (spec === '#client' || spec === '#shared') {
          return { path: 'empty', namespace: 'virtual' };
        }
        if (spec === 'svelte' || spec.startsWith('svelte/')) {
          const mapped = resolveSvelteSpecifier(spec);
          if (mapped) return { path: mapped, namespace: 'svelte-raw' };
          return { errors: [{ text: `Svelte module not available in App Studio: ${spec}` }] };
        }
        if (/^https:\/\//.test(spec)) {
          return { path: spec, namespace: 'remote' };
        }
        if (spec.startsWith('./') || spec.startsWith('../') || spec.startsWith('/')) {
          const importer = args.importer || '';
          if (args.namespace === 'svelte-raw') {
            const baseParts = importer.split('/');
            baseParts.pop();
            const resolved = resolveRelative(baseParts.join('/'), spec).replace(/^\/+/, '');
            const candidates = [resolved, resolved + '.js', resolved + '/index.js'];
            const found = candidates.find(item => rawSvelteSource(item) !== null);
            if (found) return { path: found, namespace: 'svelte-raw' };
            return { errors: [{ text: `Svelte runtime module not found: ${spec}` }] };
          }
          if (args.namespace === 'remote' || /^https:\/\//.test(importer)) {
            try {
              return { path: new URL(spec, importer).href, namespace: 'remote' };
            } catch {
              return { errors: [{ text: `Could not resolve ${spec}` }] };
            }
          }
          const importerPath = importer.startsWith('/project/') ? importer : '/project/' + normalizePath(importer);
          const dir = importerPath.slice(0, importerPath.lastIndexOf('/'));
          const target = resolveRelative(dir.slice('/project'.length), spec);
          const resolved = resolveProjectFile('/project' + target);
          if (resolved) return { path: resolved, namespace: 'project' };
          return { errors: [{ text: `Could not find "${spec}" imported from ${importer.replace('/project/', '')}` }] };
        }
        if (externals.has(spec)) {
          if (!output.externalUsed.includes(spec)) output.externalUsed.push(spec);
          return { path: spec, external: true };
        }
        const remoteUrl = dependencyUrl(spec, options.dependencies);
        if (remoteUrl) return { path: remoteUrl, namespace: 'remote' };
        return { errors: [{ text: `Package "${spec}" is not listed in Dependencies. Add it in App settings.` }] };
      });

      build.onLoad({ filter: /.*/, namespace: 'project' }, args => {
        const contents = projectFiles.get(args.path);
        if (contents === undefined) return { errors: [{ text: `Missing project file ${args.path}` }] };
        return { contents, loader: loaderFor(args.path) as esbuild.Loader };
      });

      build.onLoad({ filter: /.*/, namespace: 'virtual' }, args => {
        const contents = VIRTUAL_SHIMS[args.path];
        if (contents === undefined) return { errors: [{ text: `Unknown virtual module ${args.path}` }] };
        return { contents, loader: 'js' };
      });

      build.onLoad({ filter: /.*/, namespace: 'svelte-raw' }, args => {
        const contents = rawSvelteSource(args.path);
        if (contents === null) return { errors: [{ text: `Svelte runtime file missing: ${args.path}` }] };
        return { contents, loader: 'js' };
      });

      build.onLoad({ filter: /.*/, namespace: 'remote' }, async args => {
        try {
          const text = await fetchRemoteDependency(args.path);
          if (!output.fetchedDependencies.includes(args.path)) output.fetchedDependencies.push(args.path);
          return { contents: text, loader: 'js' };
        } catch (error) {
          return { errors: [{ text: `Could not download dependency ${args.path}: ${(error as Error)?.message || String(error)}` }] };
        }
      });
    }
  };

  try {
    await ensureEsbuild();
    options.onProgress?.('Bundling modules…');
    const result = await esbuild.build({
      entryPoints: ['/project/' + normalizePath(options.entry)],
      bundle: true,
      write: false,
      outdir: '/out',
      format: 'esm',
      target: ['es2022'],
      minify: options.minify !== false,
      jsx: 'transform',
      inject: options.jsxInject ? ['/virtual/react-shim'] : [],
      plugins: [plugin],
      logLevel: 'silent',
      define: { 'process.env.NODE_ENV': '"production"', global: 'globalThis' }
    });
    for (const file of result.outputFiles || []) {
      const path = file.path || '';
      if (path.endsWith('.css')) output.css += file.text + '\n';
      else if (path.endsWith('.js') || path.endsWith('.mjs')) output.js += file.text + '\n';
    }
    for (const warning of result.warnings || []) {
      output.warnings.push(warning.text || String(warning));
    }
    if (!output.js) {
      output.errors.push('The bundler did not produce a JavaScript file.');
    } else {
      output.ok = true;
    }
  } catch (error) {
    const failure = error as { errors?: { text?: string; location?: { file?: string; line?: number } }[]; message?: string };
    if (Array.isArray(failure.errors) && failure.errors.length) {
      for (const item of failure.errors) {
        const where = item.location?.file ? ` (${item.location.file.replace('/project/', '')}${item.location.line ? ':' + item.location.line : ''})` : '';
        output.errors.push(String(item.text || 'Build error') + where);
      }
    } else {
      output.errors.push(failure?.message || String(error));
    }
  }
  void projectEntries;
  return output;
}

export async function fetchRemoteDependency(url: string): Promise<string> {
  const cached = await readCachedDependency(url);
  if (cached !== null) return cached;
  const response = await fetch(url, { mode: 'cors', credentials: 'omit' });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const text = await response.text();
  if (text.length > 8 * 1024 * 1024) throw new Error('Dependency is larger than 8 MB.');
  await writeCachedDependency(url, text);
  return text;
}

function resolveRelative(baseDir: string, relative: string): string {
  const base = baseDir.split('/').filter(Boolean);
  const parts = relative.split('/');
  for (const part of parts) {
    if (!part || part === '.') continue;
    if (part === '..') base.pop();
    else base.push(part);
  }
  return '/' + base.join('/');
}
