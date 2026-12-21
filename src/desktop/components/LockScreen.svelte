<script lang="ts">
  import { onMount, tick } from 'svelte';
  import type { DesktopController } from '../controller.svelte';
  import { initialsFor } from '../../accounts/avatars';

  let { controller }: { controller: DesktopController } = $props();

  let name = $state(controller.activeAccount?.name || controller.prefs.userName || '');
  let password = $state('');
  let nameInput: HTMLInputElement;

  const reason = $derived(controller.lock.reason);
  const greetingAccount = $derived(controller.activeAccount);
  const typedAccount = $derived(controller.accounts.find(account => account.name.toLowerCase() === name.trim().toLowerCase()) || null);
  const avatarAccount = $derived(typedAccount || (name.trim() ? null : greetingAccount));
  const title = $derived.by(() => {
    if (reason === 'startup' && greetingAccount) return 'Welcome back, ' + greetingAccount.name;
    if (reason === 'lock' && greetingAccount) return 'Welcome back, ' + greetingAccount.name;
    return 'Sign in to HummingOS';
  });
  const subtitle = $derived.by(() => {
    if (reason === 'startup') return 'Sign in, or continue without an account.';
    if (reason === 'lock') return 'The desktop is locked. Sign in to continue.';
    return 'Sign in with your local profile.';
  });
  const canSkip = $derived(reason === 'startup' || !controller.activeAccount);

  async function submit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    if (controller.lock.busy) return;
    const clean = name.replace(/\s+/g, ' ').trim();
    if (!clean) {
      controller.lock.error = 'Enter a user name to sign in.';
      nameInput?.focus({ preventScroll: true });
      return;
    }
    const existing = controller.accounts.find(account => account.name.toLowerCase() === clean.toLowerCase());
    if (existing) await controller.signInAccount(existing.id);
    else await controller.signIn(clean);
    password = '';
  }

  function chooseOther(): void {
    name = '';
    controller.lock.error = '';
    tick().then(() => nameInput?.focus({ preventScroll: true }));
  }

  $effect(() => {
    if (!controller.lock.visible || controller.lock.ask) return;
    requestAnimationFrame(() => {
      if (!controller.lock.visible || !nameInput) return;
      nameInput.focus({ preventScroll: true });
      if (nameInput.value) nameInput.select();
    });
  });

  onMount(() => {
    if (controller.accounts.length === 0) tick().then(() => nameInput?.focus({ preventScroll: true }));
  });
</script>

<section class="os-lock" id="os-lock" aria-label="Sign in">
  <div class="os-lock-brand"><img src="./assets/humminglogo.png" alt="" /><span>HummingOS</span></div>
  <div class="os-lock-clock"><strong>{controller.clock.time}</strong><span>{controller.clock.date}</span></div>
  <div class="os-lock-panel">
      {#if controller.accounts.length}
        <div class="os-lock-accounts" aria-label="Saved accounts">
          {#each controller.accounts as account (account.id)}
            <button type="button" class="os-lock-account" class:selected={account.id === controller.activeAccountId} title={'Sign in as ' + account.name} onclick={() => controller.signInAccount(account.id)}>
              <span class="os-lock-account-avatar">
                {#if account.avatar}<img src={account.avatar} alt="" />{:else}{initialsFor(account.name)}{/if}
              </span>
              <b>{account.name}</b>
            </button>
          {/each}
          <button type="button" class="os-lock-account os-lock-account-other" title="Sign in with another name" onclick={chooseOther}>
            <span class="os-lock-account-avatar">＋</span>
            <b>Other user</b>
          </button>
        </div>
      {/if}
      <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true">
        {#if avatarAccount?.avatar}
          <img src={avatarAccount.avatar} alt="" />
        {:else if avatarAccount}
          {initialsFor(avatarAccount.name)}
        {:else}
          {initialsFor(name)}
        {/if}
      </div>
      <h1 id="os-lock-title">{title}</h1>
      <p class="os-lock-subtitle" id="os-lock-subtitle">{subtitle}</p>
      <form class="os-lock-form" id="os-lock-form" autocomplete="off" onsubmit={submit}>
        <label class="os-lock-field">
          <span>User name</span>
          <input bind:this={nameInput} bind:value={name} id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false" disabled={controller.lock.busy} />
        </label>
        <label class="os-lock-field">
          <span>Password</span>
          <input bind:value={password} id="os-lock-password" type="password" maxlength="80" autocomplete="off" disabled={controller.lock.busy} />
        </label>
        {#if controller.lock.error}
          <p class="os-lock-error" id="os-lock-error" role="alert">{controller.lock.error}</p>
        {/if}
        <div class="os-lock-actions">
          {#if canSkip}
            <button type="button" class="os-lock-skip" onclick={() => controller.continueWithoutSignIn()}>Continue without signing in</button>
          {/if}
          <button type="submit" class="os-lock-submit" disabled={controller.lock.busy}>{controller.lock.busy ? 'Signing in…' : 'Sign in'}</button>
        </div>
      </form>
  </div>
</section>
