export type FileVisualKind =
  | 'folder'
  | 'text'
  | 'code'
  | 'image'
  | 'audio'
  | 'video'
  | 'pdf'
  | 'archive'
  | 'sheet'
  | 'presentation'
  | 'config'
  | 'app'
  | 'font'
  | 'file';

const TEXT_EXTENSIONS = new Set([
  'txt', 'text', 'md', 'markdown', 'rst', 'log', 'csv', 'tsv', 'json', 'jsonc', 'json5',
  'xml', 'html', 'htm', 'xhtml', 'css', 'scss', 'sass', 'less', 'js', 'mjs', 'cjs', 'jsx',
  'ts', 'tsx', 'mts', 'cts', 'vue', 'svelte', 'py', 'pyw', 'rb', 'php', 'java', 'kt', 'kts',
  'c', 'h', 'cc', 'cpp', 'cxx', 'hpp', 'hh', 'cs', 'go', 'rs', 'swift', 'm', 'mm', 'lua',
  'pl', 'pm', 'r', 'sql', 'sh', 'bash', 'zsh', 'fish', 'bat', 'cmd', 'ps1', 'psm1', 'toml',
  'yaml', 'yml', 'ini', 'cfg', 'conf', 'env', 'properties', 'lock', 'map', 'webmanifest',
  'desktop', 'service', 'rules', 'editorconfig', 'gitignore', 'gitattributes', 'dockerignore',
  'tex', 'bib', 'wasm', 'wat', 'wast', 'svg', 'graphql', 'gql', 'proto', 'gradle', 'make',
  'cmake', 'diff', 'patch', 'license', 'readme', 'authors', 'changelog'
]);

const CODE_EXTENSIONS = new Set([
  'js', 'mjs', 'cjs', 'jsx', 'ts', 'tsx', 'mts', 'cts', 'vue', 'svelte', 'py', 'pyw', 'rb',
  'php', 'java', 'kt', 'kts', 'c', 'h', 'cc', 'cpp', 'cxx', 'hpp', 'hh', 'cs', 'go', 'rs',
  'swift', 'lua', 'pl', 'r', 'sql', 'sh', 'bash', 'zsh', 'fish', 'bat', 'cmd', 'ps1', 'watch',
  'html', 'htm', 'xhtml', 'css', 'scss', 'sass', 'less', 'xml', 'graphql', 'gql', 'proto'
]);

const CONFIG_EXTENSIONS = new Set([
  'toml', 'yaml', 'yml', 'ini', 'cfg', 'conf', 'env', 'properties', 'lock', 'desktop', 'service',
  'rules', 'config', 'webmanifest', 'editorconfig', 'gitignore', 'gitattributes', 'dockerignore'
]);

const IMAGE_EXTENSIONS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp', 'avif', 'ico', 'svg', 'tif', 'tiff', 'heic']);
const AUDIO_EXTENSIONS = new Set(['mp3', 'wav', 'ogg', 'oga', 'flac', 'm4a', 'aac', 'opus', 'mid', 'midi']);
const VIDEO_EXTENSIONS = new Set(['mp4', 'webm', 'mkv', 'mov', 'avi', 'm4v', 'ogv', 'mpg', 'mpeg']);
const ARCHIVE_EXTENSIONS = new Set(['zip', 'hmng', 'tar', 'gz', 'tgz', 'bz2', 'xz', 'zst', '7z', 'rar', 'iso']);
const SHEET_EXTENSIONS = new Set(['xls', 'xlsx', 'ods', 'numbers']);
const PRESENTATION_EXTENSIONS = new Set(['ppt', 'pptx', 'odp', 'key']);
const FONT_EXTENSIONS = new Set(['ttf', 'otf', 'woff', 'woff2', 'eot']);
const APP_EXTENSIONS = new Set(['exe', 'msi', 'appimage', 'deb', 'rpm', 'apk', 'desktop']);

const SPECIAL_TEXT_NAMES = new Set([
  'readme', 'license', 'licence', 'changelog', 'authors', 'contributors', 'makefile', 'dockerfile',
  'containerfile', 'cmakelists.txt', 'procfile', 'gemfile', 'rakefile', 'justfile', 'hosts', 'passwd',
  'fstab', 'profile', 'bashrc', 'zshrc', '.bashrc', '.zshrc', '.profile', '.env', '.gitignore',
  '.gitattributes', '.dockerignore', '.editorconfig'
]);

const FILE_VISUAL_IMAGES: Record<FileVisualKind, string> = {
  folder: 'folder.png',
  text: 'text.png',
  code: 'code.png',
  image: 'image.png',
  audio: 'audio.png',
  video: 'video.png',
  pdf: 'pdf.png',
  archive: 'archive.png',
  sheet: 'sheet.png',
  presentation: 'presentation.png',
  config: 'config.png',
  app: 'app.png',
  font: 'font.png',
  file: 'unknown.png'
};

function baseName(name: string): string {
  const clean = String(name || '').replace(/\\/g, '/').split('/').filter(Boolean).pop() || '';
  return clean;
}

export function extensionOf(name: string): string {
  const base = baseName(name).toLowerCase();
  if (!base || base.startsWith('.') && base.indexOf('.', 1) === -1) return '';
  const index = base.lastIndexOf('.');
  return index > 0 ? base.slice(index + 1) : '';
}

export function isTextFileName(name: string): boolean {
  const base = baseName(name).toLowerCase();
  if (!base) return false;
  if (base.startsWith('.') && ['env', 'gitignore', 'gitattributes', 'dockerignore', 'editorconfig', 'profile', 'bashrc', 'zshrc'].includes(base.slice(1))) return true;
  if (SPECIAL_TEXT_NAMES.has(base)) return true;
  if (base.startsWith('readme.') || base.startsWith('license.') || base.startsWith('changelog.')) return true;
  return TEXT_EXTENSIONS.has(extensionOf(base));
}

export function isImageFileName(name: string): boolean {
  return IMAGE_EXTENSIONS.has(extensionOf(name));
}

export function fileVisualKind(name: string, kind: 'file' | 'dir' = 'file'): FileVisualKind {
  if (kind === 'dir') return 'folder';
  const ext = extensionOf(name);
  if (APP_EXTENSIONS.has(ext)) return 'app';
  if (IMAGE_EXTENSIONS.has(ext)) return 'image';
  if (AUDIO_EXTENSIONS.has(ext)) return 'audio';
  if (VIDEO_EXTENSIONS.has(ext)) return 'video';
  if (ARCHIVE_EXTENSIONS.has(ext)) return ext === 'hmng' ? 'app' : 'archive';
  if (ext === 'pdf') return 'pdf';
  if (SHEET_EXTENSIONS.has(ext)) return 'sheet';
  if (PRESENTATION_EXTENSIONS.has(ext)) return 'presentation';
  if (CONFIG_EXTENSIONS.has(ext)) return 'config';
  if (CODE_EXTENSIONS.has(ext)) return 'code';
  if (FONT_EXTENSIONS.has(ext)) return 'font';
  if (TEXT_EXTENSIONS.has(ext)) return 'text';
  const base = baseName(name).toLowerCase();
  if (base === 'makefile' || base === 'dockerfile' || base.endsWith('.txt')) return 'text';
  return 'file';
}

export function fileTypeImage(name: string, kind: 'file' | 'dir' = 'file'): string {
  const visual = fileVisualKind(name, kind);
  return './assets/apps/Files/img/' + (FILE_VISUAL_IMAGES[visual] || 'unknown.png');
}

export function fileTypeLabel(name: string, kind: 'file' | 'dir' = 'file'): string {
  if (kind === 'dir') return 'Folder';
  const ext = extensionOf(name);
  const visual = fileVisualKind(name, kind);
  switch (visual) {
    case 'code': return (ext ? ext.toUpperCase() + ' ' : '') + 'source file';
    case 'image': return (ext ? ext.toUpperCase() + ' ' : '') + 'image';
    case 'audio': return (ext ? ext.toUpperCase() + ' ' : '') + 'audio';
    case 'video': return (ext ? ext.toUpperCase() + ' ' : '') + 'video';
    case 'pdf': return 'PDF document';
    case 'archive': return (ext ? ext.toUpperCase() + ' ' : '') + 'archive';
    case 'sheet': return 'Spreadsheet';
    case 'presentation': return 'Presentation';
    case 'config': return 'Configuration file';
    case 'app': return ext === 'desktop' ? 'Application shortcut' : 'Application';
    case 'font': return 'Font';
    case 'text': return 'Text document';
    default: return ext ? ext.toUpperCase() + ' file' : 'File';
  }
}

export function guessFileMime(name: string): string {
  const ext = extensionOf(name);
  const map: Record<string, string> = {
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp',
    bmp: 'image/bmp', avif: 'image/avif', ico: 'image/x-icon', svg: 'image/svg+xml', tif: 'image/tiff',
    tiff: 'image/tiff', mp3: 'audio/mpeg', wav: 'audio/wav', ogg: 'audio/ogg', oga: 'audio/ogg',
    flac: 'audio/flac', m4a: 'audio/mp4', aac: 'audio/aac', opus: 'audio/opus', mp4: 'video/mp4',
    webm: 'video/webm', mkv: 'video/x-matroska', mov: 'video/quicktime', avi: 'video/x-msvideo',
    pdf: 'application/pdf', zip: 'application/zip', html: 'text/html', htm: 'text/html',
    css: 'text/css', js: 'text/javascript', mjs: 'text/javascript', json: 'application/json',
    xml: 'application/xml', csv: 'text/csv', md: 'text/markdown', txt: 'text/plain',
    yml: 'text/yaml', yaml: 'text/yaml', toml: 'text/toml', sh: 'text/x-shellscript'
  };
  return map[ext] || (isTextFileName(name) ? 'text/plain' : 'application/octet-stream');
}

export function formatFileSize(bytes: number | undefined): string {
  const n = Number(bytes) || 0;
  if (!n) return '';
  if (n < 1024) return n + ' B';
  if (n < 1048576) return (n / 1024).toFixed(1) + ' KB';
  if (n < 1073741824) return (n / 1073741824 * 1024).toFixed(1) + ' MB';
  return (n / 1073741824).toFixed(2) + ' GB';
}
