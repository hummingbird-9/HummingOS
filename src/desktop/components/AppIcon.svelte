<script lang="ts">
  import type { AppRecord } from '../../applications/registry/types';
  import { appIconSource } from '../../applications/registry/types';

  let { app, size }: { app: AppRecord | null | undefined; size?: number } = $props();
  const source = $derived(appIconSource(app));
</script>

{#if source}
  <img src={source} alt="" draggable="false" />
{/if}
