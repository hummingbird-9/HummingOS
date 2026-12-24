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
  './app-source.ts',
  '../applications/**/*.{ts,svelte,css,json,md}',
  '../sdk/**/*.{ts,svelte,css,json,md}',
  '../accounts/**/*.{ts,svelte,css,json,md}',
  '../app-studio/**/*.{ts,svelte,css,json,md}',
  '../../app.js',
  '../../storage.js',
  '../../styles.css',
  '../../desktop.css',
  '../../index.html',
  '../../sw.js',
  '../../package.json',
  '../../svelte.config.js',
  '../../vite.dev.config.ts',
  '../../tsconfig.json',
  '../../scripts/**/*.{js,mjs,ts,json,md}',
  '../../app-templates/**/*.{js,mjs,ts,tsx,jsx,svelte,html,css,json,md,c,h,kt}',
  '../../hmng/compiler/src/**/*.{ts,js,mjs,json,md}',
  '../../hmng/packager/src/**/*.{ts,js,mjs,json,md}',
  '../../hmng/specification/**/*.{md,json}'
], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

function repositoryPath(key: string): string {
  if (key.startsWith('../../')) return key.slice(6);
  if (key.startsWith('../')) return 'src/' + key.slice(3);
  return 'src/desktop/' + key.replace(/^\.\//, '');
}

export const APPLICATION_SOURCE_FILES = Object.entries(rawModules)
  .filter((entry): entry is [string, string] => typeof entry[1] === 'string')
  .map(([path, content]) => ({ path: repositoryPath(path), content }))
  .sort((a, b) => a.path.localeCompare(b.path));
