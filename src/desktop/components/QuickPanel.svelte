<script lang="ts">
  import type { DesktopController } from '../controller.svelte';

  let { controller }: { controller: DesktopController } = $props();

  const now = $derived(new Date(controller.clock.time ? Date.now() : Date.now()));
  // A stable month view for the clock's current day.
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const monthLabel = today.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: Array<number | null> = [];
  for (let i = 0; i < firstWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7) cells.push(null);

  function pad(n: number): string { return String(n).padStart(2, '0'); }
</script>

<section class="os-quick-panel" id="os-quick" role="dialog" aria-label="Quick settings">
  <div class="os-panel-heading">
    <strong>Quick settings</strong>
    <small>{controller.clock.date}</small>
  </div>

  <div class="os-quick-clock">
    <span class="os-quick-time">{pad(today.getHours())}:{pad(today.getMinutes())}</span>
    <span class="os-quick-date">{today.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}</span>
  </div>

  <div class="os-quick-grid">
    <button type="button" onclick={() => controller.setTheme(controller.prefs.theme === 'light' ? 'night' : 'light')}><span>◐</span><b>Appearance</b><small>{controller.prefs.theme === 'light' ? 'Light theme' : 'Dark theme'}</small></button>
    <button type="button" onclick={() => controller.openApp('settings')}><span>▧</span><b>Settings</b><small>Desktop settings</small></button>
    <button type="button" onclick={() => controller.openApp('browser')}><span>◎</span><b>Browser</b><small>Open a window</small></button>
    <button type="button" onclick={() => controller.openApp('files')}><span>▤</span><b>Files</b><small>Workspace files</small></button>
  </div>

  <div class="os-quick-section">
    <b>Calendar</b>
    <div class="os-quick-calendar">
      <div class="os-quick-calendar-head"><span>{monthLabel}</span></div>
      <div class="os-quick-calendar-week">{#each weekdays as d}<span>{d}</span>{/each}</div>
      <div class="os-quick-calendar-days">
        {#each cells as day}
          {#if day === null}<span class="blank"></span>{:else}<span class={day === today.getDate() ? 'today' : ''}>{day}</span>{/if}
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

  <div class="os-panel-foot"><span>JavaScript desktop</span><span>{controller.networkInfo.origin}</span></div>
</section>
