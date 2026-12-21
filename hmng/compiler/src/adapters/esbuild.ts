import type { CompilerAdapter } from './types';
import { bundleHtmlScripts, bundleModuleEntry } from './bundler';

export const esbuildAdapter: CompilerAdapter = {
  id: 'esbuild',
  name: 'esbuild JavaScript/TypeScript bundler',
  languages: ['javascript', 'typescript', 'jsx', 'tsx'],
  targets: ['es2022'],
  detect(ctx) {
    if (ctx.scripts.some(ref => !ref.bundled)) return true;
    if (ctx.config.entry.module && !ctx.entryModuleOut) return true;
    return false;
  },
  async build(ctx) {
    await bundleHtmlScripts(ctx, { svelte: false, adapterName: 'esbuild' });
    await bundleModuleEntry(ctx, { svelte: false });
  }
};
