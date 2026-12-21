<script lang="ts">
  import type { DesktopController } from '../controller.svelte';
  import AppIcon from './AppIcon.svelte';
  import { appIconSource } from '../../applications/registry/types';

  let { controller }: { controller: DesktopController } = $props();
</script>

<nav class="os-taskbar" aria-label="Home taskbar">
  <button class="os-start-button" type="button" aria-label="Applications" onclick={() => controller.toggleLauncher()}><img src="./assets/humming.png" alt="" /></button>
  <span class="os-task-separator"></span>
  <div class="os-pinned-apps">
    {#each controller.pinnedApps as app (app.id)}
      <button type="button" data-open-app={app.id} title={app.name} aria-label={app.name} onclick={() => controller.openApp(app.id)}>
        {#if appIconSource(app)}<span class="os-pinned-icon" data-app-icon={app.id}><AppIcon {app} /></span>{/if}
      </button>
    {/each}
  </div>
  <span class="os-task-separator"></span>
  <div class="os-running-apps" id="os-running-apps">
    {#each controller.windows as win (win.id)}
      {@const app = controller.appFor(win.appId)}
      <button type="button" class="os-running-item" class:active={win.id === controller.focusedId} class:minimized={win.minimized} data-task-window={win.id} title={win.title} onclick={() => controller.toggleTaskbarWindow(win.id)}>
        {#if app && appIconSource(app)}<span class="os-task-icon" data-app-icon={win.appId}><AppIcon {app} /></span>{/if}
        <small>{win.title}</small>
      </button>
    {/each}
  </div>
  <div class="os-tray">
    <button type="button" title="Quick settings" onclick={() => controller.toggleQuick()}>⌃</button>
    <button type="button" class="os-tray-clock" onclick={() => controller.toggleQuick()}>
      <strong>{controller.clock.time}</strong>
      <small>{controller.clock.date}</small>
    </button>
  </div>
</nav>
