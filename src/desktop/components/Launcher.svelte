<script lang="ts">
  import { tick } from 'svelte';
  import type { DesktopController } from '../controller.svelte';
  import { LAUNCHER_CATEGORIES } from '../controller.svelte';
  import type { AppRecord } from '../../applications/registry/types';
  import { appIconSource } from '../../applications/registry/types';
  import { beginAppDrag, consumeAppDragClick, desktopDropPoint } from '../app-drag';
  import AppIcon from './AppIcon.svelte';

  let { controller }: { controller: DesktopController } = $props();
  let searchInput: HTMLInputElement;
  let launcher: HTMLElement;

  const matches = $derived.by(() => {
    const term = controller.launcherQuery.trim().toLowerCase();
    return controller.apps.filter((item: AppRecord) => {
      if (term) return `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(term);
      if (controller.launcherCategory === 'Favorites') return item.favorite;
      return controller.launcherCategory === 'All Applications' || item.category === controller.launcherCategory;
    });
  });

  const heading = $derived(controller.launcherQuery.trim() ? 'Search Results' : controller.launcherCategory);

  function focusSearch(): void {
    requestAnimationFrame(() => {
      if (!controller.launcherOpen || !searchInput) return;
      searchInput.focus({ preventScroll: true });
      const end = searchInput.value.length;
      try { searchInput.setSelectionRange(end, end); } catch {}
    });
  }

  function pickCategory(id: string): void {
    controller.launcherCategory = id;
    controller.launcherQuery = '';
    focusSearch();
  }

  function startDrag(event: PointerEvent, app: AppRecord): void {
    if (event.button !== 0) return;
    try { (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId); } catch {}
    beginAppDrag(event, app, controller, {
      source: 'launcher',
      onDrop: (zone, x, y) => {
        if (zone === 'taskbar') {
          controller.pinApp(app.id);
          controller.toggleLauncher(false);
          controller.showToast(app.name + ' added to taskbar');
        } else if (zone === 'desktop') {
          controller.addDesktopApp(app.id, desktopDropPoint(controller, x, y));
          controller.toggleLauncher(false);
          controller.showToast(app.name + ' added to desktop');
        }
      }
    });
  }

  function launch(app: AppRecord): void {
    if (consumeAppDragClick()) return;
    controller.openApp(app.id);
  }

  $effect(() => {
    if (controller.launcherOpen) focusSearch();
  });
</script>

<section class="os-launcher" id="os-launcher" bind:this={launcher} role="dialog" aria-label="Applications">
  <div class="os-menu-header">
    <button class="os-launch-user" id="os-user-button" type="button" title={controller.activeAccount ? 'Signed in as ' + controller.activeAccount.name : 'Sign in'} onclick={() => controller.openSignInPrompt()}>
      <span class="os-user-avatar" id="os-user-avatar">
        {#if controller.avatar}<img src={controller.avatar} alt="" />{:else}{(controller.activeAccount?.name || 'S').charAt(0).toUpperCase()}{/if}
      </span>
      <span id="os-user-name">{controller.activeAccount?.name || 'Sign in'}</span>
    </button>
    <label class="os-launch-search">
      <input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false" bind:this={searchInput} bind:value={controller.launcherQuery} />
    </label>
    <button class="os-menu-close" type="button" aria-label="Close" onclick={() => controller.toggleLauncher(false)}>×</button>
  </div>
  <div class="os-menu-content">
    <aside class="os-launch-categories" id="os-launch-categories">
      {#each LAUNCHER_CATEGORIES as category (category.id)}
        <button type="button" class:active={!controller.launcherQuery.trim() && controller.launcherCategory === category.id} data-launch-category={category.id} onclick={() => pickCategory(category.id)}>
          <span>{category.icon}</span><b>{category.label}</b>
        </button>
      {/each}
    </aside>
    <div class="os-launch-main">
      <div class="os-launch-section-heading" id="os-launch-section-heading">{heading}</div>
      <div class="os-launch-grid" id="os-launch-grid">
        {#if matches.length}
          {#each matches as item (item.id)}
            <button class="os-launch-item" type="button" data-launch-app={item.id} onpointerdown={event => startDrag(event, item)} onclick={() => launch(item)}>
              <span class="os-app-icon" data-app-icon={item.id}><AppIcon app={item} hummingbird={controller.prefs.hummingbirdIcons} /></span>
              <b>{item.name}</b>
            </button>
          {/each}
        {:else}
          <p class="os-no-results">{controller.launcherQuery.trim() ? 'No applications match your search.' : 'No applications in this category yet.'}</p>
        {/if}
      </div>
    </div>
  </div>
  <div class="os-launch-footer">
    <button type="button" class="os-launch-brand" aria-label="About HummingOS" title="About HummingOS" onclick={() => { controller.toggleLauncher(false); controller.openAbout(); }}><img src="./assets/humming.png" alt="" /></button>
    <div class="os-launch-footer-actions">
      {#if controller.activeAccount}
        <button type="button" data-action="logout" class="os-logout-button" title="Lock the desktop" onclick={() => controller.logout()}>Lock</button>
      {/if}
      <button type="button" data-action="startup" onclick={() => controller.returnToStartup()}>Startup</button>
    </div>
  </div>
</section>
