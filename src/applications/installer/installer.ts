import { parseHmng, type ValidatedHmng } from '../hmng/archive';
import { HmngError } from '../hmng/errors';
import type { HmngManifest, Permission } from '../hmng/manifest';
import { bytesToBase64 } from '../hmng/util';
import { mediaTypeForPath } from '../hmng/manifest';
import { BUILTIN_IDS } from '../registry/builtin';
import type { AppRegistry } from '../registry/registry';
import { APP_CATEGORIES, type AppCategory, type AppRecord, type StorageLike } from '../registry/types';

const LEGACY_CUSTOM_APPS_KEY = 'hummingos.custom-apps.v1';
const MIGRATION_FLAG = 'legacyCustomAppsMigratedV1';
const ICON_MAX_BYTES = 512 * 1024;
const HTML_MAX_BYTES = 4 * 1024 * 1024;
const MAX_HTML_FILES = 64;

export interface HmngInspection {
  manifest: HmngManifest;
  declaredPermissions: Permission[];
  icon: string;
  size: number;
  signed: boolean;
  signatureValid: boolean | null;
  publisher?: string;
  warnings: string[];
  existing: AppRecord | null;
  updateAddsPermissions: Permission[];
}

function categoryOf(value: unknown): AppCategory {
  return APP_CATEGORIES.includes(value as AppCategory) ? (value as AppCategory) : 'Utilities';
}

function dataUrlFromFile(path: string, files: Record<string, Uint8Array>): string {
  const data = files[path];
  if (!data || data.byteLength > ICON_MAX_BYTES) return '';
  const mime = mediaTypeForPath(path);
  if (!/^image\//i.test(mime)) return '';
  return `data:${mime};base64,${bytesToBase64(data)}`;
}

function validHtmlFiles(files: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  let total = 0;
  let count = 0;
  for (const [rawName, content] of Object.entries(files || {})) {
    if (typeof content !== 'string') continue;
    const name = String(rawName).replace(/\\/g, '/').replace(/^\.?\//, '');
    if (!name || name.includes('..') || name.startsWith('/') || /\0/.test(name)) continue;
    if (!/\.(html?|css|js|mjs|json|txt|md|svg|png|jpe?g|webp|gif|ico|wasm)$/i.test(name)) continue;
    if (/\.(png|jpe?g|webp|gif|ico|wasm)$/i.test(name) && /^data:/i.test(content)) {
      total += Math.floor(content.length * 0.75);
    } else {
      total += content.length;
    }
    if (++count > MAX_HTML_FILES) throw new Error('The app has too many files (maximum ' + MAX_HTML_FILES + ').');
    if (total > HTML_MAX_BYTES) throw new Error('The app files are larger than 4 MB. Use an HMNG package for larger apps.');
    out[name] = content;
  }
  return out;
}

export class AppInstaller {
  private registry: AppRegistry;
  private storage: StorageLike | null;

  constructor(registry: AppRegistry, storage: StorageLike | null) {
    this.registry = registry;
    this.storage = storage;
  }

  async inspectHmng(bytes: Uint8Array): Promise<HmngInspection> {
    const pkg = await parseHmng(bytes);
    const manifest = pkg.manifest;
    const existing = this.registry.find(manifest.id) || null;
    const previouslyGranted = new Set(existing?.source === 'installed' ? existing.grantedPermissions || [] : []);
    const updateAddsPermissions = existing ? manifest.permissions.filter(permission => !previouslyGranted.has(permission)) : [];
    return {
      manifest,
      declaredPermissions: manifest.permissions,
      icon: manifest.icon ? dataUrlFromFile(manifest.icon, pkg.files) : '',
      size: bytes.byteLength,
      signed: pkg.signed,
      signatureValid: pkg.signatureValid,
      publisher: pkg.publisher,
      warnings: pkg.warnings,
      existing,
      updateAddsPermissions
    };
  }

  private recordFromManifest(manifest: HmngManifest, icon: string, size: number, granted: Permission[], existing: AppRecord | null, signed: boolean, publisher?: string): AppRecord {
    return {
      id: manifest.id,
      name: manifest.name,
      description: manifest.description || 'Installed HMNG application',
      icon: icon || '',
      mark: (manifest.name.trim().charAt(0) || 'A').toUpperCase(),
      category: categoryOf(manifest.category),
      runtime: 'hmng',
      entry: manifest.entry.html || manifest.entry.module || manifest.entry.worker || '',
      window: {
        width: manifest.window?.width || 900,
        height: manifest.window?.height || 620,
        minWidth: manifest.window?.minWidth,
        minHeight: manifest.window?.minHeight,
        resizable: manifest.window?.resizable !== false
      },
      version: manifest.version,
      permissions: manifest.permissions.slice(),
      grantedPermissions: manifest.permissions.filter(permission => granted.includes(permission)),
      source: 'installed',
      favorite: existing?.favorite ?? false,
      packageSize: size,
      installedAt: existing?.installedAt || Date.now(),
      updatedAt: Date.now(),
      publisher,
      signed,
      manifest,
      status: 'installed'
    };
  }

  async installHmng(bytes: Uint8Array, options: { permissions?: Permission[]; fileName?: string } = {}): Promise<AppRecord> {
    if (!(bytes instanceof Uint8Array)) throw new HmngError('HMNG_BAD_REQUEST', 'The package data is missing.');
    if (!this.storage) throw new HmngError('HMNG_INSTALL_FAILED', 'Application storage is not available.');
    const pkg: ValidatedHmng = await parseHmng(bytes);
    const manifest = pkg.manifest;
    if (BUILTIN_IDS.has(manifest.id)) throw new HmngError('HMNG_BUILTIN_ID', 'The application id "' + manifest.id + '" belongs to a built-in HummingOS application.');
    const existing = this.registry.find(manifest.id) || null;
    if (existing && existing.source === 'builtin') throw new HmngError('HMNG_BUILTIN_ID', 'The application id "' + manifest.id + '" belongs to a built-in HummingOS application.');
    const declared = manifest.permissions;
    const approved = options.permissions ? declared.filter(permission => options.permissions!.includes(permission)) : existing?.grantedPermissions ? declared.filter(permission => existing.grantedPermissions!.includes(permission)) : declared;
    const icon = manifest.icon ? dataUrlFromFile(manifest.icon, pkg.files) : '';
    const record = this.recordFromManifest(manifest, icon, bytes.byteLength, approved, existing, pkg.signed && pkg.signatureValid === true, pkg.publisher);
    const staged: AppRecord = { ...record, status: 'installing' };
    if (!existing) await this.registry.saveInstalled(staged);
    try {
      await this.storage.appWritePackage(manifest.id, bytes);
    } catch (error) {
      if (!existing) await this.registry.removeInstalled(manifest.id);
      throw new HmngError('HMNG_INSTALL_FAILED', 'The application package could not be saved: ' + (error instanceof Error ? error.message : String(error)));
    }
    await this.registry.saveInstalled(record);
    if (existing) await this.storage.setSystemMetadata?.('appUpdated:' + manifest.id, Date.now());
    return record;
  }

  async installHtml(input: { id?: string; name: string; description?: string; category?: string; icon?: string; files?: Record<string, string>; html?: string; entry?: string }, options: { source?: 'custom' | 'installed' } = {}): Promise<AppRecord> {
    const name = String(input.name || '').trim().slice(0, 60);
    if (!name) throw new Error('Enter an app name first.');
    const files = validHtmlFiles(input.files || {});
    if (input.html && !files['index.html']) files['index.html'] = input.html;
    const entry = input.entry && files[input.entry] ? input.entry : files['index.html'] ? 'index.html' : Object.keys(files).find(file => /\.html?$/i.test(file));
    if (!entry || !files[entry]) throw new Error('An HTML application needs an index.html file.');
    const existing = input.id ? this.registry.find(input.id) : null;
    const taken = new Set(this.registry.getAll().map(app => app.id));
    const base = input.id && /^(custom-[a-z0-9-]+|[a-z0-9][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+)$/i.test(input.id)
      ? input.id
      : 'custom-' + (name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'app');
    let id = base;
    let suffix = 2;
    while (!existing && taken.has(id)) id = base + '-' + suffix++;
    const icon = typeof input.icon === 'string' && /^data:image\//i.test(input.icon) && input.icon.length < ICON_MAX_BYTES ? input.icon : existing?.icon || '';
    const record: AppRecord = {
      id,
      name,
      description: String(input.description || '').trim().slice(0, 160) || 'HTML application',
      icon,
      mark: name.charAt(0).toUpperCase() || 'A',
      category: categoryOf(input.category),
      runtime: 'html',
      entry: 'app/' + entry,
      window: { width: 860, height: 600, minWidth: 320, minHeight: 240, resizable: true },
      version: existing?.version || '1.0.0',
      permissions: [],
      grantedPermissions: [],
      source: options.source === 'installed' ? 'installed' : 'custom',
      favorite: existing?.favorite ?? false,
      files,
      installedAt: existing?.installedAt || Date.now(),
      updatedAt: Date.now(),
      status: 'installed'
    };
    await this.registry.saveInstalled(record);
    return record;
  }

  async updatePermissions(id: string, permissions: Permission[]): Promise<AppRecord> {
    const existing = this.registry.find(id);
    if (!existing || existing.source === 'builtin') throw new Error('Only installed applications have permissions.');
    const granted = existing.permissions.filter(permission => permissions.includes(permission));
    const record = { ...existing, grantedPermissions: granted, updatedAt: Date.now() };
    await this.registry.saveInstalled(record);
    return record;
  }

  async uninstall(id: string): Promise<void> {
    const existing = this.registry.find(id);
    if (!existing) throw new Error('Application was not found.');
    if (existing.source === 'builtin') throw new Error('Built-in applications cannot be removed.');
    await this.registry.removeInstalled(id);
    await this.storage?.appRemoveAll(id);
  }

  async recoverIncomplete(): Promise<number> {
    let recovered = 0;
    const incomplete = await this.registry.listIncomplete();
    for (const record of incomplete) {
      try {
        const blob = await this.storage?.appReadPackage(record.id);
        if (blob) {
          const bytes = new Uint8Array(await blob.arrayBuffer());
          const pkg = await parseHmng(bytes);
          const granted = (record.grantedPermissions || []).filter(permission => pkg.manifest.permissions.includes(permission));
          const fixed = this.recordFromManifest(pkg.manifest, record.icon || '', bytes.byteLength, granted, record, pkg.signed && pkg.signatureValid === true, pkg.publisher);
          await this.registry.saveInstalled(fixed);
          recovered += 1;
          continue;
        }
      } catch {}
      await this.registry.removeInstalled(record.id);
      await this.storage?.appRemoveAll(record.id);
    }
    return recovered;
  }

  async migrateLegacyCustomApps(): Promise<number> {
    if (!this.storage?.storePut) return 0;
    const done = await this.storage.getSystemMetadata?.(MIGRATION_FLAG, false);
    if (done === true) return 0;
    let added = 0;
    try {
      const raw = localStorage.getItem(LEGACY_CUSTOM_APPS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      if (Array.isArray(list)) {
        for (const item of list) {
          if (!item || typeof item.id !== 'string' || !/^custom-[a-z0-9-]+$/i.test(item.id) || typeof item.name !== 'string') continue;
          if (this.registry.find(item.id)) continue;
          const files: Record<string, string> = {};
          for (const [fileName, content] of Object.entries(item.files || {})) {
            if (typeof content === 'string') files[String(fileName).replace(/\\/g, '/').replace(/^\.?\//, '')] = content;
          }
          if (!files['index.html']?.trim()) continue;
          try {
            await this.installHtml({ id: item.id, name: item.name, description: item.desc, category: item.category, icon: item.icon, files }, { source: 'custom' });
            added += 1;
          } catch (error) {
            console.warn('[HummingOS] Could not migrate custom app', item.id, error);
          }
        }
      }
    } catch (error) {
      console.warn('[HummingOS] Legacy custom app migration failed', error);
    }
    await this.storage.setSystemMetadata?.(MIGRATION_FLAG, true);
    return added;
  }
}
