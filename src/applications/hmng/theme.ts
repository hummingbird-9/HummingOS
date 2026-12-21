export type ThemeMode = 'light' | 'dark';

export const THEME_ATTRIBUTE = 'data-hummingos-theme';

export const HUMMINGOS_THEME_CSS = `:root{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="light"]{color-scheme:light;--hummingos-bg:#f4f7fb;--hummingos-surface:#ffffff;--hummingos-surface-2:#eef2f6;--hummingos-text:#1d2731;--hummingos-muted:#5a6975;--hummingos-border:#d8e1e9;--hummingos-accent:#2f7fb8;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#1d273122}
:root[data-hummingos-theme="dark"]{color-scheme:dark;--hummingos-bg:#1b2128;--hummingos-surface:#202730;--hummingos-surface-2:#252c35;--hummingos-text:#e7edf3;--hummingos-muted:#a9b5c0;--hummingos-border:#3a4652;--hummingos-accent:#5b9fd4;--hummingos-accent-contrast:#ffffff;--hummingos-shadow:#00000066}
html{background-color:var(--hummingos-bg);color:var(--hummingos-text)}`;

export function themeMode(value: unknown): ThemeMode {
  const raw = typeof value === 'string' ? value : (value && typeof value === 'object' && 'theme' in value ? String((value as { theme?: unknown }).theme ?? '') : '');
  const name = raw.trim().toLowerCase();
  return name === 'night' || name === 'graphite' || name === 'forest' || name === 'dark' ? 'dark' : 'light';
}

export function themeBackground(value: unknown): string {
  return themeMode(value) === 'dark' ? '#1b2128' : '#f4f7fb';
}

const PREVIEW_BOOTSTRAP = `(function () {
  var root = document.documentElement;
  function normalize(value) {
    var raw = typeof value === 'string' ? value : (value && value.theme) || '';
    raw = String(raw).toLowerCase();
    return raw === 'night' || raw === 'graphite' || raw === 'forest' || raw === 'dark' ? 'dark' : 'light';
  }
  function apply(value) {
    var mode = normalize(value);
    root.setAttribute('data-hummingos-theme', mode);
    root.style.colorScheme = mode;
    if (document.body) document.body.setAttribute('data-hummingos-theme', mode);
  }
  apply(window.__HUMMINGOS_THEME__ || 'light');
  window.addEventListener('message', function (event) {
    var data = event.data;
    if (data && data.__hummingosTheme === true) apply(data.theme);
  });
})();`;

export function injectPreviewTheme(html: string, theme: unknown): string {
  const mode = themeMode(theme);
  const injection = `<style id="hummingos-theme">${HUMMINGOS_THEME_CSS}</style><script data-hummingos-theme-bootstrap>window.__HUMMINGOS_THEME__=${JSON.stringify(mode)};${PREVIEW_BOOTSTRAP}<\/script>`;
  const source = String(html ?? '');
  const head = /<head\b[^>]*>/i.exec(source);
  if (head) {
    const at = head.index + head[0].length;
    return source.slice(0, at) + injection + source.slice(at);
  }
  const root = /<html\b[^>]*>/i.exec(source);
  if (root) {
    const at = root.index + root[0].length;
    return source.slice(0, at) + injection + source.slice(at);
  }
  return injection + source;
}
