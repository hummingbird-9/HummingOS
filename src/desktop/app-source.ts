/**
 * Read-only bundle index for the source files exposed in HummingOS under /apps.
 * The canonical files remain in src/desktop, src/applications and src/sdk.
 */
const rawModules = import.meta.glob([
  './apps/**/*.{ts,svelte,css,json,md}',
  './components/**/*.{ts,svelte,css,json,md}',
  './controller.svelte.ts',
  './system-files.ts',
  './file-types.ts',
  './app-drag.ts',
  './icon-layout.ts',
  './host-bridge.ts',
  './context.ts',
  './browser-bus.ts',
  './games-data.ts',
  './games-offline.ts',
  '../applications/**/*.{ts,svelte,css,json,md}',
  '../sdk/**/*.{ts,svelte,css,json,md}'
], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function repositoryPath(key: string): string {
  if (key.startsWith('../')) return 'src/' + key.slice(3);
  return 'src/desktop/' + key.replace(/^\.\//, '');
}

export const APPLICATION_SOURCE_FILES = Object.entries(rawModules)
  .filter((entry): entry is [string, string] => typeof entry[1] === 'string')
  .map(([path, content]) => ({ path: repositoryPath(path), content }))
  .sort((a, b) => a.path.localeCompare(b.path));
