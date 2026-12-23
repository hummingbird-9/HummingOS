<script lang="ts">
  import type { AppRecord } from '../../applications/registry/types';
  import { appIconFallbackSource, appIconSource } from '../../applications/registry/types';

  let { app, hummingbird = false }: { app: AppRecord | null | undefined; hummingbird?: boolean } = $props();
  let hummingbirdFailed = $state(false);
  let imageMissing = $state(false);
  const source = $derived((hummingbird && !hummingbirdFailed ? appIconSource(app, true) : '') || appIconSource(app, false) || appIconFallbackSource(app));

  $effect(() => {
    if (!hummingbird) hummingbirdFailed = false;
  });

  $effect(() => {
    void source;
    imageMissing = false;
  });

  function onImageError(): void {
    if (hummingbird && !hummingbirdFailed) {
      hummingbirdFailed = true;
      return;
    }
    imageMissing = true;
  }
</script>

{#if source && !imageMissing}
  <img class="os-app-icon-img" src={source} alt="" draggable="false" onerror={onImageError} />
{/if}
