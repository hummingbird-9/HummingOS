# HummingOS architecture

HummingOS is a browser desktop. The root folder is a static website (GitHub Pages) and stays compatible with the existing boot wizard, HummingWeb and proxy setup.

## Entry points

- `index.html` + `app.js`: static boot wizard. GEX and v64 flows are unchanged. JavaScript mode fetches `assets/boot-manifest.json`, downloads the listed files into OPFS + IndexedDB through `storage.js`, then imports the cached `desktop.js` and calls `startDesktop({ onExit, storage, initialState, initialFiles, bootLog, mode, version })`.
- `desktop.js`: the Svelte 5 desktop, built from `src/desktop/**` into one file.
- `desktop-legacy.js`: the previous desktop, used as a fallback when the new desktop cannot start.
- `dev.html`: Vite development entry (`pnpm dev`) that mounts the desktop sources directly.
- `assets/platform/studio.js`, `hmng-runner.js`, `react.js`: on-demand platform modules. `esbuild.wasm` is loaded by App Studio when it compiles projects in the browser.

## Source layout

- `src/desktop/`: desktop controller (`controller.svelte.ts`), shell components (`components/*.svelte`), built-in apps (`apps/*.svelte`, `apps/console/**`), host bridge, browser command bus, icon layout and `main.ts`.
- `src/applications/registry/`: app records and `BUILTIN_APPS`.
- `src/applications/hmng/`: HMNG manifest schema, archive reader, package creator, capability detection, iframe runtime (`runtime.ts`) and standalone launcher (`standalone.ts`).
- `src/applications/runtimes/`: runtime adapters for HTML, HMNG, React, Svelte, Web Components and WebAssembly.
- `src/applications/installer/`: install, update, permission and uninstall logic with staging and recovery.
- `src/accounts/`: optional local accounts and profile picture processing.
- `src/sdk/`: host bridge contract, browser client SDK source and bridge host.
- `src/app-studio/`: App Studio UI, CodeMirror editor, templates, in-browser bundler and builder.
- `hmng/packager/`: `@hummingos/hmng-packager` (create, read, validate, inspect, sign).
- `hmng/compiler/`: `hmngc` CLI and compiler adapters.
- `sdk/hummingos-sdk.js`: readable client SDK file for apps.
- `app-templates/`: starter projects used by `hmngc create`.

## Accounts and lock screen

Accounts are optional and local to the browser. Guest use and "Skip" on the lock screen always work. The lock screen shows saved account tiles with profile pictures, an avatar preview, a user name and optional password form, and a Skip button. The password is never checked or stored.

- `lockOnOpen` shows the sign-in screen when JavaScript mode starts.
- `autoLockMinutes` locks the desktop after inactivity (off by default).
- `Log out / Lock screen` locks the desktop to the login screen and keeps accounts, settings and files. It sits next to `Return to startup` in the launcher footer and in Settings → About this desktop.
- `Return to startup` unmounts the desktop and returns to the boot wizard.

Profile pictures are center-cropped, resized to 256 px and stored as WebP or JPEG data in the `accounts` IndexedDB store.

## HMNG application platform

An `.hmng` file is a ZIP-compatible executable:

```text
mimetype
hmng.json
index.json
modules.json
integrity.json
META-INF/signature.json
app/index.html
app/...
```

The full format, manifest schema, permission list, validation order and limits are in `hmng/specification/hmng-format.md`. See `docs/hmng-tools.md` for the compiler, SDK and runtime details.

## Storage

`storage.js` (schema v2) keeps OPFS for workspace files and downloaded assets and IndexedDB for metadata, app state, accounts, installed app records, application packages/files and caches. Installed apps get a `StorageLike` view scoped by app id, and can also use the host bridge for files and key/value data.

## Build and checks

```sh
corepack pnpm install
corepack pnpm run build        # desktop.js, studio.js, hmng-runner.js, react.js, esbuild.wasm, boot-manifest.json
corepack pnpm run build:manifest
corepack pnpm run build:hmngc
corepack pnpm run typecheck    # svelte-check
corepack pnpm test             # vitest: hmng-core, runtime, studio, console
corepack pnpm run dev          # Vite dev server on port 3000, open /dev.html
corepack pnpm run hmngc -- --help
```

`scripts/build-manifest.mjs` hashes the boot files and writes `assets/boot-manifest.json` with a content version. `app.js` uses that version for cache keys, so changing any boot file invalidates stale cached copies automatically. The old hardcoded list stays only as a small fallback.

## Limitations

- GEX and v64 runtime integration is unchanged and still not connected.
- Accounts and passwords are local browser profiles, not security.
- App Studio runs esbuild-wasm in the page; very large projects can be slow on low-memory devices.
- Sandboxed HMNG iframes cannot use `allow-same-origin`, so apps rely on the host bridge for privileged operations and messages.
- The shared React runtime is delivered as a `data:` module because sandboxed iframes can only load inline, `data:` or `blob:` scripts.
