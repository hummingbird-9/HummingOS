<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import type { DesktopController, FilesOpenRequest, WindowRecord } from '../controller.svelte';
  import { fileTypeImage, fileTypeLabel, fileVisualKind, formatFileSize, guessFileMime, isTextFileName } from '../file-types';
  import {
    createSystemFolder,
    createSystemTextFile,
    deleteSystemEntry,
    deleteTrashItem,
    entryIsImage,
    entryIsText,
    FS_HOME,
    FS_WORKSPACE,
    fsParent,
    joinFsPath,
    listRecentFiles,
    listSystemDir,
    moveEntryToTrash,
    normalizeFsPath,
    readRecentLocations,
    readSystemBlob,
    readSystemText,
    readTrash,
    recordRecentLocation,
    restoreTrashItem,
    type SystemEntry,
    type TrashItem,
    writeSystemBlob,
    writeSystemText
  } from '../system-files';

  let { controller, win }: { controller: DesktopController; win: WindowRecord } = $props();

  type SpecialView = '' | 'network' | 'recent-files' | 'recent-locations' | 'trash';

  interface SidebarItem {
    id: string;
    label: string;
    icon: string;
    image?: string;
    path?: string;
    special?: Exclude<SpecialView, ''>;
  }

  const FILES_IMG_BASE = './assets/apps/Files/img/';
  const FOLDER_IMAGES: Record<string, string> = {
    [FS_HOME]: 'home.png',
    [FS_HOME + '/Desktop']: 'desktop.png',
    [FS_HOME + '/Documents']: 'documents.png',
    [FS_HOME + '/Downloads']: 'downloads.png',
    [FS_HOME + '/Music']: 'music.png',
    [FS_HOME + '/Pictures']: 'pictures.png',
    [FS_HOME + '/Videos']: 'videos.png'
  };

  function folderImage(path: string | undefined): string {
    return FILES_IMG_BASE + (FOLDER_IMAGES[normalizeFsPath(path || FS_HOME)] || 'folder.png');
  }

  function filesIconImage(name: string): string {
    return FILES_IMG_BASE + name + '.png';
  }

  const PLACE_ITEMS: SidebarItem[] = [
    { id: 'home', label: 'Home', icon: 'home', image: folderImage(FS_HOME), path: FS_HOME },
    { id: 'applications', label: 'Applications', icon: 'applications', image: folderImage('/apps'), path: '/apps' },
    { id: 'desktop', label: 'Desktop', icon: 'desktop', image: folderImage(FS_HOME + '/Desktop'), path: FS_HOME + '/Desktop' },
    { id: 'documents', label: 'Documents', icon: 'documents', image: folderImage(FS_HOME + '/Documents'), path: FS_HOME + '/Documents' },
    { id: 'downloads', label: 'Downloads', icon: 'downloads', image: folderImage(FS_HOME + '/Downloads'), path: FS_HOME + '/Downloads' },
    { id: 'music', label: 'Music', icon: 'music', image: folderImage(FS_HOME + '/Music'), path: FS_HOME + '/Music' },
    { id: 'pictures', label: 'Pictures', icon: 'pictures', image: folderImage(FS_HOME + '/Pictures'), path: FS_HOME + '/Pictures' },
    { id: 'videos', label: 'Videos', icon: 'videos', image: folderImage(FS_HOME + '/Videos'), path: FS_HOME + '/Videos' }
  ];

  const REMOTE_ITEMS: SidebarItem[] = [
    { id: 'network', label: 'Network', icon: 'network', image: filesIconImage('network'), special: 'network' }
  ];

  const RECENT_ITEMS: SidebarItem[] = [
    { id: 'recent-files', label: 'Recent Files', icon: 'recent-files', image: filesIconImage('recent-files'), special: 'recent-files' },
    { id: 'recent-locations', label: 'Recent Locations', icon: 'recent-locations', image: filesIconImage('recent-locations'), special: 'recent-locations' }
  ];

  let path = $state(FS_HOME);
  let specialView = $state<SpecialView>('');
  let activeSidebarId = $state('home');
  let entries = $state<SystemEntry[]>([]);
  let trashItems = $state<TrashItem[]>([]);
  let recentLocations = $state<string[]>([]);
  let loading = $state(false);
  let error = $state('');
  let filter = $state('');
  let selectedKey = $state<string | null>(null);
  let previewUrls = $state<Record<string, string>>({});
  let imageFailed = $state<Record<string, boolean>>({});
  let selectedUrl = $state<string | null>(null);
  let viewer = $state<{ entry: SystemEntry; url: string } | null>(null);
  let history = $state<string[]>([FS_HOME]);
  let historyIndex = $state(0);
  let createMode = $state<'' | 'file' | 'folder'>('');
  let createName = $state('');
  let createInput: HTMLInputElement | undefined = $state();
  let importInput: HTMLInputElement | undefined = $state();
  let refreshSerial = 0;
  let thumbSerial = 0;
  let objectUrls: string[] = [];
  let lastSystemVersion = 0;
  let lastOpenRequest = 0;
  let lastTileClick = { key: '', time: 0 };
  let destroyed = false;

  const selectedEntry = $derived(entries.find(entry => entry.key === selectedKey) || null);
  const selectedTrash = $derived(trashItems.find(item => 'trash:' + item.id === selectedKey) || null);
  const filteredEntries = $derived(filter.trim() ? entries.filter(entry => entry.name.toLowerCase().includes(filter.trim().toLowerCase())) : entries);
  const canGoBack = $derived(historyIndex > 0);
  const canGoForward = $derived(historyIndex < history.length - 1);
  const canCreate = $derived(specialView === '');
  const currentLabel = $derived(locationLabel(path, specialView));
  const network = $derived(controller.networkInfo);
  const deviceItems = $derived<SidebarItem[]>([
    { id: 'drive', label: 'Internal Drive (' + (Number(controller.prefs.virtualDiskGb) || 10) + ' GiB)', icon: 'drive', image: filesIconImage('drive'), path: '/' },
    { id: 'workspace', label: 'Workspace', icon: 'workspace', image: folderImage(FS_WORKSPACE), path: FS_WORKSPACE },
    { id: 'root', label: 'Root file system', icon: 'root', image: filesIconImage('root'), path: '/' }
  ]);
  const breadcrumbs = $derived.by(() => {
    const clean = normalizeFsPath(path);
    const parts = clean.split('/').filter(Boolean);
    const crumbs = [{ label: '/', path: '/' }];
    let current = '';
    for (const part of parts) {
      current += '/' + part;
      crumbs.push({ label: part, path: current });
    }
    return crumbs;
  });

  function locationLabel(target: string, special: SpecialView): string {
    if (special === 'network') return 'Network';
    if (special === 'recent-files') return 'Recent Files';
    if (special === 'recent-locations') return 'Recent Locations';
    if (special === 'trash') return 'Wastebin';
    const clean = normalizeFsPath(target);
    if (clean === FS_HOME) return 'Home';
    const place = PLACE_ITEMS.find(item => item.path === clean);
    if (place) return place.label;
    if (clean === FS_WORKSPACE) return 'Workspace';
    if (clean === '/') return 'Root file system';
    return clean;
  }

  function matchSidebarPath(target: string): string {
    const clean = normalizeFsPath(target);
    const place = [...PLACE_ITEMS, ...deviceItems].find(item => item.path === clean);
    return place?.id || '';
  }

  function revokeUrls(): void {
    for (const url of objectUrls) {
      try { URL.revokeObjectURL(url); } catch {}
    }
    objectUrls = [];
  }

  function clearPreviews(): void {
    thumbSerial += 1;
    revokeUrls();
    previewUrls = {};
    imageFailed = {};
    selectedUrl = null;
    viewer = null;
  }

  async function loadImageUrl(entry: SystemEntry): Promise<string | null> {
    try {
      if (entry.source === 'terminal') {
        const text = await readSystemText(controller, entry);
        if (text.startsWith('data:image/')) return text;
        const blob = new Blob([text], { type: guessFileMime(entry.name) || 'image/svg+xml' });
        if (blob.size > 8 * 1024 * 1024) return null;
        const url = URL.createObjectURL(blob);
        objectUrls.push(url);
        return url;
      }
      const blob = await readSystemBlob(controller, entry);
      if (blob.size > 8 * 1024 * 1024) return null;
      const typed = blob.type ? blob : new Blob([blob], { type: guessFileMime(entry.name) || 'application/octet-stream' });
      const url = URL.createObjectURL(typed);
      objectUrls.push(url);
      return url;
    } catch {
      return null;
    }
  }

  function markImageFailed(key: string): void {
    imageFailed = { ...imageFailed, [key]: true };
    if (previewUrls[key]) {
      const next = { ...previewUrls };
      try { URL.revokeObjectURL(next[key]); } catch {}
      delete next[key];
      previewUrls = next;
    }
    if (selectedEntry?.key === key) selectedUrl = null;
    if (viewer?.entry.key === key) {
      viewer = null;
      controller.showToast('Could not show that image.', 'error');
    }
  }

  async function ensurePreview(entry: SystemEntry): Promise<string | null> {
    if (entry.kind !== 'file' || !entryIsImage(entry)) return null;
    if (previewUrls[entry.key] && !imageFailed[entry.key]) return previewUrls[entry.key];
    if (imageFailed[entry.key]) return null;
    if ((entry.size || 0) > 8 * 1024 * 1024) {
      imageFailed = { ...imageFailed, [entry.key]: true };
      return null;
    }
    const url = await loadImageUrl(entry);
    if (destroyed) return null;
    if (!url) {
      imageFailed = { ...imageFailed, [entry.key]: true };
      return null;
    }
    previewUrls = { ...previewUrls, [entry.key]: url };
    return url;
  }

  async function loadThumbs(serial: number): Promise<void> {
    const images = entries.filter(entry => entry.kind === 'file' && entryIsImage(entry));
    for (const entry of images) {
      if (serial !== refreshSerial) return;
      await ensurePreview(entry);
    }
  }

  async function refresh(selectName?: string): Promise<void> {
    const serial = ++refreshSerial;
    clearPreviews();
    loading = true;
    error = '';
    if (!selectName) selectedKey = null;
    try {
      if (specialView === 'trash') {
        trashItems = readTrash(controller);
        entries = [];
      } else if (specialView === 'recent-locations') {
        recentLocations = readRecentLocations(controller);
        entries = [];
      } else if (specialView === 'recent-files') {
        entries = await listRecentFiles(controller);
        trashItems = [];
      } else if (specialView === 'network') {
        entries = [];
        trashItems = [];
      } else {
        const rows = await listSystemDir(controller, path);
        if (serial !== refreshSerial) return;
        entries = rows;
        trashItems = [];
      }
      trashItems = readTrash(controller);
      recentLocations = readRecentLocations(controller);
    } catch (caught) {
      if (serial !== refreshSerial) return;
      error = caught instanceof Error ? caught.message : String(caught);
      entries = [];
    } finally {
      if (serial === refreshSerial) loading = false;
    }
    if (serial !== refreshSerial) return;
    if (selectName) {
      const match = entries.find(entry => entry.name === selectName);
      if (match) {
        selectedKey = match.key;
        if (entryIsImage(match)) {
          const url = await ensurePreview(match);
          if (selectedKey === match.key) selectedUrl = url;
        }
      }
    } else if (selectedKey) {
      const current = entries.find(entry => entry.key === selectedKey);
      if (!current) selectedKey = null;
      else if (entryIsImage(current)) selectedUrl = await ensurePreview(current);
    }
    void loadThumbs(serial);
  }

  async function navigate(target: string, options: { record?: boolean; selectName?: string; activeId?: string } = {}): Promise<void> {
    const clean = normalizeFsPath(target);
    specialView = '';
    path = clean;
    filter = '';
    createMode = '';
    selectedKey = null;
    activeSidebarId = options.activeId !== undefined ? options.activeId : matchSidebarPath(clean);
    if (options.record !== false) {
      history = [...history.slice(0, historyIndex + 1), clean];
      historyIndex = history.length - 1;
      recordRecentLocation(controller, clean);
    }
    controller.setWindowTitle(win.id, 'Files — ' + locationLabel(clean, ''));
    await refresh(options.selectName);
  }

  async function stepHistory(delta: number): Promise<void> {
    const nextIndex = historyIndex + delta;
    if (nextIndex < 0 || nextIndex >= history.length) return;
    historyIndex = nextIndex;
    await navigate(history[nextIndex], { record: false, activeId: matchSidebarPath(history[nextIndex]) });
  }

  async function goUp(): Promise<void> {
    if (path === '/') return;
    await navigate(fsParent(path));
  }

  async function openSidebar(item: SidebarItem): Promise<void> {
    activeSidebarId = item.id;
    if (item.special) {
      specialView = item.special;
      selectedKey = null;
      filter = '';
      createMode = '';
      controller.setWindowTitle(win.id, 'Files — ' + locationLabel(path, item.special));
      await refresh();
      return;
    }
    if (item.path) await navigate(item.path, { activeId: item.id });
  }

  async function selectEntry(entry: SystemEntry): Promise<void> {
    selectedKey = entry.key;
    error = '';
    if (entryIsImage(entry)) {
      const url = previewUrls[entry.key] || await ensurePreview(entry);
      if (selectedKey === entry.key) selectedUrl = url || null;
    } else {
      selectedUrl = null;
    }
  }

  async function handleEntryClick(entry: SystemEntry): Promise<void> {
    const now = Date.now();
    const repeated = lastTileClick.key === entry.key && now - lastTileClick.time < 450;
    lastTileClick = { key: repeated ? '' : entry.key, time: now };
    if (repeated) {
      await openEntry(entry);
      return;
    }
    await selectEntry(entry);
  }

  async function handleTrashClick(item: TrashItem): Promise<void> {
    const key = 'trash:' + item.id;
    const now = Date.now();
    const repeated = lastTileClick.key === key && now - lastTileClick.time < 450;
    lastTileClick = { key: repeated ? '' : key, time: now };
    if (repeated) {
      await restoreTrash(item);
      return;
    }
    selectedKey = key;
  }

  async function openEntry(entry: SystemEntry): Promise<void> {
    if (entry.kind === 'dir') {
      await navigate(entry.path);
      return;
    }
    await selectEntry(entry);
    if (entryIsText(entry)) {
      controller.openTextEditor({ name: entry.name, path: entry.path, source: entry.source, workspaceId: entry.workspaceId, mime: entry.mime });
      return;
    }
    if (entryIsImage(entry)) {
      const url = previewUrls[entry.key] || await ensurePreview(entry);
      if (url) viewer = { entry, url };
      else controller.showToast('Could not show that image.', 'error');
      return;
    }
    controller.openTextEditor({ name: entry.name, path: entry.path, source: entry.source, workspaceId: entry.workspaceId, mime: entry.mime || guessFileMime(entry.name) });
  }

  function beginCreate(mode: 'file' | 'folder'): void {
    if (!canCreate) return;
    createMode = mode;
    createName = mode === 'file' ? 'untitled.txt' : 'New folder';
    requestAnimationFrame(() => {
      try { createInput?.focus(); createInput?.select(); } catch {}
    });
  }

  async function submitCreate(): Promise<void> {
    const name = createName.trim();
    if (!name || name === '.' || name === '..' || /[\\/]/.test(name)) {
      controller.showToast('Enter a valid name without slashes.', 'error');
      return;
    }
    const target = joinFsPath(path, name);
    const mode = createMode;
    try {
      if (mode === 'folder') {
        await createSystemFolder(controller, target);
        createMode = '';
        createName = '';
        await refresh(name);
        controller.showToast('Created folder ' + name);
      } else {
        const entry = await createSystemTextFile(controller, target, '');
        createMode = '';
        createName = '';
        await refresh(name);
        controller.openTextEditor({ name: entry.name, path: entry.path, source: entry.source, workspaceId: entry.workspaceId, mime: entry.mime });
      }
    } catch (caught) {
      controller.showToast('Could not create ' + name + ': ' + (caught instanceof Error ? caught.message : String(caught)), 'error');
    }
  }

  function cancelCreate(): void {
    createMode = '';
    createName = '';
  }

  async function importFiles(event: Event): Promise<void> {
    const input = event.currentTarget as HTMLInputElement;
    const files = Array.from(input.files || []);
    if (!files.length) return;
    if (!canCreate) {
      controller.showToast('Open a folder before importing files.', 'error');
      input.value = '';
      return;
    }
    let imported = 0;
    for (const file of files) {
      try {
        const target = joinFsPath(path, file.name);
        if (path === FS_WORKSPACE) {
          await controller.importWorkspaceFile(file);
        } else if (file.type.startsWith('text/') || isTextFileName(file.name)) {
          await writeSystemText(controller, { path: target }, await file.text());
        } else {
          await writeSystemBlob(controller, target, file);
        }
        imported += 1;
      } catch (caught) {
        controller.showToast('Could not import ' + file.name + ': ' + (caught instanceof Error ? caught.message : String(caught)), 'error');
      }
    }
    input.value = '';
    if (imported) {
      await refresh();
      controller.showToast('Imported ' + imported + ' file' + (imported === 1 ? '' : 's'));
    }
  }

  async function downloadEntry(entry: SystemEntry): Promise<void> {
    try {
      const blob = await readSystemBlob(controller, entry);
      controller.downloadBlob(entry.name, blob);
    } catch (caught) {
      controller.showToast('Could not download ' + entry.name + ': ' + (caught instanceof Error ? caught.message : String(caught)), 'error');
    }
  }

  async function deleteEntry(entry: SystemEntry): Promise<void> {
    const isFolder = entry.kind === 'dir';
    const ok = await controller.confirm({
      title: 'Delete ' + entry.name + '?',
      message: isFolder ? 'This folder and everything inside it will be removed.' : 'The file will be moved to the Wastebin when possible.',
      confirmLabel: 'Delete',
      danger: true
    });
    if (!ok) return;
    try {
      let moved = false;
      if (!isFolder) moved = await moveEntryToTrash(controller, entry);
      if (!moved) await deleteSystemEntry(controller, entry);
      if (selectedKey === entry.key) selectedKey = null;
      await refresh();
      controller.showToast(moved ? 'Moved to Wastebin: ' + entry.name : 'Deleted ' + entry.name);
    } catch (caught) {
      controller.showToast('Could not delete ' + entry.name + ': ' + (caught instanceof Error ? caught.message : String(caught)), 'error');
    }
  }

  async function openSelected(): Promise<void> {
    if (selectedEntry) {
      await openEntry(selectedEntry);
      return;
    }
    if (selectedTrash) await restoreTrash(selectedTrash);
  }

  async function restoreTrash(item: TrashItem): Promise<void> {
    try {
      await restoreTrashItem(controller, item);
      selectedKey = null;
      await refresh();
      controller.showToast('Restored ' + item.name);
    } catch (caught) {
      controller.showToast('Could not restore ' + item.name + ': ' + (caught instanceof Error ? caught.message : String(caught)), 'error');
    }
  }

  async function removeTrashItem(item: TrashItem): Promise<void> {
    const ok = await controller.confirm({ title: 'Delete ' + item.name + ' forever?', message: 'This cannot be undone.', confirmLabel: 'Delete forever', danger: true });
    if (!ok) return;
    await deleteTrashItem(controller, item);
    selectedKey = null;
    await refresh();
    controller.showToast('Deleted ' + item.name);
  }

  async function handleOpenRequest(request: FilesOpenRequest): Promise<void> {
    const target = normalizeFsPath(request.path || FS_HOME);
    await navigate(target, { activeId: matchSidebarPath(target), selectName: request.selectName });
  }

  onMount(() => {
    lastSystemVersion = controller.systemFilesVersion;
    const request = controller.filesOpenRequest;
    if (request) {
      lastOpenRequest = request.id;
      void handleOpenRequest(request);
    } else {
      controller.setWindowTitle(win.id, 'Files — Home');
      void refresh();
    }
  });

  $effect(() => {
    const version = controller.systemFilesVersion;
    if (version === lastSystemVersion) return;
    lastSystemVersion = version;
    void refresh(selectedEntry?.name);
  });

  $effect(() => {
    const request = controller.filesOpenRequest;
    if (!request || request.id === lastOpenRequest) return;
    lastOpenRequest = request.id;
    void handleOpenRequest(request);
  });

  onDestroy(() => {
    destroyed = true;
    refreshSerial += 1;
    thumbSerial += 1;
    revokeUrls();
  });
</script>

<div class="files-app files-browser">
  <div class="files-toolbar">
    <div class="files-breadcrumb">
      <button type="button" class="files-nav" data-files-back onclick={() => void stepHistory(-1)} disabled={!canGoBack} title="Back">‹</button>
      <button type="button" class="files-nav" data-files-forward onclick={() => void stepHistory(1)} disabled={!canGoForward} title="Forward">›</button>
      {#if specialView === ''}
        <button type="button" class="files-nav" data-files-up onclick={() => void goUp()} disabled={path === '/'} title="Up one folder">↑</button>
        <div class="files-pathbar" aria-label="Current folder">
          {#each breadcrumbs as crumb, index (crumb.path)}
            {#if index > 0}<span class="files-crumb-sep">›</span>{/if}
            <button type="button" class="files-crumb" data-files-crumb={crumb.path} onclick={() => void navigate(crumb.path)}>{crumb.label}</button>
          {/each}
        </div>
      {:else}
        <strong class="files-view-title">{currentLabel}</strong>
      {/if}
    </div>
    <div class="files-toolbar-actions">
      {#if specialView === ''}
        <input class="files-filter" type="search" placeholder="Find in folder" aria-label="Find in folder" bind:value={filter} />
        <button type="button" data-files-new-file onclick={() => beginCreate('file')} disabled={!canCreate}>+ File</button>
        <button type="button" data-files-new-folder onclick={() => beginCreate('folder')} disabled={!canCreate}>+ Folder</button>
        <button type="button" data-files-import onclick={() => importInput?.click()} disabled={!canCreate}>Import</button>
        <input bind:this={importInput} type="file" multiple hidden onchange={importFiles} />
      {/if}
      <button type="button" class="files-icon-button" data-files-refresh onclick={() => void refresh(selectedEntry?.name)} title="Refresh">⟳</button>
      <button type="button" class="files-icon-button" data-files-open-files-home onclick={() => void navigate(FS_HOME, { activeId: 'home' })} title="Home">⌂</button>
    </div>
  </div>

  {#if createMode && canCreate}
    <div class="files-create-bar">
      <span>{createMode === 'file' ? 'New file in' : 'New folder in'} <b>{path}</b></span>
      <input
        bind:this={createInput}
        data-files-create-input
        type="text"
        aria-label={createMode === 'file' ? 'New file name' : 'New folder name'}
        bind:value={createName}
        onkeydown={(event) => {
          if (event.key === 'Enter') { event.preventDefault(); void submitCreate(); }
          if (event.key === 'Escape') cancelCreate();
        }}
      />
      <button type="button" class="editor-save" data-files-create-confirm onclick={() => void submitCreate()}>Create</button>
      <button type="button" onclick={cancelCreate}>Cancel</button>
    </div>
  {/if}

  <div class="files-content files-dolphin">
    <aside class="files-sidebar">
      <b>Places</b>
      {#each PLACE_ITEMS as item (item.id)}
        <button type="button" class={activeSidebarId === item.id ? 'active' : ''} data-files-place={item.id} onclick={() => void openSidebar(item)}>
          <span class="files-nav-icon"><img src={item.image} alt={item.label} draggable="false" /></span><span>{item.label}</span>
        </button>
      {/each}
      <button type="button" class={activeSidebarId === 'trash' ? 'active' : ''} data-files-place="trash" onclick={() => void openSidebar({ id: 'trash', label: 'Wastebin', icon: 'trash', image: filesIconImage('trash'), special: 'trash' })}>
        <span class="files-nav-icon"><img src={filesIconImage('trash')} alt="Wastebin" draggable="false" /></span><span>Wastebin{trashItems.length ? ' (' + trashItems.length + ')' : ''}</span>
      </button>
      <b>Remote</b>
      {#each REMOTE_ITEMS as item (item.id)}
        <button type="button" class={activeSidebarId === item.id ? 'active' : ''} data-files-place={item.id} onclick={() => void openSidebar(item)}>
          <span class="files-nav-icon"><img src={item.image} alt={item.label} draggable="false" /></span><span>{item.label}</span>
        </button>
      {/each}
      <b>Recent</b>
      {#each RECENT_ITEMS as item (item.id)}
        <button type="button" class={activeSidebarId === item.id ? 'active' : ''} data-files-place={item.id} onclick={() => void openSidebar(item)}>
          <span class="files-nav-icon"><img src={item.image} alt={item.label} draggable="false" /></span><span>{item.label}</span>
        </button>
      {/each}
      <b>Devices</b>
      {#each deviceItems as item (item.id)}
        <button type="button" class={activeSidebarId === item.id ? 'active' : ''} data-files-place={item.id} onclick={() => void openSidebar(item)}>
          <span class="files-nav-icon"><img src={item.image} alt={item.label} draggable="false" /></span><span>{item.label}</span>
        </button>
      {/each}
      <div class="files-sidebar-foot">
        <small>Storage</small>
        <em>{controller.storage?.opfsAvailable ? 'OPFS + IndexedDB' : 'IndexedDB'}</em>
      </div>
    </aside>

    <section class="files-main">
      <div class="files-stage">
        {#if specialView === 'network'}
          <div class="files-network" data-files-network>
            <img class="files-network-icon" src={filesIconImage('network')} alt="Network" draggable="false" />
            <h3>{network.online ? 'Network is online' : 'Network is offline'}</h3>
            <dl>
              <div><dt>Protocol</dt><dd>{network.protocol}</dd></div>
              <div><dt>Host</dt><dd>{network.host || 'Local device'}</dd></div>
              <div><dt>Connection</dt><dd>{network.proxy}</dd></div>
              <div><dt>WebSocket</dt><dd>{network.webSocket}</dd></div>
              <div><dt>Secure context</dt><dd>{network.secure ? 'Yes' : 'No'}</dd></div>
            </dl>
          </div>
        {:else if specialView === 'recent-locations'}
          <div class="files-recent-locations">
            {#if recentLocations.length}
              {#each recentLocations as location (location)}
                <button type="button" data-files-recent-location={location} onclick={() => void navigate(location)}>
                  <img class="files-recent-icon" src={filesIconImage('recent-locations')} alt="Recent locations" draggable="false" />
                  <span><b>{locationLabel(location, '')}</b><small>{location}</small></span>
                </button>
              {/each}
            {:else}
              <div class="files-empty"><img class="files-empty-folder" src={filesIconImage('recent-locations')} alt="Recent locations" draggable="false" /><b>No recent locations yet</b></div>
            {/if}
          </div>
        {:else if loading}
          <div class="files-empty"><span class="files-spinner"></span><b>Loading folders and files…</b></div>
        {:else if error}
          <div class="files-empty"><img class="files-empty-folder" src={fileTypeImage('unknown.bin')} alt="File" draggable="false" /><b>Could not list this folder.</b><small>{error}</small></div>
        {:else if specialView === 'trash'}
          {#if trashItems.length}
            <div class="files-grid">
              {#each trashItems as item (item.id)}
                <button
                  type="button"
                  class="files-tile"
                  class:selected={selectedKey === 'trash:' + item.id}
                  data-trash-item={item.id}
                  onclick={() => void handleTrashClick(item)}
                  title={item.originalPath}
                >
                  <span class="files-tile-icon"><img class="files-file-icon" src={fileTypeImage(item.name)} alt={item.name} draggable="false" /></span>
                  <span class="files-tile-name">{item.name}</span>
                </button>
              {/each}
            </div>
          {:else}
            <div class="files-empty"><img class="files-empty-folder" src={filesIconImage('trash')} alt="Wastebin" draggable="false" /><b>Wastebin is empty</b></div>
          {/if}
        {:else if filteredEntries.length}
          <div class="files-grid">
            {#each filteredEntries as entry (entry.key)}
              <button
                type="button"
                class="files-tile"
                class:selected={entry.key === selectedKey}
                data-files-entry={entry.path}
                data-files-kind={entry.kind}
                data-files-type={entry.kind === 'dir' ? 'folder' : fileVisualKind(entry.name)}
                onclick={() => void handleEntryClick(entry)}
                title={entry.path}
              >
                <span class="files-tile-icon">
                  {#if entry.kind === 'dir'}
                    <img class="files-folder-icon" src={folderImage(entry.path)} alt={entry.name} draggable="false" />
                  {:else if entryIsImage(entry) && previewUrls[entry.key] && !imageFailed[entry.key]}
                    <img class="files-thumb" src={previewUrls[entry.key]} alt={entry.name} draggable="false" onerror={() => markImageFailed(entry.key)} />
                  {:else}
                    <img class="files-file-icon" src={fileTypeImage(entry.name)} alt={entry.name} draggable="false" />
                  {/if}
                </span>
                <span class="files-tile-name">{entry.name}</span>
              </button>
            {/each}
          </div>
        {:else}
          <div class="files-empty">
            <img class="files-empty-folder" src={folderImage(path)} alt="Folder" draggable="false" />
            <b>{filter.trim() ? 'No files match this search' : 'This folder is empty'}</b>
          </div>
        {/if}
      </div>

      <div class="files-details" class:empty={!selectedEntry && !selectedTrash} data-files-details>
          {#if selectedEntry}
            <div class="files-detail-preview">
              {#if selectedEntry.kind === 'dir'}
                <img class="files-detail-folder" src={folderImage(selectedEntry.path)} alt={selectedEntry.name} draggable="false" />
              {:else if entryIsImage(selectedEntry) && selectedUrl}
                <img class="files-detail-image" src={selectedUrl} alt={selectedEntry.name} onerror={() => markImageFailed(selectedEntry.key)} />
              {:else}
                <img class="files-detail-file" src={fileTypeImage(selectedEntry.name)} alt={selectedEntry.name} draggable="false" />
                {#if entryIsImage(selectedEntry) && imageFailed[selectedEntry.key]}
                  <small class="files-detail-note">Image preview is not available.</small>
                {/if}
              {/if}
            </div>
            <b class="files-detail-name">{selectedEntry.name}</b>
            <small class="files-detail-path">{selectedEntry.path}</small>
            <dl class="files-detail-meta">
              <div><dt>Type</dt><dd>{selectedEntry.kind === 'dir' ? 'Folder' : fileTypeLabel(selectedEntry.name, selectedEntry.kind)}</dd></div>
              {#if selectedEntry.kind === 'file'}<div><dt>Size</dt><dd>{formatFileSize(selectedEntry.size) || 'Empty'}</dd></div>{/if}
              <div><dt>Storage</dt><dd>{selectedEntry.source === 'workspace' ? 'Workspace' : selectedEntry.backend === 'opfs' ? 'OPFS' : selectedEntry.backend === 'indexeddb' ? 'IndexedDB' : 'Shared files'}</dd></div>
              {#if selectedEntry.updated}<div><dt>Modified</dt><dd>{new Date(selectedEntry.updated).toLocaleDateString()}</dd></div>{/if}
            </dl>
            <div class="files-detail-actions">
              <button type="button" class="editor-save" data-files-open onclick={() => void openSelected()}>
                {selectedEntry.kind === 'dir' ? 'Open folder' : entryIsImage(selectedEntry) ? 'View image' : 'Open in Text Editor'}
              </button>
              {#if selectedEntry.kind === 'file'}
                <button type="button" data-files-download onclick={() => void downloadEntry(selectedEntry)}>Download</button>
              {/if}
              <button type="button" class="danger" data-files-delete onclick={() => void deleteEntry(selectedEntry)}>Delete</button>
            </div>
          {:else if selectedTrash}
            <div class="files-detail-preview">
              <img class="files-detail-file" src={fileTypeImage(selectedTrash.name)} alt={selectedTrash.name} draggable="false" />
            </div>
            <b class="files-detail-name">{selectedTrash.name}</b>
            <small class="files-detail-path">{selectedTrash.originalPath}</small>
            <dl class="files-detail-meta">
              <div><dt>Deleted</dt><dd>{new Date(selectedTrash.deletedAt).toLocaleString()}</dd></div>
              <div><dt>Size</dt><dd>{formatFileSize(selectedTrash.content.length) || 'Empty'}</dd></div>
            </dl>
            <div class="files-detail-actions">
              <button type="button" class="editor-save" data-trash-restore onclick={() => void restoreTrash(selectedTrash)}>Restore</button>
              <button type="button" class="danger" data-trash-delete onclick={() => void removeTrashItem(selectedTrash)}>Delete forever</button>
            </div>
          {:else}
            <div class="files-details-placeholder">
              <b>Details</b>
            </div>
          {/if}
        </div>
    </section>
  </div>

  <div class="files-foot">
    <span>
      {#if specialView === 'trash'}
        {trashItems.length} item{trashItems.length === 1 ? '' : 's'} in Wastebin
      {:else if specialView === 'network'}
        Network information
      {:else if specialView === 'recent-files'}
        {entries.length} recent file{entries.length === 1 ? '' : 's'}
      {:else if specialView === 'recent-locations'}
        {recentLocations.length} recent location{recentLocations.length === 1 ? '' : 's'}
      {:else}
        {filteredEntries.length} item{filteredEntries.length === 1 ? '' : 's'} in {path}
      {/if}
    </span>
    <span>{controller.storage?.opfsAvailable ? 'OPFS + IndexedDB' : 'IndexedDB'}</span>
  </div>

  {#if viewer}
    <div class="files-viewer-backdrop" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) viewer = null; }}>
      <section class="files-viewer" role="dialog" aria-modal="true" aria-label={viewer.entry.name}>
        <header>
          <b>{viewer.entry.name}</b>
          <button type="button" data-files-viewer-close onclick={() => { viewer = null; }}>Close</button>
        </header>
        <div class="files-viewer-body">
          <img src={viewer.url} alt={viewer.entry.name} onerror={() => markImageFailed(viewer!.entry.key)} />
        </div>
        <footer>
          <small>{viewer.entry.path}</small>
          <button type="button" data-files-viewer-download onclick={() => { if (viewer) void downloadEntry(viewer.entry); }}>Download</button>
        </footer>
      </section>
    </div>
  {/if}
</div>
