import type { CompilerAdapter } from './types';
import { bundleHtmlScripts, bundleModuleEntry } from './bundler';

export const webcomponentsAdapter: CompilerAdapter = {
  id: 'webcomponents',
  name: 'Web Components / Lit runtime',
  languages: ['webcomponents', 'lit'],
  targets: ['es2022'],
  detect(ctx) {
    if (ctx.config.adapters.webcomponents || ctx.config.adapters.lit) return true;
    const hasUnbundled = ctx.scripts.some(ref => !ref.bundled);
    const hasModuleEntry = Boolean(ctx.config.entry.module);
    if (!hasUnbundled && !hasModuleEntry) return false;
    return ctx.hasCustomElements();
  },
  async build(ctx) {
    const useLit = Boolean(ctx.config.adapters.lit);
    await bundleHtmlScripts(ctx, { svelte: false, adapterName: 'webcomponents', extraLanguage: useLit ? 'lit' : 'webcomponents' });
    await bundleModuleEntry(ctx, { svelte: false });
    ctx.addRuntime('webcomponents');
    if (useLit) ctx.addRuntime('lit');
    ctx.addLanguage(useLit ? 'lit' : 'webcomponents');
  }
};
