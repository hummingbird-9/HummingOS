<script lang="ts">
  import type { DesktopController } from '../controller.svelte';
  import { permissionInfo } from '../../applications/hmng/manifest';
  import AboutApp from '../apps/AboutApp.svelte';

  let { controller }: { controller: DesktopController } = $props();

  function formatBytes(bytes: number): string {
    if (!Number.isFinite(bytes) || bytes <= 0) return '0 KB';
    if (bytes < 1048576) return Math.max(1, Math.round(bytes / 1024)) + ' KB';
    return (bytes / 1048576).toFixed(2) + ' MB';
  }
</script>

<div class="os-notifications" aria-live="polite">
  {#each controller.notifications as item (item.id)}
    <div class="os-notification" class:success={item.tone === 'success'} class:error={item.tone === 'error'} role="status">
      <div class="os-notification-copy">
        <b>{item.title}</b>
        {#if item.body}<span>{item.body}</span>{/if}
      </div>
      <button type="button" aria-label="Dismiss notification" onclick={() => controller.dismissNotification(item.id)}>×</button>
    </div>
  {/each}
</div>

{#if controller.desktopFileView}
  {@const view = controller.desktopFileView}
  <div class="os-dialog-scrim" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) controller.closeDesktopFile(); }}>
    <section class="os-dialog os-desktop-file-dialog" role="dialog" aria-modal="true" aria-label={view.name}>
      <h2>{view.name}</h2>
      <p class="os-dialog-sub">{view.source === 'terminal' ? '~' + view.path.slice('/home/hummingbird'.length) : '/' + view.path}</p>
      <pre class="os-desktop-file-content">{view.content || 'This file is empty.'}</pre>
      <div class="os-dialog-actions">
        <button type="button" class="os-dialog-primary" onclick={() => controller.closeDesktopFile()}>Close</button>
      </div>
    </section>
  </div>
{/if}

{#if controller.installPrompt}
  {@const prompt = controller.installPrompt}
  <div class="os-dialog-scrim" role="presentation">
    <section class="os-dialog" role="dialog" aria-modal="true" aria-label="Application permissions">
      <h2>{prompt.updating ? 'Update ' : 'Install '}{prompt.manifest.name}?</h2>
      <p class="os-dialog-sub">{prompt.manifest.description || 'This application asks for permission before it can use part of HummingOS.'}</p>
      <dl class="os-dialog-meta">
        <div><dt>Version</dt><dd>{prompt.updating && prompt.inspection.existing ? prompt.inspection.existing.version + ' → ' : ''}{prompt.manifest.version}</dd></div>
        <div><dt>Package size</dt><dd>{formatBytes(prompt.bytes.byteLength)}</dd></div>
        <div><dt>Publisher</dt><dd>{prompt.manifest.author || prompt.inspection.publisher || 'Not stated'}</dd></div>
        <div><dt>Signature</dt><dd>{prompt.inspection.signed && prompt.inspection.signatureValid ? 'Signed and verified' : 'Not signed'}</dd></div>
      </dl>
      <div class="os-permission-list">
        <strong>Permissions</strong>
        {#each prompt.requested as permission (permission)}
          {@const info = permissionInfo(permission)}
          {@const already = prompt.updating && (prompt.inspection.existing?.grantedPermissions || []).includes(permission)}
          <label class="os-permission-row">
            <input type="checkbox" checked={prompt.selected.includes(permission) || already} disabled={already} onchange={() => controller.toggleInstallPermission(permission)} />
            <span>
              <b>{info?.title || permission}</b>
              <small>{info?.description || 'Access to this part of HummingOS.'}{already ? ' Already granted.' : ''}</small>
            </span>
          </label>
        {/each}
      </div>
      <p class="os-dialog-note">Permissions you do not allow stay blocked. You can change them later in Settings → Applications. Applications run in a sandboxed frame and cannot read the desktop directly.</p>
      <div class="os-dialog-actions">
        <button type="button" class="os-dialog-cancel" onclick={() => controller.cancelInstallPrompt()}>Cancel</button>
        <button type="button" class="os-dialog-primary" onclick={() => controller.confirmInstallPrompt()}>{prompt.updating ? 'Update' : 'Install'}</button>
      </div>
    </section>
  </div>
{/if}

{#if controller.aboutOpen}
  <div class="os-dialog-scrim" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) controller.closeAbout(); }}>
    <section class="os-dialog os-about-dialog" role="dialog" aria-modal="true" aria-label="About HummingOS">
      <AboutApp {controller} />
      <div class="os-dialog-actions">
        <button type="button" class="os-dialog-primary" onclick={() => controller.closeAbout()}>Close</button>
      </div>
    </section>
  </div>
{/if}

{#if controller.confirmPrompt}
  {@const prompt = controller.confirmPrompt}
  <div class="os-dialog-scrim" role="presentation">
    <section class="os-dialog os-dialog-small" role="dialog" aria-modal="true" aria-label={prompt.title}>
      <h2>{prompt.title}</h2>
      <p class="os-dialog-sub">{prompt.message}</p>
      <div class="os-dialog-actions">
        <button type="button" class="os-dialog-cancel" onclick={() => controller.resolveConfirm(false)}>Cancel</button>
        <button type="button" class="os-dialog-primary" class:danger={prompt.danger} onclick={() => controller.resolveConfirm(true)}>{prompt.confirmLabel}</button>
      </div>
    </section>
  </div>
{/if}
