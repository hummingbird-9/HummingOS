import { describe, expect, it } from 'vitest';
import { compile as compileSvelte } from 'svelte/compiler';
import { PERMISSIONS, PERMISSION_IDS } from '../../src/app-studio/permissions';
import { TEMPLATES, createProject, defaultAppId, isValidAppId, isValidVersion, normalizeSlug, projectFromImport, filesToPackage } from '../../src/app-studio/templates';
import { BuildError, collectLanguages, decodeIcon, prepareBuild, projectEntry, inlineHtml, inlineProjectHtml, isPlainWebProject, sharedImportsFor } from '../../src/app-studio/builder';
import { compileProject } from '../../src/app-studio/builder';
import { resolveSvelteSpecifier, rawSvelteSource } from '../../src/app-studio/svelte-runtime';
import { parseHmng } from '../../src/applications/hmng/archive';

describe('App Studio templates and permissions', () => {
  it('lists a template for each supported project kind', () => {
    const kinds = TEMPLATES.map(item => item.kind);
    expect(kinds).toEqual(['html', 'hmng', 'react', 'svelte', 'webcomponent', 'javascript', 'typescript', 'advanced']);
  });

  it('creates a project with an index.html and valid defaults for every template', () => {
    for (const template of TEMPLATES) {
      const project = createProject(template.kind);
      expect(project.files['index.html']).toBeTruthy();
      expect(isValidAppId(project.appId)).toBe(true);
      expect(isValidVersion(project.version)).toBe(true);
      expect(project.name.length).toBeGreaterThan(0);
      expect(project.files['index.html'].length).toBeGreaterThan(20);
    }
  });

  it('exposes the HMNG permission list', () => {
    for (const id of ['storage', 'files.read', 'files.write', 'notifications', 'clipboard.read', 'clipboard.write', 'downloads', 'network', 'windows', 'apps', 'account', 'fullscreen']) {
      expect(PERMISSION_IDS).toContain(id);
    }
    expect(PERMISSIONS.every(item => item.label && item.description)).toBe(true);
  });

  it('normalizes app ids and slugs', () => {
    expect(normalizeSlug('My Cool App!')).toBe('my-cool-app');
    expect(defaultAppId('My Cool App!')).toBe('com.hummingos.my-cool-app');
    expect(isValidAppId('com.example.my-app')).toBe(true);
    expect(isValidAppId('MyApp')).toBe(false);
    expect(isValidVersion('1.2.3-beta.1')).toBe(true);
    expect(isValidVersion('1.2')).toBe(false);
  });
});

describe('HTML inlining', () => {
  const project = createProject('html');
  const html = inlineProjectHtml(project);

  it('inlines local stylesheets, scripts and images', () => {
    expect(html).toContain('<style data-source="style.css">');
    expect(html).toContain('data-hummingos-theme="dark"');
    expect(html).toContain('#1b2128');
    expect(html).toContain('document.getElementById("hello")');
    expect(html).not.toContain('<link rel="stylesheet" href="style.css">');
    expect(html).not.toContain('src="app.js"');
  });

  it('inlines local svg images as data urls', () => {
    const result = inlineHtml('<img src="logo.svg"><img src="https://example.com/a.png">', { 'logo.svg': '<svg xmlns="http://www.w3.org/2000/svg"></svg>' });
    expect(result).toContain('data:image/svg+xml;charset=utf-8,');
    expect(result).toContain('https://example.com/a.png');
  });

  it('escapes closing tags inside inlined content', () => {
    const result = inlineHtml('<script src="a.js"></script>', { 'a.js': 'const x = "</script>";' });
    expect(result).toContain('<\\/script>');
    expect(result.match(/<\/script>/g)?.length).toBe(1);
  });

  it('detects plain web projects and their entry files', () => {
    expect(isPlainWebProject(project)).toBe(true);
    expect(isPlainWebProject(createProject('hmng'))).toBe(true);
    expect(isPlainWebProject(createProject('react'))).toBe(false);
    expect(isPlainWebProject(createProject('svelte'))).toBe(false);
    expect(projectEntry(createProject('typescript'))).toBe('src/main.ts');
    expect(projectEntry(createProject('react'))).toBe('src/main.jsx');
    expect(projectEntry(createProject('svelte'))).toBe('src/main.js');
  });
});

describe('manifest helpers', () => {
  it('maps shared React dependencies to the HummingOS runtime', () => {
    const { imports, bundled } = sharedImportsFor([
      { name: 'react', version: '19.2.0', shared: true },
      { name: 'react-dom', version: '19.2.0', shared: true },
      { name: 'chart.js', version: '4.4.1', shared: true }
    ]);
    expect(imports.react).toBe('@hummingos/react');
    expect(imports['react-dom/client']).toBe('@hummingos/react');
    expect(bundled.map(dep => dep.name)).toEqual(['chart.js']);
  });

  it('decodes data url icons and rejects other values', () => {
    const png = 'data:image/png;base64,iVBORw0KGgo=';
    const decoded = decodeIcon(png);
    expect(decoded?.extension).toBe('png');
    expect(Array.from(decoded?.bytes || [])).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
    expect(decodeIcon('https://example.com/icon.png')).toBeNull();
  });

  it('collects languages from project files', () => {
    const project = createProject('typescript');
    expect(collectLanguages(project.files, project)).toEqual(expect.arrayContaining(['html', 'css', 'typescript']));
    expect(collectLanguages(createProject('advanced').files, createProject('advanced'))).toContain('webassembly');
  });

  it('rebuilds a project from an imported manifest and files', () => {
    const encoder = new TextEncoder();
    const project = projectFromImport(
      { id: 'com.example.demo', name: 'Demo', version: '2.0.0', entry: { html: 'app/index.html' }, runtimes: ['html'], permissions: ['storage'], window: { width: 640, height: 480 } },
      { 'app/index.html': encoder.encode('<h1>Demo</h1>') },
      'installed'
    );
    expect(project.appId).toBe('com.example.demo');
    expect(project.files['index.html']).toBe('<h1>Demo</h1>');
    expect(project.permissions).toEqual(['storage']);
    expect(project.window).toEqual({ width: 640, height: 480 });
    expect(Object.keys(filesToPackage(project))).toContain('app/index.html');
  });
});

describe('build preparation', () => {
  it('prepares an inline HTML package without a bundler', async () => {
    const project = createProject('html');
    const prepared = await prepareBuild(project);
    expect(Object.keys(prepared.files)).toEqual(['app/index.html']);
    const html = new TextDecoder().decode(prepared.files['app/index.html']);
    expect(html).toContain('<style data-source="style.css">');
    expect(prepared.manifest.id).toBe(project.appId);
    expect(prepared.manifest.entry).toEqual({ html: 'app/index.html' });
    expect(prepared.manifest.runtimes).toEqual(['html']);
    expect(prepared.manifest.permissions).toEqual([]);
    expect(prepared.report.errors).toEqual([]);
    expect(prepared.report.outputSize).toBe(0);
    expect(prepared.report.modules[0].type).toBe('html');
  });

  it('adds permissions from the HMNG template', async () => {
    const project = createProject('hmng');
    const prepared = await prepareBuild(project);
    expect(prepared.manifest.permissions).toEqual(['storage', 'notifications']);
    const html = new TextDecoder().decode(prepared.files['app/index.html']);
    expect(html).toContain('window.hummingos');
  });

  it('rejects invalid metadata', async () => {
    const project = createProject('html');
    project.appId = 'Not Valid';
    project.version = '1';
    await expect(prepareBuild(project)).rejects.toBeInstanceOf(BuildError);
    try {
      await prepareBuild(project);
    } catch (error) {
      expect((error as BuildError).errors.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('compiles the Svelte template with the embedded compiler', () => {
    const result = compileSvelte(createProject('svelte').files['src/App.svelte'], { generate: 'client', dev: false, filename: 'src/App.svelte' });
    expect(result.js.code).toContain('svelte/internal/client');
    expect(result.css?.code).toContain('.app');
    expect(resolveSvelteSpecifier('svelte')).toBe('index-client.js');
    expect(resolveSvelteSpecifier('svelte/internal/client')).toBe('internal/client/index.js');
    expect(rawSvelteSource('internal/client/index.js')).toContain('export');
    expect(rawSvelteSource('index-client.js')).toBeTruthy();
  });

  it('bundles the TypeScript template with esbuild-wasm', async () => {
    const project = createProject('typescript');
    const prepared = await prepareBuild(project);
    expect(prepared.manifest.runtimes).toEqual(expect.arrayContaining(['html', 'esm']));
    expect(prepared.report.languages).toEqual(expect.arrayContaining(['typescript']));
    const js = new TextDecoder().decode(prepared.files['app/app.js']);
    expect(js.length).toBeGreaterThan(100);
    expect(js).toContain('1 + 2');
    const html = new TextDecoder().decode(prepared.files['app/index.html']);
    expect(html).toContain('src="./app.js"');
    expect(html).not.toContain('src="./src/main.ts"');
  });

  it('bundles the JavaScript and Web Component templates', async () => {
    const jsProject = createProject('javascript');
    const jsBuild = await prepareBuild(jsProject);
    expect(jsBuild.report.errors).toEqual([]);
    expect(new TextDecoder().decode(jsBuild.files['app/app.js'])).toContain('Opened at');
    const wcProject = createProject('webcomponent');
    const wcBuild = await prepareBuild(wcProject);
    expect(wcBuild.manifest.runtimes).toContain('webcomponents');
    expect(new TextDecoder().decode(wcBuild.files['app/app.js'])).toContain('customElements.define');
  });

  it('bundles the React template against the shared React runtime', async () => {
    const project = createProject('react');
    const prepared = await prepareBuild(project);
    expect(prepared.report.errors).toEqual([]);
    expect(prepared.manifest.imports?.react).toBe('@hummingos/react');
    expect(prepared.manifest.imports?.['react-dom/client']).toBe('@hummingos/react');
    expect(prepared.manifest.runtimes).toContain('react');
    const js = new TextDecoder().decode(prepared.files['app/app.js']);
    expect(js).toContain('react-dom/client');
    expect(js).toContain('createElement');
    const css = new TextDecoder().decode(prepared.files['app/app.css']);
    expect(css).toContain('data-hummingos-theme');
    expect(css).toContain('#1b2128');
    const html = new TextDecoder().decode(prepared.files['app/index.html']);
    expect(html).toContain('href="./app.css"');
    expect(html).toContain('src="./app.js"');
  });

  it('compiles and bundles the Svelte template into a self-contained module', async () => {
    const project = createProject('svelte');
    const prepared = await prepareBuild(project);
    expect(prepared.report.errors).toEqual([]);
    expect(prepared.manifest.runtimes).toEqual(expect.arrayContaining(['svelte']));
    const js = new TextDecoder().decode(prepared.files['app/app.js']);
    expect(js.length).toBeGreaterThan(15000);
    expect(js).not.toMatch(/from\s*["']svelte/);
    expect(js).not.toContain('svelte/internal');
    const css = new TextDecoder().decode(prepared.files['app/app.css']);
    expect(css).toContain('border-radius');
    expect(css).toContain('data-hummingos-theme');
    expect(css).toContain('#1b2128');
  });

  it('bundles the advanced template with its WebAssembly module', async () => {
    const project = createProject('advanced');
    const prepared = await prepareBuild(project);
    expect(prepared.report.errors).toEqual([]);
    expect(prepared.manifest.runtimes).toContain('wasm');
    const js = new TextDecoder().decode(prepared.files['app/app.js']);
    expect(js).toContain('WebAssembly');
    expect(prepared.files['app/hmng.config.json']).toBeUndefined();
  });

  it('includes an uploaded data-url icon in the package files', async () => {
    const project = createProject('html');
    project.icon = 'data:image/png;base64,iVBORw0KGgo=';
    const prepared = await prepareBuild(project);
    expect(prepared.manifest.icon).toBe('app/icon.png');
    expect(prepared.files['app/icon.png']).toBeInstanceOf(Uint8Array);
  });
});

describe('full package build', () => {
  it('builds an HTML project into a valid HMNG package when the packager is present', async () => {
    const project = createProject('html');
    const result = await compileProject(project);
    if (!result.ok && result.report.errors.some(error => error.includes('packager module is not available'))) {
      expect(true).toBe(true);
      return;
    }
    expect(result.report.errors).toEqual([]);
    expect(result.ok).toBe(true);
    expect(result.bytes).toBeInstanceOf(Uint8Array);
    expect(result.bytes!.byteLength).toBeGreaterThan(100);
    const bytes = result.bytes!;
    expect(String.fromCharCode(bytes[0], bytes[1])).toBe('PK');
    expect(result.report.outputSize).toBe(bytes.byteLength);
    expect(result.report.durationMs).toBeGreaterThanOrEqual(0);
  });

  it('builds every template into a readable HMNG package', async () => {
    for (const kind of ['html', 'hmng', 'react', 'svelte', 'webcomponent', 'javascript', 'typescript', 'advanced'] as const) {
      const result = await compileProject(createProject(kind));
      expect(result.report.errors, kind).toEqual([]);
      expect(result.ok, kind).toBe(true);
      const parsed = await parseHmng(result.bytes!);
      expect(parsed.manifest.id, kind).toBeTruthy();
      expect(parsed.files['app/index.html'], kind).toBeInstanceOf(Uint8Array);
    }
  });

  it('packages a compiled Svelte project and reads it back with the HMNG reader', async () => {
    const result = await compileProject(createProject('svelte'));
    expect(result.report.errors).toEqual([]);
    expect(result.ok).toBe(true);
    const parsed = await parseHmng(result.bytes!);
    expect(parsed.manifest.id).toBe('com.hummingos.my-svelte-app');
    expect(parsed.manifest.runtimes).toContain('svelte');
    expect(parsed.files['app/index.html']).toBeInstanceOf(Uint8Array);
    expect(parsed.files['app/app.js'].byteLength).toBeGreaterThan(10000);
  });
});
