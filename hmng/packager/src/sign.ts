import { deflateSync, zipSync, type Zippable } from 'fflate';
import { HmngError } from './errors';
import { HMNG_MIMETYPE, HMNG_PATHS } from './constants';
import { computeIntegrity, signIntegrityBytes, utf8Bytes } from './crypto';
import { readPackageSync } from './read';
import type { HmngManifest } from './types';

export interface SignPackageOptions {
  privateKeyPem: string;
  keyId: string;
  publisher?: string;
}

export function signPackage(bytes: Uint8Array, options: SignPackageOptions): Uint8Array {
  if (!options?.privateKeyPem || !options?.keyId) throw new HmngError('HMNG_INVALID_INPUT', 'signPackage needs a privateKeyPem and keyId.');
  const read = readPackageSync(bytes);
  const manifest: HmngManifest = { ...read.manifest, signature: { path: 'META-INF/signature.json' } };
  const contentEntries: Record<string, Uint8Array> = {
    ...read.files,
    [HMNG_PATHS.manifest]: utf8Bytes(`${JSON.stringify(manifest, null, 2)}\n`),
    [HMNG_PATHS.moduleIndex]: utf8Bytes(`${JSON.stringify(read.moduleIndex, null, 2)}\n`)
  };
  const integrity = computeIntegrity(contentEntries);
  const integrityBytes = utf8Bytes(`${JSON.stringify(integrity, null, 2)}\n`);
  let signed;
  try {
    signed = signIntegrityBytes(integrityBytes, options.privateKeyPem);
  } catch (error) {
    throw new HmngError('HMNG_SIGNATURE_INVALID', `Could not sign the package: ${error instanceof Error ? error.message : String(error)}`);
  }
  const signatureRecord = {
    algorithm: 'Ed25519',
    keyId: options.keyId,
    publicKey: signed.publicKey,
    ...(options.publisher ? { publisher: options.publisher } : {}),
    signedAt: new Date().toISOString(),
    signature: signed.signature
  };
  const zipInput: Record<string, [Uint8Array, { level: 0 | 6 }]> = {};
  zipInput[HMNG_PATHS.mimetype] = [utf8Bytes(HMNG_MIMETYPE), { level: 0 }];
  const ordered: [string, Uint8Array][] = [
    [HMNG_PATHS.manifest, contentEntries[HMNG_PATHS.manifest]],
    [HMNG_PATHS.moduleIndex, contentEntries[HMNG_PATHS.moduleIndex]],
    [HMNG_PATHS.integrity, integrityBytes],
    [HMNG_PATHS.signature, utf8Bytes(`${JSON.stringify(signatureRecord, null, 2)}\n`)],
    ...Object.keys(read.files).sort().map(path => [path, read.files[path]] as [string, Uint8Array])
  ];
  for (const [path, data] of ordered) {
    const level = data.byteLength < 64 ? 6 : deflateSync(data, { level: 6 }).byteLength < data.byteLength ? 6 : 0;
    zipInput[path] = [data, { level: level as 0 | 6 }];
  }
  const timestamp = Math.max(Date.parse(read.manifest.createdAt ?? '') || Date.UTC(2000, 0, 1), Date.UTC(1980, 0, 1));
  return zipSync(zipInput as unknown as Zippable, { mtime: new Date(timestamp) });
}
