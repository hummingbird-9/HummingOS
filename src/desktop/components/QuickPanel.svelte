<script lang="ts">
  import { onMount } from 'svelte';
  import type { DesktopController } from '../controller.svelte';
  import AppIcon from './AppIcon.svelte';

  let { controller }: { controller: DesktopController } = $props();

  let now = $state(new Date());
  let timer: ReturnType<typeof setInterval> | null = null;

  onMount(() => {
    now = new Date();
    timer = setInterval(() => { now = new Date(); }, 1000);
    return () => { if (timer) clearInterval(timer); };
  });

  const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const monthLabel = $derived(now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }));
  const calendar = $derived.by(() => {
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: Array<number | null> = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    while (cells.length % 7) cells.push(null);
    return cells;
  });
  const longDate = $derived(now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' }));
  const todayDay = $derived(now.getDate());
  const timeText = $derived(controller.clock.time || now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }));
</script>

<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings">
  <div class="os-panel-heading">
    <strong>Quick settings</strong>
    <small>{controller.clock.date}</small>
  </div>

  <div class="os-quick-clock">
    <span class="os-quick-time">{timeText}</span>
    <span class="os-quick-date">{longDate}</span>
  </div>

  <div class="os-quick-grid">
    <button type="button" onclick={() => controller.toggleTheme()}><span class="os-quick-icon os-quick-theme-glyph" aria-hidden="true"></span><b>Appearance</b></button>
    <button type="button" onclick={() => controller.openApp('games')}><span class="os-quick-icon" aria-hidden="true"><AppIcon app={controller.appFor('games')} hummingbird={controller.prefs.hummingbirdIcons} /></span><b>Games</b></button>
    <button type="button" onclick={() => controller.openApp('browser')}><span class="os-quick-icon" aria-hidden="true"><AppIcon app={controller.appFor('browser')} hummingbird={controller.prefs.hummingbirdIcons} /></span><b>Browser</b></button>
    <button type="button" onclick={() => controller.openApp('settings')}><span class="os-quick-icon" aria-hidden="true"><AppIcon app={controller.appFor('settings')} hummingbird={controller.prefs.hummingbirdIcons} /></span><b>Settings</b></button>
  </div>

  <div class="os-quick-section">
    <b>Calendar</b>
    <div class="os-quick-calendar">
      <div class="os-quick-calendar-head"><span>{monthLabel}</span></div>
      <div class="os-quick-calendar-week">{#each weekdays as d}<span>{d}</span>{/each}</div>
      <div class="os-quick-calendar-days">
        {#each calendar as day}
          {#if day === null}<span class="blank"></span>{:else}<span class={day === todayDay ? 'today' : ''}>{day}</span>{/if}
        {/each}
      </div>
    </div>
  </div>

  <div class="os-quick-section">
    <b>Network</b>
    <dl class="os-quick-network">
      <div><dt>Protocol</dt><dd>{controller.networkInfo.protocol}{controller.networkInfo.secure ? ' (secure)' : ''}</dd></div>
      <div><dt>Host</dt><dd>{controller.networkInfo.host || 'Local file'}</dd></div>
      <div><dt>Proxy</dt><dd>{controller.networkInfo.proxy}</dd></div>
      <div><dt>WebSocket</dt><dd>{controller.networkInfo.webSocket}</dd></div>
      <div><dt>State</dt><dd>{controller.networkInfo.online ? 'Online' : 'Offline'}</dd></div>
    </dl>
  </div>

</section>
