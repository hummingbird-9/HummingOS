<script lang="ts">
  import { onDestroy } from 'svelte';
  import type { DesktopController, WindowRecord, WorkspaceFile } from '../controller.svelte';

  let { controller, win }: { controller: DesktopController; win: WindowRecord } = $props();

  let selectedId = $state<string | null>(null);
  let results = $state<WorkspaceFile[] | null>(null);
  let draft = $state('');
  let detailLoading = $state(false);
  let detailError = $state('');
  let status = $state('');
  let query = $state('');
  let importInput: HTMLInputElement;
  let searchTimer: ReturnType<typeof setTimeout> | null = null;

  const list = $derived(results ?? controller.files);
  const selected = $derived(controller.files.find(file => file.id === selectedId) || null);
  const storageLabel = $derived(controller.storage?.opfsAvailable ? 'OPFS file contents' : 'IndexedDB file contents');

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

  onDestroy(() => {
    if (searchTimer) clearTimeout(searchTimer);
  });
</script>

<div class="files-app">
  <div class="files-toolbar">
    <span>⌂　Home</span>
    <div class="files-toolbar-actions">
      <input class="files-search" type="search" placeholder="Search workspace" aria-label="Search workspace" bind:value={query} oninput={onSearchInput} />
      <button type="button" data-file-new onclick={newFile}>＋ New file</button>
      <button type="button" data-file-import onclick={() => importInput?.click()}>Import</button>
      <input bind:this={importInput} id="file-import" type="file" multiple accept=".txt,.md,.json,.html,.css,.js,.csv,.xml" hidden onchange={importFiles} />
    </div>
  </div>
  <div class="files-content">
    <aside>
      <b>Places</b>
      <span>⌂　Home</span>
      <span>▤　Workspace</span>
      <small>Storage</small>
      <em>{storageLabel}</em>
      <em>IndexedDB metadata + search</em>
    </aside>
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
  </div>
  <div class="files-foot"><span>{controller.files.length} files</span><span>OPFS · IndexedDB</span></div>
</div>
