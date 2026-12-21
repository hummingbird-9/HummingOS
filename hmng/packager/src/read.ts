import { HmngError, isHmngError } from './errors';
import { HMNG_FORMAT_VERSION, HMNG_MIMETYPE, HMNG_PATHS } from './constants';
import { packagePathError, isReservedEntry, isAppPath } from './paths';
import { sha256Hex, verifyIntegrity, verifySignatureRecord, utf8Bytes } from './crypto';
import { extractZipEntries, parseZipDirectory, resolveLimits, type ParsedZipEntry } from './zip-reader';
import { validateModuleIndex, mediaTypeForPath, inferModuleType, stableStringify } from './index-builder';
import { formatZodIssues, integritySchema, manifestSchema, moduleIndexSchema, signatureSchema } from './schema';
import type {
  HmngManifest,
  InspectionReport,
  IntegrityRecord,
  ModuleIndex,
  ReadPackageOptions,
  ReadPackageResult,
  SignatureRecord,
  ValidationReport
} from './types';

const decoder = new TextDecoder('utf-8', { fatal: true });

function decodeJson(bytes: Uint8Array, code: HmngErrorCodeLike, label: string): unknown {
  let text: string;
  try {
    text = decoder.decode(bytes);
  } catch {
    throw new HmngError(code, `${label} is not valid UTF-8.`);
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new HmngError(code, `${label} is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
}

type HmngErrorCodeLike = ConstructorParameters<typeof HmngError>[0];

function validateZipPathsAndReserved(entries: ParsedZipEntry[]): void {
  for (const entry of entries) {
    const problem = packagePathError(entry.path);
    if (problem) throw new HmngError('HMNG_PATH_UNSAFE', `Unsafe package path (${problem}): ${JSON.stringify(entry.path)}`);
    if (entry.path === 'mimetype' || isReservedEntry(entry.path)) continue;
    if (entry.path.startsWith('META-INF/')) continue;
    if (!isAppPath(entry.path)) throw new HmngError('HMNG_UNEXPECTED_ENTRY', `Unexpected package entry at the top level: ${entry.path}`);
  }
}

export function readPackageSync(bytes: Uint8Array, options: ReadPackageOptions = {}): ReadPackageResult {
  if (!(bytes instanceof Uint8Array)) throw new HmngError('HMNG_INVALID_INPUT', 'Package data must be a Uint8Array.');
  const limits = resolveLimits(options.limits);
  if (bytes.byteLength === 0) throw new HmngError('HMNG_ZIP_INVALID', 'The package is empty.');
  if (bytes.byteLength > limits.maxPackageSize) {
    throw new HmngError('HMNG_PACKAGE_TOO_LARGE', `The package is ${bytes.byteLength} bytes; the limit is ${limits.maxPackageSize}.`);
  }

  const zip = parseZipDirectory(bytes, limits);
  const entries: Record<string, Uint8Array> = extractZipEntries(bytes, zip.entries);

  const first = zip.entries[0];
  if (!first || first.path !== HMNG_PATHS.mimetype) throw new HmngError('HMNG_MIMETYPE_INVALID', 'The first archive entry must be "mimetype".');
  if (first.method !== 0) throw new HmngError('HMNG_MIMETYPE_INVALID', 'The "mimetype" entry must be stored uncompressed.');
  const mimetypeText = decoder.decode(entries[HMNG_PATHS.mimetype] ?? new Uint8Array());
  if (mimetypeText !== HMNG_MIMETYPE) throw new HmngError('HMNG_MIMETYPE_INVALID', 'The package media type is not application/x-hummingos-package.');

  validateZipPathsAndReserved(zip.entries);

  for (const required of [HMNG_PATHS.manifest, HMNG_PATHS.moduleIndex, HMNG_PATHS.integrity]) {
    if (!entries[required]) throw new HmngError('HMNG_MISSING_ENTRY', `The package is missing ${required}.`);
  }

  const manifestBytes = entries[HMNG_PATHS.manifest];
  if (manifestBytes.byteLength > limits.maxManifestSize) throw new HmngError('HMNG_LIMIT_EXCEEDED', 'The manifest exceeds the maximum manifest size.');
  const rawManifest = decodeJson(manifestBytes, 'HMNG_MANIFEST_INVALID', 'hmng.json');
  if (!rawManifest || typeof rawManifest !== 'object' || Array.isArray(rawManifest)) {
    throw new HmngError('HMNG_MANIFEST_INVALID', 'hmng.json must contain a JSON object.');
  }
  const rawRecord = rawManifest as Record<string, unknown>;
  if (rawRecord.format !== 'hmng') throw new HmngError('HMNG_MANIFEST_INVALID', 'hmng.json format must be "hmng".');
  if (typeof rawRecord.formatVersion === 'number' && rawRecord.formatVersion > HMNG_FORMAT_VERSION) {
    throw new HmngError('HMNG_VERSION_UNSUPPORTED', `This package uses HMNG format version ${rawRecord.formatVersion}; this reader supports version ${HMNG_FORMAT_VERSION}.`);
  }
  if (rawRecord.formatVersion !== HMNG_FORMAT_VERSION) {
    throw new HmngError('HMNG_MANIFEST_INVALID', `Unsupported HMNG format version: ${String(rawRecord.formatVersion)}.`);
  }
  const parsedManifest = manifestSchema.safeParse(rawManifest);
  if (!parsedManifest.success) throw new HmngError('HMNG_MANIFEST_INVALID', `Invalid manifest: ${formatZodIssues(parsedManifest.error.issues)}`);
  const manifest = parsedManifest.data as unknown as HmngManifest;

  if (manifest.icon && !entries[manifest.icon]) throw new HmngError('HMNG_MISSING_ENTRY', `The manifest icon is missing from the package: ${manifest.icon}`);

  const rawIndex = decodeJson(entries[HMNG_PATHS.moduleIndex], 'HMNG_INDEX_INVALID', 'index/modules.json');
  const parsedIndex = moduleIndexSchema.safeParse(rawIndex);
  if (!parsedIndex.success) throw new HmngError('HMNG_INDEX_INVALID', `Invalid module index: ${formatZodIssues(parsedIndex.error.issues)}`);
  const moduleIndex = parsedIndex.data as unknown as ModuleIndex;
  validateModuleIndex(moduleIndex, manifest, entries);

  const rawIntegrity = decodeJson(entries[HMNG_PATHS.integrity], 'HMNG_INTEGRITY_INVALID', 'integrity.json');
  const parsedIntegrity = integritySchema.safeParse(rawIntegrity);
  if (!parsedIntegrity.success) throw new HmngError('HMNG_INTEGRITY_INVALID', `Invalid integrity record: ${formatZodIssues(parsedIntegrity.error.issues)}`);
  const integrity = parsedIntegrity.data as unknown as IntegrityRecord;
  verifyIntegrity(integrity, entries);

  const warnings: string[] = [];
  let signed = false;
  let signatureValid: boolean | null = null;
  let publisher: string | undefined;
  let keyId: string | undefined;
  const signatureBytes = entries[HMNG_PATHS.signature];
  if (manifest.signature) {
    if (manifest.signature.path !== HMNG_PATHS.signature) throw new HmngError('HMNG_SIGNATURE_INVALID', 'The manifest signature path must be META-INF/signature.json.');
    if (!signatureBytes) throw new HmngError('HMNG_SIGNATURE_INVALID', 'The manifest declares a signature, but META-INF/signature.json is missing.');
    const rawSignature = decodeJson(signatureBytes, 'HMNG_SIGNATURE_INVALID', 'META-INF/signature.json');
    const parsedSignature = signatureSchema.safeParse(rawSignature);
    if (!parsedSignature.success) throw new HmngError('HMNG_SIGNATURE_INVALID', `Invalid signature record: ${formatZodIssues(parsedSignature.error.issues)}`);
    const record = parsedSignature.data as unknown as SignatureRecord;
    if (record.algorithm !== 'Ed25519') throw new HmngError('HMNG_SIGNATURE_INVALID', `Unsupported signature algorithm: ${String(record.algorithm)}`);
    if (options.skipSignature) {
      warnings.push('Signature verification was skipped.');
    } else if (!verifySignatureRecord(entries[HMNG_PATHS.integrity], record)) {
      throw new HmngError('HMNG_SIGNATURE_INVALID', 'The publisher signature is not valid for this package.');
    }
    signed = true;
    signatureValid = options.skipSignature ? null : true;
    publisher = record.publisher;
    keyId = record.keyId;
  } else if (signatureBytes) {
    warnings.push('META-INF/signature.json is present but the manifest does not declare a signature.');
  }

  const files: Record<string, Uint8Array> = {};
  for (const [path, data] of Object.entries(entries)) {
    if (isAppPath(path)) files[path] = data;
  }
  if (!Object.keys(files).length) throw new HmngError('HMNG_MISSING_ENTRY', 'The package contains no application files under app/.');

  return {
    manifest,
    moduleIndex,
    integrity,
    files,
    signed,
    signatureValid,
    publisher,
    keyId,
    warnings,
    details: {
      entries: zip.entries.map(entry => ({
        path: entry.path,
        method: entry.method,
        compressedSize: entry.compressedSize,
        uncompressedSize: entry.uncompressedSize
      })),
      packageSize: bytes.byteLength,
      totalUncompressedSize: zip.totalUncompressedSize,
      contentHash: sha256Hex(entries[HMNG_PATHS.integrity])
    }
  };
}

export async function readPackage(bytes: Uint8Array, options: ReadPackageOptions = {}): Promise<ReadPackageResult> {
  return readPackageSync(bytes, options);
}

export async function validatePackage(bytes: Uint8Array, options: ReadPackageOptions = {}): Promise<ValidationReport> {
  try {
    const result = readPackageSync(bytes, options);
    return {
      valid: true,
      errors: [],
      warnings: result.warnings,
      manifest: result.manifest,
      summary: {
        fileCount: Object.keys(result.files).length,
        moduleCount: result.moduleIndex.modules.length,
        assetCount: result.moduleIndex.assets.length,
        totalSize: result.details.totalUncompressedSize,
        packageSize: result.details.packageSize,
        runtimes: result.manifest.runtimes,
        requiredRuntimes: result.manifest.requiredRuntimes ?? [],
        permissions: result.manifest.permissions
      }
    };
  } catch (error) {
    if (isHmngError(error)) return { valid: false, errors: [{ code: error.code, message: error.message }], warnings: [] };
    return { valid: false, errors: [{ code: 'HMNG_INTERNAL', message: error instanceof Error ? error.message : String(error) }], warnings: [] };
  }
}

export async function inspectPackage(bytes: Uint8Array): Promise<InspectionReport> {
  const result = readPackageSync(bytes);
  const { manifest, moduleIndex, details } = result;
  const compressedSizes = new Map(details.entries.map(entry => [entry.path, entry.compressedSize]));
  const files = Object.keys(result.files)
    .sort()
    .map(path => ({
      path,
      size: result.files[path].byteLength,
      compressedSize: compressedSizes.get(path) ?? result.files[path].byteLength,
      type: inferModuleType(path) ?? 'asset'
    }));
  const wasm = manifest.capabilities?.wasm ?? {};
  return {
    manifest,
    files,
    modules: moduleIndex.modules,
    assets: moduleIndex.assets,
    totalSize: details.totalUncompressedSize,
    packageSize: details.packageSize,
    runtimeSummary: {
      declared: manifest.runtimes,
      required: manifest.requiredRuntimes ?? [],
      wasmFeatures: {
        gc: Boolean(wasm.gc),
        simd: Boolean(wasm.simd),
        threads: Boolean(wasm.threads),
        exceptions: Boolean(wasm.exceptions),
        componentModel: Boolean(wasm.componentModel)
      }
    },
    permissions: manifest.permissions,
    compatibility: { minRuntime: manifest.compatibility?.minRuntime ?? '1.0.0' },
    signed: result.signed,
    signatureValid: result.signatureValid,
    publisher: result.publisher,
    keyId: result.keyId,
    entryCount: details.entries.length,
    warnings: result.warnings
  };
}

export function mediaTypeForFile(path: string, files: Record<string, Uint8Array>): string {
  const module = inferModuleType(path);
  if (module) return mediaTypeForPath(path);
  return files[path] ? mediaTypeForPath(path) : 'application/octet-stream';
}

export { stableStringify };
