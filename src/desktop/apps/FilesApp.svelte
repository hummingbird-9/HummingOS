<script lang="ts">
  import { onDestroy } from 'svelte';
  import type { DesktopController, WindowRecord, WorkspaceFile } from '../controller.svelte';

  let { controller, win }: { controller: DesktopController; win: WindowRecord } = $props();

  interface VfsEntry {
    key: string;
    name: string;
    kind: 'file' | 'dir';
    path: string;
    backend: string;
    size?: number;
    updated?: number;
    indexedId?: string;
  }

  let selectedId = $state<string | null>(null);
  let results = $state<WorkspaceFile[] | null>(null);
  let draft = $state('');
  let detailLoading = $state(false);
  let detailError = $state('');
  let status = $state('');
  let query = $state('');
  let importInput: HTMLInputElement;
  let searchTimer: ReturnType<typeof setTimeout> | null = null;

  let browseMode = $state<'workspace' | 'root'>('workspace');
  let rootEntries = $state<VfsEntry[]>([]);
  let rootPath = $state('');
  let rootLoading = $state(false);
  let rootError = $state('');
  let selectedRootKey = $state<string | null>(null);
  let rootDraft = $state('');
  let rootBinary = $state(false);
  let rootStatus = $state('');
  let rootSaving = $state(false);
  let newFileName = $state('');
  let newFolderName = $state('');

  const list = $derived(results ?? controller.files);
  const selected = $derived(controller.files.find(file => file.id === selectedId) || null);
  const storageLabel = $derived(controller.storage?.opfsAvailable ? 'OPFS file contents' : 'IndexedDB file contents');
  const selectedRoot = $derived(rootEntries.find(item => item.key === selectedRootKey) || null);
  function isTextEntry(name: string): boolean {
    const leaf = String(name || '').replace(/\.cache$/i, '');
    return /\.(txt|md|json|html?|css|js|mjs|cjs|ts|tsx|jsx|csv|xml|svg|log|yaml|yml|toml|ini|conf|cfg|sh|map|webmanifest)$/i.test(leaf);
  }

  function backend(): any {
    return controller.storage as any;
  }

  function joinPath(base: string, name: string): string {
    return (base ? base.replace(/\/+$/, '') + '/' : '') + name;
  }

  async function refreshRoot(target = rootPath): Promise<void> {
    const storage = backend();
    rootPath = target;
    selectedRootKey = null;
    rootDraft = '';
    rootError = '';
    rootBinary = false;
    if (!storage?.vfsList) {
      rootError = 'The file system is not ready yet.';
      rootEntries = [];
      return;
    }
    rootLoading = true;
    try {
      rootEntries = await storage.vfsList(target);
    } catch (error) {
      rootError = error instanceof Error ? error.message : String(error);
      rootEntries = [];
    } finally {
      rootLoading = false;
    }
  }

  async function openRootEntry(entry: VfsEntry): Promise<void> {
    if (entry.kind === 'dir') {
      await refreshRoot(entry.path);
      return;
    }
    selectedRootKey = entry.key;
    rootDraft = '';
    rootError = '';
    rootStatus = '';
    rootBinary = !isTextEntry(entry.name);
    if (rootBinary) return;
    detailLoading = true;
    try {
      const text = await backend().vfsReadText(entry.path);
      if (selectedRootKey === entry.key) rootDraft = text;
    } catch (error) {
      if (selectedRootKey === entry.key) rootError = error instanceof Error ? error.message : String(error);
    } finally {
      if (selectedRootKey === entry.key) detailLoading = false;
    }
  }

  async function saveRootFile(): Promise<void> {
    const entry = selectedRoot;
    if (!entry || entry.kind !== 'file') return;
    rootSaving = true;
    try {
      const result = await backend().vfsWriteText(entry.path, rootDraft);
      if (entry.indexedId) {
        // Keep the workspace index in sync when editing a workspace file from the root view.
        await controller.saveWorkspaceFile({ id: entry.indexedId, name: entry.name, content: rootDraft, mime: 'text/plain' });
      }
      rootStatus = 'Saved · ' + String(result?.backend || entry.backend).toUpperCase();
      await refreshRoot(rootPath);
      selectedRootKey = entry.key;
      void controller.refreshDesktopItems();
    } catch (error) {
      rootError = error instanceof Error ? error.message : String(error);
      rootStatus = '';
    } finally {
      rootSaving = false;
    }
  }

  async function deleteRootEntry(): Promise<void> {
    const entry = selectedRoot;
    if (!entry) return;
    const ok = await controller.confirm({ title: 'Delete ' + entry.name + '?', message: 'This removes the item from the virtual file system.', confirmLabel: 'Delete', danger: true });
    if (!ok) return;
    try {
      await backend().vfsDelete(entry.path);
      await refreshRoot(rootPath);
      void controller.refreshDesktopItems();
    } catch (error) {
      rootError = error instanceof Error ? error.message : String(error);
    }
  }

  async function createRootFile(): Promise<void> {
    const name = newFileName.trim();
    if (!name) return;
    try {
      await backend().vfsWriteText(joinPath(rootPath, name), '');
      newFileName = '';
      await refreshRoot(rootPath);
      void controller.refreshDesktopItems();
    } catch (error) {
      rootError = error instanceof Error ? error.message : String(error);
    }
  }

  async function createRootFolder(): Promise<void> {
    const name = newFolderName.trim();
    if (!name) return;
    try {
      await backend().vfsMakeDir(joinPath(rootPath, name));
      newFolderName = '';
      await refreshRoot(rootPath);
      void controller.refreshDesktopItems();
    } catch (error) {
      rootError = error instanceof Error ? error.message : String(error);
    }
  }

  async function downloadRootEntry(): Promise<void> {
    const entry = selectedRoot;
    if (!entry) return;
    try {
      const blob = await backend().vfsReadBlob(entry.path);
      controller.downloadBlob(entry.name, blob);
    } catch (error) {
      rootError = error instanceof Error ? error.message : String(error);
    }
  }

  function upOneLevel(): void {
    if (!rootPath) return;
    const parts = rootPath.split('/').filter(Boolean);
    parts.pop();
    void refreshRoot(parts.join('/'));
  }

  async function selectFile(id: string): Promise<void> {
    selectedId = id;
    draft = '';
    detailError = '';
    const file = controller.files.find(item => item.id === id);
    if (!file) return;
    if (typeof file.content === 'string') {
      draft = file.content;
      return;
    }
    detailLoading = true;
    try {
      const text = await controller.readWorkspaceContent(id);
      if (selectedId === id) draft = text;
    } catch (error) {
      if (selectedId === id) detailError = error instanceof Error ? error.message : String(error);
    } finally {
      if (selectedId === id) detailLoading = false;
    }
  }

  async function newFile(): Promise<void> {
    try {
      const item = await controller.createWorkspaceFile('Untitled ' + (controller.files.length + 1) + '.txt', '');
      results = null;
      query = '';
      await selectFile(item.id);
    } catch (error) {
      controller.showToast('Could not create the file: ' + (error instanceof Error ? error.message : String(error)), 'error');
    }
  }

  async function importFiles(event: Event): Promise<void> {
    const input = event.currentTarget as HTMLInputElement;
    const files = Array.from(input.files || []);
    if (!files.length) return;
    for (const file of files) {
      try {
        const item = await controller.importWorkspaceFile(file);
        results = null;
        await selectFile(item.id);
      } catch (error) {
        controller.showToast(error instanceof Error ? error.message : String(error), 'error');
      }
    }
    input.value = '';
  }

  function onSearchInput(): void {
    if (searchTimer) clearTimeout(searchTimer);
    const term = query;
    searchTimer = setTimeout(async () => {
      if (query !== term) return;
      try {
        const found = await controller.searchWorkspace(term);
        results = term.trim() ? found : null;
      } catch {
        results = controller.files.filter(item => item.name.toLowerCase().includes(term.toLowerCase()));
      }
    }, 110);
  }

  async function saveFile(): Promise<void> {
    const file = selected;
    if (!file) return;
    try {
      await controller.saveWorkspaceFile({ id: file.id, name: file.name, content: draft, mime: file.mime || 'text/plain' });
      status = 'Saved · ' + (controller.storage?.opfsAvailable ? 'OPFS' : 'IndexedDB');
    } catch (error) {
      controller.showToast('Could not save the file: ' + (error instanceof Error ? error.message : String(error)), 'error');
    }
  }

  async function deleteFile(): Promise<void> {
    const file = selected;
    if (!file) return;
    try {
      await controller.deleteWorkspaceFile(file.id);
      selectedId = null;
      results = null;
      status = '';
    } catch (error) {
      controller.showToast('Could not delete the file: ' + (error instanceof Error ? error.message : String(error)), 'error');
    }
  }

  async function downloadFile(): Promise<void> {
    const file = selected;
    if (!file) return;
    try {
      const content = typeof file.content === 'string' ? file.content : draft || await controller.readWorkspaceContent(file.id);
      const mime = file.mime || 'text/plain';
      controller.downloadBlob(file.name, new Blob([content], { type: mime }));
    } catch (error) {
      controller.showToast('Could not download the file: ' + (error instanceof Error ? error.message : String(error)), 'error');
    }
  }

  function formatRootSize(bytes: number | undefined): string {
    const n = Number(bytes) || 0;
    if (!n) return '';
    if (n < 1024) return n + ' B';
    if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
    return (n / 1048576).toFixed(1) + ' MB';
  }

  function switchMode(mode: 'workspace' | 'root'): void {
    browseMode = mode;
    if (mode === 'root') void refreshRoot();
  }

  onDestroy(() => {
    if (searchTimer) clearTimeout(searchTimer);
  });
</script>

<div class="files-app">
  <div class="files-toolbar">
    <div class="files-breadcrumb">
      {#if browseMode === 'workspace'}
        <span>⌂　Home</span>
      {:else}
        <button type="button" class="files-up" onclick={upOneLevel} disabled={!rootPath} title="Up one folder">↑</button>
        <span class="files-path">/{rootPath}</span>
        <button type="button" class="files-refresh" onclick={() => refreshRoot(rootPath)} title="Refresh">⟳</button>
      {/if}
    </div>
    <div class="files-toolbar-actions">
      {#if browseMode === 'workspace'}
        <input class="files-search" type="search" placeholder="Search workspace" aria-label="Search workspace" bind:value={query} oninput={onSearchInput} />
        <button type="button" data-file-new onclick={newFile}>New file</button>
      {:else}
        <input class="files-new-name" type="text" placeholder="Name" aria-label="New file name" bind:value={newFileName} />
        <button type="button" data-root-new-file onclick={createRootFile}>New file</button>
        <input class="files-new-name" type="text" placeholder="Folder" aria-label="New folder name" bind:value={newFolderName} />
        <button type="button" data-root-new-folder onclick={createRootFolder}>New folder</button>
      {/if}
      <button type="button" data-file-import onclick={() => importInput?.click()}>Import</button>
      <input bind:this={importInput} id="file-import" type="file" multiple hidden onchange={importFiles} />
    </div>
  </div>
  <div class="files-content">
    <aside>
      <b>Places</b>
      <button type="button" class:active={browseMode === 'workspace'} data-files-view="workspace" onclick={() => switchMode('workspace')}>Home</button>
      <button type="button" class:active={browseMode === 'root'} data-files-view="root" onclick={() => switchMode('root')}>Root file system</button>
      <small>Storage</small>
      <em>{storageLabel}</em>
      <small>{controller.storage?.opfsAvailable ? 'OPFS root: /' : 'IndexedDB VFS: /'}</small>
      <em>{controller.files.length} workspace files</em>
    </aside>
    {#if browseMode === 'workspace'}
      <section class="files-list" id="files-list">
        {#if list.length}
          <div class="file-row-head"><span>Name</span><span>Modified</span></div>
          {#each list as file (file.id)}
            <button type="button" class="file-row" class:selected={file.id === selectedId} data-file-select={file.id} onclick={() => selectFile(file.id)}>
              <span>▤　{file.name}</span>
              <small>{new Date(file.updated || Date.now()).toLocaleDateString()}</small>
            </button>
          {/each}
        {:else}
          <div class="files-empty"><span>▱</span><b>No files yet</b><small>Create a text file or import one from your device.</small></div>
        {/if}
      </section>
      <section class="file-detail" id="file-detail" class:has-file={Boolean(selected)}>
        {#if !selected}
          <span>▤</span>
          <p>Select a file to preview it.</p>
        {:else if detailLoading}
          <span>◌</span>
          <p>Loading file from virtual storage…</p>
        {:else if detailError}
          <span>⚠</span>
          <p>Could not read this file.</p>
          <small>{detailError}</small>
        {:else}
          <div class="file-detail-top">
            <b>{selected.name}</b>
            <span>
              <button type="button" data-file-download onclick={downloadFile}>↓ Download</button>
              <button type="button" data-file-delete onclick={deleteFile}>Delete</button>
            </span>
          </div>
          <textarea id="file-text" spellcheck="false" bind:value={draft}></textarea>
          <div class="file-detail-bottom">
            <small id="file-status">{status || 'Saved in ' + (controller.storage?.opfsAvailable ? 'OPFS' : 'IndexedDB')}</small>
            <button type="button" data-file-save onclick={saveFile}>Save</button>
          </div>
        {/if}
      </section>
    {:else}
      <section class="files-list files-root-list" id="files-root-list">
        {#if rootLoading}
          <div class="files-empty"><span>◌</span><b>Loading file system…</b></div>
        {:else if rootError}
          <div class="files-empty"><span>⚠</span><b>Could not list this folder.</b><small>{rootError}</small></div>
        {:else if rootEntries.length}
          <div class="file-row-head"><span>Name</span><span>Size / Type</span></div>
          {#each rootEntries as entry (entry.key)}
            <button type="button" class="file-row" class:selected={entry.key === selectedRootKey} data-root-entry={entry.path} onclick={() => openRootEntry(entry)}>
              <span>{entry.kind === 'dir' ? '▸　' + entry.name + '/' : '▤　' + entry.name}</span>
              <small>{entry.kind === 'dir' ? 'Folder' : formatRootSize(entry.size) || entry.backend || ''}</small>
            </button>
          {/each}
        {:else}
          <div class="files-empty"><span>▱</span><b>This folder is empty</b></div>
        {/if}
      </section>
      <section class="file-detail" class:has-file={Boolean(selectedRoot && selectedRoot.kind === 'file')}>
        {#if !selectedRoot || selectedRoot.kind !== 'file'}
          <span>▤</span>
          <p>Select a file to view or edit it. Open files include the HummingOS desktop files and application files.</p>
        {:else if detailLoading}
          <span>◌</span>
          <p>Loading file…</p>
        {:else if rootBinary}
          <div class="file-detail-top">
            <b>{selectedRoot.name}</b>
            <span>
              <button type="button" data-root-download onclick={downloadRootEntry}>↓ Download</button>
              <button type="button" data-root-delete onclick={deleteRootEntry}>Delete</button>
            </span>
          </div>
          <p class="files-binary-note">This is a binary file and cannot be edited as text. Size: {formatRootSize(selectedRoot.size)}.</p>
        {:else}
          <div class="file-detail-top">
            <b>{selectedRoot.name}</b>
            <span>
              <button type="button" data-root-download onclick={downloadRootEntry}>↓ Download</button>
              <button type="button" data-root-delete onclick={deleteRootEntry}>Delete</button>
            </span>
          </div>
          {#if rootError}<p class="files-root-error" role="alert">{rootError}</p>{/if}
          <textarea id="root-file-text" spellcheck="false" bind:value={rootDraft}></textarea>
          <div class="file-detail-bottom">
            <small id="root-file-status">{rootStatus || 'Path: /' + selectedRoot.path}</small>
            <button type="button" data-root-save disabled={rootSaving} onclick={saveRootFile}>{rootSaving ? 'Saving…' : 'Save'}</button>
          </div>
        {/if}
      </section>
    {/if}
  </div>
  <div class="files-foot"><span>{browseMode === 'workspace' ? controller.files.length + ' workspace files' : rootEntries.length + ' items in /' + rootPath}</span><span>{controller.storage?.opfsAvailable ? 'OPFS + IndexedDB' : 'IndexedDB'}</span></div>
</div>
