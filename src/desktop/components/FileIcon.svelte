<script lang="ts">
  let { icon = 'file', size = 44 }: { icon?: string; size?: number } = $props();
</script>

<svg class="file-icon" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
  {#if icon === 'folder'}
    <path d="M4 11a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v5H4z" fill="#2f7fc4"/>
    <path d="M4 15h40a2 2 0 0 1 2 2.2l-2.4 21A3 3 0 0 1 40.6 41H7.4a3 3 0 0 1-3-2.8L2 17.2A2 2 0 0 1 4 15z" fill="#4da3e8"/>
    <path d="M5 18h38l-2.2 19.5a1 1 0 0 1-1 .5H8.2a1 1 0 0 1-1-.5z" fill="#62b4f2" opacity=".45"/>
  {:else if icon === 'home'}
    <path d="M6 22 24 7l18 15v18a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2z" fill="#4da3e8"/>
    <path d="M4 23 24 6l20 17" fill="none" stroke="#1e5d94" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M19 42V29h10v13" fill="#e8f4fd" stroke="#1e5d94" stroke-width="2"/>
  {:else if icon === 'desktop'}
    <rect x="4" y="8" width="40" height="27" rx="3" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"/>
    <rect x="8" y="12" width="32" height="19" rx="1.5" fill="#d9efff"/>
    <path d="M17 42h14M24 35v7" stroke="#1e5d94" stroke-width="3" stroke-linecap="round"/>
  {:else if icon === 'documents'}
    <path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#eef6fd" stroke="#6e94b5" stroke-width="2"/>
    <path d="M29 4v9h9" fill="#cfe5f6" stroke="#6e94b5" stroke-width="2" stroke-linejoin="round"/>
    <path d="M15 21h18M15 27h18M15 33h12" stroke="#3f86c4" stroke-width="2.4" stroke-linecap="round"/>
  {:else if icon === 'downloads'}
    <path d="M24 6v23m0 0-8-8m8 8 8-8" fill="none" stroke="#2f7fc4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M7 31v8a3 3 0 0 0 3 3h28a3 3 0 0 0 3-3v-8" fill="none" stroke="#1e5d94" stroke-width="3.4" stroke-linecap="round"/>
  {:else if icon === 'music'}
    <path d="M18 34V10l21-4v23" fill="none" stroke="#2f7fc4" stroke-width="3.5" stroke-linejoin="round"/>
    <ellipse cx="13" cy="35" rx="6" ry="4.5" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"/>
    <ellipse cx="34" cy="30" rx="6" ry="4.5" fill="#4da3e8" stroke="#1e5d94" stroke-width="2"/>
    <path d="M18 16l21-4" stroke="#4da3e8" stroke-width="3"/>
  {:else if icon === 'pictures'}
    <rect x="5" y="8" width="38" height="32" rx="3" fill="#d9efff" stroke="#1e5d94" stroke-width="2.4"/>
    <circle cx="33" cy="17" r="4" fill="#f5b83d"/>
    <path d="M8 35l11-13 8 9 5-5 8 9z" fill="#3f9b6e"/>
    <path d="M8 35l11-13 4 4.7L15 35z" fill="#56b884"/>
  {:else if icon === 'videos'}
    <rect x="5" y="7" width="38" height="34" rx="3" fill="#2f6f9f" stroke="#183f5d" stroke-width="2"/>
    <path d="M11 7v34M37 7v34" stroke="#9ad0f5" stroke-width="2" opacity=".7"/>
    <path d="M21 16l11 8-11 8z" fill="#eef8ff"/>
    <path d="M5 15h6M5 24h6M5 33h6M37 15h6M37 24h6M37 33h6" stroke="#9ad0f5" stroke-width="2"/>
  {:else if icon === 'trash'}
    <path d="M14 13h20l-2 28a3 3 0 0 1-3 2.6H19a3 3 0 0 1-3-2.6z" fill="#c9d4dd" stroke="#62717d" stroke-width="2.2"/>
    <path d="M10 12h28M19 7h10" stroke="#62717d" stroke-width="3" stroke-linecap="round"/>
    <path d="M20 20v16M28 20v16" stroke="#7f8e9a" stroke-width="2.2" stroke-linecap="round"/>
  {:else if icon === 'network'}
    <circle cx="24" cy="24" r="18" fill="#d9efff" stroke="#1e5d94" stroke-width="2.4"/>
    <ellipse cx="24" cy="24" rx="8" ry="18" fill="none" stroke="#2f7fc4" stroke-width="2.2"/>
    <path d="M6 24h36M10 14h28M10 34h28" fill="none" stroke="#2f7fc4" stroke-width="2.2"/>
  {:else if icon === 'recent-files'}
    <path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#eef6fd" stroke="#6e94b5" stroke-width="2"/>
    <path d="M29 4v9h9" fill="#cfe5f6" stroke="#6e94b5" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="24" cy="27" r="8" fill="#fff" stroke="#2f7fc4" stroke-width="2.4"/>
    <path d="M24 22v5l4 2" fill="none" stroke="#2f7fc4" stroke-width="2.4" stroke-linecap="round"/>
  {:else if icon === 'recent-locations'}
    <path d="M24 4c-8 0-14 6-14 14 0 10 14 26 14 26s14-16 14-26c0-8-6-14-14-14z" fill="#4da3e8" stroke="#1e5d94" stroke-width="2.4"/>
    <circle cx="24" cy="18" r="5" fill="#f2f9ff"/>
    <path d="M12 39a18 18 0 0 0 24 0" fill="none" stroke="#6e94b5" stroke-width="2.4" stroke-linecap="round"/>
  {:else if icon === 'drive'}
    <rect x="4" y="12" width="40" height="24" rx="4" fill="#d8e3ec" stroke="#5b7083" stroke-width="2.4"/>
    <rect x="9" y="20" width="24" height="8" rx="1.5" fill="#f8fbfd" stroke="#8aa0b4" stroke-width="1.6"/>
    <circle cx="38" cy="24" r="2.2" fill="#3f9b6e"/>
    <path d="M8 36h32" stroke="#5b7083" stroke-width="2" stroke-linecap="round"/>
  {:else if icon === 'workspace'}
    <path d="M4 15a3 3 0 0 1 3-3h11l4 4h19a3 3 0 0 1 3 3v5H4z" fill="#8a6fd4"/>
    <path d="M4 19h40a2 2 0 0 1 2 2.2l-2.4 17A3 3 0 0 1 40.6 41H7.4a3 3 0 0 1-3-2.8L2 21.2A2 2 0 0 1 4 19z" fill="#a58ee8"/>
    <rect x="17" y="24" width="14" height="10" rx="2" fill="#f2eeff" stroke="#5d45a8" stroke-width="2"/>
    <path d="M20 24v-2a4 4 0 0 1 8 0v2" fill="none" stroke="#5d45a8" stroke-width="2"/>
  {:else if icon === 'root'}
    <rect x="10" y="10" width="28" height="28" rx="5" fill="#39536b" stroke="#1c2b38" stroke-width="2.4"/>
    <rect x="17" y="17" width="14" height="14" rx="2.5" fill="#9ed0f5" stroke="#1c2b38" stroke-width="1.8"/>
    <path d="M16 4v6M24 4v6M32 4v6M16 38v6M24 38v6M32 38v6M4 16h6M4 24h6M4 32h6M38 16h6M38 24h6M38 32h6" stroke="#5b7083" stroke-width="2.6" stroke-linecap="round"/>
  {:else}
    <path d="M10 4h19l9 9v29a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#f8fafc" stroke="#8aa0b4" stroke-width="2"/>
    <path d="M29 4v9h9" fill="#dbe7f0" stroke="#8aa0b4" stroke-width="2" stroke-linejoin="round"/>
    {#if icon === 'text'}
      <path d="M15 21h18M15 27h18M15 33h12" stroke="#6e94b5" stroke-width="2.4" stroke-linecap="round"/>
    {:else if icon === 'code'}
      <path d="M19 21l-6 6 6 6M29 21l6 6-6 6M26 18l-4 18" fill="none" stroke="#2f7fc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    {:else if icon === 'image'}
      <rect x="14" y="20" width="20" height="15" rx="1.5" fill="#d9efff" stroke="#2f7fc4" stroke-width="1.8"/>
      <circle cx="29" cy="24.5" r="2" fill="#f5b83d"/>
      <path d="M15 34l6-7 4 4 3-3 5 6z" fill="#3f9b6e"/>
    {:else if icon === 'audio'}
      <path d="M21 32V18l11-2v13" fill="none" stroke="#2f7fc4" stroke-width="2.4" stroke-linejoin="round"/>
      <circle cx="18" cy="32" r="3.4" fill="#4da3e8"/><circle cx="29" cy="29" r="3.4" fill="#4da3e8"/>
    {:else if icon === 'video'}
      <rect x="14" y="20" width="20" height="15" rx="2" fill="#2f6f9f"/>
      <path d="M21 24l7 4-7 4z" fill="#eef8ff"/>
    {:else if icon === 'pdf'}
      <rect x="13" y="19" width="22" height="18" rx="2" fill="#d9534f"/>
      <path d="M17 24h14M17 29h11M17 34h8" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>
    {:else if icon === 'archive'}
      <rect x="14" y="19" width="20" height="18" rx="2" fill="#c9985b" stroke="#7d5a2e" stroke-width="1.8"/>
      <path d="M24 19v18" stroke="#7d5a2e" stroke-width="1.8" stroke-dasharray="3 2.5"/>
      <rect x="21.5" y="25" width="5" height="6" rx="1" fill="#f5e3c8" stroke="#7d5a2e" stroke-width="1.4"/>
    {:else if icon === 'sheet'}
      <rect x="14" y="19" width="20" height="18" rx="2" fill="#e9f7ef" stroke="#3f9b6e" stroke-width="1.8"/>
      <path d="M14 25h20M14 31h20M21 19v18M28 19v18" stroke="#58b381" stroke-width="1.4"/>
    {:else if icon === 'presentation'}
      <rect x="13" y="19" width="22" height="16" rx="2" fill="#f3efff" stroke="#8a6fd4" stroke-width="1.8"/>
      <path d="M18 28l4-4 3 3 4-5" fill="none" stroke="#8a6fd4" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M20 39l4-4 4 4" fill="none" stroke="#8a6fd4" stroke-width="2" stroke-linecap="round"/>
    {:else if icon === 'config'}
      <circle cx="24" cy="27" r="5" fill="none" stroke="#5b7083" stroke-width="2.4"/>
      <path d="M24 18v3M24 33v3M15 27h3M30 27h3M17.6 20.6l2.1 2.1M28.3 31.3l2.1 2.1M30.4 20.6l-2.1 2.1M19.7 31.3l-2.1 2.1" stroke="#5b7083" stroke-width="2.4" stroke-linecap="round"/>
    {:else if icon === 'app'}
      <rect x="14" y="19" width="20" height="19" rx="3" fill="#2f7fc4"/>
      <path d="M21 23l8 5.5-8 5.5z" fill="#eef8ff"/>
    {:else if icon === 'font'}
      <path d="M16 35l8-18 8 18M19 29h10" fill="none" stroke="#6b5bc4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    {:else}
      <path d="M15 21h18M15 27h18M15 33h10" stroke="#8aa0b4" stroke-width="2.4" stroke-linecap="round"/>
    {/if}
  {/if}
</svg>
