import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild';
import type { BuildContext, CompilerAdapter, ScriptRef } from './types';
import { moduleIdFor } from './bundler';

const decoder = new TextDecoder();
const encoder = new TextEncoder();

function isLocalReference(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(trimmed)) return false;
  return true;
}

function cleanReference(value: string): string {
  return value.trim().split('#')[0].split('?')[0];
}

function resolveLocal(fromHtml: string, reference: string): string | null {
  const cleaned = cleanReference(reference);
  if (!cleaned) return null;
  let joined: string;
  if (cleaned.startsWith('/')) joined = cleaned.replace(/^\/+/, '');
  else joined = path.posix.join(path.posix.dirname(fromHtml), cleaned);
  const normalized = path.posix.normalize(joined);
  if (normalized.startsWith('..') || path.posix.isAbsolute(normalized)) return null;
  return normalized;
}

function getAttribute(tag: string, name: string): { value: string; raw: string } | null {
  const pattern = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const match = tag.match(pattern);
  if (!match) return null;
  return { value: match[1] ?? match[2] ?? '', raw: match[0] };
}

function replaceAttributeValue(tag: string, name: string, newValue: string): string {
  const pattern = new RegExp(`(\\b${name}\\s*=\\s*)(?:"([^"]*)"|'([^']*)')`, 'i');
  return tag.replace(pattern, (_match, prefix: string) => `${prefix}"${newValue}"`);
}

async function minifyCss(ctx: BuildContext, css: string): Promise<string> {
  if (!ctx.minify) return css;
  try {
    const result = await esbuild.transform(css, { loader: 'css', minify: true });
    return result.code;
  } catch {
    ctx.addWarning('CSS minification failed for one stylesheet; the original CSS was kept.');
    return css;
  }
}

function htmlFiles(ctx: BuildContext): string[] {
  return ctx.files.filter(file => {
    if (!/\.html?$/i.test(file)) return false;
    if (file.startsWith('public/') || file.startsWith('node_modules/')) return false;
    const depth = file.split('/').length;
    return depth <= 3;
  });
}

export const htmlAdapter: CompilerAdapter = {
  id: 'html',
  name: 'HTML/CSS processor',
  languages: ['html', 'css'],
  targets: ['browser'],
  detect(ctx) {
    return htmlFiles(ctx).length > 0;
  },
  async build(ctx) {
    const entryHtml = ctx.config.entry.html;
    const variantHtml = new Set(Object.values(ctx.config.entry.variant ?? {}).map(item => item.html).filter(Boolean));
    for (const htmlPath of htmlFiles(ctx)) {
      let html = fs.readFileSync(path.join(ctx.root, htmlPath), 'utf8');
      const isEntry = htmlPath === entryHtml || variantHtml.has(htmlPath);
      let cssFound = /<style\b/i.test(html);

      const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
      for (const tag of linkTags) {
        const rel = getAttribute(tag, 'rel');
        if (!rel || !/\bstylesheet\b/i.test(rel.value)) continue;
        const href = getAttribute(tag, 'href');
        if (!href || !isLocalReference(href.value)) continue;
        const cssRel = resolveLocal(htmlPath, href.value);
        if (!cssRel) continue;
        const cssAbs = path.join(ctx.root, cssRel);
        if (!fs.existsSync(cssAbs)) throw new Error(`Stylesheet linked from ${htmlPath} was not found: ${href.value}`);
        const css = await minifyCss(ctx, fs.readFileSync(cssAbs, 'utf8'));
        ctx.addFile(cssRel, css);
        ctx.addModule({ id: moduleIdFor(cssRel, 'style.'), type: 'css', path: cssRel, language: 'css' });
        ctx.addRuntime('css');
        ctx.addLanguage('css');
        cssFound = true;
        const rewritten = replaceAttributeValue(tag, 'href', cssRel);
        html = html.replace(tag, () => rewritten);
      }

      const scriptTags = html.match(/<script\b[^>]*>/gi) ?? [];
      for (const tag of scriptTags) {
        const src = getAttribute(tag, 'src');
        if (!src || !isLocalReference(src.value)) continue;
        const scriptRel = resolveLocal(htmlPath, src.value);
        if (!scriptRel) continue;
        const scriptAbs = path.join(ctx.root, scriptRel);
        if (!fs.existsSync(scriptAbs)) throw new Error(`Script referenced from ${htmlPath} was not found: ${src.value}`);
        const type = getAttribute(tag, 'type');
        const isModule = Boolean(type && /\bmodule\b/i.test(type.value)) || /\.mjs$/i.test(scriptRel);
        const ref: ScriptRef = { htmlPath, rawSrc: src.value, relPath: scriptRel, isModule, bundled: false };
        ctx.scripts.push(ref);
      }

      if (cssFound) ctx.addRuntime('css');
      ctx.addFile(htmlPath, html);
      ctx.addModule({ id: moduleIdFor(htmlPath, 'page.'), type: 'html', path: htmlPath, language: 'html', entry: isEntry });
      ctx.addRuntime('html');
      ctx.addLanguage('html');
    }
  }
};

export { decoder as textDecoder, encoder as textEncoder };
