import { compile as compileSvelte } from 'svelte/compiler';
import { bundleProject, sharedModuleName } from './bundler';
import { createHmng } from './hmng-bridge';
import { defaultAppId, isValidAppId, isValidVersion } from './templates';
import type { BuildReport, BuildResult, Dependency, StudioManifest, StudioProject } from './types';

export interface CompileOptions {
  minify?: boolean;
  onProgress?: (message: string) => void;
}

export interface PreparedBuild {
  files: Record<string, Uint8Array>;
  manifest: StudioManifest;
  report: BuildReport;
}

export class BuildError extends Error {
  errors: string[];
  constructor(errors: string[]) {
    super(errors.join('\n'));
    this.name = 'BuildError';
    this.errors = errors;
  }
}

const encoder = new TextEncoder();
const BINARY_EXTENSIONS = /\.(png|jpe?g|webp|gif|ico|bmp|woff2?|ttf|otf|mp3|wav|ogg|mp4|webm|wasm)$/i;

export function isBinaryName(name: string): boolean {
  return BINARY_EXTENSIONS.test(name);
}

function resolveLocal(name: string, files: Record<string, string>): string | null {
  const clean = String(name || '').split('#')[0].split('?')[0].replace(/^\.\//, '').replace(/^\//, '');
  if (!clean) return null;
  if (Object.prototype.hasOwnProperty.call(files, clean)) return clean;
  return null;
}

function escapeStyle(text: string): string {
  return text.replace(/<\/style/gi, '<\\/style');
}

function escapeScript(text: string): string {
  return text.replace(/<\/script/gi, '<\\/script');
}

function localImageDataUrl(name: string, content: string): string | null {
  const lower = name.toLowerCase();
  if (lower.endsWith('.svg')) return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(content);
  if (/^data:image\//i.test(content)) return content;
  return null;
}

export function inlineHtml(source: string, files: Record<string, string>): string {
  let html = String(source || '');
  html = html.replace(/<link\b[^>]*>/gi, tag => {
    if (!/\brel\s*=\s*["'][^"']*stylesheet[^"']*["']/i.test(tag)) return tag;
    const href = /\bhref\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1];
    if (!href) return tag;
    const local = resolveLocal(href, files);
    if (!local) return tag;
    return `<style data-source="${local}">\n${escapeStyle(files[local])}\n</style>`;
  });
  html = html.replace(/<script\b([^>]*)\bsrc\s*=\s*["']([^"']+)["']([^>]*)>\s*<\/script>/gi, (tag, before: string, src: string, after: string) => {
    const local = resolveLocal(src, files);
    if (!local) return tag;
    const attrs = (before + ' ' + after).replace(/\s+/g, ' ').trim();
    return `<script${attrs ? ' ' + attrs : ''}>\n${escapeScript(files[local])}\n</script>`;
  });
  html = html.replace(/(<img\b[^>]*\bsrc\s*=\s*["'])([^"']+)(["'][^>]*>)/gi, (tag, start: string, src: string, end: string) => {
    if (/^data:/i.test(src)) return tag;
    const local = resolveLocal(src, files);
    if (!local) return tag;
    const dataUrl = localImageDataUrl(local, files[local]);
    return dataUrl ? start + dataUrl + end : tag;
  });
  return html;
}

export function inlineProjectHtml(project: StudioProject): string {
  const html = project.files['index.html'] ?? Object.entries(project.files).find(([name]) => /\.html?$/i.test(name))?.[1] ?? '';
  return inlineHtml(html, project.files);
}

export function isPlainWebProject(project: StudioProject): boolean {
  if (project.templateKind !== 'html' && project.templateKind !== 'hmng') return false;
  if (!Object.prototype.hasOwnProperty.call(project.files, 'index.html')) return false;
  return !Object.keys(project.files).some(name => /\.(svelte|tsx?|jsx|mjs)$/i.test(name));
}

export function projectEntry(project: StudioProject): string | null {
  const html = project.files['index.html'] || '';
  const scriptTags = html.match(/<script\b[^>]*>/gi) || [];
  for (const tag of scriptTags) {
    const type = /\btype\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1] || '';
    const src = /\bsrc\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1];
    if (!src) continue;
    if (type && !/module/i.test(type)) continue;
    const local = resolveLocal(src, project.files);
    if (local) return local;
  }
  const preferredByKind: Record<string, string[]> = {
    react: ['src/main.jsx', 'src/main.tsx', 'src/index.jsx', 'src/App.jsx'],
    svelte: ['src/main.js', 'src/main.ts', 'src/index.js'],
    webcomponent: ['src/main.js', 'src/main.ts', 'src/index.js'],
    javascript: ['src/main.js', 'src/index.js', 'main.js'],
    typescript: ['src/main.ts', 'src/index.ts', 'src/main.tsx'],
    advanced: ['src/main.ts', 'src/main.js', 'src/index.ts']
  };
  const candidates = [
    ...(preferredByKind[project.templateKind] || []),
    'src/main.tsx', 'src/main.ts', 'src/main.jsx', 'src/main.js', 'src/index.ts', 'src/index.js', 'main.js'
  ];
  for (const candidate of candidates) {
    if (Object.prototype.hasOwnProperty.call(project.files, candidate)) return candidate;
  }
  return Object.keys(project.files).find(name => /\.(tsx?|jsx?|mjs|svelte)$/i.test(name)) || null;
}

export function collectLanguages(files: Record<string, string>, project: StudioProject): string[] {
  const languages = new Set<string>();
  for (const name of Object.keys(files)) {
    const lower = name.toLowerCase();
    if (lower.endsWith('.html') || lower.endsWith('.htm')) languages.add('html');
    else if (lower.endsWith('.css')) languages.add('css');
    else if (lower.endsWith('.svelte')) languages.add('svelte');
    else if (lower.endsWith('.tsx')) { languages.add('typescript'); languages.add('jsx'); }
    else if (lower.endsWith('.ts')) languages.add('typescript');
    else if (lower.endsWith('.jsx')) languages.add('jsx');
    else if (lower.endsWith('.js') || lower.endsWith('.mjs')) languages.add('javascript');
    else if (lower.endsWith('.rs')) languages.add('rust');
    else if (lower.endsWith('.c')) languages.add('c');
    else if (lower.endsWith('.cpp')) languages.add('cpp');
    else if (lower.endsWith('.kt')) languages.add('kotlin');
    else if (lower.endsWith('.wasm')) languages.add('webassembly');
  }
  if (project.templateKind === 'advanced') languages.add('webassembly');
  return Array.from(languages);
}

export function decodeIcon(icon: string): { bytes: Uint8Array; extension: string } | null {
  if (!icon || !icon.startsWith('data:image/')) return null;
  const match = /^data:image\/([a-z0-9.+-]+)(;[^,]*)?,(.*)$/i.exec(icon);
  if (!match) return null;
  const mime = match[1].toLowerCase();
  const isBase64 = /;base64/i.test(match[2] || '');
  let bytes: Uint8Array;
  if (isBase64) {
    try {
      const binary = atob(match[3]);
      bytes = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
    } catch {
      return null;
    }
  } else {
    bytes = encoder.encode(decodeURIComponent(match[3]));
  }
  const extension = mime === 'jpeg' ? 'jpg' : mime === 'svg+xml' ? 'svg' : mime === 'x-icon' || mime === 'vnd.microsoft.icon' ? 'ico' : mime;
  return { bytes, extension };
}

export function sharedImportsFor(dependencies: Dependency[]): { imports: Record<string, string>; bundled: Dependency[] } {
  const imports: Record<string, string> = {};
  const bundled: Dependency[] = [];
  for (const dep of dependencies) {
    const sharedName = dep.shared ? sharedModuleName(dep.name) : null;
    if (dep.shared && sharedName) {
      imports[dep.name] = sharedName;
      if (dep.name === 'react') {
        imports['react-dom'] = sharedName;
        imports['react-dom/client'] = sharedName;
        imports['react/jsx-runtime'] = sharedName;
      }
      if (dep.name === 'react-dom') {
        imports['react-dom'] = sharedName;
        imports['react-dom/client'] = sharedName;
      }
      if (dep.name === 'lit') imports['lit-html'] = sharedName;
    } else {
      bundled.push(dep);
    }
  }
  return { imports, bundled };
}

function assertValidProject(project: StudioProject, errors: string[]) {
  if (!String(project.name || '').trim()) errors.push('Enter an app name.');
  if (project.name.length > 60) errors.push('The app name must be 60 characters or fewer.');
  if (!isValidAppId(project.appId)) errors.push(`The app id "${project.appId}" must look like com.example.my-app (lowercase letters, digits, dots and dashes).`);
  if (!isValidVersion(project.version)) errors.push('The version must use MAJOR.MINOR.PATCH, for example 1.0.0.');
  if (!project.files['index.html'] && !Object.keys(project.files).some(name => /\.html?$/i.test(name))) errors.push('Add an index.html file to the project.');
}

function stripLocalTags(html: string, files: Record<string, string>): string {
  let output = html;
  output = output.replace(/<link\b[^>]*>/gi, tag => {
    if (!/\brel\s*=\s*["'][^"']*stylesheet[^"']*["']/i.test(tag)) return tag;
    const href = /\bhref\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1];
    if (href && resolveLocal(href, files)) return '';
    return tag;
  });
  output = output.replace(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>\s*<\/script>/gi, (tag, src: string) => {
    if (resolveLocal(src, files)) return '';
    return tag;
  });
  return output;
}

function injectBundleTags(html: string, css: boolean): string {
  let output = html;
  if (css && !/app\.css/i.test(output)) {
    const link = '  <link rel="stylesheet" href="./app.css">\n';
    output = /<\/head>/i.test(output) ? output.replace(/<\/head>/i, () => link + '</head>') : link + output;
  }
  if (!/app\.js/i.test(output)) {
    const script = '  <script type="module" src="./app.js"></script>\n';
    output = /<\/body>/i.test(output) ? output.replace(/<\/body>/i, () => script + '</body>') : output + '\n' + script;
  }
  return output;
}

function moduleTypeFor(path: string): string {
  const lower = path.toLowerCase();
  if (lower.endsWith('.html') || lower.endsWith('.htm')) return 'html';
  if (lower.endsWith('.css')) return 'css';
  if (lower.endsWith('.wasm')) return 'wasm';
  if (lower.endsWith('.js') || lower.endsWith('.mjs')) return 'esm';
  if (lower.endsWith('.json')) return 'json';
  return 'asset';
}

function moduleReports(files: Record<string, Uint8Array>) {
  return Object.entries(files).map(([path, bytes]) => ({ path, type: moduleTypeFor(path), bytes: bytes.byteLength }));
}

export async function prepareBuild(project: StudioProject, options: CompileOptions = {}): Promise<PreparedBuild> {
  const started = Date.now();
  const validationErrors: string[] = [];
  assertValidProject(project, validationErrors);
  if (validationErrors.length) throw new BuildError(validationErrors);

  const appId = project.appId || defaultAppId(project.name);
  const files: Record<string, Uint8Array> = {};
  const languages = collectLanguages(project.files, project);
  const adapters: string[] = ['html'];
  const dependencies: Dependency[] = project.dependencies.map(dep => ({ ...dep }));
  const { imports } = sharedImportsFor(dependencies);
  const hasSharedReact = Object.values(imports).includes('@hummingos/react');
  const icon = decodeIcon(project.icon);
  const iconPath = icon ? `app/icon.${icon.extension}` : undefined;

  let indexHtml = project.files['index.html'] ?? Object.entries(project.files).find(([name]) => /\.html?$/i.test(name))?.[1] ?? '';
  const runtimes: string[] = ['html'];
  const requiredRuntimes: string[] = ['html'];
  let previewHtml: string | undefined;
  const warnings: string[] = [];

  if (isPlainWebProject(project)) {
    const inlined = inlineHtml(indexHtml, project.files);
    if (project.templateKind === 'hmng') {
      runtimes.push('esm');
      requiredRuntimes.push('esm');
    }
    files['app/index.html'] = encoder.encode(inlined);
    previewHtml = inlined;
  } else {
    adapters.push('esbuild-wasm');
    runtimes.push('esm');
    requiredRuntimes.push('esm');
    const entry = projectEntry(project);
    if (!entry) throw new BuildError(['No entry script found. Add src/main.js or set a module script in index.html.']);

    const compiledSvelte: Record<string, string> = {};
    let svelteCss = '';
    const svelteWarnings: string[] = [];
    const svelteFiles = Object.entries(project.files).filter(([name]) => name.toLowerCase().endsWith('.svelte'));
    if (svelteFiles.length) {
      adapters.push('svelte');
      runtimes.push('svelte');
    }
    for (const [name, source] of svelteFiles) {
      try {
        const compiled = compileSvelte(source, { generate: 'client', dev: false, filename: name });
        compiledSvelte[name] = compiled.js.code;
        if (compiled.css?.code) svelteCss += compiled.css.code + '\n';
        for (const warning of compiled.warnings || []) svelteWarnings.push(`${name}: ${warning.message || String(warning)}`);
      } catch (error) {
        const failure = error as { message?: string; start?: { line?: number; column?: number } };
        const where = failure.start?.line ? ` at line ${failure.start.line}` : '';
        throw new BuildError([`Svelte compile error in ${name}${where}: ${failure.message || String(error)}`]);
      }
    }

    const hasJsx = project.templateKind === 'react' || Object.keys(project.files).some(name => /\.(jsx|tsx)$/i.test(name));
    options.onProgress?.('Compiling modules…');
    const bundled = await bundleProject({
      files: project.files,
      compiledSvelte,
      entry,
      sharedImports: imports,
      dependencies,
      jsxInject: hasJsx && hasSharedReact,
      minify: options.minify !== false,
      onProgress: options.onProgress
    });
    const errors = [...bundled.errors];
    warnings.push(...svelteWarnings, ...bundled.warnings);
    if (!bundled.ok) throw new BuildError(errors);

    if (imports['react'] === '@hummingos/react' && bundled.externalUsed.some(spec => spec === 'react' || spec.startsWith('react/'))) {
      runtimes.push('react');
      requiredRuntimes.push('react');
    }
    if (Object.keys(project.files).some(name => /\.svelte$/i.test(name))) runtimes.push('svelte');
    if (project.templateKind === 'webcomponent' || /customElements\.define\s*\(/.test(bundled.js)) runtimes.push('webcomponents');
    if (project.templateKind === 'advanced') {
      runtimes.push('wasm');
      requiredRuntimes.push('wasm');
    }
    const css = [svelteCss, bundled.css].filter(Boolean).join('\n');
    files['app/app.js'] = encoder.encode(bundled.js);
    if (css.trim()) files['app/app.css'] = encoder.encode(css);
    indexHtml = injectBundleTags(stripLocalTags(indexHtml, project.files), Boolean(css.trim()));
    files['app/index.html'] = encoder.encode(indexHtml);
  }

  if (icon && iconPath) files[iconPath] = icon.bytes;

  if (project.icon && !icon) warnings.push('The app icon is not a supported image and was skipped.');

  const manifest: StudioManifest = {
    format: 'hmng',
    formatVersion: 1,
    id: appId,
    name: project.name.trim().slice(0, 60),
    version: project.version.trim(),
    description: project.description.trim().slice(0, 200),
    category: project.category || 'Utilities',
    ...(iconPath ? { icon: iconPath } : {}),
    entry: { html: 'app/index.html' },
    runtimes: Array.from(new Set(runtimes)),
    requiredRuntimes: Array.from(new Set(requiredRuntimes)),
    window: { width: project.window?.width || 760, height: project.window?.height || 560, minWidth: 320, minHeight: 240, resizable: true },
    permissions: Array.from(new Set(project.permissions)),
    ...(Object.keys(imports).length ? { imports } : {}),
    ...(dependencies.length ? { dependencies: dependencies.map(dep => ({ name: dep.name, version: dep.version, shared: Boolean(dep.shared) })) } : {}),
    source: { languages, adapters },
    build: { compiler: 'hmng-studio', compilerVersion: '1.0.0' }
  };

  const report: BuildReport = {
    durationMs: Date.now() - started,
    outputSize: 0,
    modules: moduleReports(files),
    runtimes: manifest.runtimes,
    languages,
    dependencies: dependencies.map(dep => `${dep.name}@${dep.version}${dep.shared ? ' (shared)' : ''}`),
    warnings,
    errors: []
  };

  return { files, manifest, report, ...(previewHtml ? { previewHtml } : {}) };
}

export async function compileProject(project: StudioProject, options: CompileOptions = {}): Promise<BuildResult> {
  const started = Date.now();
  try {
    const prepared = await prepareBuild(project, options);
    options.onProgress?.('Writing HMNG package…');
    const created = await createHmng({ manifest: prepared.manifest as unknown as Record<string, unknown>, files: prepared.files });
    const bytes = created.bytes;
    const report: BuildReport = {
      ...prepared.report,
      outputSize: bytes.byteLength,
      durationMs: Date.now() - started
    };
    return { ok: true, bytes, manifest: prepared.manifest, files: prepared.files, report };
  } catch (error) {
    const failure = error as { errors?: string[]; message?: string };
    const errors = Array.isArray(failure.errors) && failure.errors.length ? failure.errors : [failure?.message || String(error)];
    return {
      ok: false,
      files: {},
      report: {
        durationMs: Date.now() - started,
        outputSize: 0,
        modules: [],
        runtimes: [],
        languages: [],
        dependencies: [],
        warnings: [],
        errors
      }
    };
  }
}

export function describeReport(report: BuildReport): string {
  const lines: string[] = [];
  lines.push(`Duration: ${report.durationMs} ms`);
  lines.push(`Package size: ${report.outputSize} bytes`);
  lines.push(`Runtimes: ${report.runtimes.join(', ') || 'none'}`);
  lines.push(`Languages: ${report.languages.join(', ') || 'none'}`);
  if (report.dependencies.length) lines.push(`Dependencies: ${report.dependencies.join(', ')}`);
  for (const mod of report.modules) lines.push(`  ${mod.path} · ${mod.type} · ${mod.bytes} bytes`);
  for (const warning of report.warnings) lines.push(`Warning: ${warning}`);
  for (const error of report.errors) lines.push(`Error: ${error}`);
  return lines.join('\n');
}
