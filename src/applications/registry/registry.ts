import { BUILTIN_APPS, BUILTIN_IDS } from './builtin';
import type { AppRecord, StorageLike } from './types';

const APP_STORE = 'apps';

function isAppRecord(value: unknown): value is AppRecord {
  if (!value || typeof value !== 'object') return false;
  const record = value as Partial<AppRecord>;
  return typeof record.id === 'string' && typeof record.name === 'string' && (record.runtime === 'html' || record.runtime === 'hmng');
}

export class AppRegistry {
  private storage: StorageLike | null;
  private installed: AppRecord[] = [];

  constructor(storage: StorageLike | null) {
    this.storage = storage;
  }

  async load(): Promise<AppRecord[]> {
    this.installed = [];
    if (this.storage?.storeGetAll) {
      try {
        const rows = await this.storage.storeGetAll(APP_STORE);
        this.installed = rows.filter(isAppRecord).filter(app => app.status !== 'installing').sort((a, b) => a.name.localeCompare(b.name));
      } catch (error) {
        console.warn('[HummingOS] Installed application registry could not be read', error);
      }
    }
    return this.installed;
  }

  getInstalled(): AppRecord[] {
    return this.installed.slice();
  }

  getAll(): AppRecord[] {
    return [...BUILTIN_APPS, ...this.installed.filter(app => !BUILTIN_IDS.has(app.id))];
  }

  find(id: string): AppRecord | undefined {
    return this.getAll().find(app => app.id === id);
  }

  async saveInstalled(record: AppRecord): Promise<void> {
    if (!this.storage?.storePut) throw new Error('Application storage is not available.');
    await this.storage.storePut(APP_STORE, record);
    const index = this.installed.findIndex(app => app.id === record.id);
    if (index >= 0) this.installed[index] = record;
    else this.installed.push(record);
    this.installed.sort((a, b) => a.name.localeCompare(b.name));
  }

  async removeInstalled(id: string): Promise<void> {
    if (this.storage?.storeDelete) await this.storage.storeDelete(APP_STORE, id);
    this.installed = this.installed.filter(app => app.id !== id);
  }

  async listIncomplete(): Promise<AppRecord[]> {
    if (!this.storage?.storeGetAll) return [];
    try {
      const rows = await this.storage.storeGetAll(APP_STORE);
      return rows.filter(isAppRecord).filter(app => app.status === 'installing');
    } catch {
      return [];
    }
  }
}
