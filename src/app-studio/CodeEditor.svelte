<script lang="ts">
  import { untrack } from 'svelte';
  import { CodeEditor } from './editor';

  let { docKey, fileName, value, onChange }: {
    docKey: string;
    fileName: string;
    value: string;
    onChange: (value: string) => void;
  } = $props();

  let container: HTMLDivElement | undefined = $state();
  let editor: CodeEditor | undefined;

  $effect(() => {
    const host = container;
    if (!host) return;
    const instance = new CodeEditor(host, next => onChange(next));
    editor = instance;
    return () => {
      if (editor === instance) editor = undefined;
      instance.destroy();
    };
  });

  $effect(() => {
    const key = docKey;
    const name = fileName;
    void key;
    const text = untrack(() => value);
    if (editor && name) editor.setDocument(name, text);
  });
</script>

<div class="aw-code-host" bind:this={container}></div>

<style>
  .aw-code-host {
    flex: 1;
    min-height: 0;
    overflow: hidden;
    background: #14171c;
  }

  .aw-code-host :global(.cm-editor) {
    height: 100%;
    font-size: 12px;
  }

  .aw-code-host :global(.cm-scroller) {
    font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
    line-height: 1.55;
  }
</style>
