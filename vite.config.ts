import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const entries: Record<string, { input: string; out: string }> = {
  desktop: { input: 'src/desktop/main.ts', out: 'desktop.js' },
  studio: { input: 'src/app-studio/main.ts', out: 'assets/platform/studio.js' },
  'hmng-runner': { input: 'src/applications/hmng/standalone.ts', out: 'assets/platform/hmng-runner.js' }
};

export default defineConfig(() => {
  const key = process.env.PLATFORM_ENTRY || 'desktop';
  const entry = entries[key];
  if (!entry) throw new Error(`Unknown PLATFORM_ENTRY: ${key}`);
  return {
    plugins: [svelte({ emitCss: false })],
    define: {
      'process.env.NODE_ENV': JSON.stringify('production')
    },
    build: {
      outDir: '.',
      emptyOutDir: false,
      target: 'es2022',
      minify: 'esbuild',
      sourcemap: false,
      cssCodeSplit: false,
      lib: {
        entry: entry.input,
        formats: ['es'],
        fileName: () => entry.out
      },
      rollupOptions: {
        output: {
          inlineDynamicImports: true,
          entryFileNames: entry.out
        }
      }
    }
  };
});
