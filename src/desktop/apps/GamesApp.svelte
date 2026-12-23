<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import type { DesktopController, WindowRecord } from '../controller.svelte';
  import {
    gameCoverUrl,
    gameEntryFile,
    gameUrl,
    loadCatalog,
    type GameEntry
  } from '../games-data';
  import {
    downloadGame,
    ensureGameServiceWorker,
    formatBytes,
    offlineCoverUrl,
    offlineGameUrl,
    readDownloads,
    removeGameDownload,
    type DownloadProgress,
    type GameDownloadRecord
  } from '../games-offline';

  let { controller, win }: { controller: DesktopController; win: WindowRecord } = $props();

  type GamesBackground =
    | { type: 'default' }
    | { type: 'preset'; id: string }
    | { type: 'color'; color: string }
    | { type: 'image'; image: string };

  interface GamesBackgroundPreset {
    id: string;
    label: string;
    tone: 'dark' | 'light';
    css: string;
  }

  const GAMES_BACKGROUND_KEY = 'hummingos.games.background.v1';
  const GAMES_BACKGROUNDS: GamesBackgroundPreset[] = [
    { id: 'liquid', label: 'Liquid glass', tone: 'dark', css: 'linear-gradient(125deg,#071923 0%,#123b52 24%,#21566b 44%,#3d2c6d 68%,#0f766e 100%)' },
    { id: 'midnight', label: 'Midnight', tone: 'dark', css: 'radial-gradient(circle at 20% 10%,#1d3b5c 0%,#0a1220 65%)' },
    { id: 'ocean', label: 'Ocean', tone: 'dark', css: 'linear-gradient(140deg,#082f49 0%,#0c4a6e 45%,#0d9488 100%)' },
    { id: 'forest', label: 'Forest', tone: 'dark', css: 'linear-gradient(140deg,#0b2b25 0%,#14532d 50%,#3f6212 100%)' },
    { id: 'sunset', label: 'Sunset', tone: 'dark', css: 'linear-gradient(140deg,#3b1c32 0%,#7c2d4a 45%,#d97706 100%)' },
    { id: 'light', label: 'Light glass', tone: 'light', css: 'linear-gradient(140deg,#dceaf4 0%,#f7fbff 50%,#c9dfee 100%)' }
  ];

  let games = $state<GameEntry[]>([]);
  let loading = $state(true);
  let loadError = $state('');
  let fromCache = $state(false);
  let query = $state('');
  let sortMode = $state<'az' | 'za'>('az');
  let filterMode = $state<'all' | 'offline'>('all');
  let limit = $state(60);
  let online = $state(typeof navigator === 'undefined' ? true : navigator.onLine);
  let downloads = $state<Record<string, GameDownloadRecord>>({});
  let downloading = $state<Record<string, DownloadProgress>>({});
  let downloadErrors = $state<Record<string, string>>({});
  let swReady = $state(false);
  let activeFolder = $state('');
  let activeHtml = $state('index.html');
  let frameKey = $state(0);
  let background = $state<GamesBackground>({ type: 'default' });
  let view = $state<'grid' | 'viewer'>('grid');
  let gamesBody: HTMLDivElement | undefined = $state();
  let sentinel: HTMLDivElement | undefined = $state();

  const activeGame = $derived(games.find(game => game.folder === activeFolder) || null);
  const activeDownload = $derived(activeFolder ? downloads[activeFolder] : undefined);
  const downloadedCount = $derived(Object.keys(downloads).length);

  const filtered = $derived.by(() => {
    const term = query.trim().toLowerCase();
    const list = games.filter(game => {
      if (filterMode === 'offline' && !downloads[game.folder]) return false;
      if (!term) return true;
      return `${game.title} ${game.folder} ${game.searchText || ''}`.toLowerCase().includes(term);
    });
    return sortMode === 'az'
      ? list
      : [...list].sort((a, b) => b.title.localeCompare(a.title, undefined, { sensitivity: 'base', numeric: true }));
  });
  const visible = $derived(filtered.slice(0, limit));
  const activeBackgroundPresetId = $derived.by(() => background.type === 'preset' ? background.id : '');
  const backgroundPreset = $derived(activeBackgroundPresetId ? GAMES_BACKGROUNDS.find(item => item.id === activeBackgroundPresetId) || null : null);
  const backgroundTone = $derived.by(() => {
    if (background.type === 'default') return 'default';
    if (background.type === 'color') return isLightBackground(background.color) ? 'light' : 'dark';
    if (background.type === 'preset') return backgroundPreset?.tone || 'dark';
    return 'dark';
  });
  const backgroundStyle = $derived.by(() => {
    if (view !== 'grid') return '';
    if (background.type === 'preset' && backgroundPreset) return `background:${backgroundPreset.css};`;
    if (background.type === 'color') return `background:${background.color};`;
    if (background.type === 'image') return `background:#08111c url("${background.image}") center / cover no-repeat;`;
    return '';
  });

  function isLightBackground(value: string): boolean {
    const match = /^#([0-9a-f]{6})$/i.exec(value);
    if (!match) return false;
    const num = parseInt(match[1], 16);
    const red = ((num >> 16) & 255) / 255;
    const green = ((num >> 8) & 255) / 255;
    const blue = (num & 255) / 255;
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue > 0.6;
  }

  function readBackground(): GamesBackground {
    try {
      const raw = localStorage.getItem(GAMES_BACKGROUND_KEY);
      if (!raw) return { type: 'default' };
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return { type: 'default' };
      if (parsed.type === 'preset' && GAMES_BACKGROUNDS.some(item => item.id === parsed.id)) return { type: 'preset', id: parsed.id };
      if (parsed.type === 'color' && /^#[0-9a-f]{6}$/i.test(parsed.color)) return { type: 'color', color: parsed.color };
      if (parsed.type === 'image' && typeof parsed.image === 'string' && parsed.image.startsWith('data:image/')) return { type: 'image', image: parsed.image };
    } catch {}
    return { type: 'default' };
  }

  function saveBackground(next: GamesBackground = background): boolean {
    try {
      localStorage.setItem(GAMES_BACKGROUND_KEY, JSON.stringify(next));
      return true;
    } catch {
      return false;
    }
  }

  function setBackground(next: GamesBackground, persist = true): void {
    background = next;
    if (persist && !saveBackground(next)) toast('Could not save that background. Try a smaller image.', 'error');
  }

  function readBackgroundImage(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error || new Error('Could not read the image.'));
      reader.readAsDataURL(file);
    });
  }

  async function chooseBackgroundImage(event: Event): Promise<void> {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast('Choose an image file.', 'error');
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      toast('Choose an image smaller than 4 MB.', 'error');
      return;
    }
    try {
      const image = await readBackgroundImage(file);
      if (image) setBackground({ type: 'image', image });
    } catch {
      toast('Could not read that image.', 'error');
    }
  }

  function showMore(): void {
    if (limit < filtered.length) limit = Math.min(filtered.length, limit + 60);
  }

  $effect(() => {
    const root = gamesBody;
    const target = sentinel;
    if (!root || !target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) showMore();
    }, { root, rootMargin: '0px 0px 220px 0px', threshold: 0.01 });
    observer.observe(target);
    return () => observer.disconnect();
  });

  function toast(message: string, tone: 'info' | 'error' = 'info'): void {
    controller.showToast(message, tone);
  }

  async function refreshCatalog(showToast = false): Promise<void> {
    loading = true;
    loadError = '';
    try {
      const result = await loadCatalog();
      games = result.games;
      fromCache = result.fromCache;
      limit = 60;
      if (showToast) toast(result.fromCache ? 'Loaded the saved game list' : `Loaded ${result.games.length} games`);
    } catch (error) {
      loadError = error instanceof Error ? error.message : String(error);
      if (showToast) toast('Could not refresh games: ' + loadError, 'error');
    } finally {
      loading = false;
    }
  }

  function openGame(game: GameEntry, html?: string): void {
    activeFolder = game.folder;
    const file = html || gameEntryFile(game);
    activeHtml = game.htmlFiles.includes(file) ? file : gameEntryFile(game);
    view = 'viewer';
    frameKey += 1;
  }

  function closeViewer(): void {
    view = 'grid';
    activeFolder = '';
  }

  function sourceFor(game: GameEntry, html: string): string {
    if (downloads[game.folder] && swReady) return offlineGameUrl(game.folder, html);
    if (downloads[game.folder] && !online) return offlineGameUrl(game.folder, html);
    if (!online) return '';
    return gameUrl(game, html);
  }

  const activeSource = $derived(activeGame ? sourceFor(activeGame, activeHtml) : '');

  async function startDownload(game: GameEntry): Promise<void> {
    if (downloading[game.folder]) return;
    downloadErrors = { ...downloadErrors, [game.folder]: '' };
    downloading = { ...downloading, [game.folder]: { folder: game.folder, completed: 0, total: 0, current: '', bytes: 0 } };
    try {
      const record = await downloadGame(game, progress => {
        downloading = { ...downloading, [game.folder]: progress };
      });
      downloads = { ...downloads, [game.folder]: record };
      toast(`${game.title} is ready offline (${record.fileCount} files)`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      downloadErrors = { ...downloadErrors, [game.folder]: message };
      toast(`Could not download ${game.title}: ${message}`, 'error');
    } finally {
      const next = { ...downloading };
      delete next[game.folder];
      downloading = next;
    }
  }

  async function removeDownload(game: GameEntry): Promise<void> {
    if (downloading[game.folder]) return;
    downloads = await removeGameDownload(game.folder);
    toast(`${game.title} removed from offline games`);
  }

  function coverFor(game: GameEntry): string {
    if (downloads[game.folder]) return offlineCoverUrl(game);
    return gameCoverUrl(game);
  }

  function openThroughProxy(): void {
    if (!activeGame) return;
    if (!online) {
      toast('Connect to the internet to run games through the proxy.', 'error');
      return;
    }
    const url = gameUrl(activeGame, activeHtml);
    if (!url) return;
    controller.openApp('browser');
    let attempts = 0;
    const timer = setInterval(() => {
      const frame = document.querySelector<HTMLIFrameElement>('.hummingweb-app-frame');
      let target: any = null;
      try { target = frame?.contentWindow; } catch {}
      if (target && typeof target.HummingWebOpenThroughProxy === 'function') {
        clearInterval(timer);
        target.HummingWebOpenThroughProxy(url);
        toast(`${activeGame.title} opened in HummingWeb through the proxy`);
      } else if (++attempts > 80) {
        clearInterval(timer);
        toast('HummingWeb did not become ready. Try again.', 'error');
      }
    }, 150);
  }

  let onOnline = () => { online = true; };
  let onOffline = () => { online = false; };

  onMount(() => {
    background = readBackground();
    downloads = readDownloads();
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    void refreshCatalog();
    void ensureGameServiceWorker().then(ready => {
      swReady = ready;
      if (ready) frameKey += 1;
    });
  });

  onDestroy(() => {
    window.removeEventListener('online', onOnline);
    window.removeEventListener('offline', onOffline);
  });
</script>

<svelte:head>
  <style>
    .games-app{position:relative;display:flex;flex-direction:column;height:100%;min-height:0;background:var(--desk-panel, #f6f8fa);background-size:cover;background-position:center;color:var(--desk-text, #1d2731);font:12px/1.4 system-ui, -apple-system, "Segoe UI", Arial, sans-serif}
    .games-app *{box-sizing:border-box}
    .games-app.games-bg-active .games-header{background:rgba(10,18,28,.44);border-bottom-color:rgba(255,255,255,.14);backdrop-filter:blur(18px) saturate(1.18);-webkit-backdrop-filter:blur(18px) saturate(1.18)}
    .games-app.games-bg-active.games-bg-light .games-header{background:rgba(255,255,255,.58);border-bottom-color:rgba(20,40,55,.12)}
    .games-app.games-bg-active .games-banner{background:rgba(10,18,28,.34);border-bottom-color:rgba(255,255,255,.1)}
    .games-app.games-bg-active.games-bg-light .games-banner{background:rgba(255,255,255,.5);border-bottom-color:rgba(20,40,55,.1)}
    .games-app.games-bg-dark{color:#f2f7fb}
    .games-app.games-bg-dark .games-title small{opacity:.78}
    .games-app.games-bg-animated{background-size:220% 220%!important;animation:games-bg-pan 24s ease-in-out infinite alternate}
    @keyframes games-bg-pan{from{background-position:0% 50%}to{background-position:100% 50%}}
    .games-app button,.games-app input,.games-app select{font:inherit}
    .games-header{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 14px;border-bottom:1px solid color-mix(in srgb, currentColor 16%, transparent);flex:0 0 auto}
    .games-title{display:flex;flex-direction:column;gap:1px;margin-right:auto;min-width:120px}
    .games-title b{font-size:15px;font-weight:700}
    .games-title small{font-size:10px;opacity:.7}
    .games-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;flex:1 1 100%}
    .games-search{flex:1 1 160px;display:flex;align-items:center;gap:6px;min-width:130px;height:30px;padding:0 9px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:8px;background:color-mix(in srgb, currentColor 5%, transparent)}
    .games-search input{flex:1;min-width:0;border:0;outline:0;background:transparent;color:inherit;font-size:11px}
    .games-controls select,.games-btn{height:30px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:8px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;padding:0 9px;font-size:11px;cursor:pointer}
    .games-btn:hover:not(:disabled){background:color-mix(in srgb, #2e9e5b 16%, transparent);border-color:color-mix(in srgb, #2e9e5b 45%, transparent)}
    .games-btn:disabled{opacity:.55;cursor:default}
    .games-btn.primary{background:#2e9e5b;border-color:#2e9e5b;color:#fff}
    .games-btn.primary:hover{background:#278750}
    .games-btn.danger{color:#b3261e;border-color:color-mix(in srgb, #b3261e 35%, transparent)}
    .games-filter{display:flex;gap:4px}
    .games-filter button{height:30px;padding:0 10px;border:1px solid color-mix(in srgb, currentColor 16%, transparent);border-radius:8px;background:transparent;color:inherit;font-size:11px;cursor:pointer}
    .games-filter button.active{background:#2e9e5b;border-color:#2e9e5b;color:#fff}
    .games-banner{display:flex;align-items:center;gap:8px;padding:7px 14px;font-size:10px;border-bottom:1px solid color-mix(in srgb, currentColor 10%, transparent);background:color-mix(in srgb, #2e9e5b 9%, transparent);flex:0 0 auto}
    .games-banner.offline{background:color-mix(in srgb, #d98b00 16%, transparent)}
    .games-banner button{margin-left:auto}
    .games-body{flex:1 1 auto;min-height:0;overflow:auto;padding:14px 16px 20px;background:transparent}
    .games-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(152px,1fr));gap:14px}
    .games-card{position:relative;display:flex;flex-direction:column;min-width:0;border:1px solid color-mix(in srgb, currentColor 13%, transparent);border-radius:12px;background:color-mix(in srgb, currentColor 4%, transparent);overflow:hidden;backdrop-filter:blur(10px) saturate(1.12);-webkit-backdrop-filter:blur(10px) saturate(1.12);box-shadow:0 4px 14px color-mix(in srgb, currentColor 8%, transparent);transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease}
    .games-card:hover{transform:translateY(-3px);border-color:color-mix(in srgb, #58c985 58%, transparent);box-shadow:0 12px 28px color-mix(in srgb, currentColor 18%, transparent)}
    .games-app.games-bg-active .games-card{background:rgba(13,22,33,.55);border-color:rgba(255,255,255,.17);box-shadow:0 10px 26px rgba(0,0,0,.22)}
    .games-app.games-bg-active.games-bg-light .games-card{background:rgba(255,255,255,.62);border-color:rgba(20,40,55,.12);box-shadow:0 10px 26px rgba(20,40,55,.12)}
    .games-app.games-bg-active .games-card:hover{border-color:rgba(126,226,160,.72);box-shadow:0 14px 32px rgba(0,0,0,.3)}
    .games-app.games-bg-active.games-bg-light .games-card:hover{border-color:rgba(46,158,91,.55);box-shadow:0 14px 32px rgba(20,40,55,.16)}
    .games-cover{position:relative;display:flex;align-items:center;justify-content:center;aspect-ratio:4/3;background:color-mix(in srgb, currentColor 9%, transparent);cursor:pointer;overflow:hidden}
    .games-cover img{width:100%;height:100%;object-fit:cover;display:block}
    .games-offline-badge{position:absolute;top:6px;right:6px;padding:2px 6px;border-radius:999px;background:#2e9e5b;color:#fff;font-size:9px;font-weight:700;letter-spacing:.02em}
    .games-card-info{display:flex;flex-direction:column;gap:7px;padding:10px}
    .games-card-title{font-size:12px;font-weight:650;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;min-height:30px;cursor:pointer}
    .games-card-actions{display:flex;gap:5px}
    .games-card-actions button{flex:1;height:28px;padding:0 6px;border:1px solid color-mix(in srgb, currentColor 16%, transparent);border-radius:7px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:10px;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .games-card-actions button:hover:not(:disabled){background:color-mix(in srgb, #2e9e5b 16%, transparent)}
    .games-card-actions button:disabled{opacity:.6;cursor:default}
    .games-card-actions .play{background:#2e9e5b;border-color:#2e9e5b;color:#fff;font-weight:600}
    .games-card-actions .play:hover{background:#278750}
    .games-progress{height:3px;background:color-mix(in srgb, currentColor 12%, transparent);overflow:hidden}
    .games-progress i{display:block;height:100%;background:#2e9e5b;transition:width .2s ease}
    .games-error{color:#b3261e;font-size:9px;line-height:1.25;word-break:break-word}
    .games-empty,.games-loading{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;min-height:180px;padding:20px;text-align:center;opacity:.8;font-size:12px}
    .games-sentinel{width:100%;height:1px}
    .games-viewer{display:flex;flex-direction:column;flex:1 1 auto;min-height:0}
    .games-viewer-bar{display:flex;align-items:center;gap:6px;padding:6px 10px;border-bottom:1px solid color-mix(in srgb, currentColor 15%, transparent);flex:0 0 auto;flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}
    .games-viewer-bar::-webkit-scrollbar{display:none}
    .games-viewer-bar .games-btn{height:28px;padding:0 8px;font-size:10px;white-space:nowrap;flex:0 0 auto}
    .games-viewer-title{display:flex;flex-direction:column;gap:1px;min-width:0;flex:1 1 70px;margin-right:auto}
    .games-viewer-title b{font-size:11px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .games-viewer-title small{font-size:8px;opacity:.68;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .games-viewer-bar select{height:28px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:8px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;padding:0 8px;font-size:10px;cursor:pointer;flex:0 0 auto}
    .games-viewer-frame{flex:1 1 auto;min-height:0;background:#000;position:relative}
    .games-viewer-frame iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000}
    .games-offline-note{display:flex;align-items:center;gap:7px;padding:10px 12px;border:1px dashed color-mix(in srgb, currentColor 20%, transparent);border-radius:8px;margin-bottom:10px;font-size:10px;opacity:.85}
    .games-offline-note b{font-weight:650}
    .games-bg-picker{position:relative;flex:0 0 auto}
    .games-bg-picker summary{display:flex;align-items:center;gap:6px;height:30px;padding:0 10px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:8px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:11px;cursor:pointer;list-style:none;user-select:none;white-space:nowrap}
    .games-bg-picker summary::-webkit-details-marker{display:none}
    .games-bg-picker summary::before{content:'';width:11px;height:11px;border-radius:50%;background:conic-gradient(#2e9e5b,#3b82f6,#a855f7,#f59e0b,#2e9e5b);box-shadow:0 0 0 1px color-mix(in srgb, currentColor 22%, transparent)}
    .games-bg-picker summary:hover{background:color-mix(in srgb, #2e9e5b 16%, transparent);border-color:color-mix(in srgb, #2e9e5b 45%, transparent)}
    .games-bg-panel{position:absolute;z-index:40;top:calc(100% + 6px);right:0;width:252px;max-width:calc(100vw - 32px);padding:11px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:12px;background:var(--desk-panel, #f6f8fa);color:var(--desk-text, #1d2731);box-shadow:0 16px 40px rgba(0,0,0,.35);backdrop-filter:blur(22px) saturate(1.15);-webkit-backdrop-filter:blur(22px) saturate(1.15)}
    .games-bg-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;font-size:10px}
    .games-bg-head button{height:22px;padding:0 8px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:6px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:9px;cursor:pointer}
    .games-bg-head button:disabled{opacity:.45;cursor:default}
    .games-bg-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-bottom:9px}
    .games-bg-grid button{display:flex;flex-direction:column;align-items:center;gap:4px;padding:4px;border:1px solid color-mix(in srgb, currentColor 15%, transparent);border-radius:8px;background:transparent;color:inherit;font-size:8px;line-height:1.1;cursor:pointer}
    .games-bg-grid button.active{border-color:#2e9e5b;box-shadow:0 0 0 1px #2e9e5b;background:color-mix(in srgb, #2e9e5b 12%, transparent)}
    .games-bg-grid button i{display:block;width:100%;height:30px;border-radius:6px;border:1px solid rgba(0,0,0,.18)}
    .games-bg-grid .games-bg-default{background:linear-gradient(135deg,#f6f8fa,#dfe7ee)}
    .games-bg-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:7px;font-size:9px}
    .games-bg-row input[type="color"]{width:42px;height:26px;padding:1px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:6px;background:transparent;cursor:pointer}
    .games-bg-upload input{max-width:126px;font-size:8px;color:inherit}
    .games-bg-clear{width:100%;height:24px;margin-top:7px;border:1px solid color-mix(in srgb, currentColor 18%, transparent);border-radius:6px;background:color-mix(in srgb, currentColor 6%, transparent);color:inherit;font-size:9px;cursor:pointer}
    .games-bg-panel small{display:block;margin-top:8px;font-size:8px;opacity:.6;line-height:1.3}
    @media (prefers-reduced-motion: reduce){.games-card{transition:none}.games-card:hover{transform:none}.games-app.games-bg-animated{animation:none}}
  </style>
</svelte:head>

<div class="games-app" class:games-bg-active={view === 'grid' && backgroundTone !== 'default'} class:games-bg-dark={view === 'grid' && backgroundTone === 'dark'} class:games-bg-light={view === 'grid' && backgroundTone === 'light'} class:games-bg-animated={view === 'grid' && activeBackgroundPresetId === 'liquid'} style={backgroundStyle} role="application" aria-label="Games">
  {#if view === 'viewer' && activeGame}
    <div class="games-viewer">
      <div class="games-viewer-bar">
        <button type="button" class="games-btn" onclick={closeViewer}>← Back</button>
        <div class="games-viewer-title">
          <b>{activeGame.title}</b>
          <small>{activeDownload ? 'Playing downloaded copy' : online ? 'Playing from the game CDN' : 'Not downloaded'}</small>
        </div>
        {#if activeGame.htmlFiles.length > 1}
          <select aria-label="Game HTML file" value={activeHtml} onchange={event => { activeHtml = (event.currentTarget as HTMLSelectElement).value; frameKey += 1; }}>
            {#each activeGame.htmlFiles as file (file)}
              <option value={file}>{file}</option>
            {/each}
          </select>
        {/if}
        <button type="button" class="games-btn" onclick={() => { frameKey += 1; }}>Reload</button>
        <button type="button" class="games-btn" disabled={!online} title={online ? 'Open this game in HummingWeb through the proxy' : 'Connect to the internet to run games through the proxy'} onclick={openThroughProxy}>Run through proxy</button>
        {#if downloading[activeGame.folder]}
          <button type="button" class="games-btn" disabled>{downloading[activeGame.folder].total ? Math.round((downloading[activeGame.folder].completed / downloading[activeGame.folder].total) * 100) + '%' : 'Starting…'}</button>
        {:else if activeDownload}
          <button type="button" class="games-btn danger" onclick={() => void removeDownload(activeGame)}>Remove download</button>
        {:else}
          <button type="button" class="games-btn primary" onclick={() => void startDownload(activeGame)} disabled={!online || Boolean(downloadErrors[activeGame.folder])}>Download offline</button>
        {/if}
      </div>
      {#if downloadErrors[activeGame.folder]}
        <div class="games-error" style="padding:6px 12px">{downloadErrors[activeGame.folder]}</div>
      {/if}
      <div class="games-viewer-frame">
        {#if activeSource}
          {#key `${activeGame.folder}:${activeHtml}:${activeDownload?.downloadedAt || 0}:${frameKey}`}
            <iframe
              title={activeGame.title}
              src={activeSource}
              allow="fullscreen; autoplay; gamepad; clipboard-read; clipboard-write; pointer-lock"
              allowfullscreen
            ></iframe>
          {/key}
        {:else}
          <div class="games-empty">
            <b>{activeGame.title} is not downloaded.</b>
            <span>Turn on internet and download this game to play it offline.</span>
            <button type="button" class="games-btn" onclick={closeViewer}>Back to games</button>
          </div>
        {/if}
      </div>
    </div>
  {:else}
    <div class="games-header">
      <div class="games-title">
        <b>Games</b>
        <small>{games.length ? `${games.length} games found` : 'Loading games…'}</small>
      </div>
      <div class="games-controls">
        <label class="games-search">
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search games" aria-label="Search games" autocomplete="off" spellcheck="false" bind:value={query} oninput={() => { limit = 60; }} />
        </label>
        <select aria-label="Sort games" bind:value={sortMode} onchange={() => { limit = 60; }}>
          <option value="az">A to Z</option>
          <option value="za">Z to A</option>
        </select>
        <div class="games-filter" role="group" aria-label="Filter games">
          <button type="button" class:active={filterMode === 'all'} onclick={() => { filterMode = 'all'; limit = 60; }}>All</button>
          <button type="button" class:active={filterMode === 'offline'} onclick={() => { filterMode = 'offline'; limit = 60; }}>Offline{downloadedCount ? ` (${downloadedCount})` : ''}</button>
        </div>
        <details class="games-bg-picker">
          <summary title="Change collection background">Background</summary>
          <div class="games-bg-panel">
            <div class="games-bg-head"><b>Collection background</b><button type="button" disabled={background.type === 'default'} onclick={() => setBackground({ type: 'default' })}>Reset</button></div>
            <div class="games-bg-grid">
              <button type="button" class:active={background.type === 'default'} onclick={() => setBackground({ type: 'default' })}><i class="games-bg-default"></i><span>Default</span></button>
              {#each GAMES_BACKGROUNDS as preset (preset.id)}
                <button type="button" class:active={activeBackgroundPresetId === preset.id} onclick={() => setBackground({ type: 'preset', id: preset.id })}><i style={`background:${preset.css}`}></i><span>{preset.label}</span></button>
              {/each}
            </div>
            <label class="games-bg-row"><span>Custom color</span><input type="color" value={background.type === 'color' ? background.color : '#16324a'} oninput={(event) => setBackground({ type: 'color', color: (event.currentTarget as HTMLInputElement).value }, false)} onchange={() => { if (!saveBackground()) toast('Could not save that background.', 'error'); }} /></label>
            <label class="games-bg-row games-bg-upload"><span>Custom image</span><input type="file" accept="image/*" onchange={chooseBackgroundImage} /></label>
            {#if background.type === 'image'}<button type="button" class="games-bg-clear" onclick={() => setBackground({ type: 'default' })}>Remove image</button>{/if}
            <small>Saved in this browser. Images up to 4 MB.</small>
          </div>
        </details>
        <button type="button" class="games-btn" title="Refresh game list" onclick={() => void refreshCatalog(true)} disabled={loading}>Refresh</button>
      </div>
    </div>

    <div class="games-banner" class:offline={!online}>
      <span>{online ? 'Download a game to play it without internet.' : 'You are offline. Downloaded games still work.'}</span>
      {#if fromCache}<span>· saved list</span>{/if}
      {#if downloadedCount}<span>· {downloadedCount} offline</span>{/if}
      {#if !swReady && downloadedCount}<span>· offline player starting…</span>{/if}
    </div>

    <div class="games-body" bind:this={gamesBody}>
      {#if downloadedCount === 0 && online}
        <div class="games-offline-note">
          <b>Offline play:</b>
          <span>Press Download on any game. It stays in this browser and works without internet.</span>
        </div>
      {/if}
      {#if loading && !games.length}
        <div class="games-loading">Loading games…</div>
      {:else if loadError && !games.length}
        <div class="games-empty">
          <b>Could not load games</b>
          <span>{loadError}</span>
          <button type="button" class="games-btn" onclick={() => void refreshCatalog(true)}>Try again</button>
        </div>
      {:else if !filtered.length}
        <div class="games-empty">
          <b>{filterMode === 'offline' ? 'No offline games yet' : 'No games match your search'}</b>
          <span>{filterMode === 'offline' ? 'Download a game while online so it appears here.' : 'Try another name.'}</span>
        </div>
      {:else}
        <div class="games-grid">
          {#each visible as game (game.folder)}
            {@const progress = downloading[game.folder]}
            {@const download = downloads[game.folder]}
            {@const cover = coverFor(game)}
            <article class="games-card">
              <div class="games-cover" role="button" tabindex="0" aria-label={`Play ${game.title}`} onclick={() => openGame(game)} onkeydown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openGame(game); } }}>
                {#if cover}
                  <img src={cover} alt={game.title} loading="lazy" decoding="async" />
                {/if}
                {#if download}<span class="games-offline-badge">Offline</span>{/if}
              </div>
              <div class="games-card-info">
                <div class="games-card-title" role="button" tabindex="0" onclick={() => openGame(game)} onkeydown={event => { if (event.key === 'Enter') openGame(game); }}>{game.title}</div>
                {#if progress}
                  <div class="games-progress" aria-label="Download progress"><i style={`width:${progress.total ? Math.round((progress.completed / progress.total) * 100) : 0}%`}></i></div>
                  <small>{progress.total ? `Files ${progress.completed}/${progress.total}` : 'Preparing…'}{progress.current ? ` · ${progress.current.split('/').pop()}` : ''}</small>
                {:else if downloadErrors[game.folder]}
                  <div class="games-error">{downloadErrors[game.folder]}</div>
                {:else if download}
                  <small>{download.fileCount} files · {formatBytes(download.bytes)} saved</small>
                {/if}
                <div class="games-card-actions">
                  <button type="button" class="play" onclick={() => openGame(game)}>Play</button>
                  {#if progress}
                    <button type="button" disabled>{progress.total ? Math.round((progress.completed / progress.total) * 100) + '%' : '…'}</button>
                  {:else if download}
                    <button type="button" title="Remove offline download" onclick={() => void removeDownload(game)}>Remove</button>
                  {:else}
                    <button type="button" title={online ? 'Download this game for offline play' : 'Connect to the internet to download'} disabled={!online} onclick={() => void startDownload(game)}>Download</button>
                  {/if}
                </div>
              </div>
            </article>
          {/each}
        </div>
        <div class="games-sentinel" bind:this={sentinel} aria-hidden="true"></div>
      {/if}
    </div>
  {/if}
</div>
