import fs from 'node:fs';
import path from 'node:path';

export interface ProjectEntryConfig {
  html?: string;
  module?: string;
  worker?: string;
  variant?: Record<string, { html?: string; module?: string; worker?: string }>;
}

export interface HmngConfig {
  id: string;
  name: string;
  version: string;
  description?: string;
  author?: string;
  license?: string;
  homepage?: string;
  category?: string;
  icon?: string;
  entry: ProjectEntryConfig;
  window?: { width?: number; height?: number; minWidth?: number; minHeight?: number; resizable?: boolean };
  permissions: string[];
  network?: { allowedHosts?: string[] };
  capabilities?: { wasm?: { gc?: boolean; simd?: boolean; threads?: boolean; exceptions?: boolean; componentModel?: boolean } };
  compatibility?: { minRuntime?: string };
  requiredRuntimes?: string[];
  runtimes?: string[];
  adapters: Record<string, Record<string, unknown>>;
  build?: { out?: string; minify?: boolean };
  imports?: Record<string, string>;
}

export const CONFIG_FILENAMES = ['hmng.config.json', 'hmng.config'];

function normalizeEntryPath(value: unknown, label: string): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value !== 'string' || !value.trim()) throw new Error(`hmng.config.json: entry.${label} must be a non-empty string.`);
  return value.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\//, '');
}

export function normalizeEntry(raw: unknown): ProjectEntryConfig {
  if (!raw || typeof raw !== 'object') throw new Error('hmng.config.json: "entry" must be an object such as { "html": "index.html" }.');
  const source = raw as Record<string, unknown>;
  const entry: ProjectEntryConfig = {
    html: normalizeEntryPath(source.html, 'html'),
    module: normalizeEntryPath(source.module, 'module'),
    worker: normalizeEntryPath(source.worker, 'worker')
  };
  if (source.variant && typeof source.variant === 'object') {
    const variant: Record<string, { html?: string; module?: string; worker?: string }> = {};
    for (const [name, value] of Object.entries(source.variant as Record<string, unknown>)) {
      if (!value || typeof value !== 'object') throw new Error(`hmng.config.json: entry.variant.${name} must be an object.`);
      const item = value as Record<string, unknown>;
      variant[name] = {
        html: normalizeEntryPath(item.html, `variant.${name}.html`),
        module: normalizeEntryPath(item.module, `variant.${name}.module`),
        worker: normalizeEntryPath(item.worker, `variant.${name}.worker`)
      };
    }
    entry.variant = variant;
  }
  const hasMain = Boolean(entry.html || entry.module || entry.worker);
  const hasVariant = Boolean(entry.variant && Object.keys(entry.variant).length);
  if (!hasMain && !hasVariant) throw new Error('hmng.config.json: "entry" must define html, module, worker or variant.');
  for (const key of ['html', 'module', 'worker'] as const) if (entry[key] === undefined) delete entry[key];
  return entry;
}

export function findConfigPath(root: string): string | null {
  for (const name of CONFIG_FILENAMES) {
    const candidate = path.join(root, name);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return null;
}

export function loadConfig(root: string): HmngConfig {
  const configPath = findConfigPath(root);
  if (!configPath) throw new Error(`No hmng.config.json was found in ${root}. Run "hmngc create" to start a project or add a configuration file.`);
  let raw: unknown;
  try {
    raw = JSON.parse(fs.readFileSync(configPath, 'utf8'));
  } catch (error) {
    throw new Error(`${path.basename(configPath)} is not valid JSON: ${error instanceof Error ? error.message : String(error)}`);
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw new Error(`${path.basename(configPath)} must contain a JSON object.`);
  const source = raw as Record<string, unknown>;
  if (typeof source.id !== 'string' || !source.id.trim()) throw new Error('hmng.config.json: "id" is required (for example "com.example.myapp").');
  if (typeof source.name !== 'string' || !source.name.trim()) throw new Error('hmng.config.json: "name" is required.');
  if (typeof source.version !== 'string' || !source.version.trim()) throw new Error('hmng.config.json: "version" is required.');
  const entry = source.entry ? normalizeEntry(source.entry) : fs.existsSync(path.join(root, 'index.html')) ? { html: 'index.html' } : null;
  if (!entry) throw new Error('hmng.config.json: "entry" is required when index.html is not present.');
  const permissions = Array.isArray(source.permissions) ? source.permissions.filter((item): item is string => typeof item === 'string') : [];
  const adapters = source.adapters && typeof source.adapters === 'object' ? (source.adapters as Record<string, Record<string, unknown>>) : {};
  const config: HmngConfig = {
    id: source.id.trim(),
    name: source.name.trim(),
    version: source.version.trim(),
    description: typeof source.description === 'string' ? source.description : undefined,
    author: typeof source.author === 'string' ? source.author : undefined,
    license: typeof source.license === 'string' ? source.license : undefined,
    homepage: typeof source.homepage === 'string' ? source.homepage : undefined,
    category: typeof source.category === 'string' ? source.category : undefined,
    icon: typeof source.icon === 'string' ? source.icon.replace(/\\/g, '/').replace(/^\.\//, '') : undefined,
    entry,
    window: source.window as HmngConfig['window'],
    permissions,
    network: source.network as HmngConfig['network'],
    capabilities: source.capabilities as HmngConfig['capabilities'],
    compatibility: source.compatibility as HmngConfig['compatibility'],
    requiredRuntimes: Array.isArray(source.requiredRuntimes) ? (source.requiredRuntimes as string[]) : undefined,
    runtimes: Array.isArray(source.runtimes) ? (source.runtimes as string[]) : undefined,
    adapters,
    build: source.build as HmngConfig['build'],
    imports: source.imports as Record<string, string> | undefined
  };
  return config;
}

export interface PackageJsonInfo {
  name?: string;
  version?: string;
  dependencies?: Record<string, string>;
}

export function loadPackageJson(root: string): PackageJsonInfo | null {
  const file = path.join(root, 'package.json');
  if (!fs.existsSync(file)) return null;
  try {
    const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
    return { name: typeof raw.name === 'string' ? raw.name : undefined, version: typeof raw.version === 'string' ? raw.version : undefined, dependencies: raw.dependencies && typeof raw.dependencies === 'object' ? raw.dependencies : undefined };
  } catch {
    return null;
  }
}
