import { describe, expect, it } from 'vitest';
import { generateKeyPairSync, sign as nodeSign } from 'node:crypto';
import { zipSync } from 'fflate';
import { createHmng } from '../../src/applications/hmng/create';
import { parseHmng } from '../../src/applications/hmng/archive';
import { HmngError, isHmngError } from '../../src/applications/hmng/errors';
import { HMNG_MIMETYPE, validateManifest } from '../../src/applications/hmng/manifest';
import { decodeText, encodeText } from '../../src/applications/hmng/util';

async function expectHmngError(promise: Promise<unknown>, code: string | string[] | RegExp) {
  try {
    await promise;
  } catch (error) {
    expect(isHmngError(error)).toBe(true);
    const actual = (error as HmngError).code;
    if (Array.isArray(code)) expect(code).toContain(actual);
    else if (code instanceof RegExp) expect(actual).toMatch(code);
    else expect(actual).toBe(code);
    return error as HmngError;
  }
  throw new Error('Expected an HmngError, but the call succeeded.');
}

function baseInput() {
  return {
    manifest: {
      id: 'com.example.testapp',
      name: 'Test App',
      version: '1.2.3',
      description: 'An app for tests',
      permissions: ['storage', 'notifications'] as const
    },
    files: {
      'app/index.html': '<!doctype html><html><head><link rel="stylesheet" href="style.css"><title>Test</title></head><body><h1>HELLO_UNIQUE</h1><img src="pic.svg"><script type="module" src="./main.js"></script></body></html>',
      'app/style.css': 'body{background:url("pic.svg")}',
      'app/main.js': "import { helper } from './lib/helper.js'; console.log(helper());",
      'app/lib/helper.js': "export function helper(){ return 'ok'; }",
      'app/pic.svg': '<svg xmlns="http://www.w3.org/2000/svg" width="4" height="4"></svg>'
    }
  };
}

describe('HMNG package creation and validation', () => {
  it('creates a package with the required layout and validates the roundtrip', async () => {
    const created = await createHmng({ ...baseInput(), manifest: { ...baseInput().manifest, permissions: ['storage', 'notifications'] } });
    expect(created.manifest.format).toBe('hmng');
    expect(created.manifest.formatVersion).toBe(1);
    expect(created.manifest.entry).toEqual({ html: 'app/index.html' });
    expect(created.manifest.permissions).toEqual(['storage', 'notifications']);
    expect(created.manifest.runtimes).toContain('html');
    expect(created.manifest.runtimes).toContain('esm');
    expect(created.manifest.runtimes).toContain('css');
    const types = created.moduleIndex.modules.map(module => `${module.path}:${module.type}`);
    expect(types).toContain('app/index.html:html');
    expect(types).toContain('app/main.js:esm');
    expect(types).toContain('app/style.css:css');
    expect(created.moduleIndex.assets.some(asset => asset.path === 'app/pic.svg')).toBe(true);

    const parsed = await parseHmng(created.bytes);
    expect(parsed.manifest.id).toBe('com.example.testapp');
    expect(decodeText(parsed.files['app/index.html'])).toContain('HELLO_UNIQUE');
    expect(parsed.integrity.files['app/main.js'].sha256).toMatch(/^[0-9a-f]{64}$/);
    expect(parsed.contentHash).toMatch(/^[0-9a-f]{64}$/);
    expect(parsed.signed).toBe(false);
    expect(parsed.signatureValid).toBeNull();
    const names = Object.keys(parsed.files);
    expect(names[0]).toBe('mimetype');
    expect(decodeText(parsed.files.mimetype)).toBe(HMNG_MIMETYPE);
    expect(names).toContain('hmng.json');
    expect(names).toContain('index/modules.json');
    expect(names).toContain('integrity.json');
  });

  it('accepts plain relative file paths and prefixes them under app/', async () => {
    const created = await createHmng({
      manifest: { id: 'com.example.plain', name: 'Plain', version: '1.0.0' },
      files: { 'index.html': '<!doctype html><h1>Plain</h1>', 'extra.js': 'console.log(1);' }
    });
    const parsed = await parseHmng(created.bytes);
    expect(parsed.manifest.entry).toEqual({ html: 'app/index.html' });
    expect(parsed.files['app/index.html']).toBeTruthy();
    expect(parsed.files['app/extra.js']).toBeTruthy();
  });

  it('rejects a package whose content byte was changed', async () => {
    const created = await createHmng({ ...baseInput(), manifest: { ...baseInput().manifest, permissions: ['storage'] }, compress: false });
    const bytes = created.bytes.slice();
    const needle = encodeText('HELLO_UNIQUE');
    let at = -1;
    outer: for (let index = 0; index <= bytes.length - needle.length; index++) {
      for (let offset = 0; offset < needle.length; offset++) {
        if (bytes[index + offset] !== needle[offset]) continue outer;
      }
      at = index;
      break;
    }
    expect(at).toBeGreaterThan(0);
    bytes[at] = 'J'.charCodeAt(0);
    await expectHmngError(parseHmng(bytes), ['HMNG_INTEGRITY', 'HMNG_BAD_ZIP']);
  });

  it('rejects a tampered manifest even when integrity.json is unchanged', async () => {
    const files: Record<string, Uint8Array | string> = baseInput().files;
    const created = await createHmng({ manifest: { ...baseInput().manifest, permissions: ['storage'] }, files });
    const parsed = await parseHmng(created.bytes);
    const manifest = JSON.parse(decodeText(parsed.files['hmng.json']));
    manifest.name = 'Changed Name';
    const forgedManifest = JSON.stringify(manifest, null, 2);
    const zippable: Record<string, Uint8Array | [Uint8Array, { level?: number }]> = {
      mimetype: [parsed.files.mimetype, { level: 0 }],
      'hmng.json': encodeText(forgedManifest),
      'index/modules.json': parsed.files['index/modules.json'],
      'integrity.json': parsed.files['integrity.json']
    };
    for (const path of Object.keys(parsed.files)) {
      if (path.startsWith('app/')) zippable[path] = parsed.files[path];
    }
    const forged = zipSync(zippable as Parameters<typeof zipSync>[0], { level: 0 });
    await expectHmngError(parseHmng(forged), 'HMNG_INTEGRITY');
  });

  it('rejects packages with a wrong mimetype or wrong first entry', async () => {
    const parsed = await parseHmng((await createHmng({ ...baseInput(), manifest: { ...baseInput().manifest, permissions: [] } })).bytes);
    const rezip = (order: string[], override: Record<string, Uint8Array> = {}) => {
      const zippable: Record<string, [Uint8Array, { level?: number }]> = {};
      for (const name of order) {
        const data = override[name] || parsed.files[name];
        if (!data) continue;
        zippable[name] = [data, { level: name === 'mimetype' ? 0 : 6 }];
      }
      return zipSync(zippable as Parameters<typeof zipSync>[0], { level: 6 });
    };
    const names = Object.keys(parsed.files);
    const wrongFirst = rezip(['hmng.json', ...names.filter(name => name !== 'hmng.json')]);
    await expectHmngError(parseHmng(wrongFirst), 'HMNG_BAD_MIMETYPE');
    const wrongMime = rezip(names, { mimetype: encodeText('application/zip') });
    await expectHmngError(parseHmng(wrongMime), 'HMNG_BAD_MIMETYPE');
  });

  it('rejects unsafe paths, unknown top-level entries and duplicate paths', async () => {
    const parsed = await parseHmng((await createHmng({ ...baseInput(), manifest: { ...baseInput().manifest, permissions: [] } })).bytes);
    const base: Record<string, [Uint8Array, { level?: number }]> = {
      mimetype: [parsed.files.mimetype, { level: 0 }],
      'hmng.json': [parsed.files['hmng.json'], { level: 0 }],
      'index/modules.json': [parsed.files['index/modules.json'], { level: 0 }],
      'integrity.json': [parsed.files['integrity.json'], { level: 0 }]
    };
    const withEntry = (name: string) =>
      zipSync({ ...base, [name]: [encodeText('x'), { level: 0 }] } as Parameters<typeof zipSync>[0], { level: 0 });
    await expectHmngError(parseHmng(withEntry('../evil.txt')), 'HMNG_UNSAFE_PATH');
    await expectHmngError(parseHmng(withEntry('/abs.txt')), 'HMNG_UNSAFE_PATH');
    await expectHmngError(parseHmng(withEntry('extra/file.txt')), ['HMNG_UNKNOWN_ENTRY', 'HMNG_UNSAFE_PATH']);
    const caseZip = zipSync(
      { ...base, 'META-INF/a.txt': [encodeText('a'), { level: 0 }], 'meta-inf/A.txt': [encodeText('b'), { level: 0 }] } as Parameters<typeof zipSync>[0],
      { level: 0 }
    );
    await expectHmngError(parseHmng(caseZip), 'HMNG_DUPLICATE_ENTRY');
  });

  it('rejects decompression bombs and oversized entries', async () => {
    const big = new Uint8Array(2 * 1024 * 1024);
    const bomb = zipSync(
      {
        mimetype: [encodeText(HMNG_MIMETYPE), { level: 0 }],
        'hmng.json': [encodeText('{}'), { level: 9 }],
        'index/modules.json': [encodeText('{}'), { level: 9 }],
        'integrity.json': [encodeText('{}'), { level: 9 }],
        'app/big.bin': [big, { level: 9 }]
      } as Parameters<typeof zipSync>[0],
      { level: 9 }
    );
    await expectHmngError(parseHmng(bomb), 'HMNG_TOO_LARGE');
    const valid = await createHmng({ ...baseInput(), manifest: { ...baseInput().manifest, permissions: [] } });
    await expectHmngError(parseHmng(valid.bytes, { limits: { maxEntries: 3 } }), 'HMNG_TOO_LARGE');
    await expectHmngError(parseHmng(valid.bytes, { limits: { maxPackageSize: 64 } }), 'HMNG_TOO_LARGE');
  });

  it('rejects unsupported format versions and invalid manifests', async () => {
    expect(validateManifest({ format: 'hmng', formatVersion: 9, id: 'com.example.a', name: 'A', version: '1.0.0', entry: { html: 'app/index.html' }, runtimes: ['html'], permissions: [] }).ok).toBe(false);
    expect(validateManifest({ format: 'zip', formatVersion: 1, id: 'bad id', name: '', version: 'x', entry: {}, runtimes: [], permissions: ['root'] }).ok).toBe(false);
    await expectHmngError(
      createHmng({ manifest: { id: 'NOT VALID', name: 'X', version: '1.0.0' }, files: { 'index.html': '<h1>x</h1>' } }),
      'HMNG_MANIFEST_INVALID'
    );
    await expectHmngError(
      createHmng({ manifest: { id: 'com.example.missing', name: 'X', version: '1.0.0', entry: { html: 'app/missing.html' } }, files: { 'index.html': '<h1>x</h1>' } }),
      'HMNG_MISSING_ENTRY'
    );
  });

  it('keeps the index consistent with manifest imports', async () => {
    const created = await createHmng({
      manifest: { id: 'com.example.react', name: 'React App', version: '1.0.0', imports: { react: '@hummingos/react', 'react-dom/client': '@hummingos/react' } },
      files: {
        'app/index.html': '<!doctype html><div id="root"></div><script type="module" src="main.js"></script>',
        'app/main.js': "import { createRoot } from 'react-dom/client'; import React from 'react'; console.log(React, createRoot);"
      }
    });
    expect(created.moduleIndex.packages.sort()).toEqual(['react', 'react-dom/client']);
    expect(created.manifest.runtimes).toContain('react');
    const main = created.moduleIndex.modules.find(module => module.path === 'app/main.js');
    expect(main?.dependencies?.sort()).toEqual(['react', 'react-dom/client']);
    const parsed = await parseHmng(created.bytes);
    expect(parsed.manifest.imports?.react).toBe('@hummingos/react');
  });

  it('supports signatures and rejects invalid signatures when Ed25519 is available', async () => {
    const { publicKey, privateKey } = generateKeyPairSync('ed25519');
    const spki = publicKey.export({ format: 'der', type: 'spki' });
    const rawPublic = spki.subarray(spki.length - 32);
    let tamper = false;
    const created = await createHmng({
      manifest: { ...baseInput().manifest, permissions: [] },
      sign: (integrityBytes) => {
        const signature = nodeSign(null, integrityBytes, privateKey);
        return JSON.stringify({
          algorithm: 'Ed25519',
          keyId: 'test-key',
          publisher: 'Test Publisher',
          publicKey: rawPublic.toString('base64'),
          signature: Buffer.from(signature).toString('base64')
        });
      },
      files: baseInput().files
    });
    expect(created.manifest.signature).toEqual({ path: 'META-INF/signature.json' });
    const parsed = await parseHmng(created.bytes);
    expect(parsed.signed).toBe(true);
    expect(parsed.publisher).toBe('Test Publisher');
    expect(parsed.keyId).toBe('test-key');
    if (parsed.signatureValid === null) {
      expect(parsed.warnings.join(' ')).toContain('Ed25519');
    } else {
      expect(parsed.signatureValid).toBe(true);
      tamper = true;
    }
    if (tamper) {
      const badFiles = { ...baseInput().files };
      const bad = await createHmng({
        manifest: { ...baseInput().manifest, permissions: [] },
        sign: (integrityBytes) => {
          const signature = nodeSign(null, integrityBytes, privateKey);
          const signatureBytes = Buffer.from(signature);
          signatureBytes[0] ^= 0xff;
          return JSON.stringify({
            algorithm: 'Ed25519',
            keyId: 'test-key',
            publisher: 'Test Publisher',
            publicKey: rawPublic.toString('base64'),
            signature: signatureBytes.toString('base64')
          });
        },
        files: badFiles
      });
      await expectHmngError(parseHmng(bad.bytes), 'HMNG_SIGNATURE_INVALID');
    }
  });
});
