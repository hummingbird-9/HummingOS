import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const compilerDir = path.resolve(scriptDir, '..');
const repoRoot = path.resolve(compilerDir, '../..');
const outfile = path.join(compilerDir, 'bin', 'hmngc.mjs');

fs.mkdirSync(path.dirname(outfile), { recursive: true });

const result = await build({
  entryPoints: [path.join(compilerDir, 'src', 'cli.ts')],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  outfile,
  external: ['esbuild'],
  banner: { js: '#!/usr/bin/env node' },
  logLevel: 'warning',
  metafile: true
});

fs.chmodSync(outfile, 0o755);
const output = result.metafile.outputs[Object.keys(result.metafile.outputs)[0]];
console.log(`Built ${path.relative(repoRoot, outfile)} (${(output.bytes / 1024).toFixed(1)} KB)`);
