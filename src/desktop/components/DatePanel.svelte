<script lang="ts">
  import { onMount } from 'svelte';
  import type { DesktopController } from '../controller.svelte';

  let { controller }: { controller: DesktopController } = $props();

  let now = $state(new Date());
  let timer: ReturnType<typeof setInterval> | null = null;

  onMount(() => {
    now = new Date();
    timer = setInterval(() => { now = new Date(); }, 30000);
    return () => { if (timer) clearInterval(timer); };
  });

  const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const monthLabel = $derived(now.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }));
  const longDate = $derived(now.toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  const todayDay = $derived(now.getDate());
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
</script>

<section class="os-quick-panel os-date-panel" id="os-date" role="dialog" aria-label="Date">
  <div class="os-panel-heading">
    <strong>Date</strong>
    <small>{controller.clock.time}</small>
  </div>
  <div class="os-date-full">{longDate}</div>
  <div class="os-quick-section">
    <b>{monthLabel}</b>
    <div class="os-quick-calendar">
      <div class="os-quick-calendar-week">{#each weekdays as d}<span>{d}</span>{/each}</div>
      <div class="os-quick-calendar-days">
        {#each calendar as day}
          {#if day === null}<span class="blank"></span>{:else}<span class={day === todayDay ? 'today' : ''}>{day}</span>{/if}
        {/each}
      </div>
    </div>
  </div>
</section>
