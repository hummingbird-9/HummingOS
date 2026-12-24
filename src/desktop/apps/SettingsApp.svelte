<script module lang="ts">
  const previewCache = new Map<string, string>();
</script>

<script lang="ts">
  import { onMount } from 'svelte';
  import type { DesktopController, ThemeName } from '../controller.svelte';
  import { AUTO_LOCK_OPTIONS, THEMES, WALLPAPERS, wallpaperUrl } from '../controller.svelte';
  import type { AppRecord } from '../../applications/registry/types';
  import type { Permission } from '../../applications/hmng/manifest';
  import { permissionInfo } from '../../applications/hmng/manifest';
  import { initialsFor } from '../../accounts/avatars';
  import AppIcon from '../components/AppIcon.svelte';
  import { appIconSource } from '../../applications/registry/types';

  let { controller }: { controller: DesktopController } = $props();

  let chosenWallpaper = $state<string | null>(null);
  const selectedWallpaper = $derived(chosenWallpaper ?? controller.prefs.wallpaper);
  let previews = $state<Record<string, string>>({});
  let avatarInput: HTMLInputElement;
  let hmngInput: HTMLInputElement;
  let htmlInput: HTMLInputElement;
  let avatarError = $state('');
  let avatarBusy = $state(false);
  let estimate = $state<{ usage?: number; quota?: number } | null>(null);
  let installBusy = $state(false);
  let persisted = $state<boolean | null>(null);
  let diskSizeGb = $state(10);
  let diskBusy = $state(false);
  let diskNote = $state('');
  let customAccent = $state('#2f7fb8');
  let page: HTMLDivElement;
  let activeSection = $state('account');
  let searchQuery = $state('');
  let searchEmpty = $state(false);
  const sectionIds = ['account', 'appearance', 'background', 'taskbar', 'desktop', 'browser', 'applications', 'files', 'network', 'about'];
  const sectionLabels: Record<string, string> = {
    account: 'Account',
    appearance: 'Appearance',
    background: 'Desktop background',
    taskbar: 'Home taskbar',
    desktop: 'Desktop',
    browser: 'Launch tab',
    applications: 'Applications',
    files: 'Files & disk',
    network: 'Network',
    about: 'About'
  };

  function applySearch(raw: string): void {
    if (!page) return;
    const term = raw.trim().toLowerCase();
    let anyVisible = false;
    for (const section of Array.from(page.querySelectorAll<HTMLElement>(':scope > section'))) {
      const heading = section.querySelector('h2');
      const headingMatch = Boolean(term && (heading?.textContent || '').toLowerCase().includes(term));
      let visible = !term || headingMatch;
      for (const child of Array.from(section.children)) {
        if (child === heading) {
          (child as HTMLElement).hidden = false;
          continue;
        }
        if (!(child instanceof HTMLElement)) continue;
        const show = !term || headingMatch || (child.textContent || '').toLowerCase().includes(term);
        child.hidden = !show;
        if (show) visible = true;
      }
      section.hidden = !visible;
      if (visible) anyVisible = true;
      const id = section.id.replace(/^settings-/, '');
      const button = document.querySelector<HTMLElement>(`[data-settings-jump="${id}"]`);
      if (button) button.hidden = Boolean(term) && !visible;
    }
    searchEmpty = Boolean(term) && !anyVisible;
  }

  $effect(() => {
    applySearch(searchQuery);
  });

  function jumpTo(id: string): void {
    activeSection = id;
    const target = document.getElementById('settings-' + id);
    if (!target || !page) return;
    const top = page.scrollTop + target.getBoundingClientRect().top - page.getBoundingClientRect().top - 8;
    page.scrollTo({ top: Math.max(0, top), behavior: controller.prefs.reduceMotion || !controller.prefs.animations ? 'auto' : 'smooth' });
  }

  function syncActive(): void {
    if (!page) return;
    const pageTop = page.getBoundingClientRect().top;
    let current = sectionIds[0];
    for (const id of sectionIds) {
      const element = document.getElementById('settings-' + id);
      if (!element) continue;
      if (element.getBoundingClientRect().top - pageTop <= 30) current = id;
    }
    if (current !== activeSection) activeSection = current;
  }

  const account = $derived(controller.activeAccount);
  const installedApps = $derived(controller.apps.filter(app => app.source !== 'builtin'));
  const storagePercent = $derived.by(() => {
    if (!estimate?.quota || !estimate?.usage) return 0;
    return Math.min(100, Math.round((estimate.usage / estimate.quota) * 1000) / 10);
  });

  function clampDiskSize(value: unknown): number {
    const parsed = Number(value);
    if (!Number.isFinite(parsed) || parsed <= 0) return 10;
    return Math.min(10, Math.max(1, parsed));
  }

  function formatBytes(bytes: number | undefined): string {
    const value = Number(bytes) || 0;
    if (value < 1024) return value + ' B';
    if (value < 1048576) return (value / 1024).toFixed(1) + ' KB';
    if (value < 1073741824) return (value / 1048576).toFixed(1) + ' MB';
    return (value / 1073741824).toFixed(2) + ' GB';
  }

  async function loadPreview(id: string, file: string): Promise<void> {
    if (previews[id]) return;
    const cached = previewCache.get(id);
    if (cached) {
      previews = { ...previews, [id]: cached };
      return;
    }
    const original = wallpaperUrl(id);
    if (!original) return;
    try {
      if (typeof createImageBitmap === 'function') {
        const response = await fetch(`./assets/wallpapers/${file}`, { cache: 'force-cache' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const blob = await response.blob();
        const bitmap = await createImageBitmap(blob, { resizeWidth: 360, resizeHeight: 204, resizeQuality: 'low' });
        const canvas = document.createElement('canvas');
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const context = canvas.getContext('2d', { alpha: false });
        if (context) {
          context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          bitmap.close?.();
          let preview = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/webp', 0.58));
          if (!preview) preview = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.58));
          if (preview) {
            const url = URL.createObjectURL(preview);
            previewCache.set(id, url);
            previews = { ...previews, [id]: url };
            return;
          }
        }
        bitmap.close?.();
      }
      previewCache.set(id, original);
      previews = { ...previews, [id]: original };
    } catch {
      previews = { ...previews, [id]: original };
    }
  }

  async function refreshEstimate(): Promise<void> {
    try {
      estimate = (await controller.storage?.storageEstimate?.()) || null;
    } catch {
      estimate = null;
    }
    try {
      persisted = (await navigator.storage?.persisted?.()) ?? null;
    } catch {}
    if (!diskNote) diskSizeGb = clampDiskSize(controller.prefs.virtualDiskGb);
  }

  async function applyDiskSize(): Promise<void> {
    // Browsers decide the real storage quota. We can only request persistent storage
    // and reserve a virtual disk size for the file system layer.
    diskBusy = true;
    diskNote = '';
    const wanted = clampDiskSize(diskSizeGb);
    diskSizeGb = wanted;
    try {
      if (navigator.storage?.persist) {
        await navigator.storage.persist();
      }
      persisted = (await navigator.storage?.persisted?.()) ?? persisted;
      const storage = controller.storage as unknown as { setSystemMetadata?: (key: string, value: unknown) => Promise<unknown> } | null;
      if (storage?.setSystemMetadata) await storage.setSystemMetadata('virtualDiskGb', wanted);
      controller.prefs.virtualDiskGb = wanted;
      controller.savePrefs();
      estimate = (await controller.storage?.storageEstimate?.()) || estimate;
    } catch (error) {
      diskNote = error instanceof Error ? error.message : String(error);
    } finally {
      diskBusy = false;
    }
  }

  async function clearSiteStorage(): Promise<void> {
    const ok = await controller.confirm({ title: 'Clear all HummingOS data?', message: 'This removes files, apps, accounts and settings stored in this browser.', confirmLabel: 'Clear data', danger: true });
    if (!ok) return;
    try {
      if (navigator.storage?.getDirectory) {
        const root = await navigator.storage.getDirectory();
        for await (const [name] of (root as any).entries()) {
          try { await root.removeEntry(name, { recursive: true }); } catch {}
        }
      }
      controller.showToast('Browser data cleared. Reload to start fresh.');
    } catch (error) {
      controller.showToast(error instanceof Error ? error.message : String(error), 'error');
    }
  }

  onMount(() => {
    let cancelled = false;
    (async () => {
      for (const item of WALLPAPERS) {
        if (cancelled) return;
        if (!item.file) continue;
        await loadPreview(item.id, item.file);
      }
    })();
    void refreshEstimate();
    (async () => {
      try {
        const storage = controller.storage as unknown as {
          getSystemMetadata?: (key: string, fallback?: unknown) => Promise<unknown>;
          setSystemMetadata?: (key: string, value: unknown) => Promise<unknown>;
        } | null;
        const saved = Number(await storage?.getSystemMetadata?.('virtualDiskGb', 0));
        diskSizeGb = clampDiskSize(saved > 0 ? saved : controller.prefs.virtualDiskGb);
        if (saved > 10) {
          try { await storage?.setSystemMetadata?.('virtualDiskGb', diskSizeGb); } catch {}
        }
        if (controller.prefs.virtualDiskGb !== diskSizeGb) {
          controller.prefs.virtualDiskGb = diskSizeGb;
          controller.savePrefs();
        }
        customAccent = controller.prefs.accentColor || '#2f7fb8';
      } catch {}
    })();
    return () => { cancelled = true; };
  });

  function applyWallpaper(): void {
    controller.setWallpaper(selectedWallpaper);
    controller.showToast('Desktop background applied');
  }

  async function onAvatarPicked(event: Event): Promise<void> {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file || !account) return;
    avatarError = '';
    avatarBusy = true;
    try {
      await controller.updateAvatar(account.id, file);
    } catch (error) {
      avatarError = error instanceof Error ? error.message : String(error);
    } finally {
      avatarBusy = false;
    }
  }

  async function removePicture(): Promise<void> {
    if (!account) return;
    avatarError = '';
    try {
      await controller.removeAvatar(account.id);
    } catch (error) {
      avatarError = error instanceof Error ? error.message : String(error);
    }
  }

  async function onHmngPicked(event: Event): Promise<void> {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    installBusy = true;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      await controller.promptInstallHmng(bytes, file.name);
    } catch (error) {
      controller.showToast(error instanceof Error ? error.message : String(error), 'error');
    } finally {
      installBusy = false;
    }
  }

  async function onHtmlPicked(event: Event): Promise<void> {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    try {
      if (file.size > 4 * 1024 * 1024) throw new Error('HTML apps up to 4 MB can be imported here. Use an HMNG package for larger apps.');
      const text = await file.text();
      await controller.installHtmlText(text, file.name);
    } catch (error) {
      controller.showToast(error instanceof Error ? error.message : String(error), 'error');
    }
  }

  function toggleAppPermission(app: AppRecord, permission: Permission): void {
    const granted = app.grantedPermissions || [];
    const next = granted.includes(permission) ? granted.filter(item => item !== permission) : [...granted, permission];
    void controller.setAppPermissions(app.id, next);
  }

  function runtimeLabel(app: AppRecord): string {
    return app.runtime === 'hmng' ? 'HMNG executable' : 'HTML application';
  }

  function setTaskbarTransparency(value: number): void {
    controller.prefs.taskbarTransparencyCustom = true;
    controller.prefs.taskbarTransparency = Math.max(0, Math.min(90, Number(value) || 0));
  }

  function setTopBarTransparency(value: number): void {
    controller.prefs.topBarTransparency = Math.max(0, Math.min(90, Number(value) || 0));
  }

  function setAppCornerRadius(value: number): void {
    controller.prefs.appCornerRadius = Math.max(0, Math.min(24, Math.round(Number(value) || 0)));
  }

  function setPopupCornerRadius(value: number): void {
    controller.prefs.popupCornerRadius = Math.max(0, Math.min(24, Math.round(Number(value) || 0)));
  }

  function setAppIconRadius(value: number): void {
    controller.prefs.appIconRadius = Math.max(0, Math.min(50, Math.round(Number(value) || 0)));
  }

  function setAppIconSize(value: number): void {
    controller.prefs.appIconSize = Math.max(24, Math.min(64, Math.round(Number(value) || 0)));
  }
</script>

<div class="settings-app">
  <aside class="settings-sidebar">
    <b>Settings</b>
    <label class="settings-search">
      <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10.5 10.5L14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
      <input id="settings-search" type="search" placeholder="Search settings" aria-label="Search settings" autocomplete="off" spellcheck="false" bind:value={searchQuery} />
    </label>
    {#each sectionIds as id}
      <button type="button" class:active={activeSection === id} data-settings-jump={id} onclick={() => jumpTo(id)}>{sectionLabels[id] || id}</button>
    {/each}
  </aside>
  <div class="settings-page" bind:this={page} onscroll={syncActive}>
    <p class="settings-search-empty" id="settings-search-empty" hidden={!searchEmpty}>No settings match your search.</p>
    <section class="settings-account" id="settings-account">
      <h2>Account</h2>
      <div class="settings-account-row">
        <span class="settings-account-avatar" aria-hidden="true">
          {#if controller.avatar}<img src={controller.avatar} alt="" />{:else}{initialsFor(controller.displayName)}{/if}
        </span>
        <div class="settings-account-info">
          <b>{controller.displayName}</b>
        </div>
        <button type="button" class="settings-signin" data-action="signin" onclick={() => controller.openSignInPrompt()}>{account ? 'Switch account' : 'Sign in'}</button>
      </div>
      <div class="settings-picture-actions">
        <input bind:this={avatarInput} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden onchange={onAvatarPicked} />
        <button type="button" class="settings-picture-button" disabled={!account || avatarBusy} onclick={() => avatarInput?.click()}>{avatarBusy ? 'Saving picture…' : account?.avatar ? 'Change picture' : 'Choose profile picture'}</button>
        {#if account?.avatar}
          <button type="button" class="settings-picture-button" disabled={avatarBusy} onclick={removePicture}>Remove picture</button>
        {/if}
      </div>
      {#if avatarError}<p class="settings-avatar-error" role="alert">{avatarError}</p>{/if}
      <label class="setting-check">
        <span><b>Login screen when HummingOS opens</b></span>
        <input id="lock-on-open" type="checkbox" checked={controller.prefs.lockOnOpen} onchange={event => controller.setLockOnOpen((event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-check settings-select-row">
        <span><b>Automatic locking</b></span>
        <select id="auto-lock-minutes" value={String(controller.prefs.autoLockMinutes)} onchange={event => controller.setAutoLockMinutes(Number((event.currentTarget as HTMLSelectElement).value))}>
          {#each AUTO_LOCK_OPTIONS as option (option.value)}
            <option value={String(option.value)}>{option.label}</option>
          {/each}
        </select>
      </label>
    </section>

    <section id="settings-appearance">
      <h2>Appearance</h2>
      <div class="theme-grid">
        {#each THEMES as theme (theme.id)}
          <button type="button" class={controller.prefs.theme === theme.id ? 'selected' : ''} data-theme-choice={theme.id} onclick={() => controller.setTheme(theme.id as ThemeName)}><i class="swatch {theme.id}"></i>{theme.label}</button>
        {/each}
      </div>
      <label class="setting-range">
        <span><b>Accent color</b></span>
        <input type="color" id="accent-color" value={customAccent} oninput={event => { customAccent = (event.currentTarget as HTMLInputElement).value; controller.setPref('accentColor', customAccent); }} />
      </label>
      <label class="setting-check settings-select-row">
        <span><b>Text size</b></span>
        <select id="font-scale" value={String(controller.prefs.fontScale)} onchange={event => controller.setPref('fontScale', Number((event.currentTarget as HTMLSelectElement).value))}>
          <option value="90">Small (90%)</option>
          <option value="100">Normal (100%)</option>
          <option value="110">Large (110%)</option>
          <option value="120">Extra large (120%)</option>
        </select>
      </label>
      <label class="setting-check settings-select-row">
        <span><b>Desktop zoom</b></span>
        <select id="zoom-level" value={String(controller.prefs.zoomLevel)} onchange={event => controller.setZoomLevel(Number((event.currentTarget as HTMLSelectElement).value))}>
          <option value="75">75%</option>
          <option value="80">80%</option>
          <option value="90">90%</option>
          <option value="100">100%</option>
          <option value="110">110%</option>
          <option value="125">125%</option>
          <option value="150">150%</option>
        </select>
      </label>
      <label class="setting-check">
        <span><b>Hummingbird app icons</b></span>
        <input id="hummingbird-icons" type="checkbox" checked={controller.prefs.hummingbirdIcons} onchange={event => controller.setPref('hummingbirdIcons', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-check">
        <span><b>Monochrome app icons</b></span>
        <input id="monochrome-icons" type="checkbox" checked={controller.prefs.monochromeIcons} onchange={event => controller.setPref('monochromeIcons', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-check">
        <span><b>Colorize monochrome icons</b></span>
        <input id="monochrome-icon-tint" type="checkbox" checked={controller.prefs.monochromeIconTint} onchange={event => controller.setPref('monochromeIconTint', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      {#if controller.prefs.monochromeIconTint}
        <label class="setting-range">
          <span><b>Monochrome icon color</b></span>
          <input id="monochrome-icon-color" type="color" value={controller.prefs.monochromeIconColor} oninput={event => controller.setPref('monochromeIconColor', (event.currentTarget as HTMLInputElement).value)} />
          <output>{controller.prefs.monochromeIconColor}</output>
        </label>
      {/if}
      <label class="setting-range">
        <span><b>App icon size</b></span>
        <input id="app-icon-size" type="range" min="24" max="64" step="1" value={controller.prefs.appIconSize} oninput={event => setAppIconSize(Number((event.currentTarget as HTMLInputElement).value))} onchange={() => controller.savePrefs()} />
        <output id="app-icon-size-value">{controller.prefs.appIconSize}px</output>
      </label>
      <label class="setting-range">
        <span><b>App window corner roundness</b></span>
        <input id="app-corner-radius" type="range" min="0" max="24" step="1" value={controller.prefs.appCornerRadius} oninput={event => setAppCornerRadius(Number((event.currentTarget as HTMLInputElement).value))} onchange={() => controller.savePrefs()} />
        <output id="app-corner-radius-value">{controller.prefs.appCornerRadius}px</output>
      </label>
      <label class="setting-range">
        <span><b>Popup corner roundness</b><small>Launcher, quick settings, menus, notifications and dialogs.</small></span>
        <input id="popup-corner-radius" type="range" min="0" max="24" step="1" value={controller.prefs.popupCornerRadius} oninput={event => setPopupCornerRadius(Number((event.currentTarget as HTMLInputElement).value))} onchange={() => controller.savePrefs()} />
        <output id="popup-corner-radius-value">{controller.prefs.popupCornerRadius}px</output>
      </label>
      <label class="setting-range">
        <span><b>App icon roundness</b></span>
        <input id="app-icon-radius" type="range" min="0" max="50" step="1" value={controller.prefs.appIconRadius} oninput={event => setAppIconRadius(Number((event.currentTarget as HTMLInputElement).value))} onchange={() => controller.savePrefs()} />
        <output id="app-icon-radius-value">{controller.prefs.appIconRadius}%</output>
      </label>
      <label class="setting-check">
        <span><b>Animations</b></span>
        <input id="animations" type="checkbox" checked={controller.prefs.animations} onchange={event => controller.setPref('animations', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
    </section>

    <section id="settings-background">
      <h2>Desktop background</h2>
      <div class="wall-grid">
        {#each WALLPAPERS as item (item.id)}
          <button type="button" class={selectedWallpaper === item.id ? 'selected' : ''} data-wall-choice={item.id} onclick={() => { chosenWallpaper = item.id; }}>
            {#if item.file}
              <img class="wall-swatch" src={previews[item.id] || 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='} data-wallpaper-preview={item.id} alt="" loading="lazy" decoding="async" />
            {:else}
              <span class="wall-swatch wall-swatch-flurry" data-wallpaper-preview={item.id} aria-hidden="true"></span>
            {/if}
            <b>{item.label}</b>
          </button>
        {/each}
      </div>
      <div class="wall-apply-row">
        <span>{selectedWallpaper === controller.prefs.wallpaper ? 'Current background' : 'Background selected — not applied yet'}</span>
        <button type="button" data-wall-apply disabled={selectedWallpaper === controller.prefs.wallpaper} onclick={applyWallpaper}>Apply</button>
      </div>
    </section>

    <section id="settings-taskbar">
      <h2>Home taskbar</h2>
      <div class="theme-grid taskbar-mode-grid">
        <button type="button" class={controller.prefs.taskbarMode === 'docked' ? 'selected' : ''} data-taskbar-mode="docked" onclick={() => controller.setPref('taskbarMode', 'docked')}><i class="swatch docked"></i>Docked</button>
        <button type="button" class={controller.prefs.taskbarMode === 'floating' ? 'selected' : ''} data-taskbar-mode="floating" onclick={() => controller.setPref('taskbarMode', 'floating')}><i class="swatch floating"></i>Floating island</button>
      </div>
      <label class="setting-check">
        <span><b>Island top bar</b><small>Show the clock, search and About bird in a full-width macOS-style bar at the top when the taskbar is a floating island.</small></span>
        <input id="island-top-bar" type="checkbox" checked={controller.prefs.islandTopBar} onchange={event => controller.setPref('islandTopBar', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-range">
        <span><b>Top bar transparency</b><small>Used by the full-width top bar.</small></span>
        <input id="top-bar-transparency" type="range" min="0" max="90" step="1" value={controller.prefs.topBarTransparency} oninput={event => setTopBarTransparency(Number((event.currentTarget as HTMLInputElement).value))} onchange={() => controller.savePrefs()} />
        <output id="top-bar-transparency-value">{controller.prefs.topBarTransparency}%</output>
      </label>
      <label class="setting-check">
        <span><b>Liquid glass</b><small>Applies to the Home taskbar and the top bar.</small></span>
        <input id="taskbar-liquid-glass" type="checkbox" checked={controller.prefs.taskbarLiquidGlass} onchange={event => controller.setPref('taskbarLiquidGlass', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-check">
        <span><b>Automatically hide Home taskbar</b></span>
        <input id="taskbar-autohide" type="checkbox" checked={controller.prefs.taskbarAutoHide} onchange={event => controller.setPref('taskbarAutoHide', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-range">
        <span><b>Taskbar transparency</b><small>Light theme starts solid white. Floating island and dark themes start at 45%.</small></span>
        <input id="taskbar-transparency" type="range" min="0" max="90" step="1" value={controller.taskbarTransparencyEffective} oninput={event => setTaskbarTransparency(Number((event.currentTarget as HTMLInputElement).value))} onchange={() => controller.savePrefs()} />
        <output id="taskbar-transparency-value">{controller.taskbarTransparencyEffective}%</output>
      </label>
      <label class="setting-check">
        <span><b>Transparent app while dragging</b><small>The dragged app icon or window becomes transparent. The taskbar stays normal.</small></span>
        <input id="taskbar-drag-transparent" type="checkbox" checked={controller.prefs.taskbarDragTransparent} onchange={event => controller.setPref('taskbarDragTransparent', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-check settings-select-row">
        <span><b>Icon size</b></span>
        <select id="taskbar-icon-size" value={controller.prefs.taskbarIconSize} onchange={event => controller.setPref('taskbarIconSize', (event.currentTarget as HTMLSelectElement).value as 'small' | 'normal' | 'large')}>
          <option value="small">Small</option>
          <option value="normal">Normal</option>
          <option value="large">Large</option>
        </select>
      </label>
      <label class="setting-check">
        <span><b>Show seconds in clock</b></span>
        <input id="taskbar-show-seconds" type="checkbox" checked={controller.prefs.taskbarShowSeconds} onchange={event => controller.setPref('taskbarShowSeconds', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-check">
        <span><b>24-hour clock</b></span>
        <input id="clock-24h" type="checkbox" checked={controller.prefs.clock24Hour} onchange={event => controller.setPref('clock24Hour', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
    </section>

    <section id="settings-desktop">
      <h2>Desktop</h2>
      <label class="setting-check">
        <span><b>Show desktop icons</b></span>
        <input id="show-desktop-icons" type="checkbox" checked={controller.prefs.showDesktopIcons} onchange={event => controller.setPref('showDesktopIcons', (event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-check">
        <span><b>Reduce motion</b></span>
        <input id="reduce-motion" type="checkbox" checked={controller.prefs.reduceMotion} onchange={event => controller.setReduceMotion((event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <div class="settings-action-row">
        <button type="button" class="settings-startup" onclick={() => { controller.resetPrefs(); customAccent = controller.prefs.accentColor; controller.showToast('Desktop settings reset'); }}>Reset desktop settings</button>
      </div>
    </section>

    <section id="settings-browser">
      <h2>Launch tab</h2>
      <label class="field">
        <b>Open HummingOS in</b>
        <select id="hummingos-launch-mode" value={controller.prefs.browserOpenMode} onchange={event => { controller.prefs.browserOpenMode = (event.currentTarget as HTMLSelectElement).value as 'normal' | 'about:blank' | 'blob'; controller.savePrefs(); }}>
          <option value="normal">Normal page</option>
          <option value="about:blank">about:blank</option>
          <option value="blob">blob:</option>
        </select>
      </label>
      <p>When you revisit the HummingOS page, it shows a launch button for this mode. The button opens HummingOS in a new browser tab with a blob or about:blank address. Each launch gets a new blob address.</p>
    </section>

    <section id="settings-applications">
      <h2>Applications</h2>
      <div class="settings-app-actions">
        <input bind:this={hmngInput} type="file" accept=".hmng,application/x-hummingos-package" hidden onchange={onHmngPicked} />
        <input bind:this={htmlInput} type="file" accept=".html,.htm,text/html" hidden onchange={onHtmlPicked} />
        <button type="button" class="settings-startup" disabled={installBusy} onclick={() => hmngInput?.click()}>Install .hmng package</button>
        <button type="button" class="settings-startup" disabled={installBusy} onclick={() => htmlInput?.click()}>Import HTML app</button>
      </div>
      {#if controller.storage?.storageEstimate}
        <div class="settings-storage">
          <div class="settings-storage-bar"><i style={`width:${storagePercent}%`}></i></div>
          <small>{estimate?.quota ? `${formatBytes(estimate.usage)} used of ${formatBytes(estimate.quota)}` : 'Storage usage is not available.'}</small>
          <button type="button" class="settings-link" onclick={() => void refreshEstimate()}>Refresh</button>
        </div>
      {/if}
      {#if installedApps.length}
        <div class="settings-apps">
          {#each installedApps as app (app.id)}
            <div class="settings-app-card">
              <div class="settings-app-head">
                {#if appIconSource(app)}<span class="settings-app-icon"><AppIcon {app} hummingbird={controller.prefs.hummingbirdIcons} /></span>{/if}
                <div class="settings-app-title">
                  <b>{app.name}</b>
                  <small>v{app.version} · {runtimeLabel(app)} · {app.source === 'custom' ? 'HTML/custom app' : app.packageSize ? formatBytes(app.packageSize) : 'installed'}{app.signed ? ' · signed' : ''}</small>
                </div>
              </div>
              {#if app.permissions.length}
                <div class="settings-app-perms">
                  {#each app.permissions as permission (permission)}
                    <label title={permissionInfo(permission)?.description || ''}>
                      <input type="checkbox" checked={(app.grantedPermissions || []).includes(permission)} onchange={() => toggleAppPermission(app, permission)} />
                      <span>{permissionInfo(permission)?.title || permission}</span>
                    </label>
                  {/each}
                </div>
              {:else}
                <p class="settings-app-noperms">No permissions requested.</p>
              {/if}
              <div class="settings-app-actions">
                <button type="button" onclick={() => controller.openApp(app.id)}>Open</button>
                <button type="button" class="settings-uninstall" onclick={() => void controller.uninstallApp(app.id)}>Uninstall</button>
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <p class="settings-apps-empty">No installed applications yet.</p>
      {/if}
    </section>

    <section id="settings-files">
      <h2>Files &amp; disk</h2>
      <label class="setting-range">
        <span><b>Disk size</b></span>
        <input id="disk-size" type="number" min="1" max="10" step="1" value={diskSizeGb} oninput={event => { diskSizeGb = clampDiskSize((event.currentTarget as HTMLInputElement).value); }} />
        <output>GB</output>
      </label>
      <div class="settings-action-row">
        <button type="button" class="settings-startup" id="disk-apply" disabled={diskBusy} onclick={applyDiskSize}>{diskBusy ? 'Applying…' : 'Set disk size'}</button>
        <button type="button" class="settings-startup" onclick={() => void refreshEstimate()}>Refresh storage</button>
      </div>
      {#if diskNote}<p class="settings-inline-note" id="disk-note">{diskNote}</p>{/if}
      <div class="settings-storage">
        <div class="settings-storage-bar"><i style={`width:${storagePercent}%`}></i></div>
        <small>{estimate?.quota ? `${formatBytes(estimate.usage)} used of ${formatBytes(estimate.quota)} available (${storagePercent}%)` : 'Storage usage is not available in this browser.'} · {controller.storage?.opfsAvailable ? 'OPFS + IndexedDB' : 'IndexedDB'}{persisted === null ? '' : persisted ? ' · persistent' : ' · best effort'}</small>
      </div>
      <div class="settings-action-row">
        <button type="button" class="settings-startup settings-logout" onclick={() => void clearSiteStorage()}>Clear browser data</button>
      </div>
    </section>

    <section id="settings-network">
      <h2>Network</h2>
      <dl class="settings-network">
        <div><dt>Protocol</dt><dd>{controller.networkInfo.protocol}</dd></div>
        <div><dt>Host</dt><dd>{controller.networkInfo.host || 'Local file'}</dd></div>
        <div><dt>Origin</dt><dd>{controller.networkInfo.origin}</dd></div>
        <div><dt>Proxy</dt><dd>{controller.networkInfo.proxy}</dd></div>
        <div><dt>WebSocket</dt><dd>{controller.networkInfo.webSocket}</dd></div>
      </dl>
      <p>Lightweight mode is in HummingWeb → Customize HummingProxy → Browsing mode. It loads sites directly with your internet connection and no proxy.</p>
    </section>

    <section id="settings-about">
      <h2>About this desktop</h2>
      <div class="settings-action-row">
        <button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen" onclick={() => controller.logout()}>Log out / Lock screen</button>
        <button type="button" data-action="startup" class="settings-startup" onclick={() => controller.returnToStartup()}>Return to startup</button>
      </div>
    </section>
  </div>
</div>
