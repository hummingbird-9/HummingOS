const SHELL_CACHE = 'hummingos-shell-v2';
const GAMES_CACHE = 'hummingos-games-v1';
const SHELL_FILES = [
  './',
  './index.html',
  './app.js',
  './storage.js',
  './desktop.js',
  './desktop.css',
  './styles.css',
  './assets/humming.png',
  './assets/humminglogo.png',
  './assets/boot-manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(SHELL_CACHE);
      await Promise.all(SHELL_FILES.map(async file => {
        try {
          const response = await fetch(file, { cache: 'reload' });
          if (response.ok) await cache.put(file, response.clone());
        } catch {}
      }));
    } catch {}
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    await self.clients.claim();
    const oldShellCaches = (await caches.keys()).filter(name => name.startsWith('hummingos-shell-') && name !== SHELL_CACHE);
    await Promise.all(oldShellCaches.map(name => caches.delete(name)));
  })());
});

function isGamePath(pathname) {
  return pathname.includes('/__hummingos_games__/');
}

async function gameResponse(request) {
  const cache = await caches.open(GAMES_CACHE);
  const url = new URL(request.url);
  const direct = await cache.match(request, { ignoreSearch: true });
  if (direct) return direct;
  const clean = await cache.match(url.origin + url.pathname, { ignoreSearch: true });
  if (clean) return clean;
  return new Response('This game file is not downloaded for offline use.', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

async function shellRequest(request) {
  const cache = await caches.open(SHELL_CACHE);
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        await cache.put('./index.html', response.clone()).catch(() => {});
      }
      return response;
    } catch {
      return (await cache.match(request, { ignoreSearch: true }))
        || (await cache.match('./index.html'))
        || (await cache.match('./'))
        || new Response('HummingOS is offline and its files are not cached yet.', { status: 503, headers: { 'Content-Type': 'text/plain' } });
    }
  }
  try {
    const response = await fetch(request);
    if (response && response.ok) await cache.put(request, response.clone()).catch(() => {});
    return response;
  } catch {
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    const byPath = await cache.match(url.origin + url.pathname, { ignoreSearch: true });
    if (byPath) return byPath;
    return new Response('', { status: 504 });
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (!request || request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin === self.location.origin && isGamePath(url.pathname)) {
    event.respondWith(gameResponse(request));
    return;
  }
  if (url.origin === self.location.origin) {
    event.respondWith(shellRequest(request));
  }
});
