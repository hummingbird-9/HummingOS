<script lang="ts">
  import type { AppRecord } from '../../applications/registry/types';
  import { appIconFallbackSource, appIconSource } from '../../applications/registry/types';

  let { app, hummingbird = false }: { app: AppRecord | null | undefined; hummingbird?: boolean } = $props();
  let hummingbirdFailed = $state(false);
  let failed = $state(false);
  const source = $derived((hummingbird && !hummingbirdFailed ? appIconSource(app, true) : '') || appIconSource(app, false) || appIconFallbackSource(app));

  $effect(() => {
    void app?.id;
    failed = false;
    if (!hummingbird) hummingbirdFailed = false;
  });

  function onImageError(): void {
    if (hummingbird && !hummingbirdFailed) {
      hummingbirdFailed = true;
      return;
    }
    failed = true;
  }
</script>

{#if source && !failed}
  <img class="os-app-icon-img" src={source} alt="" draggable="false" onerror={onImageError} />
{:else if app}
  <span class="os-app-icon-mark" aria-hidden="true">{app.mark || app.name.charAt(0)}</span>
{/if}
