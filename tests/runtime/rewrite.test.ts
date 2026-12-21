import { describe, expect, it } from 'vitest';
import { rewriteCssUrls, rewriteJsSpecifiers, resolveLocalRef } from '../../src/applications/hmng/runtime';
import { encodeText } from '../../src/applications/hmng/util';

const files: Record<string, Uint8Array> = {
  'app/index.html': encodeText('<html></html>'),
  'app/main.js': encodeText(''),
  'app/lib/helper.js': encodeText(''),
  'app/lib/index.js': encodeText(''),
  'app/img/logo.png': new Uint8Array([137, 80, 78, 71]),
  'app/style.css': encodeText('')
};

describe('module and asset rewriting', () => {
  it('rewrites relative, parent and root import specifiers to hmng:/app paths', () => {
    const source = [
      "import { helper } from './lib/helper.js';",
      "import '../app/main.js';",
      "export * from './lib/helper';",
      "const lazy = import('./lib/helper.js');",
      "import React from 'react';"
    ].join('\n');
    const output = rewriteJsSpecifiers(source, 'app/main.js', files);
    expect(output).toContain("from 'hmng:/app/lib/helper.js'");
    expect(output).toContain("import 'hmng:/app/main.js'");
    expect(output).toContain("export * from 'hmng:/app/lib/helper.js'");
    expect(output).toContain("import('hmng:/app/lib/helper.js')");
    expect(output).toContain("import React from 'react'");
    const nested = rewriteJsSpecifiers("import './helper.js'; import '../main.js';", 'app/lib/other.js', { ...files, 'app/lib/other.js': encodeText('') });
    expect(nested).toContain("'hmng:/app/lib/helper.js'");
    expect(nested).toContain("'hmng:/app/main.js'");
    const directory = rewriteJsSpecifiers("import './lib';", 'app/main.js', files);
    expect(directory).toContain("'hmng:/app/lib/index.js'");
  });

  it('resolves local references and leaves external URLs alone', () => {
    expect(resolveLocalRef('./img/logo.png', 'app/index.html', files)).toBe('app/img/logo.png');
    expect(resolveLocalRef('/img/logo.png', 'app/index.html', files)).toBe('app/img/logo.png');
    expect(resolveLocalRef('../img/logo.png', 'app/lib/helper.js', files)).toBe('app/img/logo.png');
    expect(resolveLocalRef('hmng:/app/img/logo.png', 'app/index.html', files)).toBe('app/img/logo.png');
    expect(resolveLocalRef('https://example.com/a.png', 'app/index.html', files)).toBeNull();
    expect(resolveLocalRef('data:image/png;base64,AA==', 'app/index.html', files)).toBeNull();
    expect(resolveLocalRef('./missing.png', 'app/index.html', files)).toBeNull();
  });

  it('converts package assets referenced from CSS into data URLs', () => {
    const css = "body{background:url('./img/logo.png')} @font-face{src:url(https://example.com/f.woff2)}";
    const output = rewriteCssUrls(css, 'app/style.css', files);
    expect(output).toContain('url("data:image/png;base64,');
    expect(output).toContain('url(https://example.com/f.woff2)');
  });
});
