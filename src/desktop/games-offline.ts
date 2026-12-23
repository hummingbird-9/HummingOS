import { encodeGamePath, fetchGameFileList, gameAssetUrl, gameCoverUrl, gameEntryFile, type GameEntry } from './games-data';

export const GAMES_CACHE_NAME = 'hummingos-games-v1';
export const GAMES_DOWNLOADS_KEY = 'hummingos.games.downloads.v1';
export const GAMES_VIRTUAL_SEGMENT = '__hummingos_games__';

export interface GameDownloadRecord {
  folder: string;
  title: string;
  downloadedAt: number;
  fileCount: number;
  bytes: number;
  htmlFiles: string[];
}

export interface DownloadProgress {
  folder: string;
  completed: number;
  total: number;
  current: string;
  bytes: number;
}

export function offlineBaseUrl(): string {
  return new URL(`./${GAMES_VIRTUAL_SEGMENT}/`, document.baseURI || window.location.href).href;
}

export function offlineGameUrl(folder: string, relativePath: string): string {
  return offlineBaseUrl() + encodeURIComponent(folder) + '/' + encodeGamePath(relativePath);
}

export function offlineCoverUrl(game: GameEntry): string {
  if (game.coverManifestKnown && !game.coverPath) return '';
  return offlineGameUrl(game.folder, game.coverPath || 'cover.png');
}

export function readDownloads(): Record<string, GameDownloadRecord> {
  try {
    const raw = localStorage.getItem(GAMES_DOWNLOADS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== 'object') return {};
    const out: Record<string, GameDownloadRecord> = {};
    for (const [folder, value] of Object.entries(parsed as Record<string, any>)) {
      if (!value || typeof value !== 'object') continue;
      out[folder] = {
        folder,
        title: typeof value.title === 'string' ? value.title : folder,
        downloadedAt: Number(value.downloadedAt) || 0,
        fileCount: Number(value.fileCount) || 0,
        bytes: Number(value.bytes) || 0,
        htmlFiles: Array.isArray(value.htmlFiles) ? value.htmlFiles.filter((item: unknown): item is string => typeof item === 'string') : []
      };
    }
    return out;
  } catch {
    return {};
  }
}

export function writeDownloads(downloads: Record<string, GameDownloadRecord>): void {
  try {
    localStorage.setItem(GAMES_DOWNLOADS_KEY, JSON.stringify(downloads));
  } catch {}
}

export function cacheStorageAvailable(): boolean {
  return typeof caches !== 'undefined' && typeof window !== 'undefined';
}

export async function ensureGameServiceWorker(): Promise<boolean> {
  if (!('serviceWorker' in navigator)) return false;
  try {
    const existing = await navigator.serviceWorker.getRegistration('./');
    if (!existing) await navigator.serviceWorker.register(new URL('./sw.js', window.location.href).href, { scope: './' });
    await navigator.serviceWorker.ready;
    return true;
  } catch {
    return false;
  }
}

function folderPrefix(folder: string): string {
  return offlineBaseUrl() + encodeURIComponent(folder) + '/';
}

export async function removeGameDownload(folder: string): Promise<Record<string, GameDownloadRecord>> {
  const downloads = readDownloads();
  if (cacheStorageAvailable()) {
    try {
      const cache = await caches.open(GAMES_CACHE_NAME);
      const prefix = folderPrefix(folder);
      const keys = await cache.keys();
      await Promise.all(keys.filter(request => request.url.startsWith(prefix)).map(request => cache.delete(request)));
    } catch {}
  }
  delete downloads[folder];
  writeDownloads(downloads);
  return downloads;
}

export async function downloadGame(
  game: GameEntry,
  onProgress?: (progress: DownloadProgress) => void
): Promise<GameDownloadRecord> {
  if (!cacheStorageAvailable()) throw new Error('Offline storage is not available in this browser.');
  const files = await fetchGameFileList(game);
  if (!files.length) throw new Error('No files were found in this game folder.');
  const swReady = await ensureGameServiceWorker();
  if (!swReady) throw new Error('Offline service worker could not start.');
  const cache = await caches.open(GAMES_CACHE_NAME);
  const written: string[] = [];
  let completed = 0;
  let bytes = 0;
  let next = 0;
  let failed: string | null = null;

  const worker = async (): Promise<void> => {
    while (!failed) {
      const index = next++;
      if (index >= files.length) return;
      const item = files[index];
      const virtualUrl = offlineGameUrl(game.folder, item.path);
      try {
        const response = await fetch(gameAssetUrl(game, item.path), { cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const copy = response.clone();
        await cache.put(virtualUrl, copy);
        written.push(virtualUrl);
        bytes += Number(item.size) || Number(response.headers.get('content-length')) || 0;
      } catch (error) {
        failed = !failed ? `${item.path}: ${error instanceof Error ? error.message : String(error)}` : failed;
        return;
      }
      completed += 1;
      onProgress?.({ folder: game.folder, completed, total: files.length, current: item.path, bytes });
    }
  };

  try {
    await Promise.all(Array.from({ length: Math.min(4, files.length) }, () => worker()));
    if (failed) throw new Error(failed);
    const coverUrl = gameCoverUrl(game);
    if (coverUrl && !files.some(item => item.path === (game.coverPath || 'cover.png'))) {
      try {
        const response = await fetch(coverUrl, { cache: 'no-store' });
        if (response.ok) await cache.put(offlineCoverUrl(game), response.clone());
      } catch {}
    }
  } catch (error) {
    await Promise.all(written.map(url => cache.delete(url).catch(() => false)));
    throw error;
  }

  onProgress?.({ folder: game.folder, completed: files.length, total: files.length, current: '', bytes });
  const record: GameDownloadRecord = {
    folder: game.folder,
    title: game.title,
    downloadedAt: Date.now(),
    fileCount: files.length,
    bytes,
    htmlFiles: game.htmlFiles.length ? game.htmlFiles : [gameEntryFile(game)]
  };
  const downloads = readDownloads();
  downloads[game.folder] = record;
  writeDownloads(downloads);
  return record;
}

export async function downloadedGameAvailable(folder: string): Promise<boolean> {
  if (!cacheStorageAvailable()) return false;
  try {
    const cache = await caches.open(GAMES_CACHE_NAME);
    const keys = await cache.keys();
    const prefix = folderPrefix(folder);
    return keys.some(request => request.url.startsWith(prefix));
  } catch {
    return false;
  }
}

export function formatBytes(bytes: number): string {
  const value = Number(bytes) || 0;
  if (value < 1024) return value + ' B';
  if (value < 1048576) return (value / 1024).toFixed(1) + ' KB';
  if (value < 1073741824) return (value / 1048576).toFixed(1) + ' MB';
  return (value / 1073741824).toFixed(2) + ' GB';
}
