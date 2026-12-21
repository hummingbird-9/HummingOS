# HMNG tools, SDK and runtimes

## hmngc

```sh
node hmng/compiler/bin/hmngc.mjs create my-app --template svelte --dir ./my-app
node hmng/compiler/bin/hmngc.mjs build ./my-app --out my-app.hmng
node hmng/compiler/bin/hmngc.mjs validate my-app.hmng
node hmng/compiler/bin/hmngc.mjs inspect my-app.hmng --json
node hmng/compiler/bin/hmngc.mjs optimize ./my-app --out my-app.hmng
node hmng/compiler/bin/hmngc.mjs run ./my-app --port 4173
```

Templates: `html`, `react`, `svelte`, `webcomponents`, `typescript`, `wasm`, `wasmgc`, `hmng`.

`hmngc build` reads `hmng.config.json` and `package.json`, compiles sources, bundles modules, records integrity hashes and writes one self-contained `.hmng` file. `hmngc run` serves the package and the runtime so the app can be tried in a browser.

## Packager

`hmng/packager/src` exports `createPackage`, `readPackage`, `validatePackage`, `inspectPackage`, `signPackage` and `generateKeyPair`. Validation checks the mimetype, manifest schema, path rules, file limits, module references and integrity hashes. Signatures are recorded in `META-INF/signature.json` and reported as publisher information; they are not a substitute for a trusted key store.

## Runtime

`launchHmngApp` and `launchHtmlApp` in `src/applications/hmng/runtime.ts` mount apps in sandboxed iframes with a strict CSP, an in-memory or host-backed virtual file system, import maps for `hmng:/app/...` modules, permission lists and an event channel. HTML apps always run with an empty permission list.

Runtime adapters in `src/applications/runtimes/` choose how an app starts: plain HTML, HMNG package entry, React (using the lazily loaded shared React runtime), Svelte, Web Components or WebAssembly with detected Wasm features.

Shared modules such as `@hummingos/react` are resolved by the desktop on demand from `assets/platform/react.js` (cached in OPFS when available) and passed to apps as `data:` module URLs.

## Permissions

Declared permissions are shown during installation and can be changed later in Settings → Applications. The host bridge checks granted permissions before each operation. Window controls do not need a permission. Unknown or ungranted permissions are reported to the app as errors instead of being silently ignored.

## SDK

`sdk/hummingos-sdk.js` is the readable client file. Inside an HMNG app the runtime injects the client source; it talks to the host through `postMessage`:

- storage: get, set, delete, keys, clear (per-app scope)
- files: read, write, list, remove
- notifications and downloads
- clipboard read/write
- window controls: setTitle, minimize, maximize, restore, close, resize
- open another app, theme, account info and app messages

`src/sdk/host.ts` defines the host-side `HostBridge`; `src/desktop/host-bridge.ts` implements it over desktop storage. `src/sdk/bridge-host.ts` connects an iframe client to a host for standalone previews and tests.

## App Studio

App Studio (`src/app-studio/**`) is a desktop app that edits projects and builds them in the browser. It loads through `assets/platform/studio.js`, uses CodeMirror 6 for editing and esbuild-wasm (`assets/platform/esbuild.wasm`) for JavaScript, TypeScript, React, Svelte and Web Components builds. It can save HTML apps to the launcher, install built `.hmng` packages, export them as files and preview them in the host.

## Tests

- `tests/hmng-core/`: packager, compiler and CLI behavior.
- `tests/runtime/`: archive format, rewriting, capability detection and iframe launching.
- `tests/studio/`: builder, templates and App Studio host flows.
- `tests/console/`: console shell commands.
