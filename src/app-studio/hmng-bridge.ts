const createModules = import.meta.glob('../applications/hmng/create.ts', { eager: true }) as Record<string, Record<string, unknown>>;
const archiveModules = import.meta.glob('../applications/hmng/archive.ts', { eager: true }) as Record<string, Record<string, unknown>>;

export interface CreatedPackage {
  bytes: Uint8Array;
  manifest?: Record<string, unknown>;
}

export interface ParsedPackage {
  manifest: Record<string, unknown>;
  files: Record<string, Uint8Array>;
  [key: string]: unknown;
}

export async function createHmng(input: { manifest: Record<string, unknown>; files: Record<string, Uint8Array> }): Promise<CreatedPackage> {
  const mod = Object.values(createModules)[0];
  const fn = mod?.createHmng as ((value: typeof input) => Promise<CreatedPackage | Uint8Array>) | undefined;
  if (typeof fn !== 'function') throw new Error('The HMNG packager module is not available in this build.');
  const result = await fn(input);
  if (result instanceof Uint8Array) return { bytes: result, manifest: input.manifest };
  return result;
}

export async function parseHmng(bytes: Uint8Array): Promise<ParsedPackage> {
  const mod = Object.values(archiveModules)[0];
  const fn = mod?.parseHmng as ((value: Uint8Array) => Promise<ParsedPackage>) | undefined;
  if (typeof fn !== 'function') throw new Error('The HMNG reader module is not available in this build.');
  return fn(bytes);
}
