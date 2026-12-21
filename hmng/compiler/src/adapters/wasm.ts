import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { BuildContext, CompilerAdapter } from './types';
import { moduleIdFor } from './bundler';

type AdapterOptions = Record<string, unknown>;
type WasmFeatureKey = 'gc' | 'simd' | 'threads' | 'exceptions' | 'componentModel';
const FEATURE_KEYS: WasmFeatureKey[] = ['gc', 'simd', 'threads', 'exceptions', 'componentModel'];

function toolPath(command: string): string | null {
  try {
    const result = spawnSync(command, ['--version'], { encoding: 'utf8', env: process.env });
    if (result.error) return null;
    return typeof result.status === 'number' && result.status !== 127 ? command : null;
  } catch {
    return null;
  }
}

function runTool(command: string, args: string[], options: { cwd: string; shell?: boolean }): void {
  const result = spawnSync(command, args, { cwd: options.cwd, encoding: 'utf8', env: process.env, shell: options.shell ?? false });
  if (result.error) {
    throw new Error(`Could not run "${command}": ${result.error.message}`);
  }
  if (result.status !== 0) {
    const detail = `${result.stderr || ''}\n${result.stdout || ''}`.trim().split('\n').slice(-12).join('\n');
    throw new Error(`"${command}" failed with exit code ${result.status}.${detail ? `\n${detail}` : ''}`);
  }
}

function featureFlags(ctx: BuildContext, extra: AdapterOptions | undefined): Record<WasmFeatureKey, boolean> {
  const fromConfig = { ...(ctx.config.capabilities?.wasm ?? {}) } as Record<string, unknown>;
  const fromAdapter = (ctx.config.adapters.wasm?.features ?? {}) as Record<string, unknown>;
  const fromExtra = (extra?.features ?? {}) as Record<string, unknown>;
  const flags = {} as Record<WasmFeatureKey, boolean>;
  for (const key of FEATURE_KEYS) {
    flags[key] = Boolean(fromExtra[key] ?? fromAdapter[key] ?? fromConfig[key]);
    if (flags[key]) ctx.capabilitiesWasm[key] = true;
  }
  return flags;
}

function registerWasmModule(ctx: BuildContext, relPath: string, language: string, features: Record<WasmFeatureKey, boolean>): void {
  const type = features.gc ? 'wasm-gc' : 'wasm';
  const featureRecord: Record<string, boolean> = {};
  for (const key of FEATURE_KEYS) if (features[key]) featureRecord[key] = true;
  ctx.addModule({
    id: moduleIdFor(relPath, 'wasm.'),
    type,
    path: relPath,
    language,
    ...(Object.keys(featureRecord).length ? { features: featureRecord } : {})
  });
  ctx.addRuntime('wasm');
  ctx.addLanguage(language);
  ctx.addLanguage('webassembly');
  if (features.gc) ctx.addRuntime('wasm-gc');
  if (features.simd) ctx.addRuntime('wasm-simd');
  if (features.threads) ctx.addRuntime('wasm-threads');
  if (features.exceptions) ctx.addRuntime('wasm-exceptions');
  if (features.componentModel) ctx.addRuntime('wasm-component');
}

function buildRust(ctx: BuildContext, cfg: AdapterOptions): void {
  const cargo = toolPath('cargo');
  const rustc = toolPath('rustc');
  if (!cargo && !rustc) {
    throw new Error('Rust adapter: the Rust toolchain is not installed. Install Rust from https://rustup.rs, run "rustup target add wasm32-unknown-unknown", then run hmngc build again.');
  }
  const crateRel = typeof cfg.crate === 'string' ? cfg.crate : fs.existsSync(path.join(ctx.root, 'wasm', 'Cargo.toml')) ? 'wasm' : null;
  const features = featureFlags(ctx, cfg);
  if (crateRel) {
    const crateDir = path.join(ctx.root, crateRel);
    if (!fs.existsSync(path.join(crateDir, 'Cargo.toml'))) throw new Error(`Rust adapter: Cargo.toml was not found in ${crateRel}.`);
    if (!cargo) throw new Error('Rust adapter: "cargo" is required to build a Cargo crate. Install Rust from https://rustup.rs and run "rustup target add wasm32-unknown-unknown".');
    const targetDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hmngc-rust-'));
    try {
      runTool(cargo, ['build', '--release', '--target', 'wasm32-unknown-unknown', '--target-dir', targetDir], { cwd: crateDir });
      const outDir = path.join(targetDir, 'wasm32-unknown-unknown', 'release');
      const produced = fs.readdirSync(outDir).filter(name => name.endsWith('.wasm'));
      if (!produced.length) throw new Error('Rust adapter: cargo finished but produced no .wasm file. Set [lib] crate-type = ["cdylib"] in Cargo.toml.');
      const crateName = typeof cfg.name === 'string' ? cfg.name.replace(/[^A-Za-z0-9_-]/g, '_') : null;
      const chosen = (crateName && produced.find(name => name === `${crateName}.wasm`)) || produced[0];
      const rel = typeof cfg.out === 'string' ? cfg.out.replace(/\\/g, '/') : `wasm/${chosen.replace(/\.wasm$/, '')}.wasm`;
      ctx.addFile(rel, new Uint8Array(fs.readFileSync(path.join(outDir, chosen))));
      registerWasmModule(ctx, rel, 'rust', features);
    } finally {
      fs.rmSync(targetDir, { recursive: true, force: true });
    }
    return;
  }
  if (!rustc) throw new Error('Rust adapter: "rustc" was not found. Install Rust from https://rustup.rs and run "rustup target add wasm32-unknown-unknown".');
  const sources = Array.isArray(cfg.sources) ? (cfg.sources as string[]) : ctx.files.filter(file => /^wasm\/.*\.rs$/.test(file));
  if (!sources.length) throw new Error('Rust adapter: no Rust sources were found. Add wasm/*.rs or set adapters.rust.sources in hmng.config.json.');
  for (const sourceRel of sources) {
    const sourceAbs = path.join(ctx.root, sourceRel);
    if (!fs.existsSync(sourceAbs)) throw new Error(`Rust adapter: source file not found: ${sourceRel}`);
    const name = path.basename(sourceRel).replace(/\.rs$/, '');
    const rel = sources.length === 1 && typeof cfg.out === 'string' ? cfg.out.replace(/\\/g, '/') : `wasm/${name}.wasm`;
    const tmpOut = path.join(os.tmpdir(), `hmngc-rustc-${process.pid}-${name}.wasm`);
    try {
      runTool(rustc, ['--target=wasm32-unknown-unknown', '-O', '--crate-type=cdylib', sourceAbs, '-o', tmpOut], { cwd: ctx.root });
      ctx.addFile(rel, new Uint8Array(fs.readFileSync(tmpOut)));
      registerWasmModule(ctx, rel, 'rust', features);
    } finally {
      fs.rmSync(tmpOut, { force: true });
    }
  }
}

function buildClang(ctx: BuildContext, cfg: AdapterOptions, kind: 'c' | 'cpp'): void {
  const label = kind === 'c' ? 'C' : 'C++';
  const sourcePattern = kind === 'c' ? /^wasm\/.*\.c$/ : /^wasm\/.*\.(cpp|cc|cxx)$/;
  const sources = Array.isArray(cfg.sources) ? (cfg.sources as string[]) : ctx.files.filter(file => sourcePattern.test(file));
  if (!sources.length) throw new Error(`${label} adapter: no ${label} sources were found. Add wasm/*.${kind === 'c' ? 'c' : 'cpp'} or set adapters.${kind}.sources in hmng.config.json.`);
  const compiler = toolPath(kind === 'c' ? 'clang' : 'clang++') ?? (kind === 'cpp' ? null : toolPath('clang'));
  if (!compiler) {
    throw new Error(`${label} WebAssembly adapter: clang with the wasm32 target was not found. Install LLVM (clang) or Emscripten, then run hmngc build again.`);
  }
  const features = featureFlags(ctx, cfg);
  const baseName = path.basename(sources[0]).replace(/\.[^.]+$/, '');
  const rel = typeof cfg.out === 'string' ? cfg.out.replace(/\\/g, '/') : `wasm/${baseName}.wasm`;
  const tmpOut = path.join(os.tmpdir(), `hmngc-${kind}-${process.pid}-${baseName}.wasm`);
  const extraFlags = Array.isArray(cfg.flags) ? (cfg.flags as string[]) : [];
  const args = [
    '--target=wasm32',
    '-O3',
    '-nostdlib',
    ...(kind === 'cpp' ? ['-fno-exceptions', '-fno-rtti'] : []),
    '-Wl,--no-entry',
    '-Wl,--export-all',
    '-Wl,--allow-undefined',
    ...extraFlags,
    '-o',
    tmpOut,
    ...sources.map(file => path.join(ctx.root, file))
  ];
  try {
    runTool(compiler, args, { cwd: ctx.root });
    ctx.addFile(rel, new Uint8Array(fs.readFileSync(tmpOut)));
    registerWasmModule(ctx, rel, kind === 'c' ? 'c' : 'cpp', features);
  } finally {
    fs.rmSync(tmpOut, { force: true });
  }
}

function collectGenerated(ctx: BuildContext, dir: string, relPrefix: string, features: Record<WasmFeatureKey, boolean>): void {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectGenerated(ctx, full, `${relPrefix}/${entry.name}`, features);
      continue;
    }
    if (entry.name.endsWith('.wasm')) {
      const rel = `${relPrefix}/${entry.name}`;
      ctx.addFile(rel, new Uint8Array(fs.readFileSync(full)));
      registerWasmModule(ctx, rel, 'kotlin', { ...features, gc: true });
    } else if (entry.name.endsWith('.mjs') || entry.name.endsWith('.js')) {
      const rel = `${relPrefix}/${entry.name}`;
      ctx.addFile(rel, new Uint8Array(fs.readFileSync(full)));
      ctx.addModule({ id: moduleIdFor(rel, 'kotlin.'), type: 'esm', path: rel, language: 'kotlin' });
      ctx.addRuntime('esm');
      ctx.addRuntime('wasm-gc');
      ctx.addLanguage('kotlin');
    }
  }
}

function buildKotlin(ctx: BuildContext, cfg: AdapterOptions): void {
  const features = { ...featureFlags(ctx, cfg), gc: true };
  const outputs = Array.isArray(cfg.outputs) ? (cfg.outputs as string[]) : [];
  const baseCwd = typeof cfg.cwd === 'string' ? path.join(ctx.root, cfg.cwd) : ctx.root;
  if (typeof cfg.command === 'string' && cfg.command.trim()) {
    runTool(cfg.command, [], { cwd: baseCwd, shell: true });
    if (!outputs.length) {
      throw new Error('Kotlin/WasmGC adapter: adapters.kotlin.outputs must list the files generated by adapters.kotlin.command (for example ["wasm/app.mjs", "wasm/app.wasm"]).');
    }
  } else {
    const kotlinc = toolPath('kotlinc') ?? toolPath('kotlinc-wasm');
    if (!kotlinc) {
      throw new Error('Kotlin/WasmGC adapter: the Kotlin/Wasm toolchain was not found. Install kotlinc with Wasm support or set adapters.kotlin.command in hmng.config.json to a build command that produces the WasmGC outputs.');
    }
    const sources = Array.isArray(cfg.sources) ? (cfg.sources as string[]) : ctx.files.filter(file => /^wasm\/.*\.kt$/.test(file));
    if (!sources.length) throw new Error('Kotlin/WasmGC adapter: no Kotlin sources were found. Add wasm/*.kt or set adapters.kotlin.sources.');
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hmngc-kotlin-'));
    try {
      runTool(kotlinc, ['-wasm', ...sources.map(file => path.join(ctx.root, file)), '-o', path.join(outDir, 'app')], { cwd: ctx.root });
      collectGenerated(ctx, outDir, 'wasm', features);
    } finally {
      fs.rmSync(outDir, { recursive: true, force: true });
    }
    ctx.addRuntime('wasm-gc');
    ctx.addRuntime('wasm');
    ctx.addLanguage('kotlin');
    return;
  }
  for (const outputRel of outputs) {
    const sourceAbs = path.resolve(baseCwd, outputRel);
    if (!fs.existsSync(sourceAbs)) throw new Error(`Kotlin/WasmGC adapter: expected output was not produced: ${outputRel}`);
    const rel = outputRel.replace(/\\/g, '/').replace(/^\.\//, '');
    ctx.addFile(rel, new Uint8Array(fs.readFileSync(sourceAbs)));
    if (rel.endsWith('.wasm')) registerWasmModule(ctx, rel, 'kotlin', features);
    else if (/\.m?js$/.test(rel)) {
      ctx.addModule({ id: moduleIdFor(rel, 'kotlin.'), type: 'esm', path: rel, language: 'kotlin' });
      ctx.addRuntime('esm');
      ctx.addRuntime('wasm-gc');
      ctx.addLanguage('kotlin');
    } else ctx.addWarning(`Kotlin/WasmGC adapter: output ${rel} has an unknown type and was copied as an asset.`);
  }
  ctx.addRuntime('wasm-gc');
  ctx.addRuntime('wasm');
  ctx.addLanguage('kotlin');
}

export const wasmAdapter: CompilerAdapter = {
  id: 'wasm',
  name: 'WebAssembly compiler adapters',
  languages: ['webassembly', 'rust', 'c', 'cpp', 'kotlin'],
  targets: ['wasm32', 'wasm-gc'],
  detect(ctx) {
    const adapters = ctx.config.adapters;
    if (adapters.wasm || adapters.rust || adapters.c || adapters.cpp || adapters.kotlin) return true;
    if (ctx.files.some(file => file.endsWith('.wasm'))) return true;
    if (ctx.files.some(file => /^wasm\/.*\.(rs|c|cpp|cc|kt)$/.test(file) || file === 'wasm/Cargo.toml')) return true;
    return false;
  },
  build(ctx) {
    const adapters = ctx.config.adapters;
    featureFlags(ctx, undefined);
    for (const file of ctx.files) {
      if (!file.endsWith('.wasm')) continue;
      if (file.startsWith('node_modules/') || file.startsWith('target/')) continue;
      const rel = file.startsWith('public/') ? file.slice('public/'.length) : file;
      const features = featureFlags(ctx, undefined);
      if (file.endsWith('.gc.wasm') || /(^|\/)wasm-?gc\//i.test(file)) features.gc = true;
      ctx.addFile(rel, new Uint8Array(fs.readFileSync(path.join(ctx.root, file))));
      registerWasmModule(ctx, rel, 'webassembly', features);
    }
    if (adapters.rust || fs.existsSync(path.join(ctx.root, 'wasm', 'Cargo.toml')) || ctx.files.some(file => /^wasm\/.*\.rs$/.test(file))) {
      buildRust(ctx, adapters.rust ?? {});
    }
    if (adapters.c || ctx.files.some(file => /^wasm\/.*\.c$/.test(file))) buildClang(ctx, adapters.c ?? {}, 'c');
    if (adapters.cpp || ctx.files.some(file => /^wasm\/.*\.(cpp|cc|cxx)$/.test(file))) buildClang(ctx, adapters.cpp ?? {}, 'cpp');
    if (adapters.kotlin || ctx.files.some(file => /^wasm\/.*\.kt$/.test(file))) buildKotlin(ctx, adapters.kotlin ?? {});
  }
};
