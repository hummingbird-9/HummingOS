<script>
  let count = $state(0);
</script>

<main class="app">
  <h1>Svelte Starter</h1>
  <p>Built with Svelte 5 and TypeScript. The component is compiled into the package.</p>
  <button type="button" onclick={() => (count += 1)}>
    Count is {count}
  </button>
</main>

<style>
  .app { max-width: 560px; margin: 48px auto; padding: 28px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); box-shadow: 0 8px 30px var(--shadow); text-align: center; }
  h1 { margin: 8px 0; font-size: 26px; color: var(--text); }
  p { line-height: 1.5; color: var(--muted); }
  button { padding: 10px 16px; border: 0; border-radius: 8px; background: var(--accent); color: #fff; font-size: 15px; cursor: pointer; }
  button:hover { filter: brightness(.92); }
</style>
