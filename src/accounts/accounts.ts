import type { StorageLike } from '../applications/registry/types';

export interface AccountRecord {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  avatar?: string;
  passwordHash?: string;
  passwordSalt?: string;
  passwordHint?: string;
}

const ACCOUNT_STORE = 'accounts';

function makeAccountId(): string {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi?.randomUUID) return 'acc-' + cryptoApi.randomUUID();
  return 'acc-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

function cleanName(name: string): string {
  return String(name || '').replace(/\s+/g, ' ').trim().slice(0, 40);
}

function cleanHint(hint: unknown): string | undefined {
  const value = String(hint || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  return value || undefined;
}

function makeSalt(): string {
  const bytes = new Uint8Array(16);
  try {
    globalThis.crypto?.getRandomValues?.(bytes);
  } catch {}
  for (let index = 0; index < bytes.length; index += 1) {
    if (!bytes[index]) bytes[index] = Math.floor(Math.random() * 256);
  }
  return Array.from(bytes).map(byte => byte.toString(16).padStart(2, '0')).join('');
}

function hashPassword(password: string, salt: string): string {
  const input = salt + ':' + password;
  let first = 0xdeadbeef ^ input.length;
  let second = 0x41c6ce57 ^ input.length;
  for (let index = 0; index < input.length; index += 1) {
    const code = input.charCodeAt(index);
    first = Math.imul(first ^ code, 2654435761);
    second = Math.imul(second ^ code, 1597334677);
  }
  first = Math.imul(first ^ (first >>> 16), 2246822507) ^ Math.imul(second ^ (second >>> 13), 3266489909);
  second = Math.imul(second ^ (second >>> 16), 2246822507) ^ Math.imul(first ^ (first >>> 13), 3266489909);
  return (second >>> 0).toString(16).padStart(8, '0') + (first >>> 0).toString(16).padStart(8, '0');
}

function normalizeAccount(row: unknown): AccountRecord | null {
  if (!row || typeof row !== 'object') return null;
  const value = row as Partial<AccountRecord>;
  const name = cleanName(String(value.name || ''));
  if (!name || typeof value.id !== 'string' || !value.id) return null;
  const passwordHash = typeof value.passwordHash === 'string' && value.passwordHash ? value.passwordHash : undefined;
  const passwordSalt = typeof value.passwordSalt === 'string' && value.passwordSalt ? value.passwordSalt : undefined;
  return {
    id: value.id,
    name,
    createdAt: Number(value.createdAt) || Date.now(),
    updatedAt: Number(value.updatedAt) || Number(value.createdAt) || Date.now(),
    avatar: typeof value.avatar === 'string' && /^data:image\//i.test(value.avatar) ? value.avatar : undefined,
    passwordHash: passwordHash && passwordSalt ? passwordHash : undefined,
    passwordSalt: passwordHash && passwordSalt ? passwordSalt : undefined,
    passwordHint: cleanHint(value.passwordHint)
  };
}

export class AccountService {
  private storage: StorageLike | null;
  private accounts: AccountRecord[] = [];

  constructor(storage: StorageLike | null) {
    this.storage = storage;
  }

  async load(): Promise<AccountRecord[]> {
    this.accounts = [];
    if (this.storage?.storeGetAll) {
      try {
        const rows = await this.storage.storeGetAll(ACCOUNT_STORE);
        this.accounts = rows.map(normalizeAccount).filter((item): item is AccountRecord => Boolean(item));
      } catch (error) {
        console.warn('[HummingOS] Accounts could not be read', error);
      }
    }
    return this.list();
  }

  list(): AccountRecord[] {
    return this.accounts.slice().sort((a, b) => a.createdAt - b.createdAt);
  }

  get(id: string | null | undefined): AccountRecord | null {
    if (!id) return null;
    return this.accounts.find(account => account.id === id) || null;
  }

  findByName(name: string): AccountRecord | null {
    const term = cleanName(name).toLowerCase();
    if (!term) return null;
    return this.accounts.find(account => account.name.toLowerCase() === term) || null;
  }

  hasPassword(account: AccountRecord | null | undefined): boolean {
    return Boolean(account?.passwordHash && account?.passwordSalt);
  }

  verifyPassword(account: AccountRecord | null | undefined, password: string): boolean {
    if (!account?.passwordHash || !account.passwordSalt) return false;
    return hashPassword(String(password || ''), account.passwordSalt) === account.passwordHash;
  }

  private async persist(record: AccountRecord): Promise<AccountRecord> {
    if (!this.storage?.storePut) throw new Error('Account storage is not available.');
    await this.storage.storePut(ACCOUNT_STORE, record);
    const index = this.accounts.findIndex(account => account.id === record.id);
    if (index >= 0) this.accounts[index] = record;
    else this.accounts.push(record);
    return record;
  }

  async create(name: string): Promise<AccountRecord> {
    const clean = cleanName(name);
    if (!clean) throw new Error('Enter a user name first.');
    const existing = this.findByName(clean);
    if (existing) return existing;
    const now = Date.now();
    return this.persist({ id: makeAccountId(), name: clean, createdAt: now, updatedAt: now });
  }

  async ensure(name: string): Promise<AccountRecord> {
    const clean = cleanName(name);
    if (!clean) throw new Error('Enter a user name first.');
    return this.findByName(clean) || this.create(clean);
  }

  async rename(id: string, name: string): Promise<AccountRecord> {
    const record = this.get(id);
    const clean = cleanName(name);
    if (!record) throw new Error('Account was not found.');
    if (!clean) throw new Error('Enter a user name first.');
    return this.persist({ ...record, name: clean, updatedAt: Date.now() });
  }

  async setPassword(id: string, password: string, hint = ''): Promise<AccountRecord> {
    const record = this.get(id);
    if (!record) throw new Error('Account was not found.');
    const salt = makeSalt();
    return this.persist({
      ...record,
      passwordSalt: salt,
      passwordHash: hashPassword(String(password || ''), salt),
      passwordHint: cleanHint(hint),
      updatedAt: Date.now()
    });
  }

  async setAvatar(id: string, avatarDataUrl: string): Promise<AccountRecord> {
    const record = this.get(id);
    if (!record) throw new Error('Account was not found.');
    const avatar = /^data:image\//i.test(avatarDataUrl) ? avatarDataUrl : undefined;
    return this.persist({ ...record, avatar, updatedAt: Date.now() });
  }

  async clearAvatar(id: string): Promise<AccountRecord> {
    const record = this.get(id);
    if (!record) throw new Error('Account was not found.');
    return this.persist({ ...record, avatar: undefined, updatedAt: Date.now() });
  }

  async remove(id: string): Promise<void> {
    if (this.storage?.storeDelete) await this.storage.storeDelete(ACCOUNT_STORE, id);
    this.accounts = this.accounts.filter(account => account.id !== id);
  }
}
