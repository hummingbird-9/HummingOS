<script lang="ts">
  import type { DesktopController } from '../controller.svelte';
  import { initialsFor } from '../../accounts/avatars';

  let { controller }: { controller: DesktopController } = $props();

  let name = $state(controller.activeAccount?.name || controller.prefs.userName || '');
  let password = $state('');
  let confirmPassword = $state('');
  let hint = $state('');
  let busy = $state(false);
  let nameInput: HTMLInputElement;
  let passwordInput: HTMLInputElement;

  const typedAccount = $derived(controller.accounts.find(account => account.name.toLowerCase() === name.trim().toLowerCase()) || null);
  const needsPasswordSetup = $derived(!typedAccount || !typedAccount.passwordHash);

  async function submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (busy) return;
    const clean = name.replace(/\s+/g, ' ').trim();
    if (!clean) {
      controller.lock.error = 'Enter a user name to sign in.';
      nameInput?.focus({ preventScroll: true });
      return;
    }
    busy = true;
    try {
      await controller.signIn(clean, password, confirmPassword, hint);
      if (controller.lock.error) {
        passwordInput?.focus({ preventScroll: true });
      } else {
        password = '';
        confirmPassword = '';
      }
    } finally {
      busy = false;
    }
  }

  function pick(account: { name: string }): void {
    if (busy) return;
    name = account.name;
    password = '';
    confirmPassword = '';
    hint = '';
    controller.lock.error = '';
    controller.lock.hint = '';
    controller.lock.attempts = 0;
    requestAnimationFrame(() => passwordInput?.focus({ preventScroll: true }));
  }

  $effect(() => {
    if (!controller.signInPromptOpen) return;
    requestAnimationFrame(() => {
      if (!controller.signInPromptOpen) return;
      if (typedAccount && !needsPasswordSetup) {
        passwordInput?.focus({ preventScroll: true });
        return;
      }
      if (!nameInput) return;
      nameInput.focus({ preventScroll: true });
      if (nameInput.value) nameInput.select();
    });
  });
</script>

<div class="os-signin-scrim" role="presentation" onclick={event => { if (event.target === event.currentTarget) controller.continueWithoutSignIn(); }}>
  <section class="os-dialog os-signin-dialog" role="dialog" aria-modal="true" aria-label="Sign in">
    <h2>{controller.activeAccount ? controller.activeAccount.name : 'Sign in to HummingOS'}</h2>
    <p class="os-dialog-sub">{controller.activeAccount ? 'Choose another profile below or sign in with a new name.' : 'Signing in is optional. A local profile keeps your own name, picture and settings.'}</p>
    {#if controller.accounts.length}
      <div class="os-signin-accounts">
        {#each controller.accounts as account (account.id)}
          <button type="button" class:selected={typedAccount?.id === account.id} title={'Sign in as ' + account.name} onclick={() => pick(account)}>
            <span>{#if account.avatar}<img src={account.avatar} alt="" />{:else}{initialsFor(account.name)}{/if}</span>
            <b>{account.name}</b>
          </button>
        {/each}
      </div>
    {/if}
    <form class="os-signin-form" autocomplete="off" onsubmit={submit}>
      <label>
        <span>User name</span>
        <input bind:this={nameInput} bind:value={name} type="text" maxlength="40" placeholder="Your name" autocomplete="off" spellcheck="false" disabled={busy} />
      </label>
      <label>
        <span>Password</span>
        <input bind:this={passwordInput} bind:value={password} type="password" maxlength="80" autocomplete={needsPasswordSetup ? 'new-password' : 'off'} disabled={busy} />
      </label>
      {#if needsPasswordSetup}
        <label>
          <span>Confirm password</span>
          <input bind:value={confirmPassword} type="password" maxlength="80" autocomplete="new-password" disabled={busy} />
        </label>
        <label>
          <span>Password hint (optional)</span>
          <input bind:value={hint} type="text" maxlength="80" autocomplete="off" spellcheck="false" placeholder="Shown after 3 wrong passwords" disabled={busy} />
        </label>
      {/if}
      {#if controller.lock.error}<p class="os-lock-error" role="alert">{controller.lock.error}</p>{/if}
      {#if controller.lock.hint}<p class="os-lock-hint">Hint: {controller.lock.hint}</p>{/if}
      <div class="os-dialog-actions">
        <button type="button" class="os-dialog-cancel" onclick={() => controller.continueWithoutSignIn()}>{controller.activeAccount ? 'Close' : 'Continue without signing in'}</button>
        <button type="submit" class="os-dialog-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </div>
    </form>
  </section>
</div>
