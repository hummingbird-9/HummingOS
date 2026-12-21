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

  const account = $derived(controller.activeAccount);
  const installedApps = $derived(controller.apps.filter(app => app.source !== 'builtin'));
  const storagePercent = $derived.by(() => {
    if (!estimate?.quota || !estimate?.usage) return 0;
    return Math.min(100, Math.round((estimate.usage / estimate.quota) * 1000) / 10);
  });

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
  }

  onMount(() => {
    let cancelled = false;
    (async () => {
      for (const item of WALLPAPERS) {
        if (cancelled) return;
        await loadPreview(item.id, item.file);
      }
    })();
    void refreshEstimate();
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
    controller.prefs.taskbarTransparency = Math.max(0, Math.min(80, Number(value) || 0));
  }
</script>

<div class="settings-app">
  <aside class="settings-sidebar"><b>Settings</b><span class="active">▧　Appearance</span><span>▦　Desktop</span><span>ⓘ　About</span></aside>
  <div class="settings-page">
    <section class="settings-account">
      <h2>Account</h2>
      <div class="settings-account-row">
        <span class="settings-account-avatar" aria-hidden="true">
          {#if controller.avatar}<img src={controller.avatar} alt="" />{:else}{initialsFor(controller.displayName)}{/if}
        </span>
        <div class="settings-account-info">
          <b>{controller.displayName}</b>
          <small>{account ? 'Signed in on this browser' : 'Not signed in — using HummingOS as a guest'}</small>
        </div>
        <button type="button" class="settings-signin" data-action="signin" onclick={() => controller.switchAccount()}>{account ? 'Switch account' : 'Sign in'}</button>
      </div>
      <div class="settings-picture-actions">
        <input bind:this={avatarInput} type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml" hidden onchange={onAvatarPicked} />
        <button type="button" class="settings-picture-button" disabled={!account || avatarBusy} onclick={() => avatarInput?.click()}>{avatarBusy ? 'Saving picture…' : account?.avatar ? 'Change picture' : 'Choose profile picture'}</button>
        {#if account?.avatar}
          <button type="button" class="settings-picture-button" disabled={avatarBusy} onclick={removePicture}>Remove picture</button>
        {/if}
        {#if !account}<small class="settings-inline-note">Sign in first to save a profile picture for this account.</small>{/if}
      </div>
      {#if avatarError}<p class="settings-avatar-error" role="alert">{avatarError}</p>{/if}
      <label class="setting-check">
        <span><b>Login screen when HummingOS opens</b><small>Show the sign-in screen each time you open the HummingOS website.</small></span>
        <input id="lock-on-open" type="checkbox" checked={controller.prefs.lockOnOpen} onchange={event => controller.setLockOnOpen((event.currentTarget as HTMLInputElement).checked)} />
      </label>
      <label class="setting-check settings-select-row">
        <span><b>Automatic locking</b><small>Lock the desktop to the login screen after this time without activity. Choose Off to disable automatic locking.</small></span>
        <select id="auto-lock-minutes" value={String(controller.prefs.autoLockMinutes)} onchange={event => controller.setAutoLockMinutes(Number((event.currentTarget as HTMLSelectElement).value))}>
          {#each AUTO_LOCK_OPTIONS as option (option.value)}
            <option value={String(option.value)}>{option.label}</option>
          {/each}
        </select>
      </label>
      <p>Signing in is optional. This account stays in this browser. HummingOS does not check the password. Logging out locks the desktop to the login screen and keeps your account, settings and files.</p>
    </section>

    <section>
      <h2>Appearance</h2>
      <p>Choose the interface palette.</p>
      <div class="theme-grid">
        {#each THEMES as theme (theme.id)}
          <button type="button" class={controller.prefs.theme === theme.id ? 'selected' : ''} data-theme-choice={theme.id} onclick={() => controller.setTheme(theme.id as ThemeName)}><i class="swatch {theme.id}"></i>{theme.label}</button>
        {/each}
      </div>
    </section>

    <section>
      <h2>Desktop background</h2>
      <p>Choose a wallpaper, then apply it to the desktop.</p>
      <div class="wall-grid">
        {#each WALLPAPERS as item (item.id)}
          <button type="button" class={selectedWallpaper === item.id ? 'selected' : ''} data-wall-choice={item.id} onclick={() => { chosenWallpaper = item.id; }}>
            <img class="wall-swatch" src={previews[item.id] || 'data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs='} data-wallpaper-preview={item.id} alt="" loading="lazy" decoding="async" />
            <b>{item.label}</b>
          </button>
        {/each}
      </div>
      <div class="wall-apply-row">
        <span>{selectedWallpaper === controller.prefs.wallpaper ? 'Current background' : 'Background selected — not applied yet'}</span>
        <button type="button" data-wall-apply disabled={selectedWallpaper === controller.prefs.wallpaper} onclick={applyWallpaper}>Apply</button>
      </div>
    </section>

    <section>
      <h2>Home taskbar</h2>
      <label class="setting-check">
        <span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span>
        <input id="taskbar-autohide" type="checkbox" checked={controller.prefs.taskbarAutoHide} onchange={event => { controller.prefs.taskbarAutoHide = (event.currentTarget as HTMLInputElement).checked; controller.savePrefs(); }} />
      </label>
      <label class="setting-range">
        <span><b>Taskbar transparency</b><small>Increase the percentage to make the panel more transparent.</small></span>
        <input id="taskbar-transparency" type="range" min="0" max="80" step="1" value={controller.prefs.taskbarTransparency} oninput={event => setTaskbarTransparency(Number((event.currentTarget as HTMLInputElement).value))} onchange={() => controller.savePrefs()} />
        <output id="taskbar-transparency-value">{controller.prefs.taskbarTransparency}%</output>
      </label>
    </section>

    <section>
      <h2>Browser opening</h2>
      <label class="field">
        <b>Open Browser in</b>
        <select id="browser-open-mode" value={controller.prefs.browserOpenMode} onchange={event => { controller.prefs.browserOpenMode = (event.currentTarget as HTMLSelectElement).value as 'normal' | 'about:blank' | 'blob'; controller.savePrefs(); }}>
          <option value="normal">Normal page</option>
          <option value="about:blank">about:blank</option>
          <option value="blob">blob:</option>
        </select>
      </label>
      <label class="setting-check">
        <span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span>
        <input id="browser-auto-open" type="checkbox" checked={controller.prefs.browserAutoOpenMode} onchange={event => { controller.prefs.browserAutoOpenMode = (event.currentTarget as HTMLInputElement).checked; controller.savePrefs(); }} />
      </label>
      <p>about:blank and blob: use a wrapper page for the browser engine. This may keep the wrapper URL out of a normal address-bar history entry, but it does not hide network requests or records kept by websites or network services. Changes apply the next time Browser opens.</p>
    </section>

    <section>
      <h2>Applications</h2>
      <p>Install self-contained <b>.hmng</b> executables or standalone HTML apps. Installed apps appear in the launcher and keep their own storage and permissions.</p>
      <div class="settings-app-actions">
        <input bind:this={hmngInput} type="file" accept=".hmng,application/x-hummingos-package" hidden onchange={onHmngPicked} />
        <input bind:this={htmlInput} type="file" accept=".html,.htm,text/html" hidden onchange={onHtmlPicked} />
        <button type="button" class="settings-startup" disabled={installBusy} onclick={() => hmngInput?.click()}>Install .hmng package</button>
        <button type="button" class="settings-startup" disabled={installBusy} onclick={() => htmlInput?.click()}>Import HTML app</button>
      </div>
      {#if controller.storage?.storageEstimate}
        <div class="settings-storage">
          <div class="settings-storage-bar"><i style={`width:${storagePercent}%`}></i></div>
          <small>{estimate?.quota ? `${formatBytes(estimate.usage)} used of ${formatBytes(estimate.quota)} available (${storagePercent}%)` : 'Storage usage is not available in this browser.'} · {controller.storage?.opfsAvailable ? 'OPFS + IndexedDB' : 'IndexedDB'}</small>
          <button type="button" class="settings-link" onclick={() => void refreshEstimate()}>Refresh</button>
        </div>
      {/if}
      {#if installedApps.length}
        <div class="settings-apps">
          {#each installedApps as app (app.id)}
            <div class="settings-app-card">
              <div class="settings-app-head">
                {#if appIconSource(app)}<span class="settings-app-icon"><AppIcon {app} /></span>{/if}
                <div class="settings-app-title">
                  <b>{app.name}</b>
                  <small>v{app.version} · {runtimeLabel(app)} · {app.source === 'custom' ? 'HTML/custom app' : app.packageSize ? formatBytes(app.packageSize) : 'installed'}{app.signed ? ' · signed' : ''}</small>
                </div>
              </div>
              <p>{app.description}</p>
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
                <p class="settings-app-noperms">No special permissions requested.</p>
              {/if}
              <div class="settings-app-actions">
                <button type="button" onclick={() => controller.openApp(app.id)}>Open</button>
                <button type="button" class="settings-uninstall" onclick={() => void controller.uninstallApp(app.id)}>Uninstall</button>
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <p class="settings-apps-empty">No user-installed applications yet. Install a .hmng file or build one in App Studio.</p>
      {/if}
    </section>

    <section>
      <h2>Accessibility</h2>
      <label class="setting-check">
        <span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span>
        <input id="reduce-motion" type="checkbox" checked={controller.prefs.reduceMotion} onchange={event => controller.setReduceMotion((event.currentTarget as HTMLInputElement).checked)} />
      </label>
    </section>

    <section>
      <h2>About this desktop</h2>
      <p>JavaScript mode uses OPFS for workspace files and downloaded HummingOS assets. IndexedDB stores system metadata, search indexes, app state, installed applications, accounts and cache entries. The configured website proxy provides the browser engine.</p>
      <div class="settings-action-row">
        <button type="button" data-action="logout" class="settings-startup settings-logout" title="Lock HummingOS and return to the login screen" onclick={() => controller.logout()}>Log out / Lock screen</button>
        <button type="button" data-action="startup" class="settings-startup" onclick={() => controller.returnToStartup()}>Return to startup</button>
      </div>
    </section>
  </div>
</div>
