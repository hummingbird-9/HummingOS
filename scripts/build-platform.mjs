import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build as esbuild } from 'esbuild';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const only = args[0] && !args[0].startsWith('-') ? args[0] : '';

function runVite(entry) {
  console.log(`\n[build] Vite entry: ${entry}`);
  execFileSync(process.execPath, [path.join(root, 'node_modules/vite/bin/vite.js'), 'build'], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, PLATFORM_ENTRY: entry }
  });
}

async function buildReactRuntime() {
  console.log('\n[build] Shared React runtime -> assets/platform/react.js');
  fs.mkdirSync(path.join(root, 'assets/platform'), { recursive: true });
  await esbuild({
    stdin: {
      contents: [
        "import * as React from 'react';",
        "export * from 'react';",
        "export { default } from 'react';",
        "export { createRoot, hydrateRoot } from 'react-dom/client';",
        "export { createPortal, flushSync, unstable_batchedUpdates } from 'react-dom';",
        "export { jsx, jsxs, Fragment } from 'react/jsx-runtime';"
      ].join('\n'),
      resolveDir: root,
      loader: 'js',
      sourcefile: 'react-shared-entry.js'
    },
    bundle: true,
    format: 'esm',
    minify: true,
    platform: 'browser',
    target: 'es2020',
    legalComments: 'none',
    define: { 'process.env.NODE_ENV': '"production"' },
    outfile: path.join(root, 'assets/platform/react.js')
  });
  const size = fs.statSync(path.join(root, 'assets/platform/react.js')).size;
  console.log(`[build] react.js ${(size / 1024).toFixed(1)} KB`);
}

function copyEsbuildWasm() {
  const source = path.join(root, 'node_modules/esbuild-wasm/esbuild.wasm');
  const target = path.join(root, 'assets/platform/esbuild.wasm');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  if (!fs.existsSync(target) || fs.statSync(target).size !== fs.statSync(source).size) {
    fs.copyFileSync(source, target);
    console.log('[build] copied esbuild.wasm -> assets/platform/esbuild.wasm');
  }
}

function buildManifest() {
  execFileSync(process.execPath, [path.join(root, 'scripts/build-manifest.mjs')], { cwd: root, stdio: 'inherit' });
}

const tasks = {
  desktop: () => runVite('desktop'),
  studio: () => runVite('studio'),
  'hmng-runner': () => runVite('hmng-runner'),
  react: buildReactRuntime,
  wasm: copyEsbuildWasm,
  manifest: buildManifest
};

if (only) {
  if (!tasks[only]) throw new Error(`Unknown platform target: ${only}`);
  tasks[only]();
  if (only === 'desktop' || only === 'react') buildManifest();
} else {
  for (const name of ['desktop', 'react', 'studio', 'hmng-runner', 'wasm']) {
    await tasks[name]();
  }
  buildManifest();
}
