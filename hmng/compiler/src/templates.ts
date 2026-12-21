import fs from 'node:fs';
import path from 'node:path';
import { compilerDir } from './adapters/bundler';

export const TEMPLATE_NAMES = ['html', 'react', 'svelte', 'webcomponents', 'typescript', 'wasm', 'wasmgc', 'hmng'] as const;
export type TemplateName = (typeof TEMPLATE_NAMES)[number];

export function templatesRoot(): string {
  const candidates = [path.resolve(compilerDir(), '../../../app-templates'), path.resolve(process.cwd(), 'app-templates')];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) return candidate;
  }
  throw new Error(`The app-templates directory was not found. Looked in: ${candidates.join(', ')}`);
}

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'app';
}

function copyDirectory(source: string, target: string): void {
  fs.mkdirSync(target, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    if (entry.name === '.DS_Store' || entry.name === 'node_modules') continue;
    const from = path.join(source, entry.name);
    const to = path.join(target, entry.name);
    if (entry.isDirectory()) copyDirectory(from, to);
    else if (entry.isFile()) fs.copyFileSync(from, to);
  }
}

export interface CreateProjectOptions {
  name: string;
  template: string;
  dir?: string;
}

export interface CreateProjectResult {
  dir: string;
  id: string;
  template: TemplateName;
  files: string[];
}

function listFiles(dir: string, prefix = ''): string[] {
  const result: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    if (entry.isDirectory()) result.push(...listFiles(path.join(dir, entry.name), `${prefix}${entry.name}/`));
    else result.push(`${prefix}${entry.name}`);
  }
  return result;
}

export function createProject(options: CreateProjectOptions): CreateProjectResult {
  const template = String(options.template || 'html').toLowerCase() as TemplateName;
  if (!TEMPLATE_NAMES.includes(template)) {
    throw new Error(`Unknown template "${options.template}". Available templates: ${TEMPLATE_NAMES.join(', ')}`);
  }
  const name = String(options.name || '').trim();
  if (!name) throw new Error('A project name is required.');
  const slug = slugify(name);
  const targetDir = path.resolve(options.dir || slug);
  if (fs.existsSync(targetDir) && fs.readdirSync(targetDir).length > 0) {
    throw new Error(`The target directory is not empty: ${targetDir}`);
  }
  const sourceDir = path.join(templatesRoot(), template);
  if (!fs.existsSync(sourceDir)) throw new Error(`Template "${template}" is missing from ${sourceDir}.`);
  copyDirectory(sourceDir, targetDir);

  const id = `com.hummingos.${slug}`;
  const configPath = path.join(targetDir, 'hmng.config.json');
  if (fs.existsSync(configPath)) {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    config.id = id;
    config.name = name;
    config.version = '1.0.0';
    fs.writeFileSync(configPath, `${JSON.stringify(config, null, 2)}\n`);
  }
  const packagePath = path.join(targetDir, 'package.json');
  if (fs.existsSync(packagePath)) {
    const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
    packageJson.name = slug;
    packageJson.version = '1.0.0';
    fs.writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);
  }
  const indexPath = path.join(targetDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    const html = fs.readFileSync(indexPath, 'utf8').replace(/<title>[^<]*<\/title>/i, `<title>${name.replace(/[<>&]/g, '')}</title>`);
    fs.writeFileSync(indexPath, html);
  }
  return { dir: targetDir, id, template, files: listFiles(targetDir) };
}
