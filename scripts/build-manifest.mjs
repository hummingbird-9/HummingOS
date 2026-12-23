import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function walk(dir, base = dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full, base));
    else if (entry.isFile()) out.push(path.relative(root, full).split(path.sep).join('/'));
  }
  return out;
}

function sha256(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

const files = [];
const add = (relative, required) => {
  const full = path.join(root, relative);
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) return;
  const data = fs.readFileSync(full);
  files.push({ path: relative, bytes: data.byteLength, sha256: sha256(data), required: Boolean(required) });
};

const core = [
  ['index.html', true],
  ['app.js', true],
  ['storage.js', true],
  ['desktop.js', true],
  ['desktop.css', true],
  ['styles.css', true],
  ['assets/humminglogo.png', true],
  ['assets/humming.png', true]
];
for (const [relative, required] of core) add(relative, required);

const appFolders = ['Files', 'Editor', 'Calculator', 'Console', 'Settings', 'Games', 'About', 'Studio', 'AppWriter', 'x86Terminal'];
for (const folder of appFolders) {
  for (const relative of walk(path.join(root, 'assets/apps', folder))) {
    const name = relative.split('/').pop() || '';
    const required = /^index\.html$/.test(name) || (/\/img\/icon\.(png|svg)$/.test(relative));
    add(relative, required);
  }
}

add('assets/apps/HummingWeb/index.html', true);
add('assets/apps/HummingWeb/img/icon.png', true);
add('assets/apps/HummingWeb/img/icon-humming.png', false);
add('assets/apps/HummingWeb/img/crash-icon.png', false);
add('assets/apps/HummingWeb/img/crash-icon-humming.png', false);
add('assets/apps/HummingWeb/img/nofavicon.png', false);
add('assets/apps/HummingWeb/img/loading.png', false);
add('assets/apps/HummingWeb/engine/hummingos.html', true);
add('assets/apps/HummingWeb/engine/style.css', true);
add('assets/apps/HummingWeb/engine/app-runtime-v14.js', true);

add('assets/platform/react.js', false);

files.sort((a, b) => a.path.localeCompare(b.path));

const digest = crypto.createHash('sha256');
for (const file of files) digest.update(`${file.path}:${file.sha256}:${file.bytes}\n`);
const version = 'hummingos-' + digest.digest('hex').slice(0, 12);

const manifest = {
  version,
  generatedAt: new Date().toISOString(),
  files
};
const target = path.join(root, 'assets/boot-manifest.json');
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, JSON.stringify(manifest, null, 2) + '\n');
const total = files.reduce((sum, file) => sum + file.bytes, 0);
console.log(`[manifest] assets/boot-manifest.json · ${files.length} entries · ${(total / 1048576).toFixed(1)} MB · version ${version}`);
