<script lang="ts">
  import type { DesktopController } from '../controller.svelte';

  let { controller }: { controller: DesktopController } = $props();
</script>

<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings">
  <div class="os-panel-heading">
    <strong>Quick settings</strong>
    <small>{controller.clock.date}</small>
  </div>
  <div class="os-quick-grid">
    <button type="button" onclick={() => controller.toggleTheme()}><span>◐</span><b>Appearance</b><small>Change theme</small></button>
    <button type="button" onclick={() => controller.openApp('settings')}><span>▧</span><b>Wallpaper</b><small>Desktop background</small></button>
    <button type="button" onclick={() => controller.openApp('browser')}><span>◎</span><b>Browser</b><small>Open a window</small></button>
    <button type="button" onclick={() => controller.openApp('settings')}><span>⚙</span><b>Settings</b><small>Desktop settings</small></button>
  </div>
  <div class="os-panel-foot"><span>JavaScript desktop</span><span>Browser environment</span></div>
</section>
