<script lang="ts">
  import type { DesktopController } from '../controller.svelte';

  let { controller }: { controller: DesktopController } = $props();
</script>

<div class="about-app">
  <img src="./assets/humminglogo.png" alt="humming[bird]Tech" />
  <h2>HummingOS</h2>
  <p>Browser desktop · JavaScript mode</p>
  <dl>
    <div><dt>Environment</dt><dd>JavaScript only</dd></div>
    <div><dt>Platform</dt><dd>HummingOS {controller.version}</dd></div>
    <div><dt>Storage</dt><dd>{controller.storage?.opfsAvailable ? 'OPFS + IndexedDB' : 'IndexedDB'}</dd></div>
    <div><dt>Desktop</dt><dd>HummingOS shell (Svelte 5)</dd></div>
    <div><dt>Applications</dt><dd>{controller.apps.length} registered</dd></div>
    <div><dt>Executables</dt><dd>HMNG packages · HTML apps</dd></div>
  </dl>
  <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p>
</div>
