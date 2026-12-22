<script lang="ts">
  import { onDestroy } from 'svelte';

  let { active = true }: { active?: boolean } = $props();

  let canvas: HTMLCanvasElement | undefined = $state();
  let stopRenderer: (() => void) | null = null;
  let runId = 0;
  let disposed = false;

  const SCRIPT_ID = 'hummingos-flurry-script';
  const SCRIPT_URL = './assets/wallpapers/flurry/flurry-background.js?v=20261222-flurry-2';

  function flurryRenderer(): ((canvas: HTMLCanvasElement) => () => void) | null {
    const renderer = (window as unknown as { HBFlurryRenderer?: unknown }).HBFlurryRenderer;
    return typeof renderer === 'function' ? renderer as (canvas: HTMLCanvasElement) => () => void : null;
  }

  function loadScript(): Promise<void> {
    return new Promise(resolve => {
      const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
      if (existing) {
        if (existing.dataset.loaded === 'true' || flurryRenderer()) { resolve(); return; }
        existing.addEventListener('load', () => resolve(), { once: true });
        existing.addEventListener('error', () => resolve(), { once: true });
        return;
      }
      const script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.src = SCRIPT_URL;
      script.async = true;
      script.addEventListener('load', () => { script.dataset.loaded = 'true'; resolve(); }, { once: true });
      script.addEventListener('error', () => resolve(), { once: true });
      document.head.appendChild(script);
    });
  }

  function stop(): void {
    runId += 1;
    const renderer = stopRenderer;
    stopRenderer = null;
    if (renderer) {
      try { renderer(); } catch {}
    }
  }

  async function start(): Promise<void> {
    stop();
    const token = runId;
    await loadScript();
    if (token !== runId || !active || disposed || !canvas) return;
    const target = canvas;
    const renderer = flurryRenderer();
    if (!renderer) return;
    const onLost = (event: Event): void => {
      event.preventDefault();
      if (token !== runId) return;
      stopRenderer = null;
    };
    target.addEventListener('webglcontextlost', onLost);
    try {
      const dispose = renderer(target);
      if (typeof dispose === 'function') {
        stopRenderer = () => {
          target.removeEventListener('webglcontextlost', onLost);
          dispose();
        };
      } else {
        target.removeEventListener('webglcontextlost', onLost);
      }
    } catch (error) {
      console.warn('[HummingOS] Flurry WebGL could not start.', error);
      target.removeEventListener('webglcontextlost', onLost);
    }
  }

  $effect(() => {
    if (!active) {
      stop();
      return;
    }
    void start();
    return () => { stop(); };
  });

  onDestroy(() => {
    disposed = true;
    stop();
  });
</script>

<div class="os-flurry" class:is-static={!active} aria-hidden="true">
  <canvas bind:this={canvas}></canvas>
</div>
