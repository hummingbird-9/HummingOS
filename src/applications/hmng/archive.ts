import { HmngError } from './errors';
import {
  HMNG_FORMAT_VERSION,
  HMNG_MIMETYPE,
  HmngIntegritySchema,
  HmngModuleIndexSchema,
  collectEntryPaths,
  validateManifest,
  type HmngEntry,
  type HmngIntegrity,
  type HmngManifest,
  type HmngModuleIndex
} from './manifest';
import { base64ToBytes, decodeText, sha256Hex } from './util';
import { DEFAULT_ZIP_LIMITS, extractZip, readZipDirectory, type ZipLimits } from './zip';

export interface ValidatedHmng {
  manifest: HmngManifest;
  files: Record<string, Uint8Array>;
  moduleIndex: HmngModuleIndex;
  integrity: HmngIntegrity;
  contentHash: string;
  signed: boolean;
  signatureValid: boolean | null;
  publisher?: string;
  keyId?: string;
  warnings: string[];
}

export interface ParseHmngOptions {
  limits?: Partial<ZipLimits>;
  verifySignature?: boolean;
}

interface SignatureRecord {
  algorithm: string;
  publicKey?: string;
  signature?: string;
  keyId?: string;
  publisher?: string;
  signedAt?: string;
}

const TOP_LEVEL_ALLOWED = /^(mimetype|hmng\.json|integrity\.json|index\/.*|META-INF\/.*|app\/.*)$/;

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      const entry = (value as Record<string, unknown>)[key];
      if (entry !== undefined) out[key] = sortKeys(entry);
    }
    return out;
  }
  return value;
}

function stableEqual(a: unknown, b: unknown): boolean {
  return JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b));
}

function parseJsonFile(files: Record<string, Uint8Array>, path: string, code: string): unknown {
  const data = files[path];
  if (!(data instanceof Uint8Array)) throw new HmngError('HMNG_MISSING_ENTRY', `The package is missing "${path}".`);
  try {
    return JSON.parse(decodeText(data));
  } catch (error) {
    throw new HmngError(code, `"${path}" is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
}

export async function parseHmng(bytes: Uint8Array, options: ParseHmngOptions = {}): Promise<ValidatedHmng> {
  const limits: ZipLimits = { ...DEFAULT_ZIP_LIMITS, ...(options.limits || {}) };
  const directory = readZipDirectory(bytes, limits);
  const names = directory.entries.map(entry => entry.name);

  if (names[0] !== 'mimetype') {
    throw new HmngError('HMNG_BAD_MIMETYPE', 'The first archive entry must be "mimetype".');
  }
  if (directory.entries[0].method !== 0) {
    throw new HmngError('HMNG_BAD_MIMETYPE', 'The "mimetype" entry must be stored without compression.');
  }
  for (const name of names) {
    if (!TOP_LEVEL_ALLOWED.test(name)) {
      throw new HmngError('HMNG_UNKNOWN_ENTRY', `Unknown top-level entry in package: "${name}".`);
    }
  }
  if (!names.includes('hmng.json')) throw new HmngError('HMNG_MISSING_ENTRY', 'The package is missing "hmng.json".');
  if (!names.includes('index/modules.json')) throw new HmngError('HMNG_MISSING_ENTRY', 'The package is missing "index/modules.json".');
  if (!names.includes('integrity.json')) throw new HmngError('HMNG_MISSING_ENTRY', 'The package is missing "integrity.json".');

  const extracted = extractZip(bytes, directory, limits);
  const mimeBytes = extracted['mimetype'];
  if (decodeText(mimeBytes) !== HMNG_MIMETYPE) {
    throw new HmngError('HMNG_BAD_MIMETYPE', 'The "mimetype" entry does not match the HMNG media type.');
  }

  const manifestBytes = extracted['hmng.json'];
  if (manifestBytes.byteLength > limits.maxManifestSize) {
    throw new HmngError('HMNG_TOO_LARGE', 'The manifest is larger than the allowed limit.');
  }
  let rawManifest: unknown;
  try {
    rawManifest = JSON.parse(decodeText(manifestBytes));
  } catch (error) {
    throw new HmngError('HMNG_MANIFEST_INVALID', `"hmng.json" is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!rawManifest || typeof rawManifest !== 'object' || Array.isArray(rawManifest)) {
    throw new HmngError('HMNG_MANIFEST_INVALID', 'The manifest must be a JSON object.');
  }
  const version = Number((rawManifest as Record<string, unknown>).formatVersion);
  if (Number.isFinite(version) && version > HMNG_FORMAT_VERSION) {
    throw new HmngError('HMNG_UNSUPPORTED_VERSION', `Unsupported HMNG format version ${version}. This runtime supports version ${HMNG_FORMAT_VERSION}.`);
  }
  const validation = validateManifest(rawManifest);
  if (!validation.ok || !validation.manifest) {
    throw new HmngError('HMNG_MANIFEST_INVALID', `The manifest is not valid: ${validation.errors.join('; ')}`);
  }
  const manifest = validation.manifest;

  for (const path of collectEntryPaths(manifest.entry)) {
    if (!extracted[path]) throw new HmngError('HMNG_MISSING_ENTRY', `The entry file is missing: "${path}".`);
  }
  if (manifest.icon && !extracted[manifest.icon]) {
    throw new HmngError('HMNG_MISSING_ENTRY', `The icon file is missing: "${manifest.icon}".`);
  }

  const indexBytes = extracted['index/modules.json'];
  let rawIndex: unknown;
  try {
    rawIndex = JSON.parse(decodeText(indexBytes));
  } catch (error) {
    throw new HmngError('HMNG_INDEX_INVALID', `"index/modules.json" is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  const indexResult = HmngModuleIndexSchema.safeParse(rawIndex);
  if (!indexResult.success) {
    throw new HmngError('HMNG_INDEX_INVALID', `The module index is not valid: ${indexResult.error.issues.map(issue => issue.message).join('; ')}`);
  }
  const moduleIndex = indexResult.data;
  if (!stableEqual(moduleIndex.entry, manifest.entry)) {
    throw new HmngError('HMNG_INDEX_INVALID', 'The module index entry does not match the manifest entry.');
  }
  const moduleIds = new Set<string>();
  for (const module of moduleIndex.modules) {
    if (moduleIds.has(module.id)) throw new HmngError('HMNG_INDEX_INVALID', `Duplicate module id in the index: "${module.id}".`);
    moduleIds.add(module.id);
    if (!extracted[module.path]) throw new HmngError('HMNG_INDEX_INVALID', `Index module file is missing: "${module.path}".`);
  }
  for (const asset of moduleIndex.assets) {
    if (!extracted[asset.path]) throw new HmngError('HMNG_INDEX_INVALID', `Index asset file is missing: "${asset.path}".`);
  }
  const indexEntryPaths = new Set(collectEntryPaths(moduleIndex.entry));
  for (const path of collectEntryPaths(manifest.entry)) {
    if (!indexEntryPaths.has(path)) throw new HmngError('HMNG_INDEX_INVALID', `The index does not list the entry file "${path}".`);
  }
  const packages = new Set(moduleIndex.packages);
  for (const specifier of Object.keys(manifest.imports || {})) {
    if (!packages.has(specifier)) throw new HmngError('HMNG_INDEX_INVALID', `The index packages list must include "${specifier}".`);
  }

  const integrityBytes = extracted['integrity.json'];
  let rawIntegrity: unknown;
  try {
    rawIntegrity = JSON.parse(decodeText(integrityBytes));
  } catch (error) {
    throw new HmngError('HMNG_INTEGRITY', `"integrity.json" is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  const integrityResult = HmngIntegritySchema.safeParse(rawIntegrity);
  if (!integrityResult.success) {
    throw new HmngError('HMNG_INTEGRITY', 'The integrity record is not valid.');
  }
  const integrity = integrityResult.data;
  const covered = names.filter(name => name !== 'mimetype' && name !== 'integrity.json' && !name.startsWith('META-INF/'));
  for (const path of covered) {
    const record = integrity.files[path];
    if (!record) throw new HmngError('HMNG_INTEGRITY', `No integrity record for "${path}".`);
    const data = extracted[path];
    if (record.size !== data.byteLength) {
      throw new HmngError('HMNG_INTEGRITY', `Size mismatch for "${path}".`);
    }
    const digest = await sha256Hex(data);
    if (digest !== record.sha256) {
      throw new HmngError('HMNG_INTEGRITY', `Checksum mismatch for "${path}". The package is corrupted or was changed.`);
    }
  }
  for (const path of Object.keys(integrity.files)) {
    if (!covered.includes(path)) throw new HmngError('HMNG_INTEGRITY', `The integrity record lists an unexpected file "${path}".`);
  }

  const contentHash = await sha256Hex(integrityBytes);
  const warnings: string[] = [];
  let signed = false;
  let signatureValid: boolean | null = null;
  let publisher: string | undefined;
  let keyId: string | undefined;

  if (manifest.signature) {
    signed = true;
    const signaturePath = manifest.signature.path || 'META-INF/signature.json';
    const signatureBytes = extracted[signaturePath];
    if (!signatureBytes) throw new HmngError('HMNG_SIGNATURE_INVALID', `The signature file "${signaturePath}" is missing.`);
    let record: SignatureRecord;
    try {
      record = JSON.parse(decodeText(signatureBytes)) as SignatureRecord;
    } catch {
      throw new HmngError('HMNG_SIGNATURE_INVALID', 'The signature file is not valid JSON.');
    }
    if (record.algorithm !== 'Ed25519') {
      throw new HmngError('HMNG_SIGNATURE_INVALID', `Unsupported signature algorithm "${String(record.algorithm)}".`);
    }
    if (!record.publicKey || !record.signature) {
      throw new HmngError('HMNG_SIGNATURE_INVALID', 'The signature record is incomplete.');
    }
    publisher = typeof record.publisher === 'string' ? record.publisher : undefined;
    keyId = typeof record.keyId === 'string' ? record.keyId : undefined;
    if (options.verifySignature !== false) {
      const subtle = globalThis.crypto?.subtle;
      let verified: boolean | null = null;
      try {
        if (!subtle) throw new Error('WebCrypto is not available.');
        const publicKey = base64ToBytes(record.publicKey);
        const signature = base64ToBytes(record.signature);
        const key = await subtle.importKey('raw', publicKey as unknown as BufferSource, { name: 'Ed25519' } as unknown as AlgorithmIdentifier, false, ['verify']);
        verified = await subtle.verify('Ed25519' as unknown as AlgorithmIdentifier, key, signature as unknown as BufferSource, integrityBytes as unknown as BufferSource);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (/not supported|unsupported|NotSupported|unrecognized|invalid algorithm|unknown/i.test(message) || !subtle) {
          verified = null;
          warnings.push('Ed25519 signature verification is not supported by this browser. The package is signed but its publisher could not be verified here.');
        } else {
          throw new HmngError('HMNG_SIGNATURE_INVALID', `The package signature is not valid: ${message}`);
        }
      }
      if (verified === false) throw new HmngError('HMNG_SIGNATURE_INVALID', 'The package signature is not valid.');
      signatureValid = verified;
    }
  }

  return {
    manifest,
    files: extracted,
    moduleIndex,
    integrity,
    contentHash,
    signed,
    signatureValid,
    publisher,
    keyId,
    warnings
  };
}

export function entrySummary(entry: HmngEntry): string {
  const paths = collectEntryPaths(entry);
  return paths.join(', ');
}

