import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, sign, verify } from 'node:crypto';
import { HmngError } from './errors';
import { HMNG_PATHS } from './constants';
import type { IntegrityRecord, SignatureRecord } from './types';

const ED25519_SPKI_PREFIX = Buffer.from('302a300506032b6570032100', 'hex');
const encoder = new TextEncoder();

export function utf8Bytes(value: string): Uint8Array {
  return encoder.encode(value);
}

export function sha256Hex(data: Uint8Array): string {
  return createHash('sha256').update(data).digest('hex');
}

export function isIntegrityExcluded(path: string): boolean {
  return path === HMNG_PATHS.mimetype || path === HMNG_PATHS.integrity || path.startsWith('META-INF/');
}

export function computeIntegrity(entries: Record<string, Uint8Array>): IntegrityRecord {
  const files: IntegrityRecord['files'] = {};
  for (const path of Object.keys(entries).sort()) {
    if (isIntegrityExcluded(path)) continue;
    const data = entries[path];
    files[path] = { size: data.byteLength, sha256: sha256Hex(data) };
  }
  return { algorithm: 'sha256', files };
}

export function verifyIntegrity(record: IntegrityRecord, entries: Record<string, Uint8Array>): void {
  const expected = Object.keys(record.files).sort();
  const actual = Object.keys(entries).filter(path => !isIntegrityExcluded(path)).sort();
  for (const path of actual) {
    if (!record.files[path]) throw new HmngError('HMNG_INTEGRITY_INVALID', `No integrity record exists for ${path}.`);
  }
  for (const path of expected) {
    const entry = entries[path];
    if (!entry) throw new HmngError('HMNG_INTEGRITY_INVALID', `Integrity record references a missing file: ${path}.`);
    const recordFile = record.files[path];
    if (entry.byteLength !== recordFile.size) {
      throw new HmngError('HMNG_INTEGRITY_INVALID', `Size mismatch for ${path}: expected ${recordFile.size}, found ${entry.byteLength}.`);
    }
    if (sha256Hex(entry) !== recordFile.sha256) {
      throw new HmngError('HMNG_INTEGRITY_INVALID', `SHA-256 mismatch for ${path}.`);
    }
  }
}

export function generateKeyPair(): { publicKeyPem: string; privateKeyPem: string } {
  const pair = generateKeyPairSync('ed25519');
  return {
    publicKeyPem: pair.publicKey.export({ type: 'spki', format: 'pem' }).toString(),
    privateKeyPem: pair.privateKey.export({ type: 'pkcs8', format: 'pem' }).toString()
  };
}

export function publicKeyToRawBase64(publicKeyPem: string): string {
  const key = createPublicKey(publicKeyPem);
  const der = key.export({ type: 'spki', format: 'der' });
  return Buffer.from(der.subarray(der.length - 32)).toString('base64');
}

export function rawBase64ToKey(rawBase64: string): ReturnType<typeof createPublicKey> {
  const raw = Buffer.from(rawBase64, 'base64');
  if (raw.length !== 32) throw new HmngError('HMNG_SIGNATURE_INVALID', 'The Ed25519 public key must be 32 bytes.');
  return createPublicKey({ key: Buffer.concat([ED25519_SPKI_PREFIX, raw]), type: 'spki', format: 'der' });
}

export function signIntegrityBytes(integrityBytes: Uint8Array, privateKeyPem: string): { signature: string; publicKey: string } {
  const privateKey = createPrivateKey(privateKeyPem);
  const signature = sign(null, integrityBytes, privateKey).toString('base64');
  const der = createPublicKey(privateKey).export({ type: 'spki', format: 'der' });
  return { signature, publicKey: Buffer.from(der.subarray(der.length - 32)).toString('base64') };
}

export function verifySignatureRecord(integrityBytes: Uint8Array, record: SignatureRecord): boolean {
  let key: ReturnType<typeof createPublicKey>;
  try {
    key = rawBase64ToKey(record.publicKey);
  } catch {
    return false;
  }
  const signature = Buffer.from(record.signature, 'base64');
  if (signature.length !== 64) return false;
  try {
    return verify(null, integrityBytes, key, signature);
  } catch {
    return false;
  }
}
