<script lang="ts">
  import type { AppRecord } from '../../applications/registry/types';
  import { appIconSource, appInitial } from '../../applications/registry/types';

  let { app, size }: { app: AppRecord | null | undefined; size?: number } = $props();
  const source = $derived(appIconSource(app));
</script>

{#if source}
  <img src={source} alt="" draggable="false" onerror={event => { (event.currentTarget as HTMLImageElement).hidden = true; }} />
{:else}
  {appInitial(app)}
{/if}
