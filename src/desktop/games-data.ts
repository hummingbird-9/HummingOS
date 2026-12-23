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

export const GAMES_CATALOG_URL = 'https://cdn.humming6ird-9.workers.dev/.cdn/catalog.json';
export const GAMES_CDN_ROOT = 'https://cdn.humming6ird-9.workers.dev/';
export const GAMES_PART_ROOTS = Array.from({ length: 12 }, (_, index) => `https://cdn-pt${index + 1}.humming6ird-9.workers.dev/`);
export const GAMES_PROXY_ROOTS: Record<string, string> = {
  krillion: 'https://proxy-games.humming6ird-9.workers.dev/'
};
export const GAMES_SITE_URL = 'https://hummingbird-9.github.io/games.html';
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
  const rawPart = game.cdnPart;
  const part = normalizedPart(rawPart);
  const partReady = game.cdnPartReady === true || (game.cdnPartReady == null && rawPart != null);
  if (partReady && part) return GAMES_PART_ROOTS[part - 1];
  return GAMES_CDN_ROOT;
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
  if (game.coverManifestKnown && !game.coverPath) return '';
  const coverPath = game.coverPath || 'cover.png';
  const coverPart = normalizedPart(game.coverPart);
  const root = game.coverPartReady === true && coverPart ? GAMES_PART_ROOTS[coverPart - 1] : GAMES_CDN_ROOT;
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
  try {
    const response = await fetch(GAMES_CATALOG_URL, { cache: 'no-store', headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    const games = normalizeGameList(Array.isArray(data) ? data : data?.games);
    if (!games.length) throw new Error('The game catalog is empty.');
    writeCachedCatalog(games);
    return { games, fromCache: false };
  } catch (error) {
    if (cached.length) return { games: cached, fromCache: true };
    throw error;
  }
}

async function fetchGitHubFileList(folder: string): Promise<GameFile[]> {
  const files: GameFile[] = [];
  const walk = async (relative: string): Promise<void> => {
    const apiPath = encodeGamePath(relative ? folder + '/' + relative : folder);
    const response = await fetch(`https://api.github.com/repos/hummingbird-9/games/contents/${apiPath}?ref=main`, {
      headers: { Accept: 'application/vnd.github+json' }
    });
    if (!response.ok) throw new Error('GitHub returned HTTP ' + response.status);
    const entries = await response.json();
    if (!Array.isArray(entries)) throw new Error('Unexpected GitHub folder response.');
    for (const entry of entries) {
      if (!entry || typeof entry.path !== 'string') continue;
      if (entry.type === 'dir') await walk(relative ? relative + '/' + entry.name : entry.name);
      else if (entry.type === 'file') {
        const inside = relative ? relative + '/' + entry.name : entry.name;
        files.push({ path: inside, size: typeof entry.size === 'number' ? entry.size : undefined });
      }
    }
  };
  await walk('');
  return files.filter(item => item.path && !item.path.startsWith('.git/'));
}

export async function fetchGameFileList(game: GameEntry): Promise<GameFile[]> {
  const base = gameFilesRoot(game) + '.cdn/file-list/' + encodeURIComponent(game.folder);
  let lastError: unknown = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const url = attempt === 0 ? base : base + '?retry=' + Date.now() + '-' + attempt;
      const response = await fetch(url, { cache: 'no-store', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const data = await response.json();
      if (!data || !Array.isArray(data.files)) throw new Error('Unexpected game file list.');
      const files = data.files
        .filter((item: unknown) => item && typeof (item as { path?: unknown }).path === 'string' && (item as { path: string }).path.trim())
        .map((item: { path: string; size?: number }) => ({ path: item.path.trim(), size: typeof item.size === 'number' ? item.size : undefined }));
      if (!files.length) throw new Error('No files were found in this game folder.');
      return files;
    } catch (error) {
      lastError = error;
      await new Promise(resolve => setTimeout(resolve, 250 * (attempt + 1)));
    }
  }
  try {
    const files = await fetchGitHubFileList(game.folder);
    if (files.length) return files;
  } catch {}
  throw new Error(lastError instanceof Error ? lastError.message : 'Could not load the game file list.');
}
