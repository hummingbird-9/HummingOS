<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import CodeEditor from './CodeEditor.svelte';
  import type { StudioAppInfo, StudioHost, StudioPreview } from './host';
  import type { BuildReport, BuildResult, StudioProject, TemplateKind } from './types';
  import { CATEGORIES, PERMISSIONS } from './permissions';
  import { TEMPLATES, createProject, defaultAppId, projectFromImport } from './templates';
  import { compileProject, inlineProjectHtml, isPlainWebProject } from './builder';
  import { parseHmng } from './hmng-bridge';

  let { host }: { host: StudioHost } = $props();

  type PanelTab = 'preview' | 'build' | 'package' | 'settings';

  const PLACEHOLDER_HTML = '<!doctype html><html><body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#11161d;color:#9fb0c3;font:13px system-ui,sans-serif;text-align:center;padding:20px">Press Run preview to build and run this app.</body></html>';
  const ALLOWED_FILE = /\.(html?|css|m?js|jsx|tsx?|json|svg|txt|md|svelte|wat|rs|c|cpp|h|toml|config)$/i;

  let apps = $state<StudioAppInfo[]>([]);
  let project = $state<StudioProject | null>(null);
  let activeFile = $state('index.html');
  let docVersion = $state(0);
  let dirty = $state(false);
  let autoId = $state(true);
  let status = $state('Choose an app or create a new project.');
  let busy = $state('');
  let report = $state<BuildReport | null>(null);
  let panelTab = $state<PanelTab>('preview');
  let builtBytes = $state.raw<Uint8Array | null>(null);
  let builtManifest = $state<Record<string, unknown> | null>(null);
  let importedFromFile = $state('');
  let search = $state('');
  let newFileName = $state('');
  let depName = $state('');
  let depVersion = $state('latest');
  let depShared = $state(false);
  let showTemplates = $state(false);

  let previewContainer: HTMLDivElement | undefined = $state();
  let iconInput: HTMLInputElement | undefined = $state();
  let hmngInput: HTMLInputElement | undefined = $state();
  let preview: StudioPreview | null = null;
  let previewTimer: ReturnType<typeof setTimeout> | null = null;

  let fileNames = $derived(project ? Object.keys(project.files).sort((a, b) => a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)) : []);
  let groupedApps = $derived.by(() => {
    const term = search.trim().toLowerCase();
    const filtered = apps.filter(app => !term || (app.name + ' ' + app.description + ' ' + app.id).toLowerCase().includes(term));
    return [
      { label: 'Custom apps', items: filtered.filter(app => app.source === 'custom') },
      { label: 'Installed apps', items: filtered.filter(app => app.source === 'installed') },
      { label: 'Built-in apps', items: filtered.filter(app => app.source === 'builtin') }
    ].filter(group => group.items.length > 0);
  });
  let plainWeb = $derived(project ? isPlainWebProject(project) : false);
  let activeContent = $derived(project ? (project.files[activeFile] ?? '') : '');
  let docKey = $derived(project ? project.localKey + ':' + activeFile + ':' + docVersion : 'none');
  let sharedAllowed = $derived(/^(react|react-dom|lit)$/.test(depName.trim()));
  let shownCount = $derived(groupedApps.reduce((total, group) => total + group.items.length, 0));

  $effect(() => {
    const container = previewContainer;
    if (container && !preview) {
      preview = host.createPreview(container);
      void updatePreview();
    }
  });

  $effect(() => {
    if (!previewContainer && preview) {
      preview.dispose();
      preview = null;
    }
  });

  onMount(() => {
    void refreshApps();
  });

  onDestroy(() => {
    if (previewTimer) clearTimeout(previewTimer);
    preview?.dispose();
    preview = null;
  });

  function message(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
  }

  async function refreshApps() {
    try {
      apps = await host.listApps();
    } catch (error) {
      status = 'Could not list apps: ' + message(error);
    }
  }

  function formatBytes(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
  }

  function safeFileName(value: string): string {
    return String(value || 'app').toLowerCase().replace(/[^a-z0-9.-]+/g, '-').replace(/^-+|-+$/g, '') || 'app';
  }

  function validFileName(name: string): boolean {
    if (!/^[A-Za-z0-9][A-Za-z0-9._/-]{0,58}$/.test(name)) return false;
    if (name.includes('..') || name.endsWith('/') || name.startsWith('/')) return false;
    return ALLOWED_FILE.test(name);
  }

  function languageLabel(name: string): string {
    const lower = name.toLowerCase();
    if (lower.endsWith('.html') || lower.endsWith('.htm')) return 'HTML';
    if (lower.endsWith('.css')) return 'CSS';
    if (lower.endsWith('.json') || lower.endsWith('.config')) return 'JSON';
    if (lower.endsWith('.svelte')) return 'Svelte';
    if (lower.endsWith('.tsx')) return 'TSX';
    if (lower.endsWith('.ts')) return 'TypeScript';
    if (lower.endsWith('.jsx')) return 'JSX';
    if (lower.endsWith('.js') || lower.endsWith('.mjs')) return 'JavaScript';
    if (lower.endsWith('.md')) return 'Markdown';
    if (lower.endsWith('.rs')) return 'Rust';
    if (lower.endsWith('.c')) return 'C';
    if (lower.endsWith('.cpp')) return 'C++';
    return 'Text';
  }

  function kindForFiles(files: Record<string, string>): TemplateKind {
    const names = Object.keys(files).map(name => name.toLowerCase());
    if (names.some(name => name.endsWith('.svelte'))) return 'svelte';
    if (names.some(name => name.endsWith('.tsx') || name.endsWith('.jsx'))) return 'react';
    if (names.some(name => name.endsWith('.ts'))) return 'typescript';
    if (names.some(name => name.endsWith('.rs') || name.endsWith('.c') || name.endsWith('.cpp') || name.endsWith('.wasm'))) return 'advanced';
    return 'html';
  }

  function confirmDiscard(): boolean {
    if (!project || !dirty) return true;
    return window.confirm('Discard unsaved changes?');
  }

  async function updatePreview() {
    if (!preview || !project) return;
    try {
      if (isPlainWebProject(project)) {
        preview.showHtml(inlineProjectHtml(project));
        return;
      }
      if (builtBytes) {
        await preview.showHmng(builtBytes);
        return;
      }
      preview.showHtml(PLACEHOLDER_HTML);
    } catch (error) {
      status = 'Preview failed: ' + message(error);
    }
  }

  function schedulePreview() {
    if (previewTimer) clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
      previewTimer = null;
      void updatePreview();
    }, 600);
  }

  function setTab(tab: PanelTab) {
    panelTab = tab;
    if (tab === 'preview') void updatePreview();
  }

  function startProject(kind: TemplateKind) {
    if (!confirmDiscard()) return;
    const created = createProject(kind);
    project = created;
    activeFile = 'index.html';
    docVersion += 1;
    dirty = false;
    autoId = true;
    report = null;
    builtBytes = null;
    builtManifest = null;
    importedFromFile = '';
    panelTab = 'preview';
    showTemplates = false;
    status = 'New ' + kind + ' project. Edit the files, then press Build .hmng.';
    host.showToast('Created ' + created.name);
    if (preview) {
      preview.showHtml(PLACEHOLDER_HTML);
      if (isPlainWebProject(created)) void updatePreview();
    }
  }

  async function openAppEntry(app: StudioAppInfo) {
    if (!confirmDiscard()) return;
    const data = await host.readAppFiles(app.id);
    if (!data || !data.files.length) {
      status = app.name + ' has no editable text files here. Import its .hmng package to edit it.';
      return;
    }
    const files: Record<string, string> = {};
    for (const file of data.files) {
      if (file.kind === 'text' && typeof file.content === 'string') files[file.name] = file.content;
    }
    if (!Object.keys(files).length) {
      status = app.name + ' has no editable text files here. Import its .hmng package to edit it.';
      return;
    }
    const firstHtml = Object.keys(files).find(name => /\.html?$/i.test(name));
    if (firstHtml && firstHtml !== 'index.html' && files['index.html'] === undefined) files['index.html'] = files[firstHtml];
    const editable = app.source === 'custom';
    const kind = kindForFiles(files);
    const fresh: StudioProject = {
      localKey: 'open-' + Date.now().toString(36),
      savedId: editable ? app.id : undefined,
      appId: defaultAppId(editable ? app.name : app.name + ' copy'),
      name: editable ? app.name : app.name + ' copy',
      version: editable ? app.version || '1.0.0' : '1.0.0',
      description: app.description || '',
      category: app.category || 'Utilities',
      icon: app.icon || '',
      templateKind: editable ? kind : kind,
      files,
      dependencies: [],
      permissions: [],
      window: { width: 760, height: 560 }
    };
    project = fresh;
    activeFile = files['index.html'] !== undefined ? 'index.html' : Object.keys(files)[0];
    docVersion += 1;
    dirty = !editable;
    autoId = false;
    report = null;
    builtBytes = null;
    builtManifest = null;
    importedFromFile = '';
    panelTab = 'preview';
    status = editable ? 'Editing ' + app.name + '. Press Save app to keep your changes.' : 'Copied ' + app.name + ' files into a new project.';
    if (preview) {
      preview.showHtml(PLACEHOLDER_HTML);
      if (isPlainWebProject(fresh)) void updatePreview();
    }
  }

  function selectFile(name: string) {
    if (!project || activeFile === name) return;
    activeFile = name;
    docVersion += 1;
  }

  function onCodeChange(value: string) {
    if (!project) return;
    project.files[activeFile] = value;
    dirty = true;
    if (plainWeb && preview) schedulePreview();
  }

  function addFile() {
    if (!project) return;
    const raw = newFileName.trim();
    if (!raw) return;
    if (!validFileName(raw)) {
      status = 'Use a simple name such as src/app.js or styles.css.';
      return;
    }
    if (Object.prototype.hasOwnProperty.call(project.files, raw)) {
      status = raw + ' already exists.';
      return;
    }
    project.files[raw] = raw.endsWith('.json') ? '{}' : '';
    newFileName = '';
    activeFile = raw;
    docVersion += 1;
    dirty = true;
    status = 'Added ' + raw + '.';
    if (plainWeb && preview) schedulePreview();
  }

  function renameFile(name: string) {
    if (!project) return;
    if (name === 'index.html') {
      status = 'index.html keeps its name so the app entry stays the same.';
      return;
    }
    const next = window.prompt('Rename ' + name + ' to:', name);
    if (!next && next !== '') return;
    const clean = String(next || '').trim();
    if (!clean || clean === name) return;
    if (!validFileName(clean)) {
      status = 'Use a simple name such as src/app.js or styles.css.';
      return;
    }
    if (Object.prototype.hasOwnProperty.call(project.files, clean)) {
      status = clean + ' already exists.';
      return;
    }
    project.files[clean] = project.files[name];
    delete project.files[name];
    if (activeFile === name) {
      activeFile = clean;
      docVersion += 1;
    }
    dirty = true;
    status = 'Renamed ' + name + ' to ' + clean + '.';
    if (plainWeb && preview) schedulePreview();
  }

  function removeFile(name: string) {
    if (!project || name === 'index.html') return;
    if (!window.confirm('Remove ' + name + ' from the project?')) return;
    delete project.files[name];
    if (activeFile === name) {
      activeFile = Object.prototype.hasOwnProperty.call(project.files, 'index.html') ? 'index.html' : Object.keys(project.files)[0] || 'index.html';
      docVersion += 1;
    }
    dirty = true;
    status = 'Removed ' + name + '.';
    if (preview && isPlainWebProject(project)) schedulePreview();
  }

  function onNameInput(value: string) {
    if (!project) return;
    project.name = value;
    if (autoId) project.appId = defaultAppId(value);
    dirty = true;
  }

  function onAppIdInput(value: string) {
    if (!project) return;
    project.appId = value.trim().toLowerCase();
    autoId = false;
    dirty = true;
  }

  function togglePermission(id: string, checked: boolean) {
    if (!project) return;
    const set = new Set(project.permissions);
    if (checked) set.add(id);
    else set.delete(id);
    project.permissions = Array.from(set);
    dirty = true;
  }

  function addDependency() {
    if (!project) return;
    const name = depName.trim();
    const version = depVersion.trim() || 'latest';
    if (!/^(@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*$/i.test(name)) {
      status = 'Enter a package name such as chart.js or react.';
      return;
    }
    if (!/^[A-Za-z0-9.^~<>=*+-]+$/.test(version)) {
      status = 'Enter a version such as 4.4.1 or latest.';
      return;
    }
    if (project.dependencies.some(dep => dep.name === name)) {
      status = name + ' is already in the dependency list.';
      return;
    }
    project.dependencies.push({ name, version, shared: sharedAllowed && depShared });
    depName = '';
    depVersion = 'latest';
    depShared = false;
    dirty = true;
    status = 'Added ' + name + '@' + version + '.';
  }

  function removeDependency(name: string) {
    if (!project) return;
    project.dependencies = project.dependencies.filter(dep => dep.name !== name);
    dirty = true;
    status = 'Removed ' + name + '.';
  }

  function pickIcon() {
    iconInput?.click();
  }

  function onIconFile(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file || !project) return;
    if (!file.type.startsWith('image/')) {
      status = 'Choose an image file for the icon.';
      return;
    }
    if (file.size > 300 * 1024) {
      status = 'The icon image is too large. Use an image under 300 KB.';
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (!project) return;
      project.icon = typeof reader.result === 'string' ? reader.result : '';
      dirty = true;
      status = 'Icon updated.';
    };
    reader.readAsDataURL(file);
  }

  function clearIcon() {
    if (!project) return;
    project.icon = '';
    dirty = true;
    status = 'Icon removed.';
  }

  async function saveWebApp() {
    if (!project || busy) return;
    if (!String(project.name || '').trim()) {
      status = 'Enter an app name first.';
      panelTab = 'settings';
      return;
    }
    busy = 'Saving…';
    try {
      const files: Record<string, string> = {};
      for (const [name, content] of Object.entries(project.files)) {
        if (typeof content === 'string' && !/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(name)) files[name] = content;
      }
      if (Object.prototype.hasOwnProperty.call(files, 'index.html')) files['index.html'] = inlineProjectHtml(project);
      const saved = await host.saveWebApp({
        id: project.savedId,
        name: project.name,
        description: project.description,
        category: project.category,
        icon: project.icon,
        files
      });
      project.savedId = saved.id;
      dirty = false;
      await refreshApps();
      host.showToast('Saved ' + saved.name);
      status = 'Saved ' + saved.name + '. Find it in the launcher under ' + saved.category + '.';
    } catch (error) {
      status = 'Save failed: ' + message(error);
    } finally {
      busy = '';
    }
  }

  async function runBuild(openOutput: boolean): Promise<BuildResult | null> {
    if (!project || busy) return null;
    busy = 'Building…';
    status = 'Building ' + (project.name || 'app') + '…';
    try {
      const snapshot = $state.snapshot(project) as StudioProject;
      const result = await compileProject(snapshot, {
        onProgress: messageText => {
          busy = messageText;
        }
      });
      report = result.report;
      if (result.ok && result.bytes) {
        builtBytes = result.bytes;
        builtManifest = (result.manifest as unknown as Record<string, unknown>) || null;
        importedFromFile = '';
        status = 'Build finished: ' + formatBytes(result.bytes.byteLength) + ' in ' + result.report.durationMs + ' ms.';
        if (openOutput) panelTab = 'build';
      } else {
        builtBytes = null;
        panelTab = 'build';
        status = 'Build failed. See the Build output panel.';
      }
      return result;
    } finally {
      busy = '';
    }
  }

  async function runPreview() {
    if (!project || busy) return;
    if (isPlainWebProject(project)) {
      panelTab = 'preview';
      await updatePreview();
      status = 'Preview updated.';
      return;
    }
    const result = await runBuild(false);
    if (result?.ok) {
      panelTab = 'preview';
      await updatePreview();
      status = 'Preview updated.';
    }
  }

  async function ensureBuild(): Promise<Uint8Array | null> {
    if (builtBytes) return builtBytes;
    const result = await runBuild(false);
    return result?.ok && result.bytes ? result.bytes : null;
  }

  async function installApp() {
    if (!project || busy) return;
    const bytes = await ensureBuild();
    if (!bytes) {
      status = 'Fix the build errors before installing.';
      return;
    }
    busy = 'Installing…';
    try {
      const result = await host.installHmng(bytes, safeFileName(project.appId || project.name) + '.hmng');
      if (result.installed) {
        status = 'Installed ' + (result.name || project.name) + ' (' + (result.id || 'app') + '). It is available in the launcher.';
        host.showToast('Installed ' + (result.name || project.name));
        await refreshApps();
      } else {
        status = 'Install failed: ' + (result.error || 'Unknown error');
      }
    } catch (error) {
      status = 'Install failed: ' + message(error);
    } finally {
      busy = '';
    }
  }

  async function exportHmngFile() {
    if (!project || busy) return;
    const bytes = await ensureBuild();
    if (!bytes) {
      status = 'Fix the build errors before exporting.';
      return;
    }
    const name = safeFileName(project.name) + '-' + project.version + '.hmng';
    host.exportFile(name, bytes, 'application/x-hummingos-package');
    status = 'Exported ' + name + ' (' + formatBytes(bytes.byteLength) + ').';
    host.showToast('Exported ' + name);
  }

  function triggerImport() {
    hmngInput?.click();
  }

  async function onImportFile(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (!confirmDiscard()) return;
    busy = 'Reading package…';
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const parsed = await parseHmng(bytes);
      const manifest = parsed.manifest as Record<string, unknown>;
      const imported = projectFromImport(manifest, parsed.files, 'installed');
      project = imported;
      activeFile = imported.files['index.html'] !== undefined ? 'index.html' : Object.keys(imported.files)[0] || 'index.html';
      docVersion += 1;
      dirty = true;
      autoId = false;
      report = null;
      builtBytes = null;
      builtManifest = manifest;
      importedFromFile = file.name;
      panelTab = 'package';
      status = 'Imported ' + file.name + '. Edit the files or install it again.';
      if (preview) preview.showHtml(PLACEHOLDER_HTML);
    } catch (error) {
      status = 'Import failed: ' + message(error);
    } finally {
      busy = '';
    }
  }

  function openCurrentApp() {
    if (!project) return;
    const manifestId = builtManifest && typeof builtManifest.id === 'string' ? builtManifest.id : '';
    const id = project.savedId || manifestId;
    if (id) host.openApp(id);
    else status = 'Save or install the app first.';
  }

  function manifestText(key: string): string {
    if (!builtManifest) return '';
    const value = builtManifest[key];
    if (Array.isArray(value)) return value.join(', ');
    if (value && typeof value === 'object') return JSON.stringify(value);
    return value === undefined || value === null ? '' : String(value);
  }
</script>

<div class="aw-app">
  <header class="aw-topbar">
    <div class="aw-brand">
      <span class="aw-brand-mark">✎</span>
      <strong>App Studio</strong>
      <span class="aw-kind">{apps.length} {apps.length === 1 ? 'app' : 'apps'}</span>
    </div>
    <div class="aw-top-actions">
      {#if project}
        {#if plainWeb}
          <button type="button" class="aw-btn" onclick={() => void saveWebApp()} disabled={Boolean(busy) || !dirty} title="Save this HTML app to the launcher">Save app</button>
        {/if}
        <button type="button" class="aw-primary" onclick={() => void runBuild(true)} disabled={Boolean(busy)}>Build .hmng</button>
        <button type="button" class="aw-btn" onclick={() => void runPreview()} disabled={Boolean(busy)}>Run preview</button>
        <button type="button" class="aw-btn" onclick={() => void installApp()} disabled={Boolean(busy)}>Install</button>
        <button type="button" class="aw-btn" onclick={() => void exportHmngFile()} disabled={Boolean(busy)}>Export .hmng</button>
        {#if project.savedId || (builtManifest && builtManifest.id)}
          <button type="button" class="aw-btn" onclick={openCurrentApp}>Open app</button>
        {/if}
      {/if}
      <button type="button" class="aw-btn" onclick={triggerImport} disabled={Boolean(busy)}>Import .hmng</button>
    </div>
  </header>

  <div class="aw-layout">
    <aside class="aw-sidebar">
      <div class="aw-side-head"><span>Applications</span><small>{shownCount} shown</small></div>
      <div class="aw-side-search">
        <input type="search" placeholder="Search apps" bind:value={search} aria-label="Search apps" autocomplete="off" />
      </div>
      <div class="aw-app-list">
        {#each groupedApps as group (group.label)}
          <div class="aw-group-label">{group.label}</div>
          {#each group.items as app (app.id)}
            <button type="button" class="aw-app-row {project?.savedId === app.id ? 'active' : ''}" onclick={() => void openAppEntry(app)} title={app.description}>
              <span class="aw-app-icon">
                {#if app.icon && /^(data:|https?:|\.?\/)/.test(app.icon)}<img src={app.icon} alt="" />{:else}{app.name.slice(0, 1).toUpperCase()}{/if}
              </span>
              <span class="aw-app-copy">
                <span class="aw-app-name">{app.name}</span>
                <span class="aw-app-desc">{app.runtime || app.source} · {app.source}</span>
              </span>
            </button>
          {/each}
        {/each}
        {#if groupedApps.length === 0}
          <p class="aw-empty-panel">No apps match your search.</p>
        {/if}
      </div>
      <div class="aw-side-foot">
        <button type="button" class="aw-primary" onclick={() => { showTemplates = true; }}>＋ New project</button>
      </div>
    </aside>

    {#if project}
      <section class="aw-center">
        <div class="aw-project-bar">
          <div class="aw-project-title">
            <b>{project.name || 'Untitled app'}</b>
            <span>{project.appId} · v{project.version}</span>
            {#if dirty}<span class="aw-badge amber">Unsaved changes</span>{/if}
            <span class="aw-badge">{project.templateKind}</span>
          </div>
        </div>
        <div class="aw-workspace">
          <div class="aw-files">
            <div class="aw-pane-head"><span>Files · {fileNames.length}</span></div>
            <div class="aw-file-list">
              {#each fileNames as name (name)}
                <div class="aw-file-item {activeFile === name ? 'active' : ''}">
                  <button type="button" class="aw-file-row" onclick={() => selectFile(name)} title={name}>{name}</button>
                  {#if name !== 'index.html'}
                    <button type="button" class="aw-file-tool" title="Rename {name}" aria-label="Rename {name}" onclick={() => renameFile(name)}>✎</button>
                    <button type="button" class="aw-file-tool" title="Remove {name}" aria-label="Remove {name}" onclick={() => removeFile(name)}>×</button>
                  {/if}
                </div>
              {/each}
            </div>
            <form class="aw-add-file" onsubmit={(event) => { event.preventDefault(); addFile(); }}>
              <input type="text" placeholder="src/app.js" bind:value={newFileName} aria-label="New file name" autocomplete="off" spellcheck="false" />
              <button type="submit" class="aw-btn">+ Add</button>
            </form>
          </div>

          <div class="aw-editor">
            <div class="aw-editor-bar">
              <span>Editing <b>{activeFile}</b></span>
              <span>{languageLabel(activeFile)} · {plainWeb ? 'inline HTML, no build step' : 'bundled on build'}</span>
            </div>
            {#key project.localKey}
              <CodeEditor docKey={docKey} fileName={activeFile} value={activeContent} onChange={onCodeChange} />
            {/key}
          </div>

          <div class="aw-right">
            <div class="aw-tabs" role="tablist">
              <button type="button" class="aw-tab {panelTab === 'preview' ? 'active' : ''}" onclick={() => setTab('preview')}>Preview</button>
              <button type="button" class="aw-tab {panelTab === 'build' ? 'active' : ''}" onclick={() => setTab('build')}>Build output</button>
              <button type="button" class="aw-tab {panelTab === 'package' ? 'active' : ''}" onclick={() => setTab('package')}>Package</button>
              <button type="button" class="aw-tab {panelTab === 'settings' ? 'active' : ''}" onclick={() => setTab('settings')}>App settings</button>
            </div>

            <div class="aw-panel {panelTab !== 'preview' ? 'aw-hidden' : ''}">
              <div class="aw-preview-stage">
                <div class="aw-preview-host" bind:this={previewContainer}></div>
              </div>
            </div>

            <div class="aw-panel {panelTab !== 'build' ? 'aw-hidden' : ''}">
              {#if !report}
                <div class="aw-empty-panel">Press <b>Build .hmng</b> to compile the project. The build report shows size, runtimes, languages and modules.</div>
              {:else}
                {#if report.errors.length}
                  <div class="aw-report-errors">
                    <b>Build failed</b>
                    {#each report.errors as error}<p>{error}</p>{/each}
                  </div>
                {/if}
                {#if report.warnings.length}
                  <div class="aw-report-warnings">
                    {#each report.warnings as warning}<p>⚠ {warning}</p>{/each}
                  </div>
                {/if}
                <div class="aw-stat-grid">
                  <div class="aw-stat"><small>Output size</small><b>{formatBytes(report.outputSize)}</b></div>
                  <div class="aw-stat"><small>Build time</small><b>{report.durationMs} ms</b></div>
                  <div class="aw-stat"><small>Runtimes</small><b>{report.runtimes.join(', ') || 'none'}</b></div>
                  <div class="aw-stat"><small>Languages</small><b>{report.languages.join(', ') || 'none'}</b></div>
                </div>
                {#if report.dependencies.length}
                  <div class="aw-report-section">
                    <h4>Libraries</h4>
                    {#each report.dependencies as dep}<div class="aw-module-row"><span>{dep}</span></div>{/each}
                  </div>
                {/if}
                {#if report.modules.length}
                  <div class="aw-report-section">
                    <h4>Modules</h4>
                    {#each report.modules as mod (mod.path)}
                      <div class="aw-module-row"><span>{mod.path}</span><span>{mod.type} · {formatBytes(mod.bytes)}</span></div>
                    {/each}
                  </div>
                {/if}
                {#if report.errors.length === 0 && builtBytes}
                  <div class="aw-report-section">
                    <button type="button" class="aw-primary" onclick={() => void installApp()}>Install app</button>
                    <button type="button" class="aw-btn" style="margin-left:6px" onclick={() => void exportHmngFile()}>Export .hmng</button>
                  </div>
                {/if}
              {/if}
            </div>

            <div class="aw-panel {panelTab !== 'package' ? 'aw-hidden' : ''}">
              {#if builtManifest}
                <p class="aw-hint">{importedFromFile ? 'Imported from ' + importedFromFile : 'Built package manifest (hmng.json)'}</p>
                <div class="aw-kv"><span>Format</span><span>{manifestText('format') || 'hmng'} v{manifestText('formatVersion') || '1'}</span></div>
                <div class="aw-kv"><span>App id</span><span>{manifestText('id')}</span></div>
                <div class="aw-kv"><span>Name</span><span>{manifestText('name')}</span></div>
                <div class="aw-kv"><span>Version</span><span>{manifestText('version')}</span></div>
                <div class="aw-kv"><span>Entry</span><span>{manifestText('entry')}</span></div>
                <div class="aw-kv"><span>Runtimes</span><span>{manifestText('runtimes') || 'none'}</span></div>
                <div class="aw-kv"><span>Permissions</span><span>{manifestText('permissions') || 'none'}</span></div>
                {#if builtManifest.imports}
                  <div class="aw-kv"><span>Shared imports</span><span>{manifestText('imports')}</span></div>
                {/if}
                {#if builtManifest.dependencies}
                  <div class="aw-kv"><span>Libraries</span><span>{manifestText('dependencies')}</span></div>
                {/if}
                {#if builtManifest.icon}
                  <div class="aw-kv"><span>Icon</span><span>{manifestText('icon')}</span></div>
                {/if}
                {#if builtBytes}
                  <div class="aw-kv"><span>Package size</span><span>{formatBytes(builtBytes.byteLength)}</span></div>
                {/if}
              {:else}
                <div class="aw-empty-panel">Build the project or import a .hmng file to see its package manifest and size.</div>
              {/if}
            </div>

            <div class="aw-panel {panelTab !== 'settings' ? 'aw-hidden' : ''}">
              <label class="aw-field"><span>Name</span>
                <input type="text" maxlength="60" value={project.name} oninput={(event) => onNameInput(event.currentTarget.value)} />
              </label>
              <label class="aw-field"><span>App id</span>
                <input type="text" maxlength="128" value={project.appId} oninput={(event) => onAppIdInput(event.currentTarget.value)} spellcheck="false" />
                <small>Reverse-DNS style, for example com.example.my-app</small>
              </label>
              <div class="aw-field-row">
                <label class="aw-field"><span>Version</span>
                  <input type="text" value={project.version} oninput={(event) => { if (project) project.version = event.currentTarget.value; dirty = true; }} spellcheck="false" />
                </label>
                <label class="aw-field"><span>Category</span>
                  <select value={project.category} onchange={(event) => { if (project) project.category = event.currentTarget.value; dirty = true; }}>
                    {#each CATEGORIES as category (category)}<option value={category}>{category}</option>{/each}
                  </select>
                </label>
              </div>
              <label class="aw-field"><span>Description</span>
                <input type="text" maxlength="200" value={project.description} oninput={(event) => { if (project) project.description = event.currentTarget.value; dirty = true; }} />
              </label>
              <div class="aw-field-row">
                <label class="aw-field"><span>Window width</span>
                  <input type="number" min="320" max="8192" value={project.window.width} oninput={(event) => { if (project) project.window.width = Number(event.currentTarget.value) || 760; dirty = true; }} />
                </label>
                <label class="aw-field"><span>Window height</span>
                  <input type="number" min="240" max="8192" value={project.window.height} oninput={(event) => { if (project) project.window.height = Number(event.currentTarget.value) || 560; dirty = true; }} />
                </label>
              </div>
              <div class="aw-field"><span>Icon</span>
                <div class="aw-icon-row">
                  <span class="aw-icon-preview">
                    {#if project.icon}<img src={project.icon} alt="" />{:else}{project.name.slice(0, 1).toUpperCase() || 'A'}{/if}
                  </span>
                  <button type="button" class="aw-btn" onclick={pickIcon}>Upload icon</button>
                  {#if project.icon}<button type="button" class="aw-btn" onclick={clearIcon}>Remove</button>{/if}
                </div>
              </div>

              <div class="aw-report-section">
                <h4>Permissions</h4>
                <p class="aw-hint">The installer asks the user to approve these permissions. Apps have no host access without them.</p>
                {#each PERMISSIONS as perm (perm.id)}
                  <label class="aw-check">
                    <input type="checkbox" checked={project.permissions.includes(perm.id)} onchange={(event) => togglePermission(perm.id, event.currentTarget.checked)} />
                    <span><b>{perm.label}</b><small>{perm.description}</small></span>
                  </label>
                {/each}
              </div>

              <div class="aw-report-section">
                <h4>Dependencies</h4>
                <p class="aw-hint">Libraries are bundled only into this app. Shared modules load from the HummingOS runtime on demand.</p>
                {#if project.dependencies.length === 0}<p class="aw-hint">No extra libraries yet.</p>{/if}
                {#each project.dependencies as dep (dep.name)}
                  <div class="aw-dep-row">
                    <span>{dep.name} <code>{dep.version}</code>{#if dep.shared} <span class="aw-badge blue">shared</span>{/if}</span>
                    <button type="button" class="aw-btn" onclick={() => removeDependency(dep.name)}>Remove</button>
                  </div>
                {/each}
                <div class="aw-dep-add">
                  <input type="text" placeholder="chart.js" bind:value={depName} aria-label="Package name" autocomplete="off" spellcheck="false" />
                  <input type="text" placeholder="latest" bind:value={depVersion} aria-label="Package version" autocomplete="off" spellcheck="false" />
                  <button type="button" class="aw-btn" onclick={addDependency}>Add</button>
                </div>
                <label class="aw-dep-share">
                  <input type="checkbox" bind:checked={depShared} disabled={!sharedAllowed} />
                  Use the shared HummingOS module{sharedAllowed ? ' for ' + depName.trim() : ' (React, ReactDOM and Lit only)'}
                </label>
              </div>
            </div>
          </div>
        </div>
      </section>
    {:else}
      <section class="aw-welcome">
        <h2>Build apps for HummingOS</h2>
        <p>Create an app from a template, edit its files and press Build .hmng to receive one self-contained executable. HTML apps stay simple. React, Svelte, TypeScript and WebAssembly projects compile inside App Studio.</p>
        <div class="aw-template-grid">
          {#each TEMPLATES as template (template.kind)}
            <button type="button" class="aw-template-card" onclick={() => startProject(template.kind)}>
              <span class="aw-badge blue">{template.badge}</span>
              <b>{template.title}</b>
              <small>{template.description}</small>
            </button>
          {/each}
        </div>
      </section>
    {/if}
  </div>

  <footer class="aw-statusbar">
    <span>{busy || status}</span>
    <span>{project ? project.templateKind + ' · ' + project.appId : 'HMNG · HTML · React · Svelte · WebAssembly'}</span>
  </footer>

  {#if showTemplates}
    <div class="aw-modal-scrim" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) showTemplates = false; }}>
      <div class="aw-modal" role="dialog" aria-modal="true" aria-label="Choose a template">
        <div class="aw-modal-head">
          <h3>New project</h3>
          <button type="button" class="aw-btn" onclick={() => { showTemplates = false; }}>Close</button>
        </div>
        <p class="aw-hint">Choose a starting template. You can add files, libraries and permissions after the project opens.</p>
        <div class="aw-template-grid">
          {#each TEMPLATES as template (template.kind)}
            <button type="button" class="aw-template-card" onclick={() => startProject(template.kind)}>
              <span class="aw-badge blue">{template.badge}</span>
              <b>{template.title}</b>
              <small>{template.description}</small>
            </button>
          {/each}
        </div>
      </div>
    </div>
  {/if}

  <input type="file" accept="image/*" hidden bind:this={iconInput} onchange={onIconFile} />
  <input type="file" accept=".hmng,application/x-hummingos-package" hidden bind:this={hmngInput} onchange={onImportFile} />
</div>
