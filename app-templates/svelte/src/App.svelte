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
  .app { max-width: 560px; margin: 48px auto; padding: 28px; border-radius: 14px; background: #fff; box-shadow: 0 8px 30px #1d273122; text-align: center; }
  h1 { margin: 8px 0; font-size: 26px; color: #1d2731; }
  p { line-height: 1.5; color: #465566; }
  button { padding: 10px 16px; border: 0; border-radius: 8px; background: #ff3e00; color: #fff; font-size: 15px; cursor: pointer; }
</style>
