import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as esbuild from 'esbuild';
import { compile as compileSvelte } from 'svelte/compiler';
import type { BuildContext, ScriptRef } from './types';

const decoder = new TextDecoder();
const encoder = new TextEncoder();

export function compilerDir(): string {
  return path.dirname(fileURLToPath(import.meta.url));
}

function nodePathsFor(ctx: BuildContext): string[] {
  const candidates = [
    path.join(ctx.root, 'node_modules'),
    path.resolve(compilerDir(), '../node_modules'),
    path.resolve(compilerDir(), '../../../node_modules')
  ];
  return candidates.filter(candidate => {
    try {
      return fs.statSync(candidate).isDirectory();
    } catch {
      return false;
    }
  });
}

export function moduleIdFor(relPath: string, prefix = ''): string {
  let id = `${prefix}${relPath}`.toLowerCase().replace(/^assets\//, '').replace(/\.[^.]+$/, '').replace(/[^a-z0-9._-]+/g, '.').replace(/^[^a-z0-9]+/, '').replace(/\.+$/, '');
  if (!id) id = 'module';
  return id.slice(0, 56);
}

export function scriptLanguage(relPath: string): string {
  const extension = path.extname(relPath).toLowerCase();
  if (extension === '.ts' || extension === '.tsx' || extension === '.mts') return 'typescript';
  if (extension === '.svelte') return 'svelte';
  return 'javascript';
}

export function shouldShareReact(ctx: BuildContext): boolean {
  const reactConfig = ctx.config.adapters.react;
  if (reactConfig && reactConfig.shared === false) return false;
  if (reactConfig) return true;
  if (ctx.packageJson?.dependencies?.react) return true;
  return ctx.hasReactSource();
}

export function registerSharedReact(ctx: BuildContext): void {
  ctx.imports.react = '@hummingos/react';
  ctx.imports['react/jsx-runtime'] = '@hummingos/react';
  ctx.imports['react/jsx-dev-runtime'] = '@hummingos/react';
  ctx.imports['react-dom'] = '@hummingos/react';
  ctx.imports['react-dom/client'] = '@hummingos/react';
  ctx.addDependency('react', { version: ctx.packageJson?.dependencies?.react ?? '19', shared: true });
  ctx.addRuntime('react');
}

function sveltePlugin(ctx: BuildContext): esbuild.Plugin {
  return {
    name: 'hmng-svelte',
    setup(build) {
      build.onResolve({ filter: /\.svelte$/ }, args => {
        if (args.namespace === 'hmng-svelte') return null;
        return { path: path.resolve(args.resolveDir || ctx.root, args.path), namespace: 'hmng-svelte' };
      });
      build.onLoad({ filter: /.*/, namespace: 'hmng-svelte' }, args => {
        const source = fs.readFileSync(args.path, 'utf8');
        try {
          const result = compileSvelte(source, { filename: args.path, generate: 'client', css: 'injected' });
          for (const warning of result.warnings ?? []) ctx.addWarning(`Svelte: ${warning.message} (${path.relative(ctx.root, args.path)})`);
          return { contents: result.js.code, loader: 'js', resolveDir: path.dirname(args.path) };
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          throw new Error(`Svelte compile error in ${path.relative(ctx.root, args.path)}: ${message}`);
        }
      });
    }
  };
}

function formatEsbuildError(error: unknown, ctx: BuildContext): string {
  if (error && typeof error === 'object' && 'errors' in error) {
    const errors = (error as { errors?: { text?: string; location?: { file?: string; line?: number; column?: number } | null }[] }).errors ?? [];
    if (errors.length) {
      return errors
        .slice(0, 6)
        .map(item => `${item.text ?? 'Build error'}${item.location?.file ? ` (${path.relative(ctx.root, item.location.file)}:${item.location.line ?? 0}:${item.location.column ?? 0})` : ''}`)
        .join('\n');
    }
  }
  return error instanceof Error ? error.message : String(error);
}

export interface BundleOptions {
  entryAbs: string;
  outName: string;
  format: 'esm' | 'iife';
  svelte: boolean;
  externalReact: boolean;
  minify: boolean;
}

export interface BundleOutput {
  code: Uint8Array;
  css: { path: string; data: Uint8Array }[];
}

export async function bundleEntry(ctx: BuildContext, options: BundleOptions): Promise<BundleOutput> {
  const virtualOutDir = path.join(ctx.root, '.hmngc-out');
  const outfile = path.join(virtualOutDir, options.outName);
  const external = options.externalReact ? ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'] : [];
  let result: esbuild.BuildResult;
  try {
    result = await esbuild.build({
      absWorkingDir: ctx.root,
      entryPoints: [options.entryAbs],
      outfile,
      bundle: true,
      write: false,
      format: options.format,
      platform: 'browser',
      target: ['es2022'],
      minify: options.minify,
      external,
      jsx: 'automatic',
      jsxImportSource: 'react',
      nodePaths: nodePathsFor(ctx),
      logLevel: 'silent',
      loader: {
        '.png': 'dataurl',
        '.jpg': 'dataurl',
        '.jpeg': 'dataurl',
        '.gif': 'dataurl',
        '.svg': 'dataurl',
        '.webp': 'dataurl',
        '.woff': 'dataurl',
        '.woff2': 'dataurl',
        '.ttf': 'dataurl',
        '.otf': 'dataurl'
      },
      plugins: options.svelte ? [sveltePlugin(ctx)] : []
    });
  } catch (error) {
    throw new Error(`Bundle failed for ${path.relative(ctx.root, options.entryAbs)}: ${formatEsbuildError(error, ctx)}`);
  }
  const outputs = result.outputFiles ?? [];
  const jsFile = outputs.find(file => file.path.endsWith('.js') || file.path.endsWith('.mjs'));
  if (!jsFile) throw new Error(`esbuild produced no JavaScript output for ${path.relative(ctx.root, options.entryAbs)}.`);
  const css: BundleOutput['css'] = [];
  for (const file of outputs) {
    if (!file.path.endsWith('.css')) continue;
    const rel = path.relative(virtualOutDir, file.path).split(path.sep).join('/');
    css.push({ path: rel, data: new Uint8Array(file.contents) });
  }
  return { code: new Uint8Array(jsFile.contents), css };
}

function replaceScriptSrc(html: string, rawSrc: string, newSrc: string): string {
  const escaped = rawSrc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const pattern = new RegExp(`(<script\\b[^>]*?\\bsrc\\s*=\\s*)(["'])${escaped}\\2`, 'i');
  if (pattern.test(html)) return html.replace(pattern, (_match, prefix: string, quote: string) => `${prefix}${quote}${newSrc}${quote}`);
  return html;
}

function injectLink(html: string, href: string): string {
  const tag = `<link rel="stylesheet" href="${href}">`;
  if (/<\/head>/i.test(html)) return html.replace(/<\/head>/i, () => `${tag}\n</head>`);
  return `${tag}\n${html}`;
}

export interface HtmlBundleOptions {
  svelte: boolean;
  adapterName: string;
  extraLanguage?: string;
}

export async function bundleHtmlScripts(ctx: BuildContext, options: HtmlBundleOptions): Promise<number> {
  let bundledCount = 0;
  const usedNames = new Set<string>(ctx.out.keys());
  for (const ref of ctx.scripts as ScriptRef[]) {
    if (ref.bundled) continue;
    ref.bundled = true;
    const entryAbs = path.join(ctx.root, ref.relPath);
    const base = ref.relPath.replace(/\.[^./]+$/, '').replace(/^src\//, '').replace(/[^A-Za-z0-9._/-]/g, '-').replace(/\//g, '-');
    let outName = `assets/${base}.js`;
    let suffix = 2;
    while (usedNames.has(outName)) outName = `assets/${base}-${suffix++}.js`;
    usedNames.add(outName);

    const externalReact = shouldShareReact(ctx);
    const output = await bundleEntry(ctx, {
      entryAbs,
      outName,
      format: ref.isModule ? 'esm' : 'iife',
      svelte: options.svelte,
      externalReact,
      minify: ctx.minify
    });
    ctx.addFile(outName, output.code);

    const htmlBytes = ctx.out.get(ref.htmlPath);
    if (!htmlBytes) throw new Error(`Internal error: HTML output for ${ref.htmlPath} is missing.`);
    let html = decoder.decode(htmlBytes);
    html = replaceScriptSrc(html, ref.rawSrc, outName);
    for (const css of output.css) {
      ctx.addFile(css.path, css.data);
      html = injectLink(html, css.path);
      ctx.addModule({ id: moduleIdFor(css.path, 'style.'), type: 'css', path: css.path, language: 'css' });
      ctx.addRuntime('css');
      ctx.addLanguage('css');
    }
    ctx.out.set(ref.htmlPath, encoder.encode(html));

    const language = options.svelte && ctx.hasSvelte() ? 'svelte' : scriptLanguage(ref.relPath);
    ctx.addModule({
      id: moduleIdFor(outName, 'bundle.'),
      type: ref.isModule ? 'esm' : 'script',
      path: outName,
      language: ref.relPath.endsWith('.svelte') ? 'svelte' : language === 'svelte' ? 'svelte' : language,
      ...(externalReact ? { dependencies: ['react'] } : {})
    });
    ctx.addRuntime(ref.isModule ? 'esm' : 'javascript');
    ctx.addRuntime('javascript');
    ctx.addLanguage(language);
    if (externalReact) registerSharedReact(ctx);
    if (options.extraLanguage) ctx.addLanguage(options.extraLanguage);
    if (options.adapterName === 'webcomponents') ctx.addRuntime('webcomponents');
    bundledCount++;
  }
  return bundledCount;
}

export async function bundleModuleEntry(ctx: BuildContext, options: { svelte: boolean }): Promise<boolean> {
  const rel = ctx.config.entry.module;
  if (!rel || ctx.entryModuleOut) return false;
  const entryAbs = path.join(ctx.root, rel);
  if (!fs.existsSync(entryAbs)) throw new Error(`hmng.config.json: entry.module file was not found: ${rel}`);
  const base = path.basename(rel).replace(/\.[^.]+$/, '');
  const outName = `assets/${base}.js`;
  const externalReact = shouldShareReact(ctx);
  const output = await bundleEntry(ctx, { entryAbs, outName, format: 'esm', svelte: options.svelte, externalReact, minify: ctx.minify });
  ctx.addFile(outName, output.code);
  for (const css of output.css) {
    ctx.addFile(css.path, css.data);
    ctx.addModule({ id: moduleIdFor(css.path, 'style.'), type: 'css', path: css.path, language: 'css' });
    ctx.addRuntime('css');
    ctx.addLanguage('css');
  }
  ctx.entryModuleOut = outName;
  ctx.addModule({
    id: moduleIdFor(outName, 'entry.'),
    type: 'esm',
    path: outName,
    language: options.svelte ? 'svelte' : scriptLanguage(rel),
    entry: true,
    ...(externalReact ? { dependencies: ['react'] } : {})
  });
  ctx.addRuntime('esm');
  ctx.addRuntime('javascript');
  ctx.addLanguage(options.svelte ? 'svelte' : scriptLanguage(rel));
  if (externalReact) registerSharedReact(ctx);
  return true;
}
