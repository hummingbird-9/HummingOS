<script lang="ts">
  import { onDestroy, onMount } from 'svelte';
  import type { DesktopController, WindowRecord } from '../controller.svelte';
  import type { AppRecord } from '../../applications/registry/types';
  import { launchHmngApp, launchHtmlApp, type LaunchedApp } from '../../applications/hmng/runtime';

  let { controller, win, app }: { controller: DesktopController; win: WindowRecord; app: AppRecord } = $props();

  let container: HTMLDivElement;
  let error = $state('');
  let loading = $state(true);
  let launched: LaunchedApp | null = null;
  let disposed = false;

  const permissions = $derived(app.grantedPermissions || []);

  $effect(() => {
    const current = permissions;
    try { launched?.setPermissions(current.slice()); } catch {}
  });

  onMount(async () => {
    try {
      const host = controller.createHostBridge(app, permissions.slice(), win.id);
      const onError = (message: string) => {
        console.error('[HummingOS] ' + app.name + ' reported an error: ' + message);
      };
      if (app.runtime === 'hmng') {
        if (!controller.storage?.appReadPackage) throw new Error('Application storage is not available.');
        const blob = await controller.storage.appReadPackage(app.id);
        if (!blob) throw new Error('The application package is missing. Install the application again.');
        const bytes = new Uint8Array(await blob.arrayBuffer());
        if (disposed) return;
        launched = await launchHmngApp({
          packageBytes: bytes,
          container,
          appId: app.id,
          title: app.name,
          permissions: permissions.slice(),
          host,
          sharedModules: controller.resolveSharedModule,
          dialogMessage: (title, text) => controller.notify(title, text),
          onError
        });
      } else {
        const files = app.files && typeof app.files === 'object' ? app.files : {};
        const entryName = String(app.entry || 'app/index.html').replace(/^app\//, '') || 'index.html';
        const html = typeof files[entryName] === 'string' ? files[entryName] : typeof app.html === 'string' && app.html ? app.html : typeof files['index.html'] === 'string' ? files['index.html'] : '';
        if (!html.trim()) throw new Error('This HTML application has no entry page.');
        const packageFiles: Record<string, string> = {};
        for (const [name, content] of Object.entries(files)) {
          if (typeof content !== 'string') continue;
          packageFiles['app/' + name.replace(/^\.?\//, '')] = content;
        }
        packageFiles['app/' + entryName] = html;
        if (disposed) return;
        launched = await launchHtmlApp({
          html,
          files: packageFiles,
          htmlBasePath: 'app/' + entryName,
          container,
          appId: app.id,
          title: app.name,
          window: app.window,
          host,
          dialogMessage: (title, text) => controller.notify(title, text),
          onError
        });
      }
      if (disposed) {
        launched?.dispose();
        launched = null;
      } else {
        loading = false;
      }
    } catch (caught) {
      if (disposed) return;
      loading = false;
      error = caught instanceof Error ? caught.message : String(caught);
      console.error('[HummingOS] ' + app.name + ' could not start', caught);
    }
  });

  onDestroy(() => {
    disposed = true;
    try { launched?.dispose(); } catch {}
    launched = null;
  });
</script>

<div class="hmng-app-wrap">
  <div class="hmng-host" bind:this={container} data-hmng-host={app.id}></div>
  {#if loading && !error}
    <div class="hmng-overlay" role="status">Starting {app.name}…</div>
  {/if}
  {#if error}
    <div class="hmng-error" role="alert">
      <b>{app.name} could not start</b>
      <p>{error}</p>
      <button type="button" onclick={() => controller.closeWindow(win.id)}>Close window</button>
    </div>
  {/if}
</div>
