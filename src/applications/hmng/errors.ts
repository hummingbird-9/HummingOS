export type HmngErrorCode =
  | 'HMNG_BAD_ZIP'
  | 'HMNG_TOO_LARGE'
  | 'HMNG_UNSAFE_PATH'
  | 'HMNG_DUPLICATE_ENTRY'
  | 'HMNG_ENCRYPTED'
  | 'HMNG_UNSUPPORTED_METHOD'
  | 'HMNG_UNKNOWN_ENTRY'
  | 'HMNG_MISSING_ENTRY'
  | 'HMNG_BAD_MIMETYPE'
  | 'HMNG_MANIFEST_INVALID'
  | 'HMNG_UNSUPPORTED_VERSION'
  | 'HMNG_INDEX_INVALID'
  | 'HMNG_INTEGRITY'
  | 'HMNG_SIGNATURE_INVALID'
  | 'HMNG_UNSUPPORTED_RUNTIME'
  | 'HMNG_CAPABILITY'
  | 'HMNG_PERMISSION_DENIED'
  | 'HMNG_BAD_REQUEST'
  | 'HMNG_LAUNCH';

export class HmngError extends Error {
  code: HmngErrorCode | string;
  details?: unknown;

  constructor(code: HmngErrorCode | string, message: string, details?: unknown) {
    super(message);
    this.name = 'HmngError';
    this.code = code;
    this.details = details;
  }
}

export function isHmngError(error: unknown): error is HmngError {
  return Boolean(error && typeof error === 'object' && (error as HmngError).name === 'HmngError');
}

export function errorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  return String(error);
}
