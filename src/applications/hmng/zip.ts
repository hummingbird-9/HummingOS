import { unzipSync } from 'fflate';
import { HmngError } from './errors';
import { assertSafePackagePath } from './util';

export interface ZipLimits {
  maxEntries: number;
  maxFileSize: number;
  maxTotalSize: number;
  maxRatio: number;
  maxPackageSize: number;
  maxManifestSize: number;
}

export const DEFAULT_ZIP_LIMITS: ZipLimits = {
  maxEntries: 4096,
  maxFileSize: 128 * 1024 * 1024,
  maxTotalSize: 384 * 1024 * 1024,
  maxRatio: 200,
  maxPackageSize: 512 * 1024 * 1024,
  maxManifestSize: 2 * 1024 * 1024
};

export interface ZipEntryInfo {
  name: string;
  flags: number;
  method: number;
  crc32: number;
  compressedSize: number;
  uncompressedSize: number;
  localHeaderOffset: number;
}

export interface ZipDirectory {
  entries: ZipEntryInfo[];
  totalUncompressed: number;
}

const EOCD_SIGNATURE = 0x06054b50;
const CENTRAL_SIGNATURE = 0x02014b50;
const LOCAL_SIGNATURE = 0x04034b50;

function u16(view: DataView, offset: number): number {
  return view.getUint16(offset, true);
}

function u32(view: DataView, offset: number): number {
  return view.getUint32(offset, true);
}

export function readZipDirectory(bytes: Uint8Array, limits: ZipLimits = DEFAULT_ZIP_LIMITS): ZipDirectory {
  if (!(bytes instanceof Uint8Array)) throw new HmngError('HMNG_BAD_ZIP', 'The package is not a byte buffer.');
  if (bytes.length < 22) throw new HmngError('HMNG_BAD_ZIP', 'The file is too small to be an HMNG package.');
  if (bytes.length > limits.maxPackageSize) {
    throw new HmngError('HMNG_TOO_LARGE', `The package is ${(bytes.length / 1048576).toFixed(1)} MB; the limit is ${Math.round(limits.maxPackageSize / 1048576)} MB.`);
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const scanStart = Math.max(0, bytes.length - 65557);
  let eocd = -1;
  for (let offset = bytes.length - 22; offset >= scanStart; offset--) {
    if (view.getUint32(offset, true) === EOCD_SIGNATURE) {
      const commentLength = u16(view, offset + 20);
      if (offset + 22 + commentLength === bytes.length) {
        eocd = offset;
        break;
      }
    }
  }
  if (eocd < 0) throw new HmngError('HMNG_BAD_ZIP', 'The file is not a ZIP-compatible HMNG package.');

  const diskNumber = u16(view, eocd + 4);
  const centralDisk = u16(view, eocd + 6);
  const entriesOnDisk = u16(view, eocd + 8);
  const totalEntries = u16(view, eocd + 10);
  const centralSize = u32(view, eocd + 12);
  const centralOffset = u32(view, eocd + 16);
  if (diskNumber !== 0 || centralDisk !== 0 || entriesOnDisk !== totalEntries) {
    throw new HmngError('HMNG_BAD_ZIP', 'Multi-disk archives are not supported.');
  }
  if (totalEntries === 0xffff || centralOffset === 0xffffffff || centralSize === 0xffffffff) {
    throw new HmngError('HMNG_BAD_ZIP', 'ZIP64 archives are not supported. Rebuild the package without ZIP64.');
  }
  if (totalEntries > limits.maxEntries) {
    throw new HmngError('HMNG_TOO_LARGE', `The package has ${totalEntries} entries; the limit is ${limits.maxEntries}.`);
  }
  if (centralOffset + centralSize > eocd) {
    throw new HmngError('HMNG_BAD_ZIP', 'The ZIP central directory is outside the file.');
  }

  const entries: ZipEntryInfo[] = [];
  const seenExact = new Set<string>();
  const seenLower = new Set<string>();
  let offset = centralOffset;
  let totalUncompressed = 0;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  for (let index = 0; index < totalEntries; index++) {
    if (offset + 46 > bytes.length || u32(view, offset) !== CENTRAL_SIGNATURE) {
      throw new HmngError('HMNG_BAD_ZIP', 'The ZIP central directory is damaged.');
    }
    const flags = u16(view, offset + 8);
    const method = u16(view, offset + 10);
    const crc = u32(view, offset + 16);
    const compressedSize = u32(view, offset + 20);
    const uncompressedSize = u32(view, offset + 24);
    const nameLength = u16(view, offset + 28);
    const extraLength = u16(view, offset + 30);
    const commentLength = u16(view, offset + 32);
    const localOffset = u32(view, offset + 42);
    if (offset + 46 + nameLength + extraLength + commentLength > bytes.length) {
      throw new HmngError('HMNG_BAD_ZIP', 'The ZIP central directory entry is truncated.');
    }
    let name: string;
    try {
      name = decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLength));
    } catch {
      throw new HmngError('HMNG_BAD_ZIP', 'An archive entry name is not valid UTF-8.');
    }
    if (flags & 0x0001) throw new HmngError('HMNG_ENCRYPTED', `Encrypted entries are not supported: "${name}".`);
    if (method !== 0 && method !== 8) {
      throw new HmngError('HMNG_UNSUPPORTED_METHOD', `Unsupported compression method ${method} for "${name}".`);
    }
    if (compressedSize === 0xffffffff || uncompressedSize === 0xffffffff || localOffset === 0xffffffff) {
      throw new HmngError('HMNG_BAD_ZIP', 'ZIP64 entries are not supported.');
    }
    assertSafePackagePath(name, 'archive entry path');
    if (seenExact.has(name)) throw new HmngError('HMNG_DUPLICATE_ENTRY', `Duplicate archive entry: "${name}".`);
    const lower = name.toLowerCase();
    if (seenLower.has(lower)) {
      throw new HmngError('HMNG_DUPLICATE_ENTRY', `Archive entries differ only by case: "${name}".`);
    }
    seenExact.add(name);
    seenLower.add(lower);
    if (uncompressedSize > limits.maxFileSize) {
      throw new HmngError('HMNG_TOO_LARGE', `Entry "${name}" is too large (${uncompressedSize} bytes).`);
    }
    if (compressedSize > bytes.length) {
      throw new HmngError('HMNG_BAD_ZIP', `Entry "${name}" has an invalid compressed size.`);
    }
    if (method !== 0 && uncompressedSize > 0) {
      const ratio = uncompressedSize / Math.max(compressedSize, 1);
      if (ratio > limits.maxRatio) {
        throw new HmngError('HMNG_TOO_LARGE', `Entry "${name}" exceeds the maximum compression ratio (${Math.round(ratio)}:1).`);
      }
    }
    totalUncompressed += uncompressedSize;
    if (totalUncompressed > limits.maxTotalSize) {
      throw new HmngError('HMNG_TOO_LARGE', 'The package expands beyond the maximum total size.');
    }
    if (localOffset + 30 > bytes.length || u32(view, localOffset) !== LOCAL_SIGNATURE) {
      throw new HmngError('HMNG_BAD_ZIP', `The local header for "${name}" is damaged.`);
    }
    const localFlags = u16(view, localOffset + 6);
    const localMethod = u16(view, localOffset + 8);
    const localNameLength = u16(view, localOffset + 26);
    const localExtraLength = u16(view, localOffset + 28);
    if (localFlags & 0x0001) throw new HmngError('HMNG_ENCRYPTED', `Encrypted entries are not supported: "${name}".`);
    if (localMethod !== method) throw new HmngError('HMNG_BAD_ZIP', `Compression method mismatch for "${name}".`);
    if (localOffset + 30 + localNameLength + localExtraLength > bytes.length) {
      throw new HmngError('HMNG_BAD_ZIP', `The local header for "${name}" is truncated.`);
    }
    let localName: string;
    try {
      localName = decoder.decode(bytes.subarray(localOffset + 30, localOffset + 30 + localNameLength));
    } catch {
      throw new HmngError('HMNG_BAD_ZIP', 'An archive entry name is not valid UTF-8.');
    }
    if (localName !== name) throw new HmngError('HMNG_BAD_ZIP', `Local and central entry names differ for "${name}".`);
    const dataStart = localOffset + 30 + localNameLength + localExtraLength;
    if (dataStart + compressedSize > bytes.length) {
      throw new HmngError('HMNG_BAD_ZIP', `Entry "${name}" data extends past the end of the file.`);
    }
    entries.push({ name, flags, method, crc32: crc, compressedSize, uncompressedSize, localHeaderOffset: localOffset });
    offset += 46 + nameLength + extraLength + commentLength;
  }
  return { entries, totalUncompressed };
}

export function extractZip(bytes: Uint8Array, directory: ZipDirectory, limits: ZipLimits = DEFAULT_ZIP_LIMITS): Record<string, Uint8Array> {
  let extracted: Record<string, Uint8Array>;
  try {
    extracted = unzipSync(bytes) as Record<string, Uint8Array>;
  } catch (error) {
    throw new HmngError('HMNG_BAD_ZIP', `The package could not be decompressed: ${error instanceof Error ? error.message : String(error)}`);
  }
  const names = Object.keys(extracted);
  if (names.length !== directory.entries.length) {
    throw new HmngError('HMNG_BAD_ZIP', 'The archive entry count changed while reading.');
  }
  let total = 0;
  for (const entry of directory.entries) {
    const data = extracted[entry.name];
    if (!(data instanceof Uint8Array)) throw new HmngError('HMNG_BAD_ZIP', `Entry "${entry.name}" is missing after extraction.`);
    if (data.byteLength !== entry.uncompressedSize) {
      throw new HmngError('HMNG_BAD_ZIP', `Entry "${entry.name}" has an unexpected size.`);
    }
    total += data.byteLength;
    if (total > limits.maxTotalSize) throw new HmngError('HMNG_TOO_LARGE', 'The package expands beyond the maximum total size.');
  }
  return extracted;
}
