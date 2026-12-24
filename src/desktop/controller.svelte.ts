import { AccountService, type AccountRecord } from '../accounts/accounts';
import { processAvatarFile } from '../accounts/avatars';
import { parseHmng } from '../applications/hmng/archive';
import type { HmngManifest, Permission } from '../applications/hmng/manifest';
import { AppInstaller, type HmngInspection } from '../applications/installer/installer';
import { BUILTIN_APPS, DESKTOP_ICON_APPS, PINNED_APPS } from '../applications/registry/builtin';
import { AppRegistry } from '../applications/registry/registry';
import type { AppCategory, AppRecord, StorageLike } from '../applications/registry/types';
import type { HostBridge, HostBridgeMessages } from '../sdk/host';
import { createAppHostBridge } from './host-bridge';
import { createSystemFolder, createSystemTextFile, deleteSystemEntry, ensureUnifiedFiles, listSystemDir, readSystemBlob, readSystemText } from './system-files';
import { APPLICATION_SOURCE_FILES } from './app-source';
import { guessFileMime } from './file-types';

export type ThemeName = 'light' | 'night' | 'graphite' | 'forest';
export type LockReason = 'startup' | 'signin' | 'lock';

export interface Prefs {
  theme: ThemeName;
  wallpaper: string;
  reduceMotion: boolean;
  browserOpenMode: 'normal' | 'about:blank' | 'blob';
  browserAutoOpenMode: boolean;
  taskbarAutoHide: boolean;
  taskbarTransparency: number;
  taskbarTransparencyCustom: boolean;
  taskbarMode: 'docked' | 'floating';
  taskbarLiquidGlass: boolean;
  taskbarShowSeconds: boolean;
  taskbarIconSize: 'small' | 'normal' | 'large';
  taskbarDragTransparent: boolean;
  islandTopBar: boolean;
  topBarTransparency: number;
  accentColor: string;
  fontScale: number;
  zoomLevel: number;
  hummingbirdIcons: boolean;
  monochromeIcons: boolean;
  appCornerRadius: number;
  popupCornerRadius: number;
  appIconRadius: number;
  appIconSize: number;
  monochromeIconTint: boolean;
  monochromeIconColor: string;
  desktopAppIds: string[];
  desktopHiddenAppIds: string[];
  pinnedAppIds: string[];
  clock24Hour: boolean;
  showDesktopIcons: boolean;
  animations: boolean;
  virtualDiskGb: number;
  userName: string;
  lockOnOpen: boolean;
  autoLockMinutes: number;
  activeAccountId: string | null;
  desktopIcons: Record<string, { x: number; y: number }> | null;
}

export interface WindowRecord {
  id: string;
  appId: string;
  title: string;
  left: number;
  top: number;
  width: number;
  height: number;
  minimized: boolean;
  maximized: boolean;
  z: number;
  restore?: { left: number; top: number; width: number; height: number };
}

export interface WorkspaceFile {
  id: string;
  name: string;
  mime?: string;
  size?: number;
  updated?: number;
  content?: string;
}

export interface DesktopVfsItem {
  id: string;
  kind: 'app' | 'file';
  name: string;
  path: string;
  source: 'terminal' | 'vfs';
  appId?: string;
  size?: number;
}

export interface DesktopFileView {
  name: string;
  path: string;
  source: 'terminal' | 'vfs';
  content: string;
}

export interface EditorFileRequest {
  id?: number;
  name: string;
  path: string;
  source: 'terminal' | 'vfs' | 'workspace';
  workspaceId?: string;
  mime?: string;
  content?: string;
}

export interface FilesOpenRequest {
  id: number;
  path?: string;
  selectName?: string;
}

export interface NotificationItem {
  id: number;
  title: string;
  body: string;
  tone: 'info' | 'success' | 'error';
}

export interface InstallPromptState {
  manifest: HmngManifest;
  inspection: HmngInspection;
  bytes: Uint8Array;
  fileName: string;
  requested: Permission[];
  selected: Permission[];
  updating: boolean;
  resolve: (result: { installed: boolean; id?: string; name?: string; error?: string }) => void;
}

export interface ConfirmPromptState {
  title: string;
  message: string;
  confirmLabel: string;
  danger: boolean;
  resolve: (value: boolean) => void;
}

export interface LockState {
  visible: boolean;
  reason: LockReason;
  ask: boolean;
  error: string;
  hint: string;
  attempts: number;
  busy: boolean;
}

export interface StartDesktopOptions {
  onExit?: () => void;
  storage?: StorageLike | null;
  initialState?: Record<string, any>;
  initialFiles?: WorkspaceFile[];
  bootLog?: Array<{ time?: string; level?: string; message?: string; detail?: string }>;
  mode?: string;
  version?: string;
}

export interface WallpaperInfo {
  id: string;
  label: string;
  file: string;
}

export const WALLPAPERS: WallpaperInfo[] = [
  { id: 'hummingbird', label: 'Hummingbird', file: 'defaulthummingbirdwallpaperwowthisnameislong.png' },
  { id: 'blue-abstract', label: 'Blue abstract', file: 'blue-abstract.png' },
  { id: 'cloudy-lake-mountains', label: 'Cloudy lake', file: 'cloudy-lake-mountains.png' },
  { id: 'droplet-on-feather', label: 'Droplet on feather', file: 'droplet-on-feather.png' },
  { id: 'flower', label: 'Flower', file: 'flower.png' },
  { id: 'foggy-forest', label: 'Foggy forest', file: 'foggy-forest.png' },
  { id: 'forest-waterfall', label: 'Forest waterfall', file: 'forest-waterfall.png' },
  { id: 'ocean-horizon', label: 'Ocean horizon', file: 'ocean-horizon.png' },
  { id: 'ocean-top', label: 'Ocean surface', file: 'ocean-top.png' },
  { id: 'sunset', label: 'Sunset', file: 'sunset.png' },
  { id: 'flurry', label: 'Flurry', file: '' }
];

export const WALLPAPER_ALIASES: Record<string, string> = {
  'blue-hour': 'blue-abstract',
  'mountain-dusk': 'cloudy-lake-mountains',
  pine: 'foggy-forest',
  plum: 'sunset',
  slate: 'ocean-horizon'
};

const ZOOM_LEVELS = [75, 80, 90, 100, 110, 125, 150];
export const THEMES: Array<{ id: ThemeName; label: string }> = [
  { id: 'light', label: 'Light' },
  { id: 'night', label: 'Dark' },
  { id: 'graphite', label: 'Graphite' },
  { id: 'forest', label: 'Forest' }
];

export const LAUNCHER_CATEGORIES: Array<{ id: string; label: string; icon: string }> = [
  { id: 'Favorites', label: 'Favorites', icon: '☆' },
  { id: 'All Applications', label: 'All Applications', icon: '▦' },
  { id: 'Development', label: 'Development', icon: '⚒' },
  { id: 'Graphics', label: 'Graphics', icon: '◉' },
  { id: 'Help', label: 'Help', icon: 'ⓘ' },
  { id: 'Internet', label: 'Internet', icon: '▣' },
  { id: 'Multimedia', label: 'Multimedia', icon: '▣' },
  { id: 'Office', label: 'Office', icon: '▤' },
  { id: 'System', label: 'System', icon: '⚙' },
  { id: 'Utilities', label: 'Utilities', icon: '▱' }
];

export const AUTO_LOCK_OPTIONS: Array<{ value: number; label: string }> = [
  { value: 0, label: 'Off — never lock automatically' },
  { value: 1, label: 'After 1 minute without activity' },
  { value: 5, label: 'After 5 minutes without activity' },
  { value: 15, label: 'After 15 minutes without activity' },
  { value: 30, label: 'After 30 minutes without activity' }
];

const BUILTIN_STYLE_FOLDERS: Record<string, string> = {
  calculator: 'Calculator',
  about: 'About',
  console: 'Console'
};

const APP_AUTHOR_STORE = 'apps';
const TERMINAL_VFS_KEY = 'hummingos.terminal.fs.v1';
const DESKTOP_DIR = '/home/hummingbird/Desktop';

function defaultPrefs(): Prefs {
  return {
    theme: 'light',
    wallpaper: 'hummingbird',
    reduceMotion: false,
    browserOpenMode: 'normal',
    browserAutoOpenMode: false,
    taskbarAutoHide: false,
    taskbarTransparency: 45,
    taskbarTransparencyCustom: false,
    taskbarMode: 'docked',
    taskbarLiquidGlass: false,
    taskbarShowSeconds: true,
    taskbarIconSize: 'normal',
    taskbarDragTransparent: true,
    islandTopBar: false,
    topBarTransparency: 45,
    accentColor: '#2f7fb8',
    fontScale: 100,
    zoomLevel: 100,
    hummingbirdIcons: false,
    monochromeIcons: false,
    monochromeIconTint: false,
    monochromeIconColor: '#2f9f62',
    appCornerRadius: 3,
    popupCornerRadius: 12,
    appIconRadius: 12,
    appIconSize: 38,
    desktopAppIds: DESKTOP_ICON_APPS.slice(),
    desktopHiddenAppIds: [],
    pinnedAppIds: PINNED_APPS.slice(),
    clock24Hour: false,
    showDesktopIcons: true,
    animations: true,
    virtualDiskGb: 10,
    userName: '',
    lockOnOpen: false,
    autoLockMinutes: 0,
    activeAccountId: null,
    desktopIcons: null
  };
}

function normalizeIdList(raw: unknown, fallback: string[]): string[] {
  if (!Array.isArray(raw)) return fallback.slice();
  const out: string[] = [];
  for (const value of raw) {
    if (typeof value === 'string' && value && !out.includes(value)) out.push(value);
  }
  return out;
}

function normalizePrefs(raw: Record<string, any> | null | undefined): Prefs {
  const base = defaultPrefs();
  if (!raw || typeof raw !== 'object') return base;
  const themes: ThemeName[] = ['light', 'night', 'graphite', 'forest'];
  const transparency = Number(raw.taskbarTransparency);
  const taskbarDefaultsRevision = Number(raw.taskbarDefaultsRevision) || 0;
  const normalizedTaskbarTransparency = Number.isFinite(transparency) ? (taskbarDefaultsRevision < 3 && (transparency === 12 || transparency === 36) ? 45 : Math.max(0, Math.min(90, Math.round(transparency)))) : base.taskbarTransparency;
  const radiusValue = Number(raw.appCornerRadius);
  const cornerRevision = Number(raw.appCornerRevision) || 0;
  const roundedRadius = Math.round(radiusValue);
  const appCornerRadius = Number.isFinite(radiusValue)
    ? (cornerRevision < 5 && (roundedRadius === 9 || (cornerRevision < 4 && [3, 5, 6].includes(roundedRadius))) ? base.appCornerRadius : Math.max(0, Math.min(24, roundedRadius)))
    : base.appCornerRadius;
  const popupRadiusValue = Number(raw.popupCornerRadius);
  const popupCornerRadius = Number.isFinite(popupRadiusValue)
    ? Math.max(0, Math.min(24, Math.round(popupRadiusValue)))
    : base.popupCornerRadius;
  const iconRadiusValue = Number(raw.appIconRadius);
  const appIconRadius = Number.isFinite(iconRadiusValue)
    ? (raw.appIconRevision !== 2 && Math.round(iconRadiusValue) === 22 ? 12 : Math.max(0, Math.min(50, Math.round(iconRadiusValue))))
    : base.appIconRadius;
  const iconSizeValue = Number(raw.appIconSize);
  const appIconSize = Number.isFinite(iconSizeValue) ? Math.max(24, Math.min(64, Math.round(iconSizeValue))) : base.appIconSize;
  return {
    theme: themes.includes(raw.theme) ? raw.theme : base.theme,
    wallpaper: typeof raw.wallpaper === 'string' && raw.wallpaper ? raw.wallpaper : base.wallpaper,
    reduceMotion: raw.reduceMotion === true,
    browserOpenMode: ['normal', 'about:blank', 'blob'].includes(raw.browserOpenMode) ? raw.browserOpenMode : 'normal',
    browserAutoOpenMode: raw.browserAutoOpenMode === true,
    taskbarAutoHide: raw.taskbarAutoHide === true,
    taskbarTransparency: normalizedTaskbarTransparency,
    taskbarTransparencyCustom: raw.taskbarTransparencyCustom === true || (raw.taskbarTransparencyCustom === undefined && normalizedTaskbarTransparency !== 45),
    taskbarMode: raw.taskbarMode === 'floating' ? 'floating' : 'docked',
    taskbarLiquidGlass: raw.taskbarLiquidGlass === true,
    taskbarShowSeconds: taskbarDefaultsRevision < 2 ? true : raw.taskbarShowSeconds === true,
    taskbarIconSize: ['small', 'normal', 'large'].includes(raw.taskbarIconSize) ? raw.taskbarIconSize : 'normal',
    taskbarDragTransparent: raw.taskbarDragTransparent !== false,
    islandTopBar: raw.islandTopBar === true,
    topBarTransparency: Number.isFinite(Number(raw.topBarTransparency)) ? Math.max(0, Math.min(90, Math.round(Number(raw.topBarTransparency)))) : base.topBarTransparency,
    accentColor: typeof raw.accentColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.accentColor) ? raw.accentColor : base.accentColor,
    fontScale: [90, 100, 110, 120].includes(Number(raw.fontScale)) ? Number(raw.fontScale) : 100,
    zoomLevel: ZOOM_LEVELS.includes(Number(raw.zoomLevel)) ? Number(raw.zoomLevel) : 100,
    hummingbirdIcons: raw.hummingbirdIcons === true,
    monochromeIcons: raw.monochromeIcons === true,
    monochromeIconTint: raw.monochromeIconTint === true,
    monochromeIconColor: typeof raw.monochromeIconColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.monochromeIconColor) ? raw.monochromeIconColor : base.monochromeIconColor,
    appCornerRadius,
    popupCornerRadius,
    appIconRadius,
    appIconSize,
    desktopAppIds: normalizeIdList(raw.desktopAppIds, DESKTOP_ICON_APPS),
    desktopHiddenAppIds: normalizeIdList(raw.desktopHiddenAppIds, []),
    pinnedAppIds: normalizeIdList(raw.pinnedAppIds, PINNED_APPS),
    clock24Hour: raw.clock24Hour === true,
    showDesktopIcons: raw.showDesktopIcons !== false,
    animations: raw.animations !== false,
    virtualDiskGb: Number.isFinite(Number(raw.virtualDiskGb)) && Number(raw.virtualDiskGb) > 0 ? Math.min(10, Math.round(Number(raw.virtualDiskGb))) : 10,
    userName: typeof raw.userName === 'string' ? raw.userName.trim().slice(0, 40) : '',
    lockOnOpen: raw.lockOnOpen === true,
    autoLockMinutes: [0, 1, 5, 15, 30].includes(Number(raw.autoLockMinutes)) ? Number(raw.autoLockMinutes) : 0,
    activeAccountId: typeof raw.activeAccountId === 'string' && raw.activeAccountId ? raw.activeAccountId : null,
    desktopIcons: raw.desktopIcons && typeof raw.desktopIcons === 'object' ? raw.desktopIcons : null
  };
}

export function wallpaperInfo(id: string): WallpaperInfo {
  return WALLPAPERS.find(item => item.id === id) || WALLPAPERS.find(item => item.id === WALLPAPER_ALIASES[id]) || WALLPAPERS[0];
}

export function wallpaperUrl(id: string): string {
  const info = wallpaperInfo(id);
  return info.file ? `./assets/wallpapers/${info.file}` : '';
}

export function wallpaperImageCss(id: string): string {
  const info = wallpaperInfo(id);
  return info.file ? `url("${wallpaperUrl(info.id)}")` : 'linear-gradient(160deg,#07101c,#020711 72%)';
}

function formatError(error: unknown): string {
  if (error && typeof error === 'object' && 'message' in error) return String((error as { message?: unknown }).message || 'Unknown error');
  return String(error);
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
}

export class DesktopController {
  storage: StorageLike | null;
  onExit: () => void;
  bootLog: Array<{ time?: string; level?: string; message?: string; detail?: string }>;
  mode: string;
  version: string;
  registry: AppRegistry;
  installer: AppInstaller;
  accountService: AccountService;
  ready = $state(false);
  prefs = $state<Prefs>(defaultPrefs());
  apps = $state<AppRecord[]>(BUILTIN_APPS.slice());
  accounts = $state<AccountRecord[]>([]);
  activeAccountId = $state<string | null>(null);
  signedIn = $state(false);
  startupLock = $state(false);
  signInRequired = $state(false);
  signInPromptOpen = $state(false);
  windows = $state<WindowRecord[]>([]);
  focusedId = $state<string | null>(null);
  files = $state<WorkspaceFile[]>([]);
  iconPositions = $state<Record<string, { x: number; y: number }>>({});
  desktopVfsItems = $state<DesktopVfsItem[]>([]);
  desktopFileView = $state<DesktopFileView | null>(null);
  editorRequest = $state<EditorFileRequest | null>(null);
  filesOpenRequest = $state<FilesOpenRequest | null>(null);
  systemFilesVersion = $state(0);
  launcherOpen = $state(false);
  launcherCategory = $state('Favorites');
  launcherQuery = $state('');
  quickOpen = $state(false);
  dateOpen = $state(false);
  contextMenu = $state<{ open: boolean; x: number; y: number; appId?: string; source?: 'desktop' | 'taskbar' | 'taskbar-options'; windowId?: string }>({ open: false, x: 0, y: 0 });
  aboutOpen = $state(false);
  lock = $state<LockState>({ visible: false, reason: 'signin', ask: false, error: '', hint: '', attempts: 0, busy: false });
  installPrompt = $state<InstallPromptState | null>(null);
  confirmPrompt = $state<ConfirmPromptState | null>(null);
  notifications = $state<NotificationItem[]>([]);
  toast = $state<{ message: string; visible: boolean; tone: 'info' | 'error' }>({ message: '', visible: false, tone: 'info' });
  clock = $state({ time: '', date: '' });

  private serial = 0;
  private topZ = 20;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private notificationSerial = 0;
  private initPromise: Promise<void>;
  private stylePromises = new Map<string, Promise<void>>();
  private sharedModules = new Map<string, Promise<string | null>>();
  private themeListeners = new Set<(theme: string) => void>();
  private messageSubscribers = new Map<string, Set<(from: string, payload: unknown) => void>>();
  private lastActivity = Date.now();
  private autoLockTimer: ReturnType<typeof setInterval> | null = null;
  private clockTimer: ReturnType<typeof setInterval> | null = null;
  private destroyed = false;
  private virtualApps = new Map<string, AppRecord>();
  private desktopRefreshSerial = 0;
  private editorRequestSerial = 0;
  private filesOpenSerial = 0;

  constructor(options: StartDesktopOptions = {}) {
    this.storage = options.storage || null;
    this.onExit = options.onExit || (() => {});
    this.bootLog = Array.isArray(options.bootLog) ? options.bootLog : [];
    this.mode = String(options.mode || 'javascript');
    this.version = String(options.version || '2.0.0');
    this.registry = new AppRegistry(this.storage);
    this.installer = new AppInstaller(this.registry, this.storage);
    this.accountService = new AccountService(this.storage);
    const initial = normalizePrefs(options.initialState?.prefs);
    this.prefs = initial;
    try { localStorage.setItem('hummingos.launchMode', initial.browserOpenMode); } catch {}
    this.activeAccountId = initial.activeAccountId;
    this.iconPositions = initial.desktopIcons ? { ...initial.desktopIcons } : {};
    this.files = Array.isArray(options.initialFiles) ? options.initialFiles.map(file => ({ ...file })) : [];
    if (initial.lockOnOpen) {
      this.lock = { visible: true, reason: 'startup', ask: false, error: '', hint: '', attempts: 0, busy: false };
      this.startupLock = true;
    }
    this.updateClock();
    this.initPromise = this.load();
  }

  private async load(): Promise<void> {
    try {
      this.accounts = await this.accountService.load();
      await this.registry.load();
      const recovered = await this.installer.recoverIncomplete();
      if (recovered > 0) console.info('[HummingOS] Recovered ' + recovered + ' interrupted application install(s).');
      await this.registry.load();
      const migrated = await this.installer.migrateLegacyCustomApps();
      if (migrated > 0) await this.registry.load();
      this.apps = this.registry.getAll();
      const legacyName = this.prefs.userName.trim();
      if (!this.activeAccountId && legacyName) {
        const account = await this.accountService.ensure(legacyName);
        this.accounts = this.accountService.list();
        this.activeAccountId = account.id;
        this.savePrefs();
      } else if (this.activeAccountId && !this.accountService.get(this.activeAccountId)) {
        const byName = legacyName ? this.accountService.findByName(legacyName) : null;
        this.activeAccountId = byName ? byName.id : null;
        if (!byName && this.prefs.userName) this.savePrefs();
      }
      if (this.activeAccount) {
        this.signedIn = true;
        this.signInRequired = false;
        if (this.lock.visible && this.lock.reason === 'startup' && !this.prefs.lockOnOpen) {
          this.lock = { ...this.lock, visible: false };
          this.startupLock = false;
        }
      }
      if (this.storage?.opfsAvailable === false) console.info('[HummingOS] OPFS is not available. Application packages use IndexedDB storage.');
      this.startAutoLock();
      await ensureUnifiedFiles(this);
      await this.ensureApplicationFilesystem();
      await this.syncDesktopShortcuts();
      await this.refreshDesktopItems();
      this.ready = true;
    } catch (error) {
      console.error('[HummingOS] Desktop initialization failed', error);
      this.ready = true;
    }
  }

  get activeAccount(): AccountRecord | null {
    return this.accounts.find(account => account.id === this.activeAccountId) || null;
  }

  get displayName(): string {
    return this.activeAccount?.name || this.prefs.userName || 'HummingOS user';
  }

  get avatar(): string {
    return this.activeAccount?.avatar || '';
  }

  get pinnedApps(): AppRecord[] {
    return this.prefs.pinnedAppIds.map(id => this.appFor(id)).filter((app): app is AppRecord => Boolean(app));
  }

  get desktopApps(): AppRecord[] {
    return this.prefs.desktopAppIds.map(id => this.appFor(id)).filter((app): app is AppRecord => Boolean(app));
  }

  get desktopIconIds(): string[] {
    return [...this.desktopApps.map(app => app.id), ...this.desktopVfsItems.map(item => item.id)];
  }

  get networkInfo(): { protocol: string; origin: string; host: string; proxy: string; secure: boolean; online: boolean; webSocket: string } {
    let origin = '';
    let protocol = 'http:';
    let host = '';
    let secure = false;
    try {
      origin = location.origin;
      protocol = location.protocol;
      host = location.host;
      secure = location.protocol === 'https:' || Boolean((navigator as any).connection?.secure);
    } catch {}
    return {
      protocol: protocol === 'https:' ? 'HTTPS' : 'HTTP',
      origin,
      host,
      proxy: 'Direct connection (no proxy)',
      secure,
      online: typeof navigator === 'undefined' ? true : navigator.onLine !== false,
      webSocket: secure ? 'wss: (available)' : 'ws: (available)'
    };
  }

  get startupSignInRequired(): boolean {
    return false;
  }

  get taskbarTransparencyEffective(): number {
    if (this.prefs.taskbarTransparencyCustom) return this.prefs.taskbarTransparency;
    if (this.prefs.taskbarMode === 'floating') return 45;
    return this.prefs.theme === 'light' ? 0 : 45;
  }

  get uiScale(): number {
    const value = Number(this.prefs.zoomLevel);
    return value >= 50 && value <= 200 ? value / 100 : 1;
  }

  get viewportWidth(): number {
    return Math.max(300, Math.round(window.innerWidth / this.uiScale));
  }

  get viewportHeight(): number {
    return Math.max(220, Math.round(window.innerHeight / this.uiScale));
  }

  continueWithoutSignIn(): void {
    this.signInPromptOpen = false;
    this.signInRequired = false;
    this.startupLock = false;
    if (this.lock.visible) this.lock = { ...this.lock, visible: false, error: '', hint: '', attempts: 0, busy: false };
    this.lastActivity = Date.now();
  }

  dismissSignIn(): void {
    this.signInRequired = false;
    this.signInPromptOpen = false;
    this.startupLock = false;
  }

  openSignInPrompt(): void {
    this.closePanels();
    this.lock = { ...this.lock, error: '', hint: '', attempts: 0, busy: false };
    this.signInPromptOpen = true;
  }

  closeSignInPrompt(): void {
    this.signInPromptOpen = false;
  }

  get focusedWindow(): WindowRecord | null {
    return this.windows.find(win => win.id === this.focusedId) || null;
  }

  appFor(id: string): AppRecord | undefined {
    return this.apps.find(app => app.id === id) || this.virtualApps.get(id);
  }

  async refreshApps(): Promise<void> {
    await this.registry.load();
    this.apps = this.registry.getAll();
    await this.ensureApplicationFilesystem();
    await this.syncDesktopShortcuts();
    await this.refreshDesktopItems();
  }

  private async ensureVirtualDirectory(path: string): Promise<void> {
    const storage = this.storage as unknown as { vfsMakeDir?: (value: string) => Promise<unknown> } | null;
    if (storage?.vfsMakeDir) {
      await storage.vfsMakeDir(path);
      return;
    }
    await createSystemFolder(this, path);
  }

  private appFilesystemDirectory(appId: string): string {
    const segment = String(appId || 'app').replace(/[^a-zA-Z0-9._-]/g, '-').replace(/^\.+/, '').slice(0, 80) || 'app';
    return '/apps/' + segment;
  }

  private async ensureApplicationFilesystem(): Promise<void> {
    const storage = this.storage as unknown as {
      vfsMakeDir?: (path: string) => Promise<unknown>;
      vfsWriteText?: (path: string, text: string) => Promise<unknown>;
      appListFiles?: (appId: string) => Promise<string[]>;
      appReadFile?: (appId: string, path: string) => Promise<Blob | null>;
    } | null;

    const ensuredDirectories = new Set<string>();
    const fileNamesByDirectory = new Map<string, Set<string>>();

    const parentOf = (path: string): string => {
      const index = path.lastIndexOf('/');
      return index <= 0 ? '/' : path.slice(0, index);
    };
    const baseName = (path: string): string => path.slice(path.lastIndexOf('/') + 1);

    const ensureDirectory = async (rawPath: string): Promise<void> => {
      const path = rawPath.replace(/\/{2,}/g, '/').replace(/\/$/, '') || '/';
      if (path === '/' || ensuredDirectories.has(path)) return;
      const parent = parentOf(path);
      await ensureDirectory(parent);
      try {
        await this.ensureVirtualDirectory(path);
      } catch (error) {
        // OPFS mkdir is idempotent. IndexedDB fallback may signal an existing folder.
        const rows = await listSystemDir(this, parent);
        if (!rows.some(row => row.kind === 'dir' && row.name === baseName(path))) throw error;
      }
      ensuredDirectories.add(path);
    };

    const writeFileIfMissing = async (rawPath: string, content: string): Promise<void> => {
      const path = rawPath.replace(/\\/g, '/');
      const parent = parentOf(path);
      const name = baseName(path);
      await ensureDirectory(parent);
      let existing = fileNamesByDirectory.get(parent);
      if (!existing) {
        const rows = await listSystemDir(this, parent);
        existing = new Set(rows.filter(row => row.kind === 'file').map(row => row.name));
        fileNamesByDirectory.set(parent, existing);
      }
      if (existing.has(name)) return; // Preserve edits made in the Files app.
      if (storage?.vfsWriteText) await storage.vfsWriteText(path, content);
      else await createSystemTextFile(this, path, content);
      existing.add(name);
    };

    await ensureDirectory('/apps');
    await writeFileIfMissing('/apps/README.md',
      'HummingOS application source\n\n' +
      'Each application has a folder under /apps containing its launcher, manifest and readable source files. ' +
      'Built-in source is mirrored from the existing repository directories; those canonical directories are not moved. ' +
      'Source files can be opened and edited in Files / Text Editor. Edits saved here update this virtual source mirror; ' +
      'they do not hot-patch the already-built desktop bundle. Rebuild the HummingOS source to activate code changes.\n');

    const sourceAppByFile: Record<string, string> = {
      'BrowserApp.svelte': 'browser',
      'FilesApp.svelte': 'files',
      'TextEditorApp.svelte': 'editor',
      'CalculatorApp.svelte': 'calculator',
      'GamesApp.svelte': 'games',
      'SettingsApp.svelte': 'settings',
      'StudioApp.svelte': 'appstudio'
    };

    const sourceTargets: Array<{ appId: string; relative: string; content: string }> = [];
    for (const source of APPLICATION_SOURCE_FILES) {
      const repositoryPath = String(source.path || '').replace(/\\/g, '/');
      if (typeof source.content !== 'string' || source.content.length > 1024 * 1024) continue;

      if (repositoryPath.startsWith('src/desktop/apps/console/')) {
        sourceTargets.push({
          appId: 'console',
          relative: repositoryPath.slice('src/desktop/apps/'.length),
          content: source.content
        });
      } else if (repositoryPath.startsWith('src/desktop/apps/')) {
        const relative = repositoryPath.slice('src/desktop/apps/'.length);
        const appId = sourceAppByFile[baseName(relative)];
        if (appId) sourceTargets.push({ appId, relative, content: source.content });
        else sourceTargets.push({ appId: '_system', relative: 'desktop/apps/' + relative, content: source.content });
      } else if (repositoryPath.startsWith('src/desktop/')) {
        sourceTargets.push({ appId: '_system', relative: 'desktop/' + repositoryPath.slice('src/desktop/'.length), content: source.content });
      } else if (repositoryPath.startsWith('src/app-studio/')) {
        sourceTargets.push({ appId: 'appstudio', relative: 'app-studio/' + repositoryPath.slice('src/app-studio/'.length), content: source.content });
      } else if (repositoryPath.startsWith('src/applications/')) {
        sourceTargets.push({ appId: '_system', relative: 'applications/' + repositoryPath.slice('src/applications/'.length), content: source.content });
      } else if (repositoryPath.startsWith('src/sdk/')) {
        sourceTargets.push({ appId: '_system', relative: 'sdk/' + repositoryPath.slice('src/sdk/'.length), content: source.content });
      } else if (repositoryPath.startsWith('src/accounts/')) {
        sourceTargets.push({ appId: '_system', relative: 'accounts/' + repositoryPath.slice('src/accounts/'.length), content: source.content });
      } else if (repositoryPath.startsWith('src/')) {
        sourceTargets.push({ appId: '_system', relative: repositoryPath.slice('src/'.length), content: source.content });
      } else {
        sourceTargets.push({ appId: '_system', relative: 'repo/' + repositoryPath, content: source.content });
      }
    }

    const systemSourceCount = sourceTargets.filter(source => source.appId === '_system').length;
    await ensureDirectory('/apps/_system');
    await writeFileIfMissing('/apps/_system/manifest.json', JSON.stringify({
      id: '_system',
      name: 'HummingOS System Source',
      description: 'Shared desktop components, application registry, runtimes and SDK source',
      sourceDirectory: '/apps/_system/source',
      sourceFiles: systemSourceCount
    }, null, 2) + '\n');
    await writeFileIfMissing('/apps/_system/README.md',
      'HummingOS shared source\n\n' +
      'This folder contains the shared desktop shell, app registry, runtimes, components and SDK source. ' +
      'Application-specific source is in the corresponding app folder.\n');

    for (const app of this.apps) {
      const directory = this.appFilesystemDirectory(app.id);
      await ensureDirectory(directory);
      const appSources = sourceTargets.filter(source => source.appId === app.id);
      const manifest = {
        id: app.id,
        name: app.name,
        description: app.description,
        version: app.version,
        runtime: app.runtime,
        category: app.category,
        component: app.component || null,
        entry: app.entry || null,
        sourceDirectory: directory + '/source',
        sourceFiles: appSources.length,
        source: app.source,
        icon: app.icon || app.iconFallback || '',
        launcher: 'launch.js',
        storage: app.source === 'builtin' ? 'bundled repository source mirror' : 'HummingOS application storage (OPFS/IndexedDB)'
      };
      await writeFileIfMissing(directory + '/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
      await writeFileIfMissing(directory + '/README.md',
        app.name + '\n\n' +
        'Application ID: ' + app.id + '\n' +
        'Readable source files are in ./source.\n' +
        'The canonical built-in source remains in the HummingOS repository.\n');
      await writeFileIfMissing(directory + '/launch.js',
        '// HummingOS launcher shim for ' + app.name.replace(/[\r\n]/g, ' ') + '\n' +
        'const appId = ' + JSON.stringify(app.id) + ';\n' +
        'const desktop = window.HummingOSDesktop;\n' +
        'if (!desktop || typeof desktop.openApp !== \"function\") throw new Error(\"HummingOS desktop is not ready\");\n' +
        'desktop.openApp(appId);\n');
    }

    for (const source of sourceTargets) {
      const parts = source.relative.split('/').filter(part => part && part !== '.' && part !== '..');
      if (!parts.length || parts.some(part => part.startsWith('.'))) continue;
      const directory = this.appFilesystemDirectory(source.appId);
      await writeFileIfMissing(directory + '/source/' + parts.join('/'), source.content);
    }

    const textFilePattern = /\.(?:js|mjs|cjs|ts|tsx|jsx|css|html?|json|svelte|md|txt|ya?ml|xml|svg)$/i;
    for (const app of this.apps) {
      if (app.source === 'builtin') continue;
      const directory = this.appFilesystemDirectory(app.id);
      const appFiles = new Map<string, string>();
      for (const [path, content] of Object.entries(app.files || {})) {
        if (typeof content === 'string' && content.length <= 1024 * 1024 && !content.startsWith('data:') && textFilePattern.test(path)) {
          appFiles.set(path, content);
        }
      }
      if (typeof app.html === 'string' && app.html.length <= 1024 * 1024) appFiles.set('index.html', app.html);

      if (storage?.appListFiles && storage?.appReadFile) {
        try {
          const packagePaths = await storage.appListFiles(app.id);
          for (const rawPath of packagePaths.slice(0, 300)) {
            const path = String(rawPath || '').replace(/\\/g, '/');
            const parts = path.split('/').filter(part => part && part !== '.' && part !== '..');
            if (!parts.length || parts.some(part => part.startsWith('.')) || !textFilePattern.test(parts[parts.length - 1])) continue;
            try {
              const blob = await storage.appReadFile(app.id, path);
              if (!blob || blob.size > 1024 * 1024) continue;
              appFiles.set(parts.join('/'), await blob.text());
            } catch {}
          }
        } catch {}
      }

      for (const [rawPath, content] of appFiles) {
        const parts = rawPath.replace(/\\/g, '/').split('/').filter(part => part && part !== '.' && part !== '..');
        if (!parts.length || parts.some(part => part.startsWith('.'))) continue;
        await writeFileIfMissing(directory + '/source/' + parts.join('/'), content);
      }
    }

    for (const source of sourceTargets.filter(item => item.appId === '_system')) {
      const parts = source.relative.split('/').filter(part => part && part !== '.' && part !== '..');
      if (!parts.length || parts.some(part => part.startsWith('.'))) continue;
      await writeFileIfMissing('/apps/_system/source/' + parts.join('/'), source.content);
    }
  }

  private async ensureDesktopShortcut(app: AppRecord, point?: { x: number; y: number }): Promise<void> {
    await this.ensureVirtualDirectory(DESKTOP_DIR);
    const rows = await listSystemDir(this, DESKTOP_DIR);
    let existingPath = '';
    for (const row of rows) {
      if (row.kind !== 'file' || !/\.desktop$/i.test(row.name)) continue;
      try {
        const content = await readSystemText(this, row);
        const shortcut = this.resolveDesktopShortcut(row.name, content);
        if (shortcut?.app.id === app.id) { existingPath = row.path; break; }
      } catch {}
    }
    if (!existingPath) {
      const safeName = String(app.name || app.id).replace(/[\\/:*?\"<>|\x00-\x1f]/g, '-').trim().slice(0, 100) || app.id;
      let fileName = safeName + '.desktop';
      let suffix = 2;
      while (rows.some(row => row.name.toLowerCase() === fileName.toLowerCase())) {
        fileName = safeName + ' (' + suffix++ + ').desktop';
      }
      existingPath = DESKTOP_DIR + '/' + fileName;
      const desktopEntry =
        '[Desktop Entry]\n' +
        'Type=Application\n' +
        'Name=' + String(app.name || app.id).replace(/[\r\n]/g, ' ') + '\n' +
        'Exec=' + app.id + '\n' +
        'Id=' + app.id + '\n' +
        'Icon=' + String(app.icon || app.iconFallback || '').replace(/[\r\n]/g, '') + '\n' +
        'Comment=' + String(app.description || 'Launch ' + app.name).replace(/[\r\n]/g, ' ') + '\n';
      await createSystemTextFile(this, existingPath, desktopEntry);
    }

    const shortcutId = 'desk:app:' + existingPath;
    const oldPoint = point || this.iconPositions[app.id];
    if (oldPoint) {
      const positions = { ...this.iconPositions, [shortcutId]: { x: Math.round(oldPoint.x), y: Math.round(oldPoint.y) } };
      if (app.id !== shortcutId) delete positions[app.id];
      this.iconPositions = positions;
      this.savePrefs();
    }
  }

  private async syncDesktopShortcuts(): Promise<void> {
    await this.ensureVirtualDirectory(DESKTOP_DIR);
    const hidden = new Set(this.prefs.desktopHiddenAppIds);
    const pinned = new Set(this.prefs.pinnedAppIds);

    for (const app of this.apps) {
      if (hidden.has(app.id) || pinned.has(app.id)) continue;
      await this.ensureDesktopShortcut(app, this.iconPositions[app.id]);
    }

    // Convert the previous preference-only desktop icons to real ~/Desktop launchers.
    for (const id of this.prefs.desktopAppIds.slice()) {
      const app = this.appFor(id);
      if (!app || hidden.has(id) || pinned.has(id)) continue;
      await this.ensureDesktopShortcut(app, this.iconPositions[id]);
    }

    if (this.prefs.desktopAppIds.length) {
      this.prefs.desktopAppIds = [];
      this.savePrefs();
    }
    await this.refreshDesktopItems();

    const positions = { ...this.iconPositions };
    let changed = false;
    for (const item of this.desktopVfsItems) {
      if (item.kind !== 'app' || !item.appId || !positions[item.appId]) continue;
      positions[item.id] = positions[item.appId];
      delete positions[item.appId];
      changed = true;
    }
    if (changed) {
      this.iconPositions = positions;
      this.savePrefs();
    }
  }

  private async removeDesktopShortcutsForApp(appId: string): Promise<void> {
    const items = this.desktopVfsItems.filter(item => item.kind === 'app' && item.appId === appId);
    for (const item of items) {
      try {
        await deleteSystemEntry(this, {
          key: item.id, name: item.name, kind: 'file', path: item.path,
          source: item.source, backend: item.source
        });
      } catch (error) {
        console.warn('[HummingOS] Could not remove desktop shortcut ' + item.path, error);
      }
    }
    await this.refreshDesktopItems();
  }

  private resolveDesktopShortcutApp(token: string): AppRecord | null {
    const term = String(token || '').trim().toLowerCase().replace(/^["']|["']$/g, '');
    if (!term) return null;
    const first = term.split(/\s+/)[0];
    const slug = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    return this.apps.find(app => app.id.toLowerCase() === term)
      || this.apps.find(app => app.id.toLowerCase() === first)
      || this.apps.find(app => app.id.toLowerCase().split('.').pop() === first)
      || this.apps.find(app => app.name.toLowerCase() === term)
      || this.apps.find(app => slug(app.name) === slug(term) || slug(app.name) === first || slug(app.id) === first)
      || null;
  }

  private resolveDesktopShortcut(fileName: string, content?: string): { app: AppRecord; label: string } | null {
    let target = '';
    let label = '';
    for (const line of String(content || '').split(/\r?\n/)) {
      const targetMatch = /^\s*(?:Exec|App|Application|Id|Target)\s*=\s*(.+?)\s*$/i.exec(line);
      if (targetMatch && targetMatch[1] && !target) target = targetMatch[1];
      const nameMatch = /^\s*Name\s*=\s*(.+?)\s*$/i.exec(line);
      if (nameMatch && nameMatch[1] && !label) label = nameMatch[1];
    }
    if (!target && content) target = String(content).trim().split(/\r?\n/)[0] || '';
    const stem = fileName.replace(/\.desktop$/i, '');
    const app = this.resolveDesktopShortcutApp(target) || this.resolveDesktopShortcutApp(stem);
    if (!app) return null;
    return { app, label: label ? label.slice(0, 48) : app.name };
  }

  async refreshDesktopItems(): Promise<void> {
    const serial = ++this.desktopRefreshSerial;
    const rows = await listSystemDir(this, DESKTOP_DIR);
    if (serial !== this.desktopRefreshSerial) return;
    const items: DesktopVfsItem[] = [];
    const shortcuts = new Set<string>();
    const seenPaths = new Set<string>();
    for (const entry of rows) {
      if (entry.kind !== 'file' || !entry.name || entry.name.startsWith('.')) continue;
      if (seenPaths.has(entry.path)) continue;
      seenPaths.add(entry.path);
      const source = entry.source === 'terminal' ? 'terminal' : 'vfs';
      if (/\.desktop$/i.test(entry.name)) {
        let content: string | undefined;
        try { content = await readSystemText(this, entry); } catch {}
        const shortcut = this.resolveDesktopShortcut(entry.name, content);
        if (shortcut) {
          if (shortcuts.has(shortcut.app.id)) continue;
          shortcuts.add(shortcut.app.id);
          items.push({ id: 'desk:app:' + entry.path, kind: 'app', name: shortcut.label, path: entry.path, source, appId: shortcut.app.id });
          continue;
        }
      }
      items.push({ id: 'desk:file:' + entry.path, kind: 'file', name: entry.name, path: entry.path, source, ...(entry.size ? { size: entry.size } : {}) });
    }
    if (serial !== this.desktopRefreshSerial) return;
    items.sort((a, b) => a.name.localeCompare(b.name));
    this.desktopVfsItems = items;
  }

  closeDesktopFile(): void {
    this.desktopFileView = null;
  }

  openTextEditor(request: EditorFileRequest): void {
    const id = ++this.editorRequestSerial;
    this.editorRequest = { ...request, id };
    this.openApp('editor');
    const win = this.windows.find(item => item.appId === 'editor');
    if (win) this.setWindowTitle(win.id, request.name + ' — Text Editor');
  }

  openFilesAt(path = '/home/hummingbird', selectName?: string): void {
    this.filesOpenRequest = { id: ++this.filesOpenSerial, path, selectName };
    this.openApp('files');
  }

  systemFilesChanged(): void {
    this.systemFilesVersion += 1;
    void this.refreshDesktopItems();
  }

  private async readDesktopText(item: DesktopVfsItem): Promise<string | null> {
    try {
      return await readSystemText(this, { key: '', name: item.name, kind: 'file', path: item.path, source: item.source, backend: item.source });
    } catch {
      return null;
    }
  }

  async openDesktopItem(item: DesktopVfsItem): Promise<void> {
    if (this.lock.visible) return;
    if (item.kind === 'app' && item.appId) {
      this.openApp(item.appId);
      return;
    }
    const lower = item.name.toLowerCase();
    const entry = { key: '', name: item.name, kind: 'file' as const, path: item.path, source: item.source, backend: item.source };
    if (lower.endsWith('.hmng')) {
      try {
        const blob = await readSystemBlob(this, entry);
        await this.promptInstallHmng(new Uint8Array(await blob.arrayBuffer()), item.name);
      } catch (error) {
        this.showToast('Could not install ' + item.name + ': ' + formatError(error), 'error');
      }
      return;
    }
    if (/\.html?$/i.test(lower)) {
      const html = await this.readDesktopText(item);
      if (html === null) { this.showToast('Could not open ' + item.name, 'error'); return; }
      const record: AppRecord = {
        id: item.id, name: item.name.replace(/\.html?$/i, '') || item.name, description: 'HTML app from ~/Desktop',
        icon: 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><path d="M8 4h11l5 5v19H8z" fill="#dbe7f0" stroke="#4a6b85" stroke-width="2"/><path d="M19 4v6h5" fill="none" stroke="#4a6b85" stroke-width="2"/></svg>'),
        mark: '<>', category: 'Utilities', runtime: 'html', entry: 'app/index.html',
        window: { width: 860, height: 600, minWidth: 320, minHeight: 240, resizable: true }, version: '1.0.0',
        permissions: [], grantedPermissions: [], source: 'custom', favorite: false, files: { 'index.html': html }, status: 'installed'
      };
      this.virtualApps.set(record.id, record);
      this.openApp(record.id);
      return;
    }
    if (/\.(png|jpe?g|gif|webp|bmp|avif|ico|svg)$/i.test(lower)) {
      const parent = item.path.includes('/') ? (item.path.slice(0, item.path.lastIndexOf('/')) || '/') : '/';
      const cleanParent = parent.startsWith('/') ? parent : '/' + parent;
      this.openFilesAt(cleanParent, item.name);
      return;
    }
    const content = await this.readDesktopText(item);
    if (content === null) { this.showToast('Could not open ' + item.name, 'error'); return; }
    this.openTextEditor({ name: item.name, path: item.path, source: item.source, mime: guessFileMime(item.name), content });
  }

  private persistPrefs(): void {
    const account = this.activeAccount;
    const snapshot = {
      theme: this.prefs.theme,
      wallpaper: this.prefs.wallpaper,
      reduceMotion: this.prefs.reduceMotion,
      browserOpenMode: this.prefs.browserOpenMode,
      browserAutoOpenMode: this.prefs.browserAutoOpenMode,
      taskbarAutoHide: this.prefs.taskbarAutoHide,
      taskbarTransparency: this.prefs.taskbarTransparency,
      taskbarTransparencyCustom: this.prefs.taskbarTransparencyCustom,
      taskbarDefaultsRevision: 4,
      taskbarMode: this.prefs.taskbarMode,
      taskbarLiquidGlass: this.prefs.taskbarLiquidGlass,
      taskbarShowSeconds: this.prefs.taskbarShowSeconds,
      taskbarIconSize: this.prefs.taskbarIconSize,
      taskbarDragTransparent: this.prefs.taskbarDragTransparent,
      islandTopBar: this.prefs.islandTopBar,
      topBarTransparency: this.prefs.topBarTransparency,
      accentColor: this.prefs.accentColor,
      fontScale: this.prefs.fontScale,
      zoomLevel: this.prefs.zoomLevel,
      hummingbirdIcons: this.prefs.hummingbirdIcons,
      monochromeIcons: this.prefs.monochromeIcons,
      monochromeIconTint: this.prefs.monochromeIconTint,
      monochromeIconColor: this.prefs.monochromeIconColor,
      appCornerRadius: this.prefs.appCornerRadius,
      appCornerRevision: 5,
      popupCornerRadius: this.prefs.popupCornerRadius,
      appIconRadius: this.prefs.appIconRadius,
      appIconRevision: 2,
      appIconSize: this.prefs.appIconSize,
      desktopAppIds: [...this.prefs.desktopAppIds],
      desktopHiddenAppIds: [...this.prefs.desktopHiddenAppIds],
      pinnedAppIds: [...this.prefs.pinnedAppIds],
      clock24Hour: this.prefs.clock24Hour,
      showDesktopIcons: this.prefs.showDesktopIcons,
      animations: this.prefs.animations,
      virtualDiskGb: this.prefs.virtualDiskGb,
      userName: account?.name || this.prefs.userName || '',
      lockOnOpen: this.prefs.lockOnOpen,
      autoLockMinutes: this.prefs.autoLockMinutes,
      activeAccountId: this.activeAccountId,
      ...(Object.keys(this.iconPositions).length ? { desktopIcons: Object.fromEntries(Object.entries(this.iconPositions).map(([id, point]) => [id, { x: point.x, y: point.y }])) } : {})
    };
    if (this.storage?.setAppState) {
      this.storage.setAppState('prefs', snapshot).catch(error => console.error('[HummingOS] Preferences could not be saved', error));
    } else {
      try { localStorage.setItem('hummingos.desktop.prefs.v1', JSON.stringify(snapshot)); } catch {}
    }
    try { localStorage.setItem('hummingos.launchMode', this.prefs.browserOpenMode); } catch {}
  }

  savePrefs(): void {
    this.persistPrefs();
    if (this.clock?.time !== undefined) {
      try { this.updateClock(); } catch {}
    }
  }

  setPref<K extends keyof Prefs>(key: K, value: Prefs[K]): void {
    if (key === 'zoomLevel') {
      this.setZoomLevel(Number(value));
      return;
    }
    if (key === 'taskbarTransparency') this.prefs.taskbarTransparencyCustom = true;
    this.prefs[key] = value;
    this.savePrefs();
  }

  setZoomLevel(value: number): void {
    const next = ZOOM_LEVELS.includes(Number(value)) ? Number(value) : 100;
    if (next === this.prefs.zoomLevel) return;
    const oldWidth = this.viewportWidth;
    const oldHeight = this.viewportHeight;
    this.prefs.zoomLevel = next;
    this.fitWindows({ oldWidth, oldHeight });
    this.savePrefs();
  }

  private fitWindows(centerShift?: { oldWidth: number; oldHeight: number }): void {
    const width = this.viewportWidth;
    const height = this.viewportHeight;
    const ratioX = centerShift ? width / centerShift.oldWidth : 1;
    const ratioY = centerShift ? height / centerShift.oldHeight : 1;
    const maxWidth = Math.max(260, width - 8);
    const maxHeight = Math.max(200, height - 50);
    const clamp = (win: { left: number; top: number; width: number; height: number }) => {
      win.width = Math.max(260, Math.min(maxWidth, win.width));
      win.height = Math.max(200, Math.min(maxHeight, win.height));
      win.left = Math.max(4, Math.min(Math.max(4, width - win.width - 4), win.left));
      win.top = Math.max(30, Math.min(Math.max(30, height - 48 - win.height), win.top));
    };
    for (const win of this.windows) {
      if (win.maximized) continue;
      if (centerShift) {
        win.left *= ratioX;
        win.top *= ratioY;
        win.width *= ratioX;
        win.height *= ratioY;
      }
      clamp(win);
      if (win.restore) {
        if (centerShift) {
          win.restore.left *= ratioX;
          win.restore.top *= ratioY;
          win.restore.width *= ratioX;
          win.restore.height *= ratioY;
        }
        clamp(win.restore);
      }
    }
  }

  resetPrefs(): void {
    const user = this.prefs.userName;
    const active = this.activeAccountId;
    const oldWidth = this.viewportWidth;
    const oldHeight = this.viewportHeight;
    this.prefs = { ...defaultPrefs(), userName: user, activeAccountId: active };
    this.fitWindows({ oldWidth, oldHeight });
    this.savePrefs();
    for (const listener of this.themeListeners) {
      try { listener(this.prefs.theme); } catch {}
    }
  }

  setTheme(theme: ThemeName): void {
    this.prefs.theme = theme;
    this.savePrefs();
    for (const listener of this.themeListeners) {
      try { listener(theme); } catch {}
    }
    this.pushAppEvent('theme', { theme });
  }

  toggleTheme(): void {
    this.setTheme(this.prefs.theme === 'light' ? 'night' : 'light');
  }

  setWallpaper(id: string): void {
    this.prefs.wallpaper = wallpaperInfo(id).id;
    this.savePrefs();
  }

  setReduceMotion(value: boolean): void {
    this.prefs.reduceMotion = Boolean(value);
    this.savePrefs();
  }

  onThemeChange(callback: (theme: string) => void): () => void {
    this.themeListeners.add(callback);
    return () => this.themeListeners.delete(callback);
  }

  private pushAppEvent(name: string, detail: unknown): void {
    window.dispatchEvent(new CustomEvent('hummingos-system-event', { detail: { name, detail } }));
  }

  showToast(message: string, tone: 'info' | 'error' = 'info'): void {
    this.toast = { message: String(message || ''), visible: true, tone };
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => { this.toast = { ...this.toast, visible: false }; }, 2400);
  }

  notify(title: string, body = ''): void {
    const id = ++this.notificationSerial;
    this.notifications.push({ id, title: String(title || 'Notification'), body: String(body || ''), tone: 'info' });
    if (this.notifications.length > 4) this.notifications = this.notifications.slice(-4);
    setTimeout(() => this.dismissNotification(id), 5200);
  }

  notifyResult(title: string, body: string, tone: 'success' | 'error'): void {
    const id = ++this.notificationSerial;
    this.notifications.push({ id, title, body, tone });
    if (this.notifications.length > 4) this.notifications = this.notifications.slice(-4);
    setTimeout(() => this.dismissNotification(id), 6000);
  }

  unlockDesktop(): void {
    this.lock = { visible: false, reason: this.lock.reason, ask: false, error: '', hint: '', attempts: 0, busy: false };
    this.signedIn = Boolean(this.activeAccount);
    this.startupLock = false;
    this.lastActivity = Date.now();
    setTimeout(() => this.pushAppEvent('unlock', {}), 0);
  }

  requestSignIn(): void {
    this.closePanels();
    this.lock = { ...this.lock, error: '', hint: '', attempts: 0, busy: false };
    this.signInPromptOpen = true;
  }

  dismissNotification(id: number): void {
    this.notifications = this.notifications.filter(item => item.id !== id);
  }

  closePanels(): void {
    this.launcherOpen = false;
    this.quickOpen = false;
    this.dateOpen = false;
    this.contextMenu.open = false;
  }

  openAbout(): void {
    if (this.lock.visible) return;
    this.closePanels();
    this.aboutOpen = true;
  }

  closeAbout(): void {
    this.aboutOpen = false;
  }

  openIconContextMenu(appId: string, source: 'desktop' | 'taskbar', x: number, y: number, windowId = ''): void {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast('Sign in to use HummingOS');
      return;
    }
    this.launcherOpen = false;
    this.quickOpen = false;
    this.dateOpen = false;
    this.contextMenu = { open: true, x, y, appId, source, windowId: windowId || undefined };
  }

  toggleLauncher(force?: boolean): void {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast('Sign in to use HummingOS');
      return;
    }
    const next = typeof force === 'boolean' ? force : !this.launcherOpen;
    if (next && !this.launcherOpen) {
      this.launcherCategory = 'Favorites';
      this.launcherQuery = '';
    }
    this.launcherOpen = next;
    this.quickOpen = false;
    this.dateOpen = false;
    this.contextMenu.open = false;
  }

  toggleQuick(force?: boolean): void {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast('Sign in to use HummingOS');
      return;
    }
    this.quickOpen = typeof force === 'boolean' ? force : !this.quickOpen;
    this.dateOpen = false;
    this.launcherOpen = false;
    this.contextMenu.open = false;
  }

  toggleDate(force?: boolean): void {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast('Sign in to use HummingOS');
      return;
    }
    this.dateOpen = typeof force === 'boolean' ? force : !this.dateOpen;
    this.quickOpen = false;
    this.launcherOpen = false;
    this.contextMenu.open = false;
  }

  openTaskbarOptionsMenu(x: number, y: number): void {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast('Sign in to use HummingOS');
      return;
    }
    this.launcherOpen = false;
    this.quickOpen = false;
    this.dateOpen = false;
    this.contextMenu = { open: true, x, y, source: 'taskbar-options' };
  }

  openContextMenu(x: number, y: number): void {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast('Sign in to use HummingOS');
      return;
    }
    this.closePanels();
    this.contextMenu = { open: true, x, y };
  }

  openAppFullscreen(appId: string): void {
    this.openApp(appId);
    const win = this.windows.find(item => item.appId === appId);
    if (win) this.maximizeWindow(win.id);
  }

  unpinApp(appId: string, createDesktopShortcut = true): void {
    const next = this.prefs.pinnedAppIds.filter(id => id !== appId);
    if (next.length === this.prefs.pinnedAppIds.length) return;
    this.prefs.pinnedAppIds = next;
    this.prefs.desktopHiddenAppIds = this.prefs.desktopHiddenAppIds.filter(id => id !== appId);
    this.savePrefs();
    const app = this.appFor(appId);
    if (createDesktopShortcut && app) void this.ensureDesktopShortcut(app).then(() => this.refreshDesktopItems()).catch(() => {});
  }

  removeDesktopApp(appId: string): void {
    this.prefs.desktopAppIds = this.prefs.desktopAppIds.filter(id => id !== appId);
    if (!this.prefs.desktopHiddenAppIds.includes(appId)) {
      this.prefs.desktopHiddenAppIds = [...this.prefs.desktopHiddenAppIds, appId];
    }
    if (this.iconPositions[appId]) {
      const { [appId]: _removed, ...rest } = this.iconPositions;
      this.iconPositions = rest;
    }
    this.savePrefs();
    void this.removeDesktopShortcutsForApp(appId);
  }

  moveAppToTrash(appId: string): void {
    this.removeDesktopApp(appId);
    this.prefs.pinnedAppIds = this.prefs.pinnedAppIds.filter(id => id !== appId);
    if (!this.prefs.desktopHiddenAppIds.includes(appId)) this.prefs.desktopHiddenAppIds = [...this.prefs.desktopHiddenAppIds, appId];
    this.savePrefs();
    this.closePanels();
    const app = this.appFor(appId);
    this.showToast((app?.name || 'App') + ' removed from Desktop and taskbar');
  }

  moveAppIcon(appId: string, source: 'desktop' | 'taskbar', delta: number, windowId = ''): void {
    this.closePanels();
    if (source === 'desktop') {
      const ids = [...this.prefs.desktopAppIds];
      const index = ids.indexOf(appId);
      const target = index + delta;
      if (index < 0 || target < 0 || target >= ids.length) return;
      [ids[index], ids[target]] = [ids[target], ids[index]];
      this.prefs.desktopAppIds = ids;
      const a = this.iconPositions[ids[index]];
      const b = this.iconPositions[ids[target]];
      if (a && b) {
        this.iconPositions = { ...this.iconPositions, [ids[index]]: { x: b.x, y: b.y }, [ids[target]]: { x: a.x, y: a.y } };
      }
      this.savePrefs();
      return;
    }
    const pinned = [...this.prefs.pinnedAppIds];
    const pinIndex = pinned.indexOf(appId);
    if (pinIndex >= 0) {
      const target = pinIndex + delta;
      if (target < 0 || target >= pinned.length) return;
      [pinned[pinIndex], pinned[target]] = [pinned[target], pinned[pinIndex]];
      this.prefs.pinnedAppIds = pinned;
      this.savePrefs();
      return;
    }
    const win = this.windows.find(item => item.id === windowId) || this.windows.find(item => item.appId === appId);
    if (!win) return;
    const order = [...this.windows];
    const index = order.findIndex(item => item.id === win.id);
    const target = index + delta;
    if (index < 0 || target < 0 || target >= order.length) return;
    [order[index], order[target]] = [order[target], order[index]];
    this.windows = order;
  }

  openApp(appId: string): void {
    if (this.lock.visible) return;
    if (this.startupSignInRequired) {
      this.showToast('Sign in to use HummingOS');
      return;
    }
    const wanted = appId === 'computer' ? 'files' : appId === 'appwriter' ? 'appstudio' : appId;
    const existing = this.windows.find(win => win.appId === wanted);
    if (existing) {
      this.focusWindow(existing.id);
      this.closePanels();
      return;
    }
    const app = this.appFor(wanted);
    if (!app) {
      this.showToast('Application not found: ' + appId, 'error');
      return;
    }
    this.closePanels();
    const viewportWidth = this.viewportWidth;
    const viewportHeight = this.viewportHeight;
    const maxWidth = Math.max(300, viewportWidth - 28);
    const maxHeight = Math.max(220, viewportHeight - 100);
    const width = Math.min(app.window.width || 760, maxWidth);
    const height = Math.min(app.window.height || 540, maxHeight);
    const stagger = (this.windows.length % 5) * 14;
    const top = Math.max(44, Math.min(viewportHeight - height - 65, (viewportHeight - height - 44) / 2 + 34 + stagger));
    const win: WindowRecord = {
      id: 'w' + (++this.serial),
      appId: app.id,
      title: app.name,
      left: Math.max(10, (viewportWidth - width) / 2 + stagger),
      top,
      width,
      height,
      minimized: false,
      maximized: false,
      z: ++this.topZ
    };
    this.windows = [...this.windows, win];
    this.focusedId = win.id;
    void this.ensureBuiltinStyles(app);
  }

  private ensureBuiltinStyles(app: AppRecord): Promise<void> {
    if (app.runtime !== 'builtin' || !app.component) return Promise.resolve();
    const folder = BUILTIN_STYLE_FOLDERS[app.component];
    if (!folder) return Promise.resolve();
    const styleId = 'hummingos-app-style-' + app.component;
    if (document.getElementById(styleId)) return Promise.resolve();
    const cached = this.stylePromises.get(styleId);
    if (cached) return cached;
    const promise = (async () => {
      try {
        const response = await fetch(`./assets/apps/${folder}/index.html?v=${encodeURIComponent(this.version)}`, { cache: 'no-cache' });
        if (!response.ok) return;
        const html = await response.text();
        const parsed = new DOMParser().parseFromString(html, 'text/html');
        const css = Array.from(parsed.querySelectorAll('style')).map(node => node.textContent || '').join('\n');
        if (!css.trim()) return;
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = css;
        document.head.append(style);
      } catch {}
    })();
    this.stylePromises.set(styleId, promise);
    return promise;
  }

  focusWindow(id: string | null): void {
    if (!id) return;
    const win = this.windows.find(item => item.id === id);
    if (!win) return;
    this.focusedId = win.id;
    if (win.minimized) win.minimized = false;
    win.z = ++this.topZ;
  }

  minimizeWindow(id: string): void {
    const win = this.windows.find(item => item.id === id);
    if (!win) return;
    win.minimized = true;
    if (this.focusedId === id) this.focusedId = null;
    const next = this.windows.filter(item => !item.minimized).sort((a, b) => b.z - a.z)[0];
    if (next) this.focusWindow(next.id);
  }

  maximizeWindow(id: string): void {
    const win = this.windows.find(item => item.id === id);
    if (!win) return;
    if (!win.maximized) {
      win.restore = { left: win.left, top: win.top, width: win.width, height: win.height };
      win.maximized = true;
    }
    this.focusWindow(id);
  }

  restoreWindow(id: string): void {
    const win = this.windows.find(item => item.id === id);
    if (!win) return;
    if (win.maximized) {
      win.maximized = false;
      if (win.restore) {
        win.left = win.restore.left;
        win.top = win.restore.top;
        win.width = win.restore.width;
        win.height = win.restore.height;
      }
    }
    this.focusWindow(id);
  }

  toggleMaximize(id: string): void {
    const win = this.windows.find(item => item.id === id);
    if (!win) return;
    if (win.maximized) this.restoreWindow(id);
    else this.maximizeWindow(id);
  }

  closeWindow(id: string): void {
    this.windows = this.windows.filter(item => item.id !== id);
    if (this.focusedId === id) this.focusedId = null;
    const next = this.windows.filter(item => !item.minimized).sort((a, b) => b.z - a.z)[0];
    if (next) this.focusWindow(next.id);
  }

  toggleTaskbarWindow(id: string): void {
    const win = this.windows.find(item => item.id === id);
    if (!win) return;
    if (win.id === this.focusedId && !win.minimized) this.minimizeWindow(id);
    else this.focusWindow(id);
  }

  moveWindow(id: string, left: number, top: number): void {
    const win = this.windows.find(item => item.id === id);
    if (!win || win.maximized) return;
    win.left = Math.max(0, Math.min(this.viewportWidth - 130, left));
    win.top = Math.max(34, Math.min(this.viewportHeight - 100, top));
  }

  resizeWindow(id: string, width: number, height: number): void {
    const win = this.windows.find(item => item.id === id);
    if (!win || win.maximized) return;
    win.width = Math.max(260, Math.min(Math.max(260, this.viewportWidth - 8), width));
    win.height = Math.max(200, Math.min(Math.max(200, this.viewportHeight - 48), height));
  }

  resizeWindowBy(id: string, width: number, height: number): void {
    const win = this.windows.find(item => item.id === id);
    if (!win) return;
    this.resizeWindow(id, win.width + (Number(width) || 0), win.height + (Number(height) || 0));
  }

  setWindowTitle(id: string, title: string): void {
    const win = this.windows.find(item => item.id === id);
    if (!win) return;
    const clean = String(title || '').replace(/\s+/g, ' ').trim().slice(0, 80);
    if (clean) win.title = clean;
  }

  saveIconPositions(positions: Record<string, { x: number; y: number }>): void {
    this.iconPositions = { ...positions };
    this.savePrefs();
  }

  addDesktopApp(appId: string, point?: { x: number; y: number }): void {
    const app = this.appFor(appId);
    if (!app) return;
    this.prefs.desktopHiddenAppIds = this.prefs.desktopHiddenAppIds.filter(id => id !== appId);
    if (point) this.iconPositions = { ...this.iconPositions, [appId]: { x: Math.round(point.x), y: Math.round(point.y) } };
    this.savePrefs();
    void this.ensureDesktopShortcut(app, point).then(() => this.refreshDesktopItems()).catch(error => {
      this.showToast('Could not add ' + app.name + ' to Desktop', 'error');
      console.warn('[HummingOS] Desktop shortcut creation failed', error);
    });
  }

  pinApp(appId: string): void {
    if (!this.appFor(appId) || this.prefs.pinnedAppIds.includes(appId)) return;
    this.prefs.pinnedAppIds = [...this.prefs.pinnedAppIds, appId];
    this.prefs.desktopHiddenAppIds = this.prefs.desktopHiddenAppIds.filter(id => id !== appId);
    this.savePrefs();
    void this.removeDesktopShortcutsForApp(appId);
  }

  reorderPinnedApps(ids: string[], persist = true): void {
    const clean: string[] = [];
    for (const id of ids) {
      if (this.appFor(id) && !clean.includes(id)) clean.push(id);
    }
    const current = this.prefs.pinnedAppIds;
    const same = clean.length === current.length && clean.every((id, index) => current[index] === id);
    if (same) return;
    this.prefs.pinnedAppIds = clean;
    if (persist) this.savePrefs();
  }

  async lockDesktop(reason: LockReason = 'signin'): Promise<void> {
    if (this.lock.visible) return;
    this.closePanels();
    this.lock = { visible: true, reason, ask: false, error: '', hint: '', attempts: 0, busy: false };
    this.startupLock = reason === 'startup';
    this.prefs.activeAccountId = this.activeAccountId;
    setTimeout(() => this.pushAppEvent('lock', { reason }), 0);
  }

  logout(): void {
    this.closePanels();
    void this.lockDesktop('lock');
  }

  switchAccount(): void {
    this.closePanels();
    void this.lockDesktop('signin');
  }

  async signIn(name: string, password = '', confirmPassword = '', hint = ''): Promise<void> {
    if (this.lock.busy) return;
    const clean = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 40);
    if (!clean) {
      this.lock.error = 'Enter a user name to sign in.';
      return;
    }
    const existing = this.accountService.findByName(clean);
    if (existing && this.accountService.hasPassword(existing)) {
      await this.signInAccount(existing.id, password);
      return;
    }
    if (!password) {
      this.lock.error = existing ? 'Create a password for this account to sign in.' : 'Enter a password.';
      return;
    }
    if (password !== confirmPassword) {
      this.lock.error = 'The passwords do not match.';
      return;
    }
    this.lock.busy = true;
    try {
      const base = existing || await this.accountService.ensure(clean);
      const account = await this.accountService.setPassword(base.id, password, hint);
      this.accounts = this.accountService.list();
      this.activeAccountId = account.id;
      this.prefs.userName = account.name;
      this.prefs.activeAccountId = account.id;
      this.savePrefs();
      this.finishSignIn(account);
    } catch (error) {
      this.lock.error = formatError(error);
    } finally {
      this.lock.busy = false;
    }
  }

  async signInAccount(id: string, password = ''): Promise<void> {
    const account = this.accountService.get(id);
    if (!account) {
      this.lock.error = 'That account is no longer available.';
      return;
    }
    if (!this.accountService.hasPassword(account)) {
      this.lock.error = 'Set a password for this account to sign in.';
      return;
    }
    if (!password) {
      this.lock.error = 'Enter your password.';
      return;
    }
    if (!this.accountService.verifyPassword(account, password)) {
      const attempts = (this.lock.attempts || 0) + 1;
      this.lock.attempts = attempts;
      this.lock.error = 'Wrong password. Try again.';
      this.lock.hint = attempts >= 3 && account.passwordHint ? account.passwordHint : '';
      return;
    }
    this.activeAccountId = account.id;
    this.prefs.userName = account.name;
    this.prefs.activeAccountId = account.id;
    this.savePrefs();
    this.finishSignIn(account);
  }

  private finishSignIn(account: AccountRecord): void {
    const reason = this.lock.reason;
    this.lock = { ...this.lock, error: '', hint: '', attempts: 0, busy: false };
    this.signedIn = true;
    this.signInRequired = false;
    this.startupLock = false;
    this.signInPromptOpen = false;
    this.unlockDesktop();
    this.showToast(reason === 'lock' ? 'Welcome back, ' + account.name : 'Signed in as ' + account.name);
  }

  finishSignInAsk(useLogin: boolean): void {
    this.prefs.lockOnOpen = Boolean(useLogin);
    this.savePrefs();
    this.unlockDesktop();
  }

  async updateAvatar(accountId: string, file: File): Promise<void> {
    const account = this.accountService.get(accountId);
    if (!account) throw new Error('Sign in or create the account first.');
    const processed = await processAvatarFile(file);
    await this.accountService.setAvatar(accountId, processed.dataUrl);
    this.accounts = this.accountService.list();
    this.showToast('Profile picture saved');
  }

  async removeAvatar(accountId: string): Promise<void> {
    await this.accountService.clearAvatar(accountId);
    this.accounts = this.accountService.list();
    this.showToast('Profile picture removed');
  }

  setAutoLockMinutes(minutes: number): void {
    this.prefs.autoLockMinutes = [0, 1, 5, 15, 30].includes(Number(minutes)) ? Number(minutes) : 0;
    this.savePrefs();
    this.lastActivity = Date.now();
  }

  setLockOnOpen(value: boolean): void {
    this.prefs.lockOnOpen = Boolean(value);
    this.savePrefs();
  }

  noteActivity(): void {
    this.lastActivity = Date.now();
  }

  private startAutoLock(): void {
    if (this.autoLockTimer) return;
    this.autoLockTimer = setInterval(() => {
      const minutes = Number(this.prefs.autoLockMinutes) || 0;
      if (minutes <= 0 || this.lock.visible || this.destroyed) return;
      if (Date.now() - this.lastActivity >= minutes * 60000) {
        this.lastActivity = Date.now();
        void this.lockDesktop('lock');
      }
    }, 15000);
  }

  private updateClock(): void {
    const now = new Date();
    const hour12 = !this.prefs.clock24Hour;
    const timeOptions: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', hour12 };
    if (this.prefs.taskbarShowSeconds) timeOptions.second = '2-digit';
    this.clock = {
      time: new Intl.DateTimeFormat(undefined, timeOptions).format(now),
      date: new Intl.DateTimeFormat(undefined, { weekday: 'short', month: 'short', day: 'numeric' }).format(now)
    };
  }

  startClock(): void {
    this.updateClock();
    if (this.clockTimer) return;
    this.clockTimer = setInterval(() => this.updateClock(), 1000);
  }

  returnToStartup(): void {
    this.closePanels();
    this.onExit();
  }

  async installHtmlText(html: string, fileName = 'index.html'): Promise<AppRecord | null> {
    try {
      const parsed = new DOMParser().parseFromString(html, 'text/html');
      const title = (parsed.querySelector('title')?.textContent || '').replace(/\s+/g, ' ').trim();
      const name = (title || fileName.replace(/\.html?$/i, '') || 'HTML app').slice(0, 50);
      const record = await this.installer.installHtml({ name, description: 'Imported HTML application', html, category: 'Utilities', files: { 'index.html': html } }, { source: 'custom' });
      await this.refreshApps();
      this.showToast('Installed ' + record.name);
      return record;
    } catch (error) {
      this.showToast('Could not import HTML app: ' + formatError(error), 'error');
      return null;
    }
  }

  async promptInstallHmng(bytes: Uint8Array, fileName = 'application.hmng'): Promise<{ installed: boolean; id?: string; name?: string; error?: string }> {
    try {
      const inspection = await this.installer.inspectHmng(bytes);
      const manifest = inspection.manifest;
      const updating = Boolean(inspection.existing);
      const needed = updating ? inspection.updateAddsPermissions : manifest.permissions;
      if (!needed.length) {
        const granted = updating ? inspection.existing?.grantedPermissions || [] : manifest.permissions;
        const record = await this.installer.installHmng(bytes, { permissions: granted, fileName });
        await this.refreshApps();
        this.showToast((updating ? 'Updated ' : 'Installed ') + record.name);
        return { installed: true, id: record.id, name: record.name };
      }
      return await new Promise(resolve => {
        this.installPrompt = {
          manifest,
          inspection,
          bytes,
          fileName,
          requested: manifest.permissions,
          selected: needed.slice(),
          updating,
          resolve
        };
      });
    } catch (error) {
      const message = formatError(error);
      this.showToast('Install failed: ' + message, 'error');
      return { installed: false, error: message };
    }
  }

  toggleInstallPermission(permission: Permission): void {
    const prompt = this.installPrompt;
    if (!prompt) return;
    if (prompt.selected.includes(permission)) prompt.selected = prompt.selected.filter(item => item !== permission);
    else prompt.selected = [...prompt.selected, permission];
  }

  async confirmInstallPrompt(): Promise<void> {
    const prompt = this.installPrompt;
    if (!prompt) return;
    this.installPrompt = null;
    try {
      const existingGranted = prompt.updating ? prompt.inspection.existing?.grantedPermissions || [] : [];
      const granted = prompt.manifest.permissions.filter(permission => existingGranted.includes(permission) || prompt.selected.includes(permission));
      const record = await this.installer.installHmng(prompt.bytes, { permissions: granted, fileName: prompt.fileName });
      await this.refreshApps();
      this.showToast((prompt.updating ? 'Updated ' : 'Installed ') + record.name);
      prompt.resolve({ installed: true, id: record.id, name: record.name });
    } catch (error) {
      const message = formatError(error);
      this.showToast('Install failed: ' + message, 'error');
      prompt.resolve({ installed: false, error: message });
    }
  }

  cancelInstallPrompt(): void {
    const prompt = this.installPrompt;
    if (!prompt) return;
    this.installPrompt = null;
    prompt.resolve({ installed: false, error: 'Installation cancelled.' });
  }

  confirm(options: { title: string; message: string; confirmLabel?: string; danger?: boolean }): Promise<boolean> {
    return new Promise(resolve => {
      this.confirmPrompt = {
        title: options.title,
        message: options.message,
        confirmLabel: options.confirmLabel || 'OK',
        danger: Boolean(options.danger),
        resolve
      };
    });
  }

  resolveConfirm(value: boolean): void {
    const prompt = this.confirmPrompt;
    this.confirmPrompt = null;
    prompt?.resolve(value);
  }

  async setAppPermissions(id: string, permissions: Permission[]): Promise<void> {
    try {
      await this.installer.updatePermissions(id, permissions);
      await this.refreshApps();
      this.showToast('Permissions updated');
    } catch (error) {
      this.showToast(formatError(error), 'error');
    }
  }

  async uninstallApp(id: string): Promise<void> {
    const app = this.appFor(id);
    if (!app || app.source === 'builtin') return;
    const confirmed = await this.confirm({
      title: 'Uninstall ' + app.name + '?',
      message: 'This removes the application package and its private storage. Workspace files stay in Files.',
      confirmLabel: 'Uninstall',
      danger: true
    });
    if (!confirmed) return;
    try {
      const open = this.windows.find(win => win.appId === id);
      if (open) this.closeWindow(open.id);
      await this.installer.uninstall(id);
      await this.refreshApps();
      this.showToast('Uninstalled ' + app.name);
    } catch (error) {
      this.showToast(formatError(error), 'error');
    }
  }

  async verifyPackage(bytes: Uint8Array): Promise<{ ok: boolean; message: string }> {
    try {
      const pkg = await parseHmng(bytes);
      return { ok: true, message: pkg.manifest.name + ' ' + pkg.manifest.version + ' is a valid HMNG package.' };
    } catch (error) {
      return { ok: false, message: formatError(error) };
    }
  }

  createHostBridge(app: AppRecord, permissions: Permission[], winId: string): HostBridge {
    const messages: HostBridgeMessages = {
      send: (targetAppId, payload) => this.sendAppMessage(app.id, targetAppId, payload),
      subscribe: callback => this.subscribeMessages(app.id, callback)
    };
    return createAppHostBridge({
      app: { id: app.id, name: app.name, version: app.version },
      permissions,
      storage: this.storage,
      theme: () => this.prefs.theme,
      onThemeChange: callback => this.onThemeChange(callback),
      notify: (title, body) => this.notify(title, body),
      download: (name, blob) => this.downloadBlob(name, blob),
      openApp: id => this.openApp(id),
      account: async () => {
        const account = this.activeAccount;
        if (!account) return null;
        return { displayName: account.name, ...(account.avatar ? { avatarDataUrl: account.avatar } : {}) };
      },
      messages,
      window: {
        setTitle: title => this.setWindowTitle(winId, title),
        minimize: () => this.minimizeWindow(winId),
        maximize: () => this.maximizeWindow(winId),
        restore: () => this.restoreWindow(winId),
        close: () => this.closeWindow(winId),
        resize: (width, height) => this.resizeWindow(winId, width || 0, height || 0)
      }
    });
  }

  resolveSharedModule = async (name: string): Promise<string | null> => {
    if (name !== '@hummingos/react') return null;
    const cached = this.sharedModules.get(name);
    if (cached) return cached;
    const promise = (async () => {
      try {
        const cache = this.storage as unknown as { getCachedAsset?: (path: string, version: string) => Promise<Blob> } | null;
        if (cache?.getCachedAsset) {
          try {
            const cached = await cache.getCachedAsset('assets/platform/react.js', this.version);
            const cachedText = await cached.text();
            if (cachedText) return 'data:text/javascript;charset=utf-8;base64,' + bytesToBase64(new TextEncoder().encode(cachedText));
          } catch {}
        }
        const response = await fetch(`./assets/platform/react.js?v=${encodeURIComponent(this.version)}`, { cache: 'force-cache' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const text = await response.text();
        return 'data:text/javascript;charset=utf-8;base64,' + bytesToBase64(new TextEncoder().encode(text));
      } catch (error) {
        console.error('[HummingOS] Shared module could not be loaded: ' + name, error);
        this.sharedModules.delete(name);
        return null;
      }
    })();
    this.sharedModules.set(name, promise);
    return promise;
  };

  sendAppMessage(fromAppId: string, targetAppId: string, payload: unknown): void {
    const listeners = this.messageSubscribers.get(targetAppId);
    if (!listeners) return;
    for (const callback of listeners) {
      try { callback(fromAppId, payload); } catch {}
    }
  }

  subscribeMessages(appId: string, callback: (from: string, payload: unknown) => void): () => void {
    if (!this.messageSubscribers.has(appId)) this.messageSubscribers.set(appId, new Set());
    this.messageSubscribers.get(appId)!.add(callback);
    return () => {
      const set = this.messageSubscribers.get(appId);
      if (!set) return;
      set.delete(callback);
      if (!set.size) this.messageSubscribers.delete(appId);
    };
  }

  downloadBlob(name: string, blob: Blob): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = String(name || 'download');
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  downloadBytes(name: string, bytes: Uint8Array, mime = 'application/octet-stream'): void {
    this.downloadBlob(name, new Blob([bytes as BlobPart], { type: mime }));
  }

  readLocal(key: string, fallback: unknown): unknown {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch {
      return fallback;
    }
  }

  writeLocal(key: string, value: unknown): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      if (key === TERMINAL_VFS_KEY) void this.refreshDesktopItems();
      return true;
    } catch {
      return false;
    }
  }

  async createWorkspaceFile(name: string, content = ''): Promise<WorkspaceFile> {
    let item: WorkspaceFile;
    if (this.storage && 'createFile' in this.storage) {
      item = (await (this.storage as unknown as { createFile(name: string, content: string): Promise<WorkspaceFile> }).createFile(name, content)) as WorkspaceFile;
    } else {
      item = { id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`, name, mime: 'text/plain', size: content.length, updated: Date.now() };
    }
    item.content = content;
    this.files = [item, ...this.files];
    return item;
  }

  async saveWorkspaceFile(entry: { id: string; name: string; content: string; mime?: string }): Promise<WorkspaceFile> {
    const updated = { ...entry, updated: Date.now() };
    let meta: Partial<WorkspaceFile> = {};
    if (this.storage && 'writeFile' in this.storage) {
      meta = (await (this.storage as unknown as { writeFile(input: typeof updated): Promise<Partial<WorkspaceFile>> }).writeFile(updated)) as Partial<WorkspaceFile>;
    }
    const next = { ...updated, ...meta, content: entry.content } as WorkspaceFile;
    this.files = this.files.map(file => file.id === entry.id ? { ...file, ...next } : file);
    return next;
  }

  async deleteWorkspaceFile(id: string): Promise<void> {
    this.files = this.files.filter(file => file.id !== id);
    if (this.storage && 'deleteFile' in this.storage) {
      await (this.storage as unknown as { deleteFile(id: string): Promise<void> }).deleteFile(id);
    }
  }

  async importWorkspaceFile(file: File): Promise<WorkspaceFile> {
    if (file.size > 25 * 1024 * 1024) throw new Error(file.name + ' is larger than the 25 MB import limit.');
    let item: WorkspaceFile;
    if (this.storage && 'importFile' in this.storage) {
      item = (await (this.storage as unknown as { importFile(file: File): Promise<WorkspaceFile> }).importFile(file)) as WorkspaceFile;
    } else {
      item = { id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`, name: file.name, mime: file.type || 'text/plain', size: file.size, updated: Date.now() };
    }
    if (file.type.startsWith('text/') || /\.(txt|md|json|html?|css|js|csv|xml)$/i.test(file.name)) {
      item.content = await file.text();
    }
    this.files = [item, ...this.files];
    return item;
  }

  async searchWorkspace(query: string): Promise<WorkspaceFile[]> {
    if (!query.trim()) return this.files;
    if (this.storage && 'searchFiles' in this.storage) {
      try {
        return (await (this.storage as unknown as { searchFiles(query: string): Promise<WorkspaceFile[]> }).searchFiles(query)) as WorkspaceFile[];
      } catch {}
    }
    const term = query.trim().toLowerCase();
    return this.files.filter(file => file.name.toLowerCase().includes(term));
  }

  async readWorkspaceContent(id: string): Promise<string> {
    const file = this.files.find(item => item.id === id);
    if (file && typeof file.content === 'string') return file.content;
    if (this.storage && 'readFile' in this.storage) {
      const value = await (this.storage as unknown as { readFile(id: string): Promise<string | Blob> }).readFile(id);
      return typeof value === 'string' ? value : await value.text();
    }
    return '';
  }

  destroy(): void {
    this.destroyed = true;
    if (this.autoLockTimer) clearInterval(this.autoLockTimer);
    if (this.clockTimer) clearInterval(this.clockTimer);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.themeListeners.clear();
    this.messageSubscribers.clear();
  }
}

export { APP_AUTHOR_STORE };
export type { AppCategory, AccountRecord };
