const rawModules = import.meta.glob(
  [
    '/node_modules/svelte/src/index-client.js',
    '/node_modules/svelte/src/constants.js',
    '/node_modules/svelte/src/version.js',
    '/node_modules/svelte/src/utils.js',
    '/node_modules/svelte/src/escaping.js',
    '/node_modules/svelte/src/internal/flags/**/*.js',
    '/node_modules/svelte/src/internal/disclose-version.js',
    '/node_modules/svelte/src/internal/init-operations.js',
    '/node_modules/svelte/src/internal/client/**/*.js',
    '/node_modules/svelte/src/internal/shared/**/*.js',
    '/node_modules/svelte/src/attachments/**/*.js',
    '/node_modules/svelte/src/legacy/**/*.js',
    '/node_modules/svelte/src/reactivity/**/*.js',
    '/node_modules/svelte/src/store/**/*.js',
    '/node_modules/svelte/src/motion/**/*.js',
    '/node_modules/svelte/src/transition/**/*.js',
    '/node_modules/svelte/src/animate/**/*.js',
    '/node_modules/svelte/src/easing/**/*.js',
    '/node_modules/svelte/src/events/**/*.js'
  ],
  { query: '?raw', import: 'default', eager: true }
) as Record<string, string>;

const prefix = '/node_modules/svelte/src/';
const rawSvelte: Record<string, string> = {};
for (const [key, value] of Object.entries(rawModules)) {
  if (typeof value === 'string' && key.startsWith(prefix)) rawSvelte[key.slice(prefix.length)] = value;
}

export function hasSvelteRuntime(): boolean {
  return Object.keys(rawSvelte).length > 0;
}

export function resolveSvelteSpecifier(specifier: string): string | null {
  if (specifier === 'svelte') return 'index-client.js';
  if (!specifier.startsWith('svelte/')) return null;
  let sub = specifier.slice('svelte/'.length);
  const aliases: Record<string, string> = {
    'attachments': 'attachments/index.js',
    'internal/client': 'internal/client/index.js',
    'legacy': 'legacy/legacy-client.js',
    'reactivity': 'reactivity/index.js',
    'store': 'store/index.js',
    'transition': 'transition/index.js',
    'animate': 'animate/index.js',
    'motion': 'motion/index.js',
    'easing': 'easing/index.js',
    'events': 'events/index.js'
  };
  if (aliases[sub]) sub = aliases[sub];
  if (!sub.endsWith('.js')) sub += '.js';
  return Object.prototype.hasOwnProperty.call(rawSvelte, sub) ? sub : null;
}

export function rawSvelteSource(relativePath: string): string | null {
  return Object.prototype.hasOwnProperty.call(rawSvelte, relativePath) ? rawSvelte[relativePath] : null;
}
