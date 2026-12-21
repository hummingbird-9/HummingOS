import { describe, expect, it } from 'vitest';
import { unzipSync, zipSync, type Zippable } from 'fflate';
import {
  HMNG_MIMETYPE,
  computeIntegrity,
  createPackage,
  generateKeyPair,
  inspectPackage,
  readPackage,
  signPackage,
  validatePackage,
  HmngError,
  type HmngManifest
} from '@hummingos/hmng-packager';

const enc = (value: string) => new TextEncoder().encode(value);
const dec = (value: Uint8Array) => new TextDecoder().decode(value);

function baseManifest(overrides: Partial<HmngManifest> = {}): Partial<HmngManifest> & { id: string; name: string; version: string; entry: HmngManifest['entry'] } {
  return {
    id: 'com.example.demo',
    name: 'Demo App',
    version: '1.0.0',
    entry: { html: 'app/index.html' },
    permissions: [],
    ...overrides
  };
}

const html = '<!doctype html><html><head><link rel="stylesheet" href="style.css"><title>Demo</title></head><body><h1>Demo</h1><script type="module" src="main.js"></script></body></html>';

async function expectHmngError(promise: Promise<unknown> | (() => unknown), code: string) {
  try {
    const value = typeof promise === 'function' ? promise() : promise;
    await value;
  } catch (error) {
    expect(error).toBeInstanceOf(HmngError);
    expect((error as HmngError).code).toBe(code);
    return;
  }
  throw new Error(`Expected HmngError ${code}`);
}

function buildRawZip(entries: [string, Uint8Array, 0 | 6?][]): Uint8Array {
  const input: Record<string, [Uint8Array, { level: 0 | 6 }]> = {};
  for (const [name, data, level = 6] of entries) input[name] = [data, { level }];
  return zipSync(input as unknown as Zippable, { mtime: new Date('2025-01-01T00:00:00Z') });
}

function rawPackage(manifest: object, appFiles: Record<string, string>, options: { index?: object; integrity?: object } = {}): Uint8Array {
  const complete = { runtimes: ['html'], ...manifest };
  const manifestBytes = enc(JSON.stringify(complete, null, 2));
  const entry = (manifest as { entry: HmngManifest['entry'] }).entry;
  const files: Record<string, Uint8Array> = {};
  for (const [name, content] of Object.entries(appFiles)) files[`app/${name}`] = enc(content);
  const indexPath = entry.html ?? entry.module ?? 'app/index.html';
  const moduleType = indexPath.endsWith('.html') ? 'html' : 'esm';
  const index = options.index ?? {
    format: 1,
    entry,
    modules: [{ id: 'entry', type: moduleType, path: indexPath, entry: true }],
    assets: [],
    packages: []
  };
  const indexBytes = enc(JSON.stringify(index, null, 2));
  const content: Record<string, Uint8Array> = { 'hmng.json': manifestBytes, 'index/modules.json': indexBytes, ...files };
  const integrity = options.integrity ?? computeIntegrity(content);
  const integrityBytes = enc(JSON.stringify(integrity, null, 2));
  return buildRawZip([
    ['mimetype', enc(HMNG_MIMETYPE), 0],
    ['hmng.json', manifestBytes],
    ['index/modules.json', indexBytes],
    ['integrity.json', integrityBytes],
    ...Object.entries(files)
  ]);
}

describe('HMNG packager', () => {
  it('creates, validates, inspects and reads a package roundtrip', async () => {
    const wasm = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00]);
    const { bytes, manifest } = createPackage({
      manifest: baseManifest({
        permissions: ['storage'],
        category: 'Utilities',
        icon: 'app/assets/icon.svg',
        imports: { react: '@hummingos/react' },
        window: { width: 800, height: 600 }
      }),
      files: {
        'app/index.html': html,
        'app/style.css': 'body { color: red; }',
        'app/main.js': 'console.log("demo");',
        'app/assets/icon.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>',
        'app/wasm/engine.wasm': wasm,
        'app/data/config.json': '{"ok":true}'
      },
      modules: [{ id: 'engine', type: 'wasm', path: 'app/wasm/engine.wasm', language: 'rust' }],
      createdAt: '2026-01-02T03:04:05.000Z'
    });
    expect(manifest.format).toBe('hmng');
    expect(manifest.formatVersion).toBe(1);
    expect(manifest.runtimes).toContain('html');
    expect(manifest.runtimes).toContain('wasm');

    const read = await readPackage(bytes);
    expect(read.manifest.id).toBe('com.example.demo');
    expect(read.manifest.entry.html).toBe('app/index.html');
    expect(dec(read.files['app/index.html'])).toBe(html);
    expect(Array.from(read.files['app/wasm/engine.wasm'])).toEqual(Array.from(wasm));
    expect(read.details.entries[0].path).toBe('mimetype');
    expect(read.details.entries[0].method).toBe(0);
    expect(read.signed).toBe(false);
    expect(read.signatureValid).toBeNull();
    const engine = read.moduleIndex.modules.find(module => module.path === 'app/wasm/engine.wasm');
    expect(engine).toMatchObject({ id: 'engine', type: 'wasm', language: 'rust' });
    expect(read.moduleIndex.packages).toEqual(['react']);
    expect(read.moduleIndex.assets.some(asset => asset.path === 'app/assets/icon.svg' && asset.mediaType === 'image/svg+xml')).toBe(true);

    const validation = await validatePackage(bytes);
    expect(validation.valid).toBe(true);
    expect(validation.errors).toEqual([]);
    expect(validation.summary?.fileCount).toBe(6);

    const inspection = await inspectPackage(bytes);
    expect(inspection.manifest.name).toBe('Demo App');
    expect(inspection.modules.length).toBeGreaterThan(2);
    expect(inspection.signed).toBe(false);
    expect(inspection.files.find(file => file.path === 'app/wasm/engine.wasm')?.type).toBe('wasm');
  });

  it('auto-stores highly compressible entries so the package stays valid', async () => {
    const big = '0'.repeat(1024 * 1024);
    const { bytes } = createPackage({
      manifest: baseManifest(),
      files: { 'app/index.html': html, 'app/big.txt': big },
      createdAt: '2026-01-01T00:00:00.000Z'
    });
    const read = await readPackage(bytes);
    expect(dec(read.files['app/big.txt'])).toBe(big);
  });

  it('rejects a compressed bomb prepared outside createPackage', async () => {
    const manifest = baseManifest({ entry: { module: 'app/main.js' } });
    const manifestBytes = enc(JSON.stringify(manifest));
    const zeros = new Uint8Array(1024 * 1024);
    const bytes = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['hmng.json', manifestBytes],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['app/main.js', zeros, 6]
    ]);
    await expectHmngError(readPackage(bytes), 'HMNG_ZIP_BOMB');
  });

  it('requires mimetype to be first and stored', async () => {
    const manifest = baseManifest({ entry: { module: 'app/main.js' } });
    const wrongFirst = buildRawZip([
      ['hmng.json', enc(JSON.stringify(manifest))],
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['app/main.js', enc('1')]
    ]);
    await expectHmngError(readPackage(wrongFirst), 'HMNG_MIMETYPE_INVALID');

    const compressed = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 6],
      ['hmng.json', enc(JSON.stringify(manifest))],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['app/main.js', enc('1')]
    ]);
    await expectHmngError(readPackage(compressed), 'HMNG_MIMETYPE_INVALID');

    const wrongContent = buildRawZip([
      ['mimetype', enc('text/plain'), 0],
      ['hmng.json', enc(JSON.stringify(manifest))],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['app/main.js', enc('1')]
    ]);
    await expectHmngError(readPackage(wrongContent), 'HMNG_MIMETYPE_INVALID');
  });

  it('rejects unsafe paths in creation and in archives', async () => {
    expect(() => createPackage({ manifest: baseManifest(), files: { 'app/../evil.txt': 'x' } })).toThrowError(HmngError);
    expect(() => createPackage({ manifest: baseManifest(), files: { '/etc/passwd': 'x' } })).toThrowError(HmngError);
    expect(() => createPackage({ manifest: baseManifest(), files: { 'app/a\\b.txt': 'x' } })).toThrowError(HmngError);
    expect(() => createPackage({ manifest: baseManifest(), files: { 'index.html': 'x' } })).toThrowError(HmngError);
    expect(() => createPackage({ manifest: baseManifest(), files: { 'hmng.json': 'x' } })).toThrowError(HmngError);

    const manifest = baseManifest({ entry: { module: 'app/main.js' } });
    const bytes = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['hmng.json', enc(JSON.stringify(manifest))],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['app/../evil.txt', enc('x')]
    ]);
    await expectHmngError(readPackage(bytes), 'HMNG_PATH_UNSAFE');

    const absolute = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['hmng.json', enc(JSON.stringify(manifest))],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['/tmp/evil.txt', enc('x')]
    ]);
    await expectHmngError(readPackage(absolute), 'HMNG_PATH_UNSAFE');
  });

  it('rejects duplicate, case-colliding and unexpected top-level entries', async () => {
    const manifest = baseManifest({ entry: { module: 'app/main.js' } });
    const collision = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['hmng.json', enc(JSON.stringify(manifest))],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['app/Main.js', enc('1')],
      ['app/main.js', enc('2')]
    ]);
    await expectHmngError(readPackage(collision), 'HMNG_DUPLICATE_PATH');

    const unexpected = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['hmng.json', enc(JSON.stringify(manifest))],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['evil.txt', enc('x')],
      ['app/main.js', enc('1')]
    ]);
    await expectHmngError(readPackage(unexpected), 'HMNG_UNEXPECTED_ENTRY');
  });

  it('enforces entry-count, entry-size and package-size limits', async () => {
    const { bytes } = createPackage({
      manifest: baseManifest(),
      files: { 'app/index.html': html, 'app/a.js': 'a', 'app/b.js': 'b' }
    });
    const limited = await validatePackage(bytes, { limits: { maxEntries: 2 } });
    expect(limited.valid).toBe(false);
    expect(limited.errors[0].code).toBe('HMNG_LIMIT_EXCEEDED');
    const huge = await validatePackage(bytes, { limits: { maxEntrySize: 10 } });
    expect(huge.valid).toBe(false);
    expect(huge.errors[0].code).toBe('HMNG_LIMIT_EXCEEDED');
    const small = await validatePackage(bytes, { limits: { maxPackageSize: 10 } });
    expect(small.valid).toBe(false);
    expect(small.errors[0].code).toBe('HMNG_PACKAGE_TOO_LARGE');
  });

  it('validates the manifest schema and semantic rules', async () => {
    await expectHmngError(() => createPackage({ manifest: { id: 'Bad Id', name: 'x', version: '1.0.0', entry: { html: 'app/index.html' }, permissions: [] }, files: { 'app/index.html': html } }), 'HMNG_MANIFEST_INVALID');
    await expectHmngError(() => createPackage({ manifest: baseManifest({ version: 'v1' }), files: { 'app/index.html': html } }), 'HMNG_MANIFEST_INVALID');
    await expectHmngError(() => createPackage({ manifest: baseManifest({ permissions: ['root' as never] }), files: { 'app/index.html': html } }), 'HMNG_MANIFEST_INVALID');
    await expectHmngError(() => createPackage({ manifest: baseManifest(), files: { 'app/other.html': html } }), 'HMNG_MISSING_ENTRY');
    await expectHmngError(() => createPackage({ manifest: baseManifest({ requiredRuntimes: ['wasm'] }), files: { 'app/index.html': html } }), 'HMNG_MANIFEST_INVALID');
    await expectHmngError(() => createPackage({ manifest: baseManifest({ network: { allowedHosts: ['example.com'] } }), files: { 'app/index.html': html } }), 'HMNG_MANIFEST_INVALID');
    await expectHmngError(() => createPackage({ manifest: baseManifest({ homepage: 'http://example.com' }), files: { 'app/index.html': html } }), 'HMNG_MANIFEST_INVALID');
    await expectHmngError(() => createPackage({ manifest: baseManifest({ icon: 'app/missing.png' }), files: { 'app/index.html': html } }), 'HMNG_MISSING_ENTRY');
    const wrongHtml = await validatePackage(rawPackage({ format: 'hmng', formatVersion: 1, ...baseManifest({ entry: { html: 'app/missing.html' } }) }, { 'index.html': html }));
    expect(wrongHtml.valid).toBe(false);
    expect(wrongHtml.errors[0].code).toBe('HMNG_MISSING_ENTRY');
  });

  it('rejects unknown future format versions', async () => {
    const manifest = { format: 'hmng', formatVersion: 2, ...baseManifest({ entry: { module: 'app/main.js' } }) };
    const bytes = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['hmng.json', enc(JSON.stringify(manifest))],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['app/main.js', enc('x')]
    ]);
    await expectHmngError(readPackage(bytes), 'HMNG_VERSION_UNSUPPORTED');
  });

  it('detects integrity tampering and inconsistent module indexes', async () => {
    const manifest = { format: 'hmng', formatVersion: 1, runtimes: ['esm'], ...baseManifest({ entry: { module: 'app/main.js' } }) };
    const goodIndex = { format: 1, entry: { module: 'app/main.js' }, modules: [{ id: 'main', type: 'esm', path: 'app/main.js', entry: true }], assets: [], packages: [] };
    const bytes = rawPackage(manifest, { 'main.js': 'console.log(1)' }, { index: goodIndex });
    expect((await validatePackage(bytes)).valid).toBe(true);

    const content: Record<string, Uint8Array> = {
      'hmng.json': enc(JSON.stringify(manifest, null, 2)),
      'index/modules.json': enc(JSON.stringify(goodIndex, null, 2)),
      'app/main.js': enc('console.log(2)')
    };
    const wrongIntegrity: Record<string, unknown> = { algorithm: 'sha256', files: {} };
    (wrongIntegrity.files as Record<string, unknown>)['app/main.js'] = { size: 13, sha256: '0'.repeat(64) };
    (wrongIntegrity.files as Record<string, unknown>)['hmng.json'] = { size: content['hmng.json'].byteLength, sha256: computeIntegrity({ 'hmng.json': content['hmng.json'] }).files['hmng.json'].sha256 };
    (wrongIntegrity.files as Record<string, unknown>)['index/modules.json'] = { size: content['index/modules.json'].byteLength, sha256: computeIntegrity({ 'index/modules.json': content['index/modules.json'] }).files['index/modules.json'].sha256 };
    const tampered = rawPackage(manifest, { 'main.js': 'console.log(2)' }, { index: goodIndex, integrity: wrongIntegrity });
    await expectHmngError(readPackage(tampered), 'HMNG_INTEGRITY_INVALID');

    const mismatchedIndex = { ...goodIndex, entry: { module: 'app/other.js' } };
    const badIndex = rawPackage(manifest, { 'main.js': 'console.log(1)' }, { index: mismatchedIndex });
    await expectHmngError(readPackage(badIndex), 'HMNG_INDEX_INVALID');

    const missingRecord = rawPackage(manifest, { 'main.js': 'console.log(1)' }, { index: goodIndex, integrity: { algorithm: 'sha256', files: {} } });
    await expectHmngError(readPackage(missingRecord), 'HMNG_INTEGRITY_INVALID');
  });

  it('signs packages with Ed25519 and rejects invalid signatures', async () => {
    const keys = generateKeyPair();
    const { bytes } = createPackage({ manifest: baseManifest(), files: { 'app/index.html': html }, createdAt: '2026-01-01T00:00:00.000Z' });
    const signed = signPackage(bytes, { privateKeyPem: keys.privateKeyPem, keyId: 'test-key', publisher: 'Humming Test' });
    const read = await readPackage(signed);
    expect(read.signed).toBe(true);
    expect(read.signatureValid).toBe(true);
    expect(read.publisher).toBe('Humming Test');
    expect(read.keyId).toBe('test-key');
    expect(read.manifest.signature).toEqual({ path: 'META-INF/signature.json' });

    const otherKeys = generateKeyPair();
    const otherSigned = signPackage(bytes, { privateKeyPem: otherKeys.privateKeyPem, keyId: 'other', publisher: 'Other' });
    expect((await readPackage(otherSigned)).signatureValid).toBe(true);

    const signedEntries = unzipSync(signed);
    const brokenSignatureRecord = JSON.parse(dec(signedEntries['META-INF/signature.json']));
    brokenSignatureRecord.signature = Buffer.from(new Uint8Array(64).fill(7)).toString('base64');
    const unsignedWithBrokenSig = buildRawZip([
      ['mimetype', signedEntries['mimetype'], 0],
      ['hmng.json', signedEntries['hmng.json']],
      ['index/modules.json', signedEntries['index/modules.json']],
      ['integrity.json', signedEntries['integrity.json']],
      ['META-INF/signature.json', enc(JSON.stringify(brokenSignatureRecord))],
      ['app/index.html', signedEntries['app/index.html']]
    ]);
    await expectHmngError(readPackage(unsignedWithBrokenSig), 'HMNG_SIGNATURE_INVALID');
  });

  it('rejects tampered content even when integrity is recomputed under a valid signature', async () => {
    const keys = generateKeyPair();
    const { bytes } = createPackage({ manifest: baseManifest(), files: { 'app/index.html': html } });
    const signed = signPackage(bytes, { privateKeyPem: keys.privateKeyPem, keyId: 'test-key' });
    const parsed = await readPackage(signed);
    const signedEntries = unzipSync(signed);
    const tamperedContent = {
      'hmng.json': signedEntries['hmng.json'],
      'index/modules.json': signedEntries['index/modules.json'],
      'app/index.html': enc('<h1>tampered</h1>')
    };
    const tamperedIntegrity = computeIntegrity(tamperedContent);
    const tampered = buildRawZip([
      ['mimetype', signedEntries['mimetype'], 0],
      ['hmng.json', signedEntries['hmng.json']],
      ['index/modules.json', signedEntries['index/modules.json']],
      ['integrity.json', enc(JSON.stringify(tamperedIntegrity, null, 2))],
      ['META-INF/signature.json', signedEntries['META-INF/signature.json']],
      ['app/index.html', enc('<h1>tampered</h1>')]
    ]);
    expect(parsed.manifest.signature).toEqual({ path: 'META-INF/signature.json' });
    await expectHmngError(readPackage(tampered), 'HMNG_SIGNATURE_INVALID');
  });

  it('reports a missing signature file and malformed JSON safely', async () => {
    const manifest = { format: 'hmng', formatVersion: 1, runtimes: ['esm'], ...baseManifest({ entry: { module: 'app/main.js' } }), signature: { path: 'META-INF/signature.json' } };
    const manifestBytes = enc(JSON.stringify(manifest, null, 2));
    const indexBytes = enc(JSON.stringify({ format: 1, entry: { module: 'app/main.js' }, modules: [{ id: 'main', type: 'esm', path: 'app/main.js', entry: true }], assets: [], packages: [] }, null, 2));
    const appBytes = enc('x');
    const integrity = computeIntegrity({ 'hmng.json': manifestBytes, 'index/modules.json': indexBytes, 'app/main.js': appBytes });
    const bytes = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['hmng.json', manifestBytes],
      ['index/modules.json', indexBytes],
      ['integrity.json', enc(JSON.stringify(integrity, null, 2))],
      ['app/main.js', appBytes]
    ]);
    await expectHmngError(readPackage(bytes), 'HMNG_SIGNATURE_INVALID');

    const garbage = new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]);
    const report = await validatePackage(garbage);
    expect(report.valid).toBe(false);
    expect(report.errors[0].code).toBe('HMNG_ZIP_INVALID');

    const badJson = buildRawZip([
      ['mimetype', enc(HMNG_MIMETYPE), 0],
      ['hmng.json', enc('{not json')],
      ['index/modules.json', enc('{}')],
      ['integrity.json', enc('{}')],
      ['app/main.js', enc('x')]
    ]);
    await expectHmngError(readPackage(badJson), 'HMNG_MANIFEST_INVALID');
  });
});
