<script lang="ts">
  import { onMount } from 'svelte';
  import type { DesktopController } from '../controller.svelte';
  import { arrangePositions, workspaceSize } from '../icon-layout';

  let { controller }: { controller: DesktopController } = $props();
  let menu: HTMLElement;
  let left = $state(0);
  let top = $state(0);

  function arrange(mode: 'top' | 'left' | 'right'): void {
    const ids = controller.desktopIconIds;
    controller.saveIconPositions(arrangePositions(ids, mode));
    controller.closePanels();
  }

  onMount(() => {
    const area = workspaceSize();
    const width = menu?.offsetWidth || 200;
    const height = menu?.offsetHeight || 190;
    left = Math.round(Math.max(6, Math.min(controller.contextMenu.x, area.width - width - 6)));
    top = Math.round(Math.max(6, Math.min(controller.contextMenu.y, area.height - height - 6)));
  });
</script>

<section class="os-context-menu" id="os-context" bind:this={menu} role="menu" style={`left:${left}px;top:${top}px`}>
  <button type="button" role="menuitem" onclick={() => arrange('top')}>Arrange icons to top</button>
  <button type="button" role="menuitem" onclick={() => arrange('left')}>Arrange icons to left</button>
  <button type="button" role="menuitem" onclick={() => arrange('right')}>Arrange icons to right</button>
  <div class="os-context-divider"></div>
  <button type="button" role="menuitem" onclick={() => { controller.closePanels(); controller.openApp('settings'); }}>Change wallpaper</button>
  <button type="button" role="menuitem" onclick={() => { controller.closePanels(); void controller.refreshDesktopItems(); controller.showToast('Desktop refreshed'); }}>Refresh desktop</button>
</section>
