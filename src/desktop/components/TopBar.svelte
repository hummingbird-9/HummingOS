<script lang="ts">
  import type { DesktopController } from '../controller.svelte';

  let { controller }: { controller: DesktopController } = $props();

  function toggleMaxLike(): void {
    controller.closePanels();
    controller.openContextMenu(12, 44);
  }
</script>

<header class="os-topbar">
  <div class="os-top-left">
    <div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech" /><span>HummingOS</span></div>
    <button class="os-top-button" onclick={() => controller.toggleLauncher()}>Activities</button>
    <span class="os-top-separator"></span>
    <span class="os-workspace-label">Desktop</span>
  </div>
  <div class="os-top-right">
    <button class="os-top-button os-status" onclick={() => controller.toggleQuick()}><span>◖◗</span> <span>Browser mode</span></button>
    <button class="os-clock" onclick={() => controller.toggleQuick()} aria-label="Quick settings and clock">
      <strong>{controller.clock.time}</strong>
      <small>{controller.clock.date}</small>
    </button>
  </div>
</header>
