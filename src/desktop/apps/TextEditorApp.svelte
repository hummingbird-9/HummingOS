<script lang="ts">
  import { onMount } from 'svelte';
  import type { DesktopController, EditorFileRequest, WindowRecord } from '../controller.svelte';
  import FileIcon from '../components/FileIcon.svelte';
  import { fileVisualKind, formatFileSize, guessFileMime } from '../file-types';
  import { createSystemTextFile, FS_HOME, FS_WORKSPACE, fsParent, normalizeFsPath, readSystemText, writeSystemText } from '../system-files';

  let { controller, win }: { controller: DesktopController; win: WindowRecord } = $props();

  let fileName = $state('Untitled.txt');
  let filePath = $state('');
  let source = $state<'terminal' | 'vfs' | 'workspace'>('terminal');
  let workspaceId = $state<string | undefined>(undefined);
  let mime = $state('');
  let content = $state('');
  let savedContent = $state('');
  let loading = $state(false);
  let saving = $state(false);
  let error = $state('');
  let status = $state('');
  let saveAsOpen = $state(false);
  let saveAsPath = $state('');
  let textarea: HTMLTextAreaElement | undefined = $state();
  let lastRequestId: number | null = null;
  let cursorLine = $state(1);
  let cursorColumn = $state(1);

  const dirty = $derived(content !== savedContent);
  const lineCount = $derived(content ? content.split('\n').length : 1);
  const byteCount = $derived(new TextEncoder().encode(content).length);
  const visualKind = $derived(fileVisualKind(fileName || 'Untitled.txt'));

  function focusEditor(): void {
    requestAnimationFrame(() => {
      try { textarea?.focus(); } catch {}
    });
  }

  function resetBlank(): void {
    fileName = 'Untitled.txt';
    filePath = '';
    source = 'terminal';
    workspaceId = undefined;
    mime = 'text/plain';
    content = '';
    savedContent = '';
    error = '';
    status = '';
    saveAsOpen = false;
    controller.setWindowTitle(win.id, 'Text Editor');
  }

  async function loadRequest(request: EditorFileRequest | null): Promise<void> {
    if (!request) {
      lastRequestId = null;
      resetBlank();
      return;
    }
    lastRequestId = request.id ?? null;
    loading = true;
    error = '';
    status = '';
    saveAsOpen = false;
    try {
      const text = typeof request.content === 'string'
        ? request.content
        : await readSystemText(controller, {
            key: '',
            name: request.name,
            kind: 'file',
            path: request.path,
            source: request.source,
            backend: request.source,
            workspaceId: request.workspaceId,
            mime: request.mime
          });
      fileName = request.name;
      filePath = request.path;
      source = request.source;
      workspaceId = request.workspaceId;
      mime = request.mime || guessFileMime(request.name);
      content = text;
      savedContent = text;
      controller.setWindowTitle(win.id, request.name + ' — Text Editor');
      status = 'Opened ' + request.path;
      focusEditor();
    } catch (caught) {
      fileName = request.name;
      filePath = request.path;
      source = request.source;
      workspaceId = request.workspaceId;
      mime = request.mime || guessFileMime(request.name);
      content = '';
      savedContent = '';
      error = caught instanceof Error ? caught.message : String(caught);
      controller.setWindowTitle(win.id, request.name + ' — Text Editor');
    } finally {
      loading = false;
    }
  }

  function rememberRequest(): void {
    controller.editorRequest = {
      id: controller.editorRequest?.id,
      name: fileName,
      path: filePath,
      source,
      workspaceId,
      mime,
      content: savedContent
    };
  }

  async function save(): Promise<void> {
    if (saving) return;
    if (!filePath) {
      openSaveAs();
      return;
    }
    saving = true;
    error = '';
    try {
      const result = await writeSystemText(controller, { path: filePath, source, workspaceId, mime }, content);
      savedContent = content;
      status = 'Saved · ' + filePath + ' · ' + result.backend.toUpperCase();
      rememberRequest();
    } catch (caught) {
      error = caught instanceof Error ? caught.message : String(caught);
    } finally {
      saving = false;
    }
  }

  function openSaveAs(): void {
    saveAsPath = filePath || (FS_WORKSPACE + '/' + (fileName || 'Untitled.txt'));
    saveAsOpen = true;
  }

  async function confirmSaveAs(): Promise<void> {
    const clean = normalizeFsPath(saveAsPath);
    if (!clean || clean === '/') {
      error = 'Enter a full file path.';
      return;
    }
    saving = true;
    error = '';
    try {
      const nextName = clean.slice(clean.lastIndexOf('/') + 1) || 'Untitled.txt';
      let nextSource: 'terminal' | 'vfs' | 'workspace';
      let nextWorkspaceId: string | undefined;
      if (fsParent(clean) === FS_WORKSPACE) {
        const existing = controller.files.find(file => file.name === nextName);
        if (existing) {
          await controller.saveWorkspaceFile({ id: existing.id, name: nextName, content, mime: guessFileMime(nextName) });
          nextSource = 'workspace';
          nextWorkspaceId = existing.id;
        } else {
          const entry = await createSystemTextFile(controller, clean, content);
          nextSource = entry.source;
          nextWorkspaceId = entry.workspaceId;
        }
      } else {
        const result = await writeSystemText(controller, { path: clean }, content);
        nextSource = result.backend === 'terminal' ? 'terminal' : 'vfs';
        nextWorkspaceId = undefined;
      }
      fileName = nextName;
      filePath = clean;
      source = nextSource;
      workspaceId = nextWorkspaceId;
      mime = guessFileMime(nextName);
      savedContent = content;
      saveAsOpen = false;
      status = 'Saved · ' + clean;
      controller.setWindowTitle(win.id, nextName + ' — Text Editor');
      rememberRequest();
    } catch (caught) {
      error = caught instanceof Error ? caught.message : String(caught);
    } finally {
      saving = false;
    }
  }

  async function newFile(): Promise<void> {
    if (dirty) {
      const ok = await controller.confirm({ title: 'Discard changes?', message: 'Unsaved changes in ' + fileName + ' will be lost.', confirmLabel: 'Discard', danger: true });
      if (!ok) return;
    }
    resetBlank();
    focusEditor();
  }

  async function reloadFile(): Promise<void> {
    if (!filePath) return;
    if (dirty) {
      const ok = await controller.confirm({ title: 'Reload file?', message: 'Unsaved changes in ' + fileName + ' will be lost.', confirmLabel: 'Reload', danger: true });
      if (!ok) return;
    }
    await loadRequest({ name: fileName, path: filePath, source, workspaceId, mime });
  }

  function openFiles(): void {
    controller.openFilesAt(filePath ? fsParent(filePath) : FS_HOME, fileName);
  }

  function download(): void {
    controller.downloadBlob(fileName, new Blob([content], { type: mime || guessFileMime(fileName) }));
  }

  function updateCursor(): void {
    if (!textarea) return;
    const before = content.slice(0, textarea.selectionStart || 0);
    const lines = before.split('\n');
    cursorLine = lines.length;
    cursorColumn = (lines[lines.length - 1]?.length || 0) + 1;
  }

  function onEditorKeyDown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && !event.altKey && (event.key === 's' || event.key === 'S')) {
      event.preventDefault();
      void save();
      return;
    }
    if (event.key === 'Tab' && !event.shiftKey && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      if (!textarea) return;
      const start = textarea.selectionStart ?? content.length;
      const end = textarea.selectionEnd ?? content.length;
      content = content.slice(0, start) + '  ' + content.slice(end);
      requestAnimationFrame(() => {
        if (!textarea) return;
        textarea.selectionStart = textarea.selectionEnd = start + 2;
        updateCursor();
      });
    }
  }

  onMount(() => {
    void loadRequest(controller.editorRequest);
  });

  $effect(() => {
    const request = controller.editorRequest;
    if (!request) return;
    const id = request.id ?? null;
    if (id !== lastRequestId) void loadRequest(request);
  });
</script>

<div class="editor-app">
  <div class="editor-toolbar">
    <div class="editor-file">
      <span class="editor-file-icon"><FileIcon icon={visualKind} size={30} /></span>
      <span class="editor-file-copy">
        <b>{fileName}{#if dirty}<em>•</em>{/if}</b>
        <small>{filePath || 'Not saved yet'}</small>
      </span>
    </div>
    <div class="editor-actions">
      <button type="button" data-editor-new onclick={() => void newFile()} title="New file">New</button>
      <button type="button" data-editor-open-files onclick={openFiles} title="Open a file in Files">Open…</button>
      <button type="button" data-editor-reload onclick={() => void reloadFile()} disabled={!filePath || loading} title="Reload file">Reload</button>
      <button type="button" data-editor-download onclick={download} title="Download file">Download</button>
      <button type="button" class="editor-save" data-editor-save onclick={() => void save()} disabled={saving || loading}>{saving ? 'Saving…' : 'Save'}</button>
    </div>
  </div>
  {#if saveAsOpen}
    <div class="editor-saveas">
      <span>Save as</span>
      <input type="text" data-editor-save-as-input aria-label="Save file path" bind:value={saveAsPath} onkeydown={(event) => { if (event.key === 'Enter') { event.preventDefault(); void confirmSaveAs(); } if (event.key === 'Escape') saveAsOpen = false; }} />
      <button type="button" class="editor-save" data-editor-save-as-confirm onclick={() => void confirmSaveAs()} disabled={saving}>Save</button>
      <button type="button" onclick={() => { saveAsOpen = false; error = ''; }}>Cancel</button>
    </div>
  {/if}
  {#if error}
    <div class="editor-error" role="alert">{error}</div>
  {/if}
  <div class="editor-body">
    {#if loading}
      <div class="editor-loading">Loading file…</div>
    {:else}
      <textarea
        class="editor-textarea"
        data-editor-textarea
        bind:this={textarea}
        bind:value={content}
        spellcheck="false"
        autocomplete="off"
        autocapitalize="off"
        placeholder="Open a file from Files or start typing here."
        onkeydown={onEditorKeyDown}
        onkeyup={updateCursor}
        onclick={updateCursor}
        oninput={updateCursor}
        aria-label={'Editing ' + fileName}
      ></textarea>
    {/if}
  </div>
  <div class="editor-status">
    <span>{status || (dirty ? 'Unsaved changes' : filePath ? 'Ready' : 'Start typing or open a file')}</span>
    <span>{lineCount} lines · Ln {cursorLine}, Col {cursorColumn} · {formatFileSize(byteCount) || '0 B'}{mime ? ' · ' + mime : ''}</span>
  </div>
</div>
