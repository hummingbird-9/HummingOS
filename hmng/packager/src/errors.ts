export type HmngErrorCode =
  | 'HMNG_INVALID_INPUT'
  | 'HMNG_PACKAGE_TOO_LARGE'
  | 'HMNG_ZIP_INVALID'
  | 'HMNG_ZIP_ENCRYPTED'
  | 'HMNG_ZIP_UNSUPPORTED_METHOD'
  | 'HMNG_ZIP_UNSUPPORTED_ZIP64'
  | 'HMNG_PATH_UNSAFE'
  | 'HMNG_DUPLICATE_PATH'
  | 'HMNG_LIMIT_EXCEEDED'
  | 'HMNG_ZIP_BOMB'
  | 'HMNG_SIZE_MISMATCH'
  | 'HMNG_MIMETYPE_INVALID'
  | 'HMNG_MISSING_ENTRY'
  | 'HMNG_UNEXPECTED_ENTRY'
  | 'HMNG_MANIFEST_INVALID'
  | 'HMNG_VERSION_UNSUPPORTED'
  | 'HMNG_INDEX_INVALID'
  | 'HMNG_INTEGRITY_INVALID'
  | 'HMNG_SIGNATURE_INVALID'
  | 'HMNG_INTERNAL';

export class HmngError extends Error {
  readonly code: HmngErrorCode;
  readonly details?: unknown;

  constructor(code: HmngErrorCode, message: string, details?: unknown) {
    super(message);
    this.name = 'HmngError';
    this.code = code;
    this.details = details;
  }
}

export function isHmngError(value: unknown): value is HmngError {
  return value instanceof HmngError;
}
