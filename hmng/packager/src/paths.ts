const CONTROL_CHARACTERS = /[\u0000-\u001f\u007f]/;
const encoder = new TextEncoder();

export function packagePathError(path: unknown): string | null {
  if (typeof path !== 'string' || path.length === 0) return 'path is empty';
  if (CONTROL_CHARACTERS.test(path)) return 'path contains control characters';
  if (path.includes('\\')) return 'path contains a backslash';
  if (path.startsWith('/')) return 'path is absolute';
  if (path.endsWith('/')) return 'path ends with a slash';
  if (/^[A-Za-z]:/.test(path)) return 'path contains a drive letter';
  const segments = path.split('/');
  for (const segment of segments) {
    if (!segment) return 'path has an empty segment';
    if (segment === '.' || segment === '..') return 'path has a relative segment';
    if (encoder.encode(segment).length > 255) return 'path segment exceeds 255 bytes';
  }
  if (encoder.encode(path).length > 1024) return 'path exceeds 1024 bytes';
  return null;
}

export function assertPackagePath(path: unknown, label = 'path'): string {
  const error = packagePathError(path);
  if (error) throw new Error(`Invalid ${label}: ${error}`);
  return path as string;
}

export function isReservedEntry(path: string): boolean {
  return path === 'mimetype' || path === 'hmng.json' || path === 'index/modules.json' || path === 'integrity.json' || path === 'META-INF/signature.json';
}

export function isAppPath(path: string): boolean {
  return path.startsWith('app/');
}
