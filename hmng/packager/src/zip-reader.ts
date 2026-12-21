import { inflateRawSync } from 'node:zlib';
import { HmngError } from './errors';
import { DEFAULT_LIMITS, type HmngLimits } from './constants';
import { packagePathError } from './paths';
import type { ZipEntryInfo } from './types';

const EOCD_SIGNATURE = 0x06054b50;
const CENTRAL_SIGNATURE = 0x02014b50;
const LOCAL_SIGNATURE = 0x04034b50;
const ZIP64_MARKER_16 = 0xffff;
const ZIP64_MARKER_32 = 0xffffffff;
const utf8Decoder = new TextDecoder('utf-8', { fatal: true });

export interface ParsedZipEntry extends ZipEntryInfo {
  flags: number;
  crc32: number;
  dataStart: number;
}

export interface ParsedZip {
  entries: ParsedZipEntry[];
  totalUncompressedSize: number;
}

export function resolveLimits(partial?: Partial<HmngLimits>): HmngLimits {
  return { ...DEFAULT_LIMITS, ...(partial ?? {}) };
}

function viewOf(bytes: Uint8Array): DataView {
  return new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
}

export function parseZipDirectory(bytes: Uint8Array, limits: HmngLimits): ParsedZip {
  if (!(bytes instanceof Uint8Array) || bytes.byteLength < 22) {
    throw new HmngError('HMNG_ZIP_INVALID', 'The package is too small to be a ZIP archive.');
  }
  const view = viewOf(bytes);
  let eocd = -1;
  const minPosition = Math.max(0, bytes.byteLength - 22 - 0xffff);
  for (let position = bytes.byteLength - 22; position >= minPosition; position--) {
    if (view.getUint32(position, true) === EOCD_SIGNATURE) {
      const commentLength = view.getUint16(position + 20, true);
      if (position + 22 + commentLength <= bytes.byteLength) {
        eocd = position;
        break;
      }
    }
  }
  if (eocd < 0) throw new HmngError('HMNG_ZIP_INVALID', 'No ZIP end-of-central-directory record was found.');

  const diskNumber = view.getUint16(eocd + 4, true);
  const centralDisk = view.getUint16(eocd + 6, true);
  const entriesOnDisk = view.getUint16(eocd + 8, true);
  const totalEntries = view.getUint16(eocd + 10, true);
  const centralSize = view.getUint32(eocd + 12, true);
  const centralOffset = view.getUint32(eocd + 16, true);

  if (entriesOnDisk === ZIP64_MARKER_16 || totalEntries === ZIP64_MARKER_16 || centralSize === ZIP64_MARKER_32 || centralOffset === ZIP64_MARKER_32) {
    throw new HmngError('HMNG_ZIP_UNSUPPORTED_ZIP64', 'ZIP64 archives are not supported by this format version.');
  }
  if (diskNumber !== 0 || centralDisk !== 0 || entriesOnDisk !== totalEntries) {
    throw new HmngError('HMNG_ZIP_INVALID', 'Multi-disk ZIP archives are not supported.');
  }
  if (totalEntries === 0) throw new HmngError('HMNG_ZIP_INVALID', 'The archive has no entries.');
  if (totalEntries > limits.maxEntries) {
    throw new HmngError('HMNG_LIMIT_EXCEEDED', `The package has ${totalEntries} entries; the limit is ${limits.maxEntries}.`);
  }
  if (centralOffset + centralSize > bytes.byteLength) {
    throw new HmngError('HMNG_ZIP_INVALID', 'The ZIP central directory extends past the end of the file.');
  }

  const entries: ParsedZipEntry[] = [];
  const seen = new Map<string, string>();
  let totalUncompressedSize = 0;
  let position = centralOffset;

  for (let index = 0; index < totalEntries; index++) {
    if (position + 46 > bytes.byteLength || view.getUint32(position, true) !== CENTRAL_SIGNATURE) {
      throw new HmngError('HMNG_ZIP_INVALID', 'The ZIP central directory is damaged.');
    }
    const flags = view.getUint16(position + 8, true);
    const method = view.getUint16(position + 10, true);
    const crc32 = view.getUint32(position + 16, true);
    const compressedSize = view.getUint32(position + 20, true);
    const uncompressedSize = view.getUint32(position + 24, true);
    const nameLength = view.getUint16(position + 28, true);
    const extraLength = view.getUint16(position + 30, true);
    const commentLength = view.getUint16(position + 32, true);
    const localOffset = view.getUint32(position + 42, true);
    const recordEnd = position + 46 + nameLength + extraLength + commentLength;
    if (recordEnd > bytes.byteLength) throw new HmngError('HMNG_ZIP_INVALID', 'The ZIP central directory entry is truncated.');

    let name: string;
    try {
      name = utf8Decoder.decode(bytes.subarray(position + 46, position + 46 + nameLength));
    } catch {
      throw new HmngError('HMNG_PATH_UNSAFE', 'A ZIP entry name is not valid UTF-8.');
    }

    if (flags & 0x1 || flags & 0x40) throw new HmngError('HMNG_ZIP_ENCRYPTED', `Encrypted ZIP entries are not allowed: ${name}`);
    if (method !== 0 && method !== 8) throw new HmngError('HMNG_ZIP_UNSUPPORTED_METHOD', `Unsupported ZIP compression method ${method} for ${name}.`);
    if (compressedSize === ZIP64_MARKER_32 || uncompressedSize === ZIP64_MARKER_32) {
      throw new HmngError('HMNG_ZIP_UNSUPPORTED_ZIP64', `ZIP64 entry sizes are not supported: ${name}`);
    }

    const pathProblem = packagePathError(name);
    if (pathProblem) throw new HmngError('HMNG_PATH_UNSAFE', `Unsafe package path (${pathProblem}): ${JSON.stringify(name)}`);

    const lowered = name.toLowerCase();
    const previous = seen.get(lowered);
    if (previous !== undefined) {
      const kind = previous === name ? 'Duplicate' : 'Case-colliding';
      throw new HmngError('HMNG_DUPLICATE_PATH', `${kind} package path: ${name}`);
    }
    seen.set(lowered, name);

    if (uncompressedSize > limits.maxEntrySize) {
      throw new HmngError('HMNG_LIMIT_EXCEEDED', `Entry ${name} is ${uncompressedSize} bytes; the per-file limit is ${limits.maxEntrySize}.`);
    }
    if (method !== 0 && uncompressedSize > 0 && (compressedSize === 0 || uncompressedSize > compressedSize * limits.maxCompressionRatio)) {
      throw new HmngError('HMNG_ZIP_BOMB', `Entry ${name} has a suspicious compression ratio (${uncompressedSize}:${compressedSize}).`);
    }
    totalUncompressedSize += uncompressedSize;
    if (totalUncompressedSize > limits.maxTotalSize) {
      throw new HmngError('HMNG_LIMIT_EXCEEDED', `The uncompressed package size exceeds the limit of ${limits.maxTotalSize} bytes.`);
    }

    if (localOffset + 30 > bytes.byteLength || view.getUint32(localOffset, true) !== LOCAL_SIGNATURE) {
      throw new HmngError('HMNG_ZIP_INVALID', `The local file header for ${name} is missing or damaged.`);
    }
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const localFlags = view.getUint16(localOffset + 6, true);
    const localMethod = view.getUint16(localOffset + 8, true);
    if (!(flags & 0x8)) {
      const localCrc = view.getUint32(localOffset + 14, true);
      const localCompressed = view.getUint32(localOffset + 18, true);
      const localUncompressed = view.getUint32(localOffset + 22, true);
      if (localMethod !== method || localCrc !== crc32 || localCompressed !== compressedSize || localUncompressed !== uncompressedSize) {
        throw new HmngError('HMNG_ZIP_INVALID', `The local file header for ${name} does not match the central directory.`);
      }
    } else if (localMethod !== method || (localFlags & 0x1)) {
      throw new HmngError('HMNG_ZIP_INVALID', `The local file header for ${name} is inconsistent.`);
    }
    const localNameStart = localOffset + 30;
    if (localNameStart + localNameLength > bytes.byteLength) throw new HmngError('HMNG_ZIP_INVALID', `The local file header for ${name} is truncated.`);
    let localName: string;
    try {
      localName = utf8Decoder.decode(bytes.subarray(localNameStart, localNameStart + localNameLength));
    } catch {
      throw new HmngError('HMNG_ZIP_INVALID', `The local file name for ${name} is not valid UTF-8.`);
    }
    if (localName !== name) throw new HmngError('HMNG_ZIP_INVALID', `The local header name does not match the central directory for ${name}.`);
    const dataStart = localNameStart + localNameLength + localExtraLength;
    if (dataStart + compressedSize > bytes.byteLength) throw new HmngError('HMNG_ZIP_INVALID', `Entry data for ${name} extends past the end of the file.`);

    entries.push({ path: name, flags, method, crc32, compressedSize, uncompressedSize, dataStart });
    position = recordEnd;
  }

  if (position > centralOffset + centralSize) throw new HmngError('HMNG_ZIP_INVALID', 'The ZIP central directory size is inconsistent.');
  return { entries, totalUncompressedSize };
}

export function extractZipEntries(bytes: Uint8Array, entries: ParsedZipEntry[]): Record<string, Uint8Array> {
  const output: Record<string, Uint8Array> = {};
  for (const entry of entries) {
    const raw = bytes.subarray(entry.dataStart, entry.dataStart + entry.compressedSize);
    let data: Uint8Array;
    if (entry.method === 0) {
      data = raw.slice();
    } else {
      try {
        data = inflateRawSync(raw, { maxOutputLength: Math.max(1, entry.uncompressedSize) });
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (/maxOutputLength|larger than|ERR_BUFFER_TOO_LARGE/i.test(message)) {
          throw new HmngError('HMNG_ZIP_BOMB', `Entry ${entry.path} expands beyond its declared size.`);
        }
        throw new HmngError('HMNG_ZIP_INVALID', `Entry ${entry.path} could not be decompressed: ${message}`);
      }
    }
    if (data.byteLength !== entry.uncompressedSize) {
      throw new HmngError('HMNG_SIZE_MISMATCH', `Entry ${entry.path} has size ${data.byteLength}; the archive declares ${entry.uncompressedSize}.`);
    }
    output[entry.path] = data;
  }
  return output;
}
