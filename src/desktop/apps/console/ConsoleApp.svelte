<script lang="ts">
  import { onMount, tick, untrack } from 'svelte';
  import { createConsoleShell, formatBootEntry } from './shell';
  import { launchNano, type NanoExitInfo, type NanoSessionHandle } from './nano';
  import type { ConsoleApi, ConsoleEntry } from './types';

  let { api }: { api: ConsoleApi } = $props();

  const shell = createConsoleShell(api);
  const bootEntries = untrack(() => Array.isArray(api.bootLog) ? api.bootLog : []);

  let entries = $state<ConsoleEntry[]>([]);
  let showBanner = $state(true);
  let showBoot = $state(true);
  let busy = $state(false);
  let inputValue = $state('');
  let cwdLabel = $state(shell.promptPath());
  let menuOpen = $state(false);
  let menuX = $state(0);
  let menuY = $state(0);
  let cursorVisible = $state(false);
  let nanoRun = $state<{ args: string[]; cwd: string } | null>(null);
  let nanoLoading = $state(false);
  let nanoError = $state('');
  let nanoHandle: NanoSessionHandle | null = null;
  let nanoMount: HTMLDivElement;

  let appEl: HTMLDivElement;
  let outputEl: HTMLDivElement;
  let inputEl: HTMLInputElement;
  let menuEl: HTMLDivElement;
  let cursorEl: HTMLSpanElement;
  let commandSerial = 0;
  let destroyed = false;

  function scrollToBottom(): void {
    if (outputEl) outputEl.scrollTop = outputEl.scrollHeight;
  }

  function closeMenu(): void {
    menuOpen = false;
  }

  function placeFloatingCursor(x: number, y: number): void {
    if (!cursorEl || !appEl) return;
    const width = 7;
    const height = 2;
    cursorEl.style.left = Math.max(0, Math.min(Math.max(0, appEl.clientWidth - width - 1), x)) + 'px';
    cursorEl.style.top = Math.max(0, Math.min(Math.max(0, appEl.clientHeight - height), y)) + 'px';
    cursorVisible = true;
  }

  function placeCursorAtPrompt(): void {
    const input = inputEl;
    if (!input?.isConnected || !appEl) {
      cursorVisible = false;
      return;
    }
    if (document.activeElement !== input) {
      cursorVisible = false;
      return;
    }
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return;
    const style = getComputedStyle(input);
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const inputRect = input.getBoundingClientRect();
    const appRect = appEl.getBoundingClientRect();
    const caret = input.selectionStart ?? input.value.length;
    const textBeforeCaret = input.value.slice(0, caret);
    const paddingLeft = parseFloat(style.paddingLeft) || 0;
    const fontSize = parseFloat(style.fontSize) || 13;
    placeFloatingCursor(
      inputRect.left - appRect.left + paddingLeft + context.measureText(textBeforeCaret).width - input.scrollLeft,
      inputRect.top - appRect.top + inputRect.height - Math.max(3, Math.round(fontSize * 0.28))
    );
  }

  function focusPrompt(): void {
    const input = inputEl;
    if (!input || input.disabled || nanoRun) return;
    input.focus({ preventScroll: true });
    const end = input.value.length;
    try { input.setSelectionRange(end, end); } catch {}
    requestAnimationFrame(() => { if (!destroyed) placeCursorAtPrompt(); });
  }

  function appendEntries(next: ConsoleEntry[]): void {
    if (!next.length) return;
    entries = [...entries, ...next];
  }

  async function handleSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (busy || destroyed) return;
    closeMenu();
    const source = inputValue.trim();
    if (!source) {
      inputValue = '';
      await tick();
      scrollToBottom();
      focusPrompt();
      return;
    }
    const promptPath = shell.promptPath();
    busy = true;
    let result;
    try {
      result = await shell.submit(source);
    } catch (error) {
      if (destroyed) return;
      busy = false;
      commandSerial += 1;
      appendEntries([{ id: -commandSerial, kind: 'error', text: error instanceof Error ? error.message : String(error) }]);
      cwdLabel = shell.promptPath();
      inputValue = '';
      await tick();
      scrollToBottom();
      focusPrompt();
      return;
    }
    if (destroyed) return;
    if (result.run?.kind === 'nano') {
      commandSerial += 1;
      const commandEntry: ConsoleEntry = { id: -commandSerial, kind: 'command', text: source, promptPath };
      appendEntries([commandEntry]);
      cwdLabel = shell.promptPath();
      inputValue = '';
      busy = false;
      cursorVisible = false;
      closeMenu();
      nanoRun = { args: result.run.args, cwd: result.run.cwd };
      nanoLoading = true;
      nanoError = '';
      await tick();
      scrollToBottom();
      await startNanoSession();
      return;
    }
    if (result.clear) {
      entries = [];
      showBanner = Boolean(result.showBanner);
      showBoot = false;
    } else {
      commandSerial += 1;
      const commandEntry: ConsoleEntry = { id: -commandSerial, kind: 'command', text: source, promptPath };
      appendEntries([commandEntry, ...result.entries]);
    }
    cwdLabel = shell.promptPath();
    inputValue = '';
    busy = false;
    await tick();
    scrollToBottom();
    focusPrompt();
  }

  async function startNanoSession(): Promise<void> {
    const run = nanoRun;
    if (!run || !nanoMount) return;
    try {
      if (nanoHandle) { nanoHandle.kill(); nanoHandle = null; }
      const handle = await launchNano({
        shell,
        args: run.args,
        cwd: run.cwd,
        mount: nanoMount,
        onExit: info => { void handleNanoExit(info); }
      });
      if (destroyed || !nanoRun || run !== nanoRun) { handle.kill(); return; }
      nanoHandle = handle;
      nanoLoading = false;
      handle.focus();
    } catch (error) {
      nanoLoading = false;
      nanoHandle = null;
      await handleNanoExit({ exitCode: 1, message: error instanceof Error ? error.message : String(error), changed: [] });
    }
  }

  async function handleNanoExit(info: NanoExitInfo): Promise<void> {
    nanoHandle = null;
    nanoRun = null;
    nanoLoading = false;
    if (destroyed) return;
    const saved = info.changed.length ? ' · ' + info.changed.length + ' file' + (info.changed.length === 1 ? '' : 's') + ' saved' : '';
    const note = info.message ? info.message : 'GNU nano closed' + saved;
    appendEntries([{ id: -(++commandSerial), kind: info.exitCode ? 'error' : 'muted', text: note }]);
    cwdLabel = shell.promptPath();
    await tick();
    scrollToBottom();
    focusPrompt();
  }

  async function handleInputKeyDown(event: KeyboardEvent): Promise<void> {
    requestAnimationFrame(() => { if (!destroyed) placeCursorAtPrompt(); });
    if (event.key === 'ArrowUp') {
      const value = shell.historyUp();
      if (value !== null) {
        event.preventDefault();
        inputValue = value;
        await tick();
        const end = inputValue.length;
        try { inputEl.setSelectionRange(end, end); } catch {}
        requestAnimationFrame(() => placeCursorAtPrompt());
      }
    } else if (event.key === 'ArrowDown') {
      const value = shell.historyDown();
      if (value !== null) {
        event.preventDefault();
        inputValue = value;
        await tick();
        const end = inputValue.length;
        try { inputEl.setSelectionRange(end, end); } catch {}
        requestAnimationFrame(() => placeCursorAtPrompt());
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const cursor = inputEl?.selectionStart ?? inputValue.length;
      const completion = shell.complete(inputValue, cursor);
      if (completion.printed) appendEntries([{ id: -(++commandSerial), kind: 'muted', text: completion.printed }]);
      inputValue = completion.value;
      await tick();
      try { inputEl.setSelectionRange(completion.cursor, completion.cursor); } catch {}
      scrollToBottom();
      placeCursorAtPrompt();
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'l') {
      event.preventDefault();
      entries = [];
      showBanner = false;
      showBoot = false;
      await tick();
      scrollToBottom();
      focusPrompt();
    } else if (event.key === 'Escape') {
      closeMenu();
    }
  }

  function handleAppKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') closeMenu();
  }

  async function handleAppClick(event: MouseEvent): Promise<void> {
    if (menuEl?.contains(event.target as Node)) return;
    if (nanoRun) {
      if ((event.target as HTMLElement | null)?.closest('.terminal-context-menu')) return;
      nanoHandle?.focus();
      return;
    }
    const input = inputEl;
    if (!input || input.disabled) return;
    if (event.target === input) {
      input.focus({ preventScroll: true });
      requestAnimationFrame(() => placeCursorAtPrompt());
      return;
    }
    if (window.getSelection()?.toString()) return;
    focusPrompt();
  }

  function handlePointerDown(event: PointerEvent): void {
    if (menuOpen && menuEl && !menuEl.contains(event.target as Node)) closeMenu();
    if (event.button !== 0 || nanoRun) return;
    const target = event.target as HTMLElement | null;
    if (!target || menuEl?.contains(target)) return;
    if (target === inputEl) {
      requestAnimationFrame(() => { if (!destroyed) placeCursorAtPrompt(); });
    }
  }

  function handleInput(): void {
    placeCursorAtPrompt();
  }

  function handleKeyUp(event: KeyboardEvent): void {
    if (event.target === inputEl) placeCursorAtPrompt();
  }

  function handleFocusIn(event: FocusEvent): void {
    if (event.target === inputEl) placeCursorAtPrompt();
  }

  function handleFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && appEl?.contains(next)) return;
    cursorVisible = false;
  }

  function handleSelectionChange(): void {
    if (document.activeElement === inputEl) requestAnimationFrame(() => { if (!destroyed) placeCursorAtPrompt(); });
  }

  function handleOutputScroll(): void {
    if (document.activeElement === inputEl) requestAnimationFrame(() => { if (!destroyed) placeCursorAtPrompt(); });
  }

  function handleWindowFocus(): void {
    if (destroyed || nanoRun) return;
    const input = inputEl;
    if (!input || input.disabled) return;
    if (document.activeElement === input || document.activeElement === document.body) focusPrompt();
    else requestAnimationFrame(() => { if (!destroyed) placeCursorAtPrompt(); });
  }

  function handleWindowBlur(): void {
    cursorVisible = false;
  }

  function showContextMenu(event: MouseEvent): void {
    event.preventDefault();
    if (!appEl) return;
    const rect = appEl.getBoundingClientRect();
    menuX = Math.max(4, Math.min(rect.width - 196, event.clientX - rect.left));
    menuY = Math.max(4, Math.min(rect.height - 214, event.clientY - rect.top));
    menuOpen = true;
  }

  async function copySelection(): Promise<void> {
    let selected = (nanoRun && nanoHandle ? nanoHandle.getSelection() : '') || window.getSelection()?.toString() || '';
    const input = inputEl;
    if (!selected && input && input.selectionStart !== input.selectionEnd) selected = input.value.slice(input.selectionStart ?? 0, input.selectionEnd ?? 0);
    if (!selected) {
      api.showToast('Select terminal text to copy.');
      return;
    }
    try {
      await navigator.clipboard.writeText(selected);
      api.showToast('Copied selected text.');
    } catch {
      const helper = document.createElement('textarea');
      helper.value = selected;
      document.body.append(helper);
      helper.select();
      try {
        document.execCommand('copy');
        api.showToast('Copied selected text.');
      } catch {
        api.showToast('Clipboard access was blocked.');
      }
      helper.remove();
    }
  }

  async function pasteText(): Promise<void> {
    const input = inputEl;
    if (!nanoRun && !input) return;
    try {
      const value = await navigator.clipboard.readText();
      if (nanoRun && nanoHandle) {
        nanoHandle.focus();
        nanoHandle.paste(value);
        return;
      }
      if (!input) return;
      input.focus();
      const start = input.selectionStart ?? input.value.length;
      const end = input.selectionEnd ?? input.value.length;
      input.setRangeText(value, start, end, 'end');
      inputValue = input.value;
      requestAnimationFrame(() => placeCursorAtPrompt());
    } catch {
      api.showToast('Clipboard access was blocked. Use Ctrl+V in the prompt.');
    }
  }

  function selectAllText(): void {
    if (!outputEl) return;
    const range = document.createRange();
    range.selectNodeContents(outputEl);
    const selection = window.getSelection();
    if (!selection) return;
    selection.removeAllRanges();
    selection.addRange(range);
  }

  async function handleContextAction(action: string): Promise<void> {
    closeMenu();
    if (nanoRun && (action === 'clear' || action === 'reset' || action === 'select-all')) return;
    if (action === 'copy') await copySelection();
    else if (action === 'paste') await pasteText();
    else if (action === 'select-all') selectAllText();
    else if (action === 'clear') { entries = []; showBanner = false; showBoot = false; }
    else if (action === 'reset') {
      entries = [];
      showBoot = false;
      showBanner = true;
      await tick();
      scrollToBottom();
      focusPrompt();
    }
    if (action === 'copy' || action === 'paste' || action === 'select-all') {
      await tick();
      placeCursorAtPrompt();
    }
  }

  function handleMenuClick(event: MouseEvent): void {
    const button = (event.target as HTMLElement).closest('[data-terminal-action]') as HTMLElement | null;
    if (button?.dataset.terminalAction) void handleContextAction(button.dataset.terminalAction);
  }

  onMount(() => {
    const onResize = () => { if (inputEl === document.activeElement) placeCursorAtPrompt(); };
    const onInputScroll = () => { if (inputEl === document.activeElement) placeCursorAtPrompt(); };
    window.addEventListener('resize', onResize);
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('selectionchange', handleSelectionChange);
    inputEl?.addEventListener('scroll', onInputScroll, { passive: true });
    scrollToBottom();
    focusPrompt();
    return () => {
      destroyed = true;
      if (nanoHandle) { nanoHandle.kill(); nanoHandle = null; }
      window.removeEventListener('resize', onResize);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('selectionchange', handleSelectionChange);
      inputEl?.removeEventListener('scroll', onInputScroll);
    };
  });
</script>

<svelte:head>
  <style>
    .os-root .os-window .console-app .terminal-floating-cursor {
      display: none;
      width: 7px !important;
      height: 2px !important;
      min-height: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      border-radius: 1px !important;
      background: currentColor !important;
      color: inherit !important;
      opacity: 1;
      pointer-events: none !important;
      animation: terminal-cursor-blink 1.2s step-end infinite !important;
    }
    .os-root .os-window .console-app .terminal-floating-cursor.is-visible {
      display: block !important;
    }
    .os-root .os-window .console-app .console-form input {
      caret-color: transparent !important;
    }
  </style>
</svelte:head>
<div
  class="console-app"
  role="application"
  aria-label="Console"
  bind:this={appEl}
  oncontextmenu={showContextMenu}
  onclick={handleAppClick}
  onpointerdown={handlePointerDown}
  onkeydown={handleAppKeyDown}
  oninput={handleInput}
  onkeyup={handleKeyUp}
  onfocusin={handleFocusIn}
  onfocusout={handleFocusOut}
>
  {#if !nanoRun}
  <div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback" bind:this={outputEl} onscroll={handleOutputScroll}>
    {#if showBanner}<p class="terminal-banner">HummingOS terminal</p>{/if}
    {#if showBoot}
      {#each bootEntries as boot}
        <p class="console-boot">{formatBootEntry(boot)}</p>
      {/each}
    {/if}
    {#each entries as item (item.id)}
      {#if item.kind === 'command'}
        <div class="terminal-command-line">
          <span class="terminal-prompt">
            <span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path">{item.promptPath}</span><span class="terminal-prompt-user">]$</span>
          </span>
          <span class="terminal-command-text">{item.text}</span>
        </div>
      {:else}
        <pre class={'terminal-result' + (item.kind === 'error' ? ' terminal-error' : item.kind === 'muted' ? ' terminal-muted' : item.kind === 'hummingfetch' ? ' hummingfetch-output' : '')}>{item.text}</pre>
      {/if}
    {/each}
    <form class={busy ? 'console-form terminal-submitted-line' : 'console-form'} onsubmit={handleSubmit}>
      <span class="terminal-prompt">
        <span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path">{cwdLabel}</span><span class="terminal-prompt-user">]$</span>
      </span>
      <input
        id="console-input"
        type="text"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        aria-label="Terminal command"
        bind:this={inputEl}
        bind:value={inputValue}
        disabled={busy}
        class={busy ? 'terminal-submitted-input' : undefined}
        onkeydown={handleInputKeyDown}
        onselect={handleInput}
      />
    </form>
  </div>
  {:else}
    <div class="console-nano-shell" data-console-nano="true">
      {#if nanoLoading}<div class="console-nano-loading" role="status">Starting GNU nano…</div>{/if}
      <div class="console-nano-terminal" bind:this={nanoMount}></div>
    </div>
  {/if}
  <div
    class="terminal-context-menu"
    id="terminal-context-menu"
    role="menu"
    tabindex="-1"
    hidden={!menuOpen}
    bind:this={menuEl}
    style="left:{menuX}px;top:{menuY}px"
    onclick={handleMenuClick}
    onkeydown={handleAppKeyDown}
  >
    <button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button>
    <button type="button" data-terminal-action="paste" role="menuitem">Paste</button>
    <button type="button" data-terminal-action="select-all" role="menuitem">Select all</button>
    <div class="terminal-context-divider"></div>
    <button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button>
    <button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button>
  </div>
  <span class={cursorVisible ? 'terminal-floating-cursor is-visible' : 'terminal-floating-cursor'} aria-hidden="true" bind:this={cursorEl}></span>
</div>
