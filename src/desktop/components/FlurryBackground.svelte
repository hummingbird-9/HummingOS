<script lang="ts">
  import { onDestroy } from 'svelte';

  let { active = true }: { active?: boolean } = $props();

  let canvas: HTMLCanvasElement | undefined = $state();
  let stopRenderer: (() => void) | null = null;
  let stopCanvas: (() => void) | null = null;
  let mode = $state<'webgl' | 'canvas' | 'static'>('static');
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

  function startCanvasFallback(target: HTMLCanvasElement): (() => void) | null {
    let context: CanvasRenderingContext2D | null = null;
    try { context = target.getContext('2d'); } catch {}
    if (!context) return null;
    const ctx = context;
    const colors = ['#ff4d7d', '#ffb44d', '#4dc9ff', '#7dff5c', '#c07dff', '#ff6ad5'];
    const particles = Array.from({ length: 34 }, (_, index) => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0006, vy: (Math.random() - 0.5) * 0.0006,
      radius: 50 + Math.random() * 95, phase: Math.random() * Math.PI * 2,
      color: colors[index % colors.length]
    }));
    let frame = 0;
    let stopped = false;
    function resize(): void {
      const width = Math.max(1, target.clientWidth || window.innerWidth);
      const height = Math.max(1, target.clientHeight || window.innerHeight);
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const nextWidth = Math.max(1, Math.round(width * ratio));
      const nextHeight = Math.max(1, Math.round(height * ratio));
      if (target.width === nextWidth && target.height === nextHeight) return;
      target.width = nextWidth;
      target.height = nextHeight;
      ctx.fillStyle = '#020711';
      ctx.fillRect(0, 0, target.width, target.height);
    }
    function draw(): void {
      if (stopped) return;
      frame = requestAnimationFrame(draw);
      resize();
      const w = target.width;
      const h = target.height;
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(2,7,17,0.055)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (const particle of particles) {
        particle.phase += 0.008;
        particle.x += particle.vx + Math.cos(particle.phase) * 0.00055;
        particle.y += particle.vy + Math.sin(particle.phase * 1.3) * 0.00055;
        if (particle.x < -0.2) particle.x = 1.2;
        if (particle.x > 1.2) particle.x = -0.2;
        if (particle.y < -0.2) particle.y = 1.2;
        if (particle.y > 1.2) particle.y = -0.2;
        const x = particle.x * w;
        const y = particle.y * h;
        const radius = particle.radius * (w / 1280 + 0.35) * (0.82 + 0.18 * Math.sin(particle.phase));
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, Math.max(1, radius));
        gradient.addColorStop(0, particle.color + '55');
        gradient.addColorStop(0.45, particle.color + '22');
        gradient.addColorStop(1, particle.color + '00');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, Math.max(1, radius), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    resize();
    window.addEventListener('resize', resize);
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(resize) : null;
    try { observer?.observe(target); } catch {}
    frame = requestAnimationFrame(draw);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      try { observer?.disconnect(); } catch {}
    };
  }

  function stop(): void {
    runId += 1;
    const renderer = stopRenderer;
    stopRenderer = null;
    if (renderer) {
      try { renderer(); } catch {}
    }
    const fallback = stopCanvas;
    stopCanvas = null;
    if (fallback) {
      try { fallback(); } catch {}
    }
  }

  async function start(): Promise<void> {
    stop();
    const token = runId;
    mode = 'static';
    await loadScript();
    if (token !== runId || !active || disposed || !canvas) return;
    const target = canvas;
    const renderer = flurryRenderer();
    if (renderer) {
      const onLost = (event: Event): void => {
        event.preventDefault();
        if (token !== runId) return;
        stopRenderer = null;
        mode = 'static';
      };
      target.addEventListener('webglcontextlost', onLost);
      try {
        const dispose = renderer(target);
        if (typeof dispose === 'function') {
          stopRenderer = () => {
            target.removeEventListener('webglcontextlost', onLost);
            dispose();
          };
          mode = 'webgl';
          return;
        }
      } catch (error) {
        console.warn('[HummingOS] Flurry WebGL could not start; using the canvas fallback.', error);
      }
      target.removeEventListener('webglcontextlost', onLost);
    }
    const fallback = startCanvasFallback(target);
    if (fallback) {
      stopCanvas = fallback;
      mode = 'canvas';
    }
  }

  $effect(() => {
    if (!active) {
      stop();
      mode = 'static';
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

<div class="os-flurry" class:is-static={!active || mode === 'static'} data-flurry-mode={active ? mode : 'static'} aria-hidden="true">
  <canvas bind:this={canvas}></canvas>
</div>
