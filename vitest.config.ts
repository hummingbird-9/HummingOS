import { defineConfig } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import path from 'node:path';

export default defineConfig({
  plugins: [svelte()],
  resolve: {
    alias: {
      '@hummingos/hmng-packager': path.resolve(__dirname, 'hmng/packager/src/index.ts'),
      hmngc: path.resolve(__dirname, 'hmng/compiler/src/index.ts')
    }
  },
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
    testTimeout: 60000,
    hookTimeout: 60000
  }
});
