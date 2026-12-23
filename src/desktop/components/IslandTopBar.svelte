<script lang="ts">
  import type { DesktopController } from '../controller.svelte';
  import { THEMES } from '../controller.svelte';

  let { controller }: { controller: DesktopController } = $props();
  const themeLabel = $derived(THEMES.find(theme => theme.id === controller.prefs.theme)?.label || controller.prefs.theme);
</script>

<header class="os-island-topbar" role="toolbar" aria-label="Island top bar">
  <button type="button" class="os-island-brand" aria-label="About HummingOS" title="About HummingOS" data-about-toggle onclick={() => controller.openAbout()}>
    <img src="./assets/humming.png" alt="" />
    <span>HummingOS</span>
  </button>
  <button type="button" class="os-island-search" aria-label="Search apps" title="Search apps" data-island-search onclick={() => controller.toggleLauncher(true)}>
    <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.4"></circle><path d="M10.4 10.4L14 14" stroke-linecap="round"></path></svg>
  </button>
  <span class="os-task-separator"></span>
  <div class="os-island-spacer"></div>
  <button type="button" class="os-island-theme" title="Switch theme" aria-label="Switch theme" data-island-theme onclick={() => controller.toggleTheme()}>{themeLabel}</button>
  <button type="button" class="os-island-date" title="Show date" aria-label="Show date" data-island-date onclick={() => controller.toggleDate()}>{controller.clock.date}</button>
  <button type="button" class="os-island-clock" title="Quick settings and clock" aria-label="Quick settings and clock" data-island-clock onclick={() => controller.toggleQuick()}>
    <strong>{controller.clock.time}</strong>
  </button>
</header>
