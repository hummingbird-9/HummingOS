<script lang="ts">
  import type { DesktopController } from '../controller.svelte';
  import { THEMES } from '../controller.svelte';
  import AppIcon from './AppIcon.svelte';

  let { controller }: { controller: DesktopController } = $props();
  const themeLabel = $derived(THEMES.find(theme => theme.id === controller.prefs.theme)?.label || controller.prefs.theme);
</script>

<nav class="os-taskbar" data-mode={controller.prefs.taskbarMode} data-liquid={String(controller.prefs.taskbarLiquidGlass)} aria-label="Home taskbar">
  <button class="os-start-button" type="button" aria-label="Applications" onclick={() => controller.toggleLauncher()}><img src="./assets/humming.png" alt="" /></button>
  <span class="os-task-separator"></span>
  <div class="os-pinned-apps">
    {#each controller.pinnedApps as app (app.id)}
      <button type="button" data-open-app={app.id} title={app.name} aria-label={app.name} onclick={() => controller.openApp(app.id)}>
        <span class="os-pinned-icon" data-app-icon={app.id}><AppIcon app={app} hummingbird={controller.prefs.hummingbirdIcons} /></span>
      </button>
    {/each}
  </div>
  <span class="os-task-separator"></span>
  <div class="os-running-apps" id="os-running-apps">
    {#each controller.windows as win (win.id)}
      {@const app = controller.appFor(win.appId)}
      <button type="button" class="os-running-item" class:active={win.id === controller.focusedId} class:minimized={win.minimized} data-task-window={win.id} title={win.title} onclick={() => controller.toggleTaskbarWindow(win.id)}>
        {#if app}<span class="os-task-icon" data-app-icon={win.appId}><AppIcon app={app} hummingbird={controller.prefs.hummingbirdIcons} /></span>{/if}
        <small>{win.title}</small>
      </button>
    {/each}
  </div>
  <div class="os-tray">
    <button type="button" class="os-tray-theme" title="Switch theme" aria-label="Switch theme" data-theme-toggle onclick={() => controller.toggleTheme()}>{themeLabel}</button>
    <button type="button" class="os-tray-date" title="Show date" aria-label="Show date" data-date-toggle onclick={() => controller.toggleDate()}>{controller.clock.date}</button>
    <button type="button" class="os-tray-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-quick-toggle onclick={() => controller.toggleQuick()}>
      <strong>{controller.clock.time}</strong>
    </button>
  </div>
</nav>
