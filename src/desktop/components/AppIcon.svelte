<script lang="ts">
  import type { AppRecord } from '../../applications/registry/types';
  import { appIconFallbackSource, appIconSource } from '../../applications/registry/types';

  let { app, hummingbird = false }: { app: AppRecord | null | undefined; hummingbird?: boolean } = $props();
  let hummingbirdFailed = $state(false);
  const normalSource = $derived(appIconSource(app, false) || appIconFallbackSource(app));
  const source = $derived(hummingbird && !hummingbirdFailed ? appIconSource(app, true) || normalSource : normalSource);

  $effect(() => {
    if (!hummingbird) hummingbirdFailed = false;
  });

  function onImageError(): void {
    if (hummingbird && !hummingbirdFailed) hummingbirdFailed = true;
  }
</script>

{#if source}
  <img class="os-app-icon-img" src={source} alt={app?.name || 'App icon'} draggable="false" onerror={onImageError} />
{/if}
