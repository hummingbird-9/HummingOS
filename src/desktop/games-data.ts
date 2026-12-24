export interface GameEntry {
  folder: string;
  title: string;
  htmlFiles: string[];
  cdnPart?: number;
  cdnPartReady?: boolean;
  coverPath?: string;
  coverPart?: number;
  coverPartReady?: boolean;
  coverManifestKnown?: boolean;
  proxyWorker?: string;
  searchText?: string;
}

export interface GameFile {
  path: string;
  size?: number;
}

export const GAMES_CATALOG_URLS = [
  'https://raw.githubusercontent.com/hummingbird-9/games/main/.cdn/catalog.json',
  'https://cdn.humming6ird-9.workers.dev/.cdn/catalog.json'
];
export const GAMES_CATALOG_URL = GAMES_CATALOG_URLS[0];
export const GAMES_CDN_ROOT = 'https://cdn.humming6ird-9.workers.dev/';
export const GAMES_PART_ROOTS = Array.from({ length: 12 }, (_, index) => `https://cdn-pt${index + 1}.humming6ird-9.workers.dev/`);
export const GAMES_PROXY_ROOTS: Record<string, string> = {
  krillion: 'https://proxy-games.humming6ird-9.workers.dev/'
};
export const GAMES_CATALOG_CACHE_KEY = 'hummingos.games.catalog.v1';

const HIDDEN_GAME_FOLDERS = new Set(['cloudflare', 'PolyTrack  0.6.3 Ranked']);

export function encodeGamePath(value: string): string {
  return String(value || '').split('/').map(part => encodeURIComponent(part)).join('/');
}

function normalizedPart(value: unknown): number | null {
  const part = Number(String(value ?? '').replace(/^pt/i, ''));
  return Number.isInteger(part) && part >= 1 && part <= GAMES_PART_ROOTS.length ? part : null;
}

export function gameFilesRoot(game: GameEntry): string {
  // Game folders are served by their assigned CDN part Worker. Part 5 stays on
  // cdn-pt5, and dedicated proxy games are routed before this helper is used.
  const part = normalizedPart(game.cdnPart);
  return part ? GAMES_PART_ROOTS[part - 1] : GAMES_CDN_ROOT;
}

export function gameProxyRoot(game: GameEntry): string {
  return game.proxyWorker && GAMES_PROXY_ROOTS[game.proxyWorker] ? GAMES_PROXY_ROOTS[game.proxyWorker] : '';
}

export function gameAssetUrl(game: GameEntry, relativePath: string): string {
  const filePath = String(relativePath || '').split('/').filter(Boolean).join('/');
  const proxyRoot = gameProxyRoot(game);
  if (proxyRoot) return proxyRoot + encodeGamePath(filePath);
  return gameFilesRoot(game) + encodeGamePath(game.folder + '/' + filePath);
}

export function gameEntryFile(game: GameEntry): string {
  const files = Array.isArray(game.htmlFiles) ? game.htmlFiles : [];
  if (files.includes('index.html')) return 'index.html';
  return files[0] || 'index.html';
}

export function gameUrl(game: GameEntry, htmlFile?: string): string {
  const file = htmlFile || gameEntryFile(game);
  const proxyRoot = gameProxyRoot(game);
  if (proxyRoot) return proxyRoot + (file === 'index.html' ? '' : encodeGamePath(file));
  return gameAssetUrl(game, file);
}

export function gameCoverUrl(game: GameEntry): string {
  const coverPath = game.coverPath || 'cover.png';
  // Covers live in the same CDN part Worker as the game folder. Proxy-game covers
  // stay on the legacy CDN because proxy folders are not uploaded to a part Worker.
  const coverPart = game.proxyWorker ? null : normalizedPart(game.cdnPart ?? game.coverPart);
  const root = coverPart ? GAMES_PART_ROOTS[coverPart - 1] : GAMES_CDN_ROOT;
  return root + encodeGamePath(game.folder + '/' + coverPath);
}

export function normalizeGameList(raw: unknown): GameEntry[] {
  if (!Array.isArray(raw)) return [];
  const games: GameEntry[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (!item || typeof item !== 'object') continue;
    const record = item as Record<string, unknown>;
    const folder = typeof record.folder === 'string' ? record.folder : '';
    if (!folder || HIDDEN_GAME_FOLDERS.has(folder) || seen.has(folder)) continue;
    const htmlFiles = Array.isArray(record.htmlFiles)
      ? record.htmlFiles.filter((value): value is string => typeof value === 'string' && Boolean(value.trim())).map(value => value.trim())
      : [];
    seen.add(folder);
    games.push({
      folder,
      title: typeof record.title === 'string' && record.title.trim() ? record.title.trim() : folder.replace(/[-_]+/g, ' ').trim(),
      htmlFiles: htmlFiles.length ? htmlFiles : ['index.html'],
      cdnPart: typeof record.cdnPart === 'number' ? record.cdnPart : undefined,
      cdnPartReady: typeof record.cdnPartReady === 'boolean' ? record.cdnPartReady : undefined,
      coverPath: typeof record.coverPath === 'string' ? record.coverPath : undefined,
      coverPart: typeof record.coverPart === 'number' ? record.coverPart : undefined,
      coverPartReady: typeof record.coverPartReady === 'boolean' ? record.coverPartReady : undefined,
      coverManifestKnown: record.coverManifestKnown === true,
      proxyWorker: typeof record.proxyWorker === 'string' ? record.proxyWorker : undefined,
      searchText: typeof record.searchText === 'string' ? record.searchText : `${folder} ${record.title || ''}`.toLowerCase()
    });
  }
  return games.sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base', numeric: true }));
}

export function readCachedCatalog(): GameEntry[] {
  try {
    const raw = localStorage.getItem(GAMES_CATALOG_CACHE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return normalizeGameList(Array.isArray(parsed) ? parsed : parsed?.games);
  } catch {
    return [];
  }
}

export function writeCachedCatalog(games: GameEntry[]): void {
  try {
    localStorage.setItem(GAMES_CATALOG_CACHE_KEY, JSON.stringify({ savedAt: Date.now(), games }));
  } catch {}
}

export async function loadCatalog(): Promise<{ games: GameEntry[]; fromCache: boolean }> {
  const cached = readCachedCatalog();
  let lastError: unknown = null;
  for (const catalogUrl of GAMES_CATALOG_URLS) {
    try {
      const response = await fetch(catalogUrl, { cache: 'no-store', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      const games = normalizeGameList(Array.isArray(data) ? data : data?.games);
      if (!games.length) throw new Error('The game catalog is empty.');
      writeCachedCatalog(games);
      return { games, fromCache: false };
    } catch (error) {
      lastError = error;
    }
  }
  if (cached.length) return { games: cached, fromCache: true };
  throw lastError instanceof Error ? lastError : new Error('Could not load the game catalog.');
}

const BUNDLED_FILE_INDEX_URL = './assets/apps/Games/file-index.json';
let bundledFileIndexPromise: Promise<Record<string, Array<[string, number | null]>> | null> | null = null;

function loadBundledFileIndex(): Promise<Record<string, Array<[string, number | null]>> | null> {
  if (!bundledFileIndexPromise) {
    bundledFileIndexPromise = fetch(BUNDLED_FILE_INDEX_URL, { cache: 'force-cache' })
      .then(response => response.ok ? response.json() : null)
      .catch(() => null);
  }
  return bundledFileIndexPromise;
}

async function bundledGameFileList(folder: string): Promise<GameFile[]> {
  const index = await loadBundledFileIndex();
  const rows = index && Array.isArray(index[folder]) ? index[folder] : [];
  const files: GameFile[] = [];
  for (const row of rows) {
    if (!Array.isArray(row) || typeof row[0] !== 'string' || !row[0].trim()) continue;
    files.push({ path: row[0].trim(), size: typeof row[1] === 'number' ? row[1] : undefined });
  }
  return files;
}

export async function fetchGameFileList(game: GameEntry): Promise<GameFile[]> {
  const bundled = await bundledGameFileList(game.folder);
  if (bundled.length) return bundled;
  // New part Workers serve game files, not .cdn/file-list metadata. Try the
  // game's part Worker first (Part 5 serves file lists there), then the legacy
  // control endpoint.
  const roots = [...new Set([gameFilesRoot(game), GAMES_CDN_ROOT])];
  let lastError: unknown = null;
  for (const root of roots) {
    try {
      const response = await fetch(root + '.cdn/file-list/' + encodeURIComponent(game.folder), { cache: 'no-store', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!data || !Array.isArray(data.files)) throw new Error('Unexpected game file list.');
      const files = data.files
        .filter((item: unknown) => item && typeof (item as { path?: unknown }).path === 'string' && (item as { path: string }).path.trim())
        .map((item: { path: string; size?: number }) => {
          let filePath = item.path.trim();
          if (filePath.startsWith(game.folder + '/')) filePath = filePath.slice(game.folder.length + 1);
          return { path: filePath, size: typeof item.size === 'number' ? item.size : undefined };
        })
        .filter((item: GameFile) => Boolean(item.path));
      if (!files.length) throw new Error('No files were found in this game folder.');
      return files;
    } catch (error) {
      lastError = error;
    }
  }
  throw new Error(lastError instanceof Error ? lastError.message : 'Could not load the game file list from the game CDN.');
}
