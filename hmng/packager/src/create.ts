import { deflateSync, zipSync, type Zippable } from 'fflate';
import { HmngError } from './errors';
import { HMNG_FORMAT_VERSION, HMNG_MIMETYPE, HMNG_PATHS } from './constants';
import { packagePathError, isReservedEntry, isAppPath } from './paths';
import { computeIntegrity, utf8Bytes } from './crypto';
import { buildModuleIndex, validateModuleIndex } from './index-builder';
import { formatZodIssues, manifestSchema } from './schema';
import { resolveLimits } from './zip-reader';
import type { CreatePackageInput, HmngManifest, IntegrityRecord, ModuleIndex } from './types';

const encoder = new TextEncoder();

function toBytes(value: Uint8Array | string | { data: Uint8Array | string; mime?: string }): Uint8Array {
  if (typeof value === 'string') return encoder.encode(value);
  if (value instanceof Uint8Array) return value;
  if (value && typeof value === 'object' && 'data' in value) {
    return typeof value.data === 'string' ? encoder.encode(value.data) : value.data;
  }
  throw new HmngError('HMNG_INVALID_INPUT', 'File content must be a string, Uint8Array or { data } object.');
}

function stripUndefined(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripUndefined);
  if (value && typeof value === 'object') {
    const output: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      if (item !== undefined) output[key] = stripUndefined(item);
    }
    return output;
  }
  return value;
}

function deriveRuntimes(files: Record<string, Uint8Array>, entry: HmngManifest['entry'], manifest: Partial<HmngManifest>): string[] {
  const runtimes = new Set<string>();
  if (entry.html || (entry.variant && Object.values(entry.variant).some(item => item.html))) runtimes.add('html');
  if (entry.module || (entry.variant && Object.values(entry.variant).some(item => item.module))) runtimes.add('esm');
  if (entry.worker || (entry.variant && Object.values(entry.variant).some(item => item.worker))) runtimes.add('worker');
  const names = Object.keys(files);
  if (names.some(name => name.endsWith('.css'))) runtimes.add('css');
  if (names.some(name => name.endsWith('.js') || name.endsWith('.mjs'))) runtimes.add('esm');
  if (names.some(name => name.endsWith('.wasm'))) runtimes.add('wasm');
  if (manifest.imports && Object.values(manifest.imports).some(value => value === '@hummingos/react')) runtimes.add('react');
  if (manifest.capabilities?.wasm?.gc) { runtimes.add('wasm-gc'); runtimes.add('wasm'); }
  if (manifest.capabilities?.wasm?.simd) runtimes.add('wasm-simd');
  if (manifest.capabilities?.wasm?.threads) runtimes.add('wasm-threads');
  if (manifest.capabilities?.wasm?.exceptions) runtimes.add('wasm-exceptions');
  if (manifest.capabilities?.wasm?.componentModel) runtimes.add('wasm-component');
  if (!runtimes.size) runtimes.add('html');
  return [...runtimes];
}

function compressionLevel(data: Uint8Array, compress: boolean, maxRatio: number): 0 | 6 {
  if (!compress) return 0;
  if (data.byteLength < 64) return 6;
  try {
    const probe = deflateSync(data, { level: 6 });
    if (probe.byteLength === 0 || data.byteLength > probe.byteLength * Math.max(1, maxRatio - 1)) return 0;
  } catch {
    return 0;
  }
  return 6;
}

export function createPackage(input: CreatePackageInput): { bytes: Uint8Array; manifest: HmngManifest; integrity: IntegrityRecord; moduleIndex: ModuleIndex } {
  if (!input || typeof input !== 'object') throw new HmngError('HMNG_INVALID_INPUT', 'createPackage requires an input object.');
  const limits = resolveLimits(input.limits);
  const appFiles: Record<string, Uint8Array> = {};
  for (const [rawPath, value] of Object.entries(input.files ?? {})) {
    const problem = packagePathError(rawPath);
    if (problem) throw new HmngError('HMNG_PATH_UNSAFE', `Unsafe application file path (${problem}): ${String(rawPath)}`);
    if (isReservedEntry(rawPath)) throw new HmngError('HMNG_UNEXPECTED_ENTRY', `Application files cannot use the reserved path ${rawPath}.`);
    if (!isAppPath(rawPath)) throw new HmngError('HMNG_PATH_UNSAFE', `Application files must be stored under app/: ${rawPath}`);
    appFiles[rawPath] = toBytes(value);
  }
  if (!Object.keys(appFiles).length) throw new HmngError('HMNG_INVALID_INPUT', 'A package needs at least one application file under app/.');

  const createdAt = input.createdAt ?? input.manifest.createdAt ?? new Date().toISOString();
  const runtimes = input.manifest.runtimes && input.manifest.runtimes.length ? input.manifest.runtimes : deriveRuntimes(appFiles, input.manifest.entry, input.manifest);
  const rawManifest = stripUndefined({
    ...input.manifest,
    format: 'hmng',
    formatVersion: HMNG_FORMAT_VERSION,
    createdAt,
    runtimes,
    permissions: input.manifest.permissions ?? []
  }) as Record<string, unknown>;
  if (rawManifest.signature !== undefined) delete rawManifest.signature;
  const parsed = manifestSchema.safeParse(rawManifest);
  if (!parsed.success) throw new HmngError('HMNG_MANIFEST_INVALID', `Invalid manifest: ${formatZodIssues(parsed.error.issues)}`);
  const manifest = parsed.data as unknown as HmngManifest;

  if (manifest.icon && !appFiles[manifest.icon]) {
    throw new HmngError('HMNG_MISSING_ENTRY', `The manifest icon is missing from the package: ${manifest.icon}`);
  }

  const moduleIndex = buildModuleIndex({ manifest, files: appFiles, modules: input.modules, assets: input.assets });
  validateModuleIndex(moduleIndex, manifest, appFiles);

  const manifestBytes = utf8Bytes(`${JSON.stringify(manifest, null, 2)}\n`);
  const indexBytes = utf8Bytes(`${JSON.stringify(moduleIndex, null, 2)}\n`);
  if (manifestBytes.byteLength > limits.maxManifestSize) throw new HmngError('HMNG_LIMIT_EXCEEDED', 'The manifest exceeds the maximum manifest size.');
  const contentEntries: Record<string, Uint8Array> = { ...appFiles, [HMNG_PATHS.manifest]: manifestBytes, [HMNG_PATHS.moduleIndex]: indexBytes };
  const integrity = computeIntegrity(contentEntries);
  const integrityBytes = utf8Bytes(`${JSON.stringify(integrity, null, 2)}\n`);

  const zipInput: Record<string, [Uint8Array, { level: 0 | 6 }]> = {};
  zipInput[HMNG_PATHS.mimetype] = [encoder.encode(HMNG_MIMETYPE), { level: 0 }];
  const orderedPaths = [HMNG_PATHS.manifest, HMNG_PATHS.moduleIndex, HMNG_PATHS.integrity, ...Object.keys(appFiles).sort()];
  const compress = input.compress !== false;
  const compressible: Record<string, Uint8Array> = { ...contentEntries, [HMNG_PATHS.integrity]: integrityBytes };
  for (const path of orderedPaths) {
    const data = compressible[path];
    zipInput[path] = [data, { level: compressionLevel(data, compress, limits.maxCompressionRatio) }];
  }

  const timestamp = Math.max(Date.parse(createdAt) || Date.UTC(2000, 0, 1), Date.UTC(1980, 0, 1));
  const bytes = zipSync(zipInput as unknown as Zippable, { mtime: new Date(timestamp) });
  if (bytes.byteLength > limits.maxPackageSize) {
    throw new HmngError('HMNG_PACKAGE_TOO_LARGE', `The package is ${bytes.byteLength} bytes; the limit is ${limits.maxPackageSize}.`);
  }
  return { bytes, manifest, integrity, moduleIndex };
}
