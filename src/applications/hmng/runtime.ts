import { parseHmng, type ValidatedHmng } from './archive';
import { checkCompatibility, detectWasmFeatures, selectEntry, type SelectedEntry, type WasmFeatures } from './capabilities';
import { normalizePackagePath } from './create';
import { HmngError, errorMessage } from './errors';
import {
  HMNG_FORMAT_VERSION,
  isTextMediaType,
  mediaTypeForPath,
  type HmngManifest,
  type Permission
} from './manifest';
import { bytesToBase64, decodeText, encodeText, escapeHtmlAttr, resolveFromPackage } from './util';
import { HUMMINGOS_THEME_CSS, themeBackground, themeMode } from './theme';
import { createBridgeHost, type BridgeHost, type BridgeHostExtras } from '../../sdk/bridge-host';
import { buildClientSdkSource } from '../../sdk/client-source';
import type { HostBridge } from '../../sdk/host';

export interface LaunchExtras {
  dialogMessage?: (title: string, text: string) => void | Promise<void>;
  fetch?: BridgeHostExtras['fetch'];
  maxFetchBytes?: number;
  onError?: (message: string) => void;
  onDispose?: () => void;
}

export type SharedModuleResolver = Record<string, string> | ((name: string) => Promise<string | null> | string | null);

export interface LaunchHmngOptions extends LaunchExtras {
  packageBytes: Uint8Array;
  container: HTMLElement;
  appId?: string;
  permissions?: Permission[];
  host: HostBridge;
  sharedModules?: SharedModuleResolver;
  title?: string;
}

export interface LaunchHtmlOptions extends LaunchExtras {
  html: string;
  container: HTMLElement;
  appId: string;
  title?: string;
  files?: Record<string, Uint8Array | string>;
  htmlBasePath?: string;
  permissions?: Permission[];
  window?: { width?: number; height?: number };
  host: HostBridge;
  sharedModules?: SharedModuleResolver;
}

export interface LaunchedApp {
  iframe: HTMLIFrameElement;
  manifest: HmngManifest;
  features: WasmFeatures;
  launchTimeMs: number;
  signed: boolean;
  signatureValid: boolean | null;
  publisher?: string;
  keyId?: string;
  warnings: string[];
  contentHash?: string;
  sendEvent(name: string, detail?: unknown): void;
  setPermissions(permissions: Permission[]): void;
  dispose(): void;
}

interface PreparedLaunch {
  manifest: HmngManifest;
  files: Record<string, Uint8Array>;
  entry: SelectedEntry;
  features: WasmFeatures;
  signed: boolean;
  signatureValid: boolean | null;
  publisher?: string;
  keyId?: string;
  warnings: string[];
  contentHash?: string;
}

interface IframeFileRecord {
  encoding: 'text' | 'base64';
  data: string;
  mime: string;
}

interface VfsPayload {
  token: string;
  theme: 'light' | 'dark';
  files: Record<string, IframeFileRecord>;
  imports: Record<string, string>;
}

const STATIC_SPECIFIER = /(\b(?:import|export)\s+(?:[^'";]*?\s+from\s+)?)(['"])([^'"\n]+)\2/g;
const DYNAMIC_SPECIFIER = /(\bimport\s*\(\s*)(['"])([^'"\n]+)\2/g;
const CSS_URL = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g;

export function rewriteJsSpecifiers(source: string, fromPath: string, files: Record<string, Uint8Array>): string {
  const resolveSpecifier = (specifier: string): string => {
    if (!specifier) return specifier;
    if (specifier.startsWith('hmng:/')) {
      const normalized = 'hmng:/' + (specifier.slice(6).startsWith('app/') ? specifier.slice(6) : 'app/' + specifier.slice(6).replace(/^\/+/, ''));
      return normalized;
    }
    if (!specifier.startsWith('./') && !specifier.startsWith('../') && !specifier.startsWith('/')) return specifier;
    const clean = specifier.split('#')[0].split('?')[0];
    const base = resolveFromPackage(fromPath, clean);
    const candidates = [base, base + '.js', base + '.mjs', base + '/index.js'];
    for (const candidate of candidates) {
      if (candidate && files[candidate]) return 'hmng:/' + candidate;
    }
    return specifier;
  };
  let output = source.replace(STATIC_SPECIFIER, (match, prefix: string, quote: string, specifier: string) => {
    const next = resolveSpecifier(specifier);
    if (next === specifier) return match;
    return `${prefix}${quote}${next}${quote}`;
  });
  output = output.replace(DYNAMIC_SPECIFIER, (match, prefix: string, quote: string, specifier: string) => {
    const next = resolveSpecifier(specifier);
    if (next === specifier) return match;
    return `${prefix}${quote}${next}${quote}`;
  });
  return output;
}

function dataUrlFor(path: string, files: Record<string, Uint8Array>): string {
  const mime = mediaTypeForPath(path);
  return `data:${mime};base64,${bytesToBase64(files[path])}`;
}

export function resolveLocalRef(ref: string, basePath: string, files: Record<string, Uint8Array>): string | null {
  if (!ref) return null;
  const trimmed = ref.trim();
  if (!trimmed) return null;
  if (/^(data:|blob:|https?:|mailto:|javascript:|about:|#|\/\/)/i.test(trimmed)) return null;
  if (trimmed.startsWith('hmng:/')) {
    const candidate = trimmed.slice(6).replace(/^\/+/, '');
    const normalized = candidate.startsWith('app/') ? candidate : 'app/' + candidate;
    return files[normalized] ? normalized : null;
  }
  const withoutHash = trimmed.split('#')[0].split('?')[0];
  if (!withoutHash) return null;
  let resolved: string;
  if (withoutHash.startsWith('app/')) resolved = withoutHash;
  else if (withoutHash.startsWith('/')) resolved = 'app/' + withoutHash.replace(/^\/+/, '');
  else resolved = resolveFromPackage(basePath, withoutHash);
  return resolved && files[resolved] ? resolved : null;
}

export function rewriteCssUrls(css: string, cssPath: string, files: Record<string, Uint8Array>): string {
  return css.replace(CSS_URL, (match, _quote: string, ref: string) => {
    const resolved = resolveLocalRef(ref, cssPath, files);
    if (!resolved) return match;
    return `url("${dataUrlFor(resolved, files)}")`;
  });
}

function resolveSrcset(value: string, basePath: string, files: Record<string, Uint8Array>): string {
  return value
    .split(',')
    .map(part => {
      const trimmed = part.trim();
      if (!trimmed) return trimmed;
      const pieces = trimmed.split(/\s+/);
      const resolved = resolveLocalRef(pieces[0], basePath, files);
      if (resolved) pieces[0] = dataUrlFor(resolved, files);
      return pieces.join(' ');
    })
    .join(', ');
}

function buildCsp(manifest: HmngManifest, permissions: Permission[]): string {
  const network = permissions.includes('network');
  const allowedHosts = manifest.network?.allowedHosts || [];
  const mediaExtra = network ? ['https:'] : [];
  const script = ["'unsafe-inline'", "'unsafe-eval'", "'wasm-unsafe-eval'", 'blob:', 'data:'];
  const style = ["'unsafe-inline'", 'blob:', 'data:', ...(network ? ['https:'] : [])];
  const img = ['blob:', 'data:', ...mediaExtra];
  const media = ['blob:', 'data:', ...mediaExtra];
  const font = ['blob:', 'data:', ...mediaExtra];
  const worker = ['blob:', 'data:'];
  let connect: string[];
  if (network && allowedHosts.length) {
    connect = ['blob:', 'data:'];
    for (const host of allowedHosts) {
      connect.push(`https://${host}`, `http://${host}`);
    }
  } else if (network) {
    connect = ['blob:', 'data:', 'https:', 'http:'];
  } else {
    connect = ['blob:', 'data:'];
  }
  const frame = ['blob:', 'data:', ...(network ? ['https:'] : [])];
  return [
    "default-src 'none'",
    `script-src ${script.join(' ')}`,
    `style-src ${style.join(' ')}`,
    `img-src ${img.join(' ')}`,
    `media-src ${media.join(' ')}`,
    `font-src ${font.join(' ')}`,
    `connect-src ${connect.join(' ')}`,
    `worker-src ${worker.join(' ')}`,
    `child-src ${worker.join(' ')}`,
    `frame-src ${frame.join(' ')}`,
    "object-src 'none'"
  ].join('; ');
}

const BOOTSTRAP_SOURCE = `(function () {
  'use strict';
  var payload = JSON.parse(document.getElementById('hmng-vfs').textContent);
  var theme = payload.theme === 'dark' ? 'dark' : 'light';
  if (document.documentElement) {
    document.documentElement.setAttribute('data-hummingos-theme', theme);
    document.documentElement.style.colorScheme = theme;
  }
  var encoder = new TextEncoder();
  var urls = {};
  function decodeBase64(value) {
    var binary = atob(value);
    var bytes = new Uint8Array(binary.length);
    for (var index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }
  Object.keys(payload.files).forEach(function (path) {
    var file = payload.files[path];
    var bytes = file.encoding === 'base64' ? decodeBase64(file.data) : encoder.encode(file.data);
    var blob = new Blob([bytes], { type: file.mime || 'application/octet-stream' });
    var url = URL.createObjectURL(blob);
    urls['hmng:/' + path] = url;
    if (path.indexOf('app/') === 0) urls['hmng:/' + path.slice(4)] = url;
  });
  var imports = {};
  Object.keys(urls).forEach(function (key) { imports[key] = urls[key]; });
  Object.keys(payload.imports || {}).forEach(function (key) { imports[key] = payload.imports[key]; });
  var map = document.createElement('script');
  map.type = 'importmap';
  map.textContent = JSON.stringify({ imports: imports });
  document.head.appendChild(map);
  window.__HMNG_URLS__ = urls;
  window.__HMNG_FILES__ = Object.keys(payload.files);
  window.addEventListener('error', function (event) {
    try {
      parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'error', message: String((event && event.message) || 'Script error') }, '*');
    } catch (error) {}
  });
  window.addEventListener('unhandledrejection', function (event) {
    try {
      var reason = event && event.reason;
      parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'error', message: String((reason && (reason.message || reason)) || 'Unhandled rejection') }, '*');
    } catch (error) {}
  });
  function isHomeKey(event) {
    var key = String((event && event.key) || '').toLowerCase();
    if (['meta', 'os', 'super', 'hyper'].indexOf(key) >= 0) return true;
    var code = String((event && event.code) || '');
    return ['MetaLeft', 'MetaRight', 'OSLeft', 'OSRight', 'Super_L', 'Super_R', 'Hyper_L', 'Hyper_R'].indexOf(code) >= 0;
  }
  function isTerminalKey(event) {
    if (!event || !event.ctrlKey || !event.altKey || event.metaKey) return false;
    return String(event.key || '').toLowerCase() === 't' || String(event.code || '') === 'KeyT';
  }
  function forwardKey(event, phase) {
    var home = isHomeKey(event);
    var terminal = phase === 'down' && !home && isTerminalKey(event);
    if (!home && !terminal) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.stopImmediatePropagation) event.stopImmediatePropagation();
    try {
      if (terminal) parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'homekey', phase: 'terminal', repeat: false }, '*');
      else parent.postMessage({ __hummingosRuntime: true, token: payload.token, type: 'homekey', phase: phase, repeat: Boolean(event.repeat) }, '*');
    } catch (error) {}
  }
  window.addEventListener('keydown', function (event) { forwardKey(event, 'down'); }, true);
  window.addEventListener('keyup', function (event) { forwardKey(event, 'up'); }, true);
})();`;

function randomToken(): string {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi?.getRandomValues) {
    const bytes = new Uint8Array(16);
    cryptoApi.getRandomValues(bytes);
    return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  }
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function syntheticHostPage(manifest: HmngManifest, kind: 'module' | 'worker', entryPath: string): string {
  const title = escapeHtmlAttr(manifest.name);
  const importPath = 'hmng:/' + entryPath;
  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>${title}</title><style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif}#hmng-root{height:100%}</style></head>
<body data-hmng-entry="${kind}"><div id="hmng-root"></div>
<script type="module">import '${escapeHtmlAttr(importPath)}';</script>
</body>
</html>`;
}

function insertAfterHeadStart(doc: Document, nodes: Element[]): void {
  const head = doc.head;
  const charset = head.querySelector('meta[charset]');
  let anchor: Element | null = charset || null;
  const firstExisting = charset ? charset.nextSibling : head.firstChild;
  for (const node of nodes) {
    if (anchor) head.insertBefore(node, anchor.nextSibling);
    else head.insertBefore(node, firstExisting);
    anchor = node;
  }
}

function processEntryHtml(
  source: string,
  entryPath: string,
  files: Record<string, Uint8Array>,
  options: { manifest: HmngManifest; csp: string; payloadJson: string; sdkSource: string; themeCss: string }
): string {
  const parser = new DOMParser();
  let doc: Document;
  try {
    doc = parser.parseFromString(source || '<!doctype html><html><head></head><body></body></html>', 'text/html');
  } catch {
    doc = parser.parseFromString('<!doctype html><html><head></head><body></body></html>', 'text/html');
  }
  const head = doc.head || doc.documentElement;
  if (!doc.head) {
    const newHead = doc.createElement('head');
    doc.documentElement.insertBefore(newHead, doc.documentElement.firstChild);
  }
  const activeHead = doc.head;

  activeHead.querySelectorAll('meta[http-equiv]').forEach(meta => {
    if (String(meta.getAttribute('http-equiv')).toLowerCase() === 'content-security-policy') meta.remove();
  });
  doc.querySelectorAll('base').forEach(node => node.remove());

  if (!activeHead.querySelector('meta[charset]')) {
    const charset = doc.createElement('meta');
    charset.setAttribute('charset', 'utf-8');
    activeHead.insertBefore(charset, activeHead.firstChild);
  }
  if (!doc.querySelector('title')) {
    const title = doc.createElement('title');
    title.textContent = options.manifest.name || options.manifest.id;
    activeHead.appendChild(title);
  }

  const entryDirFile = entryPath;

  for (const link of Array.from(doc.querySelectorAll('link[href]'))) {
    const rel = String(link.getAttribute('rel') || '').toLowerCase().split(/\s+/);
    if (!rel.includes('stylesheet')) continue;
    const href = link.getAttribute('href') || '';
    const resolved = resolveLocalRef(href, entryDirFile, files);
    if (!resolved) {
      if (/^(https?:)?\/\//i.test(href)) link.remove();
      continue;
    }
    const style = doc.createElement('style');
    const media = link.getAttribute('media');
    if (media) style.setAttribute('media', media);
    style.setAttribute('data-hmng-href', href);
    style.textContent = rewriteCssUrls(decodeText(files[resolved]), resolved, files);
    link.replaceWith(style);
  }

  for (const style of Array.from(doc.querySelectorAll('style'))) {
    style.textContent = rewriteCssUrls(style.textContent || '', entryDirFile, files);
  }

  for (const script of Array.from(doc.querySelectorAll('script'))) {
    const src = script.getAttribute('src');
    if (src) {
      const resolved = resolveLocalRef(src, entryDirFile, files);
      if (!resolved) {
        if (/^(https?:)?\/\//i.test(src)) script.remove();
        continue;
      }
      const type = String(script.getAttribute('type') || '').toLowerCase();
      const replacement = doc.createElement('script');
      if (type === 'module') replacement.setAttribute('type', 'module');
      const code = decodeText(files[resolved]);
      replacement.textContent = type === 'module' || /^(text|application)\/(javascript|ecmascript)/.test(type) || !type
        ? rewriteJsSpecifiers(code, resolved, files)
        : code;
      script.replaceWith(replacement);
      continue;
    }
    const type = String(script.getAttribute('type') || '').toLowerCase();
    const code = script.textContent || '';
    if (type === 'module' || /\bimport\s*[({'"]/.test(code)) {
      script.textContent = rewriteJsSpecifiers(code, entryDirFile, files);
    }
  }

  const assetTargets: Array<[string, string]> = [
    ['img', 'src'],
    ['source', 'src'],
    ['audio', 'src'],
    ['video', 'src'],
    ['video', 'poster'],
    ['track', 'src'],
    ['input', 'src'],
    ['embed', 'src'],
    ['object', 'data']
  ];
  for (const [selector, attr] of assetTargets) {
    for (const element of Array.from(doc.querySelectorAll(`${selector}[${attr}]`))) {
      const value = element.getAttribute(attr) || '';
      const resolved = resolveLocalRef(value, entryDirFile, files);
      if (resolved) element.setAttribute(attr, dataUrlFor(resolved, files));
    }
  }
  for (const element of Array.from(doc.querySelectorAll('link[href]'))) {
    const rel = String(element.getAttribute('rel') || '').toLowerCase().split(/\s+/);
    if (rel.includes('stylesheet')) continue;
    const value = element.getAttribute('href') || '';
    const resolved = resolveLocalRef(value, entryDirFile, files);
    if (resolved) element.setAttribute('href', dataUrlFor(resolved, files));
  }
  for (const element of Array.from(doc.querySelectorAll('img[srcset], source[srcset]'))) {
    const value = element.getAttribute('srcset') || '';
    element.setAttribute('srcset', resolveSrcset(value, entryDirFile, files));
  }
  for (const element of Array.from(doc.querySelectorAll('use, image'))) {
    for (const attr of ['href', 'xlink:href']) {
      const value = element.getAttribute(attr);
      if (!value) continue;
      const hashAt = value.indexOf('#');
      const base = hashAt >= 0 ? value.slice(0, hashAt) : value;
      const hash = hashAt >= 0 ? value.slice(hashAt) : '';
      const resolved = resolveLocalRef(base, entryDirFile, files);
      if (resolved) element.setAttribute(attr, dataUrlFor(resolved, files) + hash);
    }
  }

  const cspMeta = doc.createElement('meta');
  cspMeta.setAttribute('http-equiv', 'Content-Security-Policy');
  cspMeta.setAttribute('content', options.csp);

  const vfsScript = doc.createElement('script');
  vfsScript.setAttribute('type', 'application/json');
  vfsScript.setAttribute('id', 'hmng-vfs');
  vfsScript.textContent = options.payloadJson;

  const themeStyle = doc.createElement('style');
  themeStyle.setAttribute('data-hmng', 'theme');
  themeStyle.textContent = options.themeCss;

  const bootstrap = doc.createElement('script');
  bootstrap.setAttribute('data-hmng', 'bootstrap');
  bootstrap.textContent = BOOTSTRAP_SOURCE;

  const sdk = doc.createElement('script');
  sdk.setAttribute('data-hmng', 'sdk');
  sdk.textContent = options.sdkSource;

  insertAfterHeadStart(doc, [cspMeta, vfsScript, themeStyle, bootstrap, sdk]);
  return '<!doctype html>\n' + doc.documentElement.outerHTML;
}

function buildVfsPayload(
  files: Record<string, Uint8Array>,
  token: string,
  sharedImports: Record<string, string>,
  theme: 'light' | 'dark'
): VfsPayload {
  const payload: VfsPayload = { token, theme, files: {}, imports: sharedImports };
  for (const path of Object.keys(files).filter(name => name.startsWith('app/')).sort()) {
    const data = files[path];
    const mime = mediaTypeForPath(path);
    const lower = path.toLowerCase();
    if (lower.endsWith('.css')) {
      payload.files[path] = { encoding: 'text', data: rewriteCssUrls(decodeText(data), path, files), mime };
    } else if (/\.m?js$/i.test(lower)) {
      payload.files[path] = { encoding: 'text', data: rewriteJsSpecifiers(decodeText(data), path, files), mime: 'text/javascript' };
    } else if (isTextMediaType(path) && mime !== 'application/wasm') {
      payload.files[path] = { encoding: 'text', data: decodeText(data), mime };
    } else {
      payload.files[path] = { encoding: 'base64', data: bytesToBase64(data), mime };
    }
  }
  return payload;
}

async function resolveSharedImports(
  manifest: HmngManifest,
  resolver?: SharedModuleResolver
): Promise<Record<string, string>> {
  const resolved: Record<string, string> = {};
  for (const [specifier, sharedName] of Object.entries(manifest.imports || {})) {
    let url: string | null = null;
    if (typeof resolver === 'function') {
      url = await resolver(sharedName);
    } else if (resolver) {
      url = resolver[sharedName] ?? null;
    }
    if (!url) {
      throw new HmngError('HMNG_UNSUPPORTED_RUNTIME', `This application needs the shared runtime module "${sharedName}" for "${specifier}", but it is not available.`);
    }
    resolved[specifier] = url;
  }
  return resolved;
}

function filterPermissions(declared: Permission[], requested?: Permission[]): Permission[] {
  if (!requested) return declared.slice();
  const allowed = new Set(declared);
  return Array.from(new Set(requested.filter(permission => allowed.has(permission))));
}

function launchWithImports(
  prepared: PreparedLaunch,
  options: LaunchHmngOptions | LaunchHtmlOptions,
  start: number,
  token: string,
  sharedImports: Record<string, string>,
  permissions: Permission[]
): LaunchedApp {
  const { manifest, files, entry, features } = prepared;
  const theme = themeMode(safeHostTheme(options.host));
  const payload = buildVfsPayload(files, token, sharedImports, theme);
  const payloadJson = JSON.stringify(payload).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

  let htmlSource: string;
  if (entry.kind === 'html') {
    htmlSource = decodeText(files[entry.path] || new Uint8Array());
  } else {
    htmlSource = syntheticHostPage(manifest, entry.kind, entry.path);
  }

  const sdkSource = buildClientSdkSource({
    token,
    app: { id: manifest.id, name: manifest.name, version: manifest.version },
    permissions,
    theme,
    wasmFeatures: { ...features }
  });

  const documentHtml = processEntryHtml(htmlSource, entry.path, files, {
    manifest,
    csp: buildCsp(manifest, permissions),
    payloadJson,
    sdkSource,
    themeCss: HUMMINGOS_THEME_CSS
  });

  const iframe = document.createElement('iframe');
  iframe.className = 'hmng-app-frame';
  iframe.title = options.title || manifest.name || manifest.id;
  iframe.setAttribute('sandbox', 'allow-scripts allow-forms allow-modals allow-popups allow-downloads');
  iframe.setAttribute('allow', 'fullscreen; autoplay; clipboard-read; clipboard-write');
  iframe.dataset.hmngApp = manifest.id;
  iframe.style.cssText = `display:block;width:100%;height:100%;border:0;background:${themeBackground(theme)};color-scheme:${theme}`;
  options.container.appendChild(iframe);

  const host: HostBridge = {
    ...options.host,
    app: { id: manifest.id, name: manifest.name, version: manifest.version },
    permissions,
    theme: () => themeMode(safeHostTheme(options.host)),
    onThemeChange: callback => {
      if (typeof options.host.onThemeChange !== 'function') return () => {};
      const off = options.host.onThemeChange(rawTheme => {
        const next = themeMode(rawTheme);
        try {
          iframe.style.background = themeBackground(next);
          iframe.style.colorScheme = next;
        } catch {}
        callback(next);
      });
      return typeof off === 'function' ? off : () => {};
    }
  };

  let bridge: BridgeHost;
  try {
    bridge = createBridgeHost({
      iframe,
      token,
      app: host.app,
      host,
      permissions,
      extras: {
        wasmFeatures: () => ({ ...features }),
        fetch: options.fetch,
        dialogMessage: options.dialogMessage,
        allowedHosts: manifest.network?.allowedHosts,
        maxFetchBytes: options.maxFetchBytes
      }
    });
  } catch (error) {
    iframe.remove();
    throw error;
  }

  const onWindowMessage = (event: MessageEvent) => {
    try {
      if (event.source !== iframe.contentWindow) return;
    } catch {
      return;
    }
    const data = event.data as Record<string, unknown> | null;
    if (!data || data.__hummingosRuntime !== true || data.token !== token) return;
    if (data.type === 'error') {
      const message = String(data.message || 'Application error');
      console.error(`[HMNG] ${manifest.name}: ${message}`);
      options.onError?.(message);
    }
    if (data.type === 'homekey') {
      const phase = String(data.phase || '');
      try {
        window.dispatchEvent(new CustomEvent('hummingos-home-key', { detail: { phase, repeat: data.repeat === true } }));
      } catch {}
    }
  };
  window.addEventListener('message', onWindowMessage);

  let disposed = false;
  const launched: LaunchedApp = {
    iframe,
    manifest,
    features,
    launchTimeMs: Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - start),
    signed: prepared.signed,
    signatureValid: prepared.signatureValid,
    publisher: prepared.publisher,
    keyId: prepared.keyId,
    warnings: prepared.warnings.slice(),
    contentHash: prepared.contentHash,
    sendEvent(name: string, detail?: unknown) {
      bridge.sendEvent(name, detail);
    },
    setPermissions(next: Permission[]) {
      const filtered = filterPermissions(manifest.permissions, next);
      host.permissions = filtered;
      bridge.setPermissions(filtered);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      window.removeEventListener('message', onWindowMessage);
      bridge.dispose();
      try {
        iframe.src = 'about:blank';
      } catch {
        // The frame may already be detached.
      }
      iframe.remove();
      options.onDispose?.();
    }
  };

  try {
    iframe.srcdoc = documentHtml;
  } catch (error) {
    launched.dispose();
    throw new HmngError('HMNG_LAUNCH', `The application page could not be created: ${errorMessage(error)}`);
  }
  return launched;
}

function safeHostTheme(host: HostBridge): string {
  try {
    return host.theme ? host.theme() : 'light';
  } catch {
    return 'light';
  }
}

export async function launchHmngApp(options: LaunchHmngOptions): Promise<LaunchedApp> {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (!options || !(options.packageBytes instanceof Uint8Array)) throw new HmngError('HMNG_BAD_REQUEST', 'launchHmngApp needs package bytes.');
  if (!options.container) throw new HmngError('HMNG_BAD_REQUEST', 'launchHmngApp needs a container element.');
  const validated: ValidatedHmng = await parseHmng(options.packageBytes);
  const features = detectWasmFeatures();
  const compatibility = checkCompatibility(validated.manifest, features, validated.moduleIndex);
  if (!compatibility.ok) {
    throw new HmngError('HMNG_CAPABILITY', compatibility.messages.join(' ') || 'This application cannot run in this browser.');
  }
  const entry = selectEntry(validated.manifest.entry, features);
  const sharedImports = await resolveSharedImports(validated.manifest, options.sharedModules);
  const prepared: PreparedLaunch = {
    manifest: validated.manifest,
    files: validated.files,
    entry,
    features,
    signed: validated.signed,
    signatureValid: validated.signatureValid,
    publisher: validated.publisher,
    keyId: validated.keyId,
    warnings: [...validated.warnings, ...compatibility.messages],
    contentHash: validated.contentHash
  };
  const permissions = filterPermissions(validated.manifest.permissions, options.permissions);
  const token = randomToken();
  return launchWithImports(prepared, options, start, token, sharedImports, permissions);
}

export async function launchHtmlApp(options: LaunchHtmlOptions): Promise<LaunchedApp> {
  const start = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (!options || typeof options.html !== 'string') throw new HmngError('HMNG_BAD_REQUEST', 'launchHtmlApp needs HTML content.');
  if (!options.container) throw new HmngError('HMNG_BAD_REQUEST', 'launchHtmlApp needs a container element.');
  const entryPath = normalizePackagePath(options.htmlBasePath || 'app/index.html');
  if (!entryPath.startsWith('app/')) throw new HmngError('HMNG_UNSAFE_PATH', `HTML entry must be under app/: "${entryPath}".`);
  const files: Record<string, Uint8Array> = {};
  for (const [rawPath, content] of Object.entries(options.files || {})) {
    const path = normalizePackagePath(rawPath);
    if (!path.startsWith('app/')) continue;
    files[path] = typeof content === 'string' ? encodeText(content) : new Uint8Array(content);
  }
  files[entryPath] = encodeText(options.html);
  const features = detectWasmFeatures();
  const manifest: HmngManifest = {
    format: 'hmng',
    formatVersion: HMNG_FORMAT_VERSION,
    id: options.appId || 'app.local.html',
    name: options.title || options.appId || 'HTML Application',
    version: '0.0.0',
    entry: { html: entryPath },
    runtimes: ['html', 'css', 'esm', 'javascript'],
    permissions: [],
    ...(options.window ? { window: options.window } : {})
  };
  const entry: SelectedEntry = { kind: 'html', path: entryPath };
  const prepared: PreparedLaunch = {
    manifest,
    files,
    entry,
    features,
    signed: false,
    signatureValid: null,
    warnings: []
  };
  const permissions = filterPermissions(manifest.permissions, options.permissions);
  const token = randomToken();
  return launchWithImports(prepared, options, start, token, {}, permissions);
}

