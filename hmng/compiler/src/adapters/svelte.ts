import type { CompilerAdapter } from './types';
import { bundleHtmlScripts, bundleModuleEntry } from './bundler';

export const svelteAdapter: CompilerAdapter = {
  id: 'svelte',
  name: 'Svelte compiler',
  languages: ['svelte'],
  targets: ['svelte5', 'es2022'],
  detect(ctx) {
    return ctx.hasSvelte();
  },
  async build(ctx) {
    await bundleHtmlScripts(ctx, { svelte: true, adapterName: 'svelte' });
    await bundleModuleEntry(ctx, { svelte: true });
    ctx.addRuntime('svelte');
    ctx.addLanguage('svelte');
  }
};
