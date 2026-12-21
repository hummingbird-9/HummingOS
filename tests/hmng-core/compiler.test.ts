import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { inspectPackage, readPackage, validatePackage } from '@hummingos/hmng-packager';
import { startPreviewServer } from 'hmngc';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cli = path.join(repoRoot, 'hmng', 'compiler', 'bin', 'hmngc.mjs');
const templatesDir = path.join(repoRoot, 'app-templates');
let tempRoot = '';

function runCli(args: string[], options: { cwd?: string } = {}) {
  const result = spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8', cwd: options.cwd ?? repoRoot });
  return { status: result.status ?? -1, stdout: result.stdout ?? '', stderr: result.stderr ?? '' };
}

function copyTemplate(name: string): string {
  const target = path.join(tempRoot, `${name}-${Math.random().toString(36).slice(2, 8)}`);
  fs.cpSync(path.join(templatesDir, name), target, { recursive: true });
  return target;
}

function bundleText(read: Awaited<ReturnType<typeof readPackage>>): string {
  const module = read.moduleIndex.modules.find(item => item.type === 'esm' && item.path.startsWith('app/assets/'));
  if (!module) throw new Error('No bundled ESM module was found in the package.');
  return new TextDecoder().decode(read.files[module.path]);
}

function buildTemplate(name: string): { dir: string; out: string; stdout: string } {
  const dir = copyTemplate(name);
  const out = path.join(tempRoot, `${name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.hmng`);
  const result = runCli(['build', dir, '--out', out]);
  expect(result.status, `build failed for ${name}:\n${result.stdout}\n${result.stderr}`).toBe(0);
  return { dir, out, stdout: result.stdout };
}

beforeAll(() => {
  tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'hmngc-test-'));
});

afterAll(() => {
  if (tempRoot) fs.rmSync(tempRoot, { recursive: true, force: true });
});

describe('hmngc CLI and compiler adapters', () => {
  it('creates a project from a template and builds it into one .hmng file', async () => {
    const targetDir = path.join(tempRoot, 'My First App');
    const created = runCli(['create', 'My First App', '--template', 'html', '--dir', targetDir]);
    expect(created.status, created.stderr).toBe(0);
    expect(created.stdout).toContain('com.hummingos.my-first-app');
    const config = JSON.parse(fs.readFileSync(path.join(targetDir, 'hmng.config.json'), 'utf8'));
    expect(config.id).toBe('com.hummingos.my-first-app');
    expect(config.name).toBe('My First App');
    expect(fs.readFileSync(path.join(targetDir, 'index.html'), 'utf8')).toContain('<title>My First App</title>');
    expect(fs.readFileSync(path.join(targetDir, 'package.json'), 'utf8')).toContain('"name": "my-first-app"');

    const outFile = path.join(tempRoot, 'first-app.hmng');
    const reportFile = path.join(tempRoot, 'first-app-report.json');
    const built = runCli(['build', targetDir, '--out', outFile, '--report', reportFile]);
    expect(built.status, built.stderr).toBe(0);
    expect(built.stdout).toContain('HMNG build report');
    expect(built.stdout).toContain('JavaScript');
    expect(built.stdout).toContain('Output');
    expect(fs.existsSync(outFile)).toBe(true);
    const report = JSON.parse(fs.readFileSync(reportFile, 'utf8'));
    expect(report.ok).toBe(true);
    expect(report.languages).toEqual(expect.arrayContaining(['html', 'javascript', 'css']));
    expect(report.adapters.map((adapter: { id: string }) => adapter.id)).toEqual(expect.arrayContaining(['html', 'esbuild']));
    expect(report.output ?? report.outFile).toBe(outFile);

    const bytes = new Uint8Array(fs.readFileSync(outFile));
    const validation = await validatePackage(bytes);
    expect(validation.valid, JSON.stringify(validation.errors)).toBe(true);
    const read = await readPackage(bytes);
    expect(read.manifest.id).toBe('com.hummingos.my-first-app');
    expect(read.manifest.build?.compiler).toBe('hmngc');
    expect(read.files['app/index.html']).toBeTruthy();
    expect(read.files['app/assets/app.js']).toBeTruthy();
    expect(new TextDecoder().decode(read.files['app/index.html'])).toContain('assets/app.js');
    expect(new TextDecoder().decode(read.files['app/index.html'])).toContain('styles/app.css');

    const validated = runCli(['validate', outFile]);
    expect(validated.status, validated.stderr).toBe(0);
    expect(validated.stdout).toContain('VALID');
    expect(validated.stdout).toContain('com.hummingos.my-first-app');

    const inspected = runCli(['inspect', outFile, '--json']);
    expect(inspected.status, inspected.stderr).toBe(0);
    const inspection = JSON.parse(inspected.stdout);
    expect(inspection.manifest.id).toBe('com.hummingos.my-first-app');
    expect(inspection.modules.some((module: { type: string }) => module.type === 'html')).toBe(true);
  });

  it('rejects unknown templates and non-empty target directories', () => {
    const unknown = runCli(['create', 'Bad', '--template', 'cobol', '--dir', path.join(tempRoot, 'bad-template')]);
    expect(unknown.status).not.toBe(0);
    expect(unknown.stderr).toMatch(/Unknown template/);
    expect(unknown.stderr).toContain('html');

    const existing = path.join(tempRoot, 'existing-dir');
    fs.mkdirSync(existing, { recursive: true });
    fs.writeFileSync(path.join(existing, 'file.txt'), 'x');
    const nonEmpty = runCli(['create', 'Taken', '--template', 'html', '--dir', existing]);
    expect(nonEmpty.status).not.toBe(0);
    expect(nonEmpty.stderr).toMatch(/not empty/i);
  });

  it('builds the React template with shared React imports and JSX', async () => {
    const { out } = buildTemplate('react');
    const bytes = new Uint8Array(fs.readFileSync(out));
    const read = await readPackage(bytes);
    expect(read.manifest.runtimes).toContain('react');
    expect(read.manifest.imports).toMatchObject({
      react: '@hummingos/react',
      'react-dom/client': '@hummingos/react',
      'react/jsx-runtime': '@hummingos/react'
    });
    expect(read.moduleIndex.packages).toEqual(expect.arrayContaining(['react', 'react-dom/client', 'react/jsx-runtime']));
    const bundle = bundleText(read);
    expect(bundle).toMatch(/from\s*["']react["']/);
    expect(bundle).toMatch(/from\s*["']react-dom\/client["']/);
    expect(bundle).toMatch(/react\/jsx-runtime/);
    expect(bundle).not.toContain('ReactDOM.createRoot');
    const report = await inspectPackage(bytes);
    expect(report.runtimeSummary.declared).toContain('react');
  });

  it('builds the Svelte template with compiled components and no leftover svelte imports', async () => {
    const { out } = buildTemplate('svelte');
    const bytes = new Uint8Array(fs.readFileSync(out));
    const read = await readPackage(bytes);
    expect(read.manifest.runtimes).toEqual(expect.arrayContaining(['svelte', 'html', 'esm']));
    const bundle = bundleText(read);
    expect(bundle.length).toBeGreaterThan(1000);
    expect(bundle).not.toMatch(/from\s*["']svelte(\/|["'])/);
    expect(bundle).toContain('Svelte Starter');
  });

  it('builds the Web Components template with a custom element', async () => {
    const { out } = buildTemplate('webcomponents');
    const bytes = new Uint8Array(fs.readFileSync(out));
    const read = await readPackage(bytes);
    expect(read.manifest.runtimes).toEqual(expect.arrayContaining(['webcomponents', 'html', 'esm']));
    const bundle = bundleText(read);
    expect(bundle).toMatch(/customElements\.define\(\s*["']my-counter["']/);
    expect(bundle).not.toMatch(/:\s*(string|number);/);
  });

  it('bundles multi-file TypeScript projects', async () => {
    const { out } = buildTemplate('typescript');
    const bytes = new Uint8Array(fs.readFileSync(out));
    const read = await readPackage(bytes);
    expect(read.manifest.runtimes).toContain('esm');
    const bundle = bundleText(read);
    expect(bundle).toContain('Hello,');
    expect(bundle).toContain('Count is');
    expect(bundle).not.toContain('count: number');
  });

  it('builds the wasm template with a working prebuilt WebAssembly module', async () => {
    const { out } = buildTemplate('wasm');
    const bytes = new Uint8Array(fs.readFileSync(out));
    const read = await readPackage(bytes);
    expect(read.manifest.runtimes).toContain('wasm');
    const wasmModule = read.moduleIndex.modules.find(module => module.path === 'app/wasm/math.wasm');
    expect(wasmModule).toMatchObject({ type: 'wasm' });
    const wasmBytes = read.files['app/wasm/math.wasm'];
    expect(WebAssembly.validate(wasmBytes as BufferSource)).toBe(true);
    const { instance } = await WebAssembly.instantiate(wasmBytes as BufferSource, {});
    expect((instance.exports as { add: (a: number, b: number) => number }).add(20, 22)).toBe(42);
    const bundle = bundleText(read);
    expect(bundle).toContain('wasm/math.wasm');
    expect(read.manifest.capabilities).toBeUndefined();
  });

  it('reports a clear error when a native toolchain is missing', () => {
    const probe = spawnSync('cargo', ['--version'], { encoding: 'utf8' });
    const hasCargo = !probe.error && probe.status === 0;
    if (hasCargo) return;
    const dir = copyTemplate('html');
    fs.mkdirSync(path.join(dir, 'wasm', 'src'), { recursive: true });
    fs.writeFileSync(path.join(dir, 'wasm', 'Cargo.toml'), '[package]\nname = "engine"\nversion = "0.1.0"\nedition = "2021"\n[lib]\ncrate-type = ["cdylib"]\n');
    fs.writeFileSync(path.join(dir, 'wasm', 'src', 'lib.rs'), '#[no_mangle]\npub extern "C" fn answer() -> i32 { 42 }\n');
    const out = path.join(tempRoot, 'rust-missing.hmng');
    const result = runCli(['build', dir, '--out', out]);
    expect(result.status).not.toBe(0);
    expect(`${result.stdout}\n${result.stderr}`).toMatch(/Rust adapter/);
    expect(`${result.stdout}\n${result.stderr}`).toMatch(/rustup|Rust toolchain/);
    expect(fs.existsSync(out)).toBe(false);
  });

  it('reports a clear error when the Kotlin WasmGC toolchain is missing', () => {
    const probe = spawnSync('kotlinc', ['-version'], { encoding: 'utf8' });
    const hasKotlin = !probe.error && probe.status === 0;
    if (hasKotlin) return;
    const dir = copyTemplate('wasmgc');
    const out = path.join(tempRoot, 'wasmgc-missing.hmng');
    const result = runCli(['build', dir, '--out', out]);
    expect(result.status).not.toBe(0);
    expect(`${result.stdout}\n${result.stderr}`).toMatch(/Kotlin\/WasmGC adapter/);
    expect(`${result.stdout}\n${result.stderr}`).toMatch(/kotlinc|toolchain/i);
    expect(fs.existsSync(out)).toBe(false);
  });

  it('supports package and optimize commands', async () => {
    const dir = copyTemplate('react');
    const out = path.join(tempRoot, 'pkg.hmng');
    const packaged = runCli(['package', dir, '--out', out]);
    expect(packaged.status, packaged.stderr).toBe(0);
    const optimizedOut = path.join(tempRoot, 'opt.hmng');
    const optimized = runCli(['optimize', dir, '--out', optimizedOut]);
    expect(optimized.status, optimized.stderr).toBe(0);
    const pkgBytes = new Uint8Array(fs.readFileSync(out));
    const optBytes = new Uint8Array(fs.readFileSync(optimizedOut));
    expect((await validatePackage(pkgBytes)).valid).toBe(true);
    expect((await validatePackage(optBytes)).valid).toBe(true);
    expect(optBytes.byteLength).toBeLessThanOrEqual(pkgBytes.byteLength + 64);
  });

  it('validate rejects corrupted packages with a non-zero exit code', async () => {
    const { out } = buildTemplate('html');
    const original = new Uint8Array(fs.readFileSync(out));
    const corrupted = original.slice();
    corrupted[Math.floor(corrupted.length / 2)] ^= 0xff;
    const corruptedFile = path.join(tempRoot, 'corrupted.hmng');
    fs.writeFileSync(corruptedFile, corrupted);
    const result = runCli(['validate', corruptedFile]);
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('INVALID');
    expect(result.stderr).toMatch(/HMNG_/);
    const notZip = path.join(tempRoot, 'not-zip.hmng');
    fs.writeFileSync(notZip, 'not a package');
    expect(runCli(['validate', notZip]).status).not.toBe(0);
  });

  it('serves a preview harness for hmngc run', async () => {
    const { out } = buildTemplate('html');
    const bytes = new Uint8Array(fs.readFileSync(out));
    const server = await startPreviewServer(bytes, 'Preview Test', { port: 0 });
    try {
      expect(server.url).toMatch(/^http:\/\/127\.0\.0\.1:\d+\/$/);
      const page = await fetch(server.url);
      expect(page.status).toBe(200);
      expect(page.headers.get('content-type')).toContain('text/html');
      const html = await page.text();
      expect(html).toContain('Preview Test');
      expect(html).toContain('HMNG preview');
      expect(html).toContain('__app.hmng');
      const packageResponse = await fetch(new URL('/__app.hmng', server.url));
      expect(packageResponse.status).toBe(200);
      expect(packageResponse.headers.get('content-type')).toBe('application/x-hummingos-package');
      const received = new Uint8Array(await packageResponse.arrayBuffer());
      expect(received.byteLength).toBe(bytes.byteLength);
      const missing = await fetch(new URL('/missing.txt', server.url));
      expect(missing.status).toBe(404);
    } finally {
      await server.close();
    }
  });
});
