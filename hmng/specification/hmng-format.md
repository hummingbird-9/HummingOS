# HMNG Executable Package Format — Specification v1

`.hmng` is the native executable package format of HummingOS. One `.hmng` file
is a complete, self-contained HummingOS application. The format is a
ZIP-compatible archive with a fixed, validated internal layout. It is not a
native machine-code executable: it runs inside the HummingOS runtime.

- File extension: `.hmng`
- Media type: `application/x-hummingos-package`
- Container: ZIP (PKZIP 2.0, deflate or store), UTF-8 entry names, no ZIP64
  required. Readers may support ZIP64.
- Current format version: `1`

## 1. Container layout

```
MyApplication.hmng
├── mimetype                  (first entry, stored uncompressed)
├── hmng.json                 (package header and application manifest)
├── index/
│   └── modules.json          (module index)
├── integrity.json            (integrity records for every content entry)
├── META-INF/
│   └── signature.json        (optional publisher signature)
└── app/
    ├── index.html            (entry for html-based applications)
    ├── ...                   (all application files: css, js, wasm, assets, ...)
```

Rules:

1. The first entry in the archive MUST be `mimetype`, stored with compression
   method 0 (store), no encryption and no extra field, with the exact content
   `application/x-hummingos-package` (27 bytes, no newline).
2. `hmng.json` MUST exist and be valid UTF-8 JSON that matches the manifest
   schema in section 2.
3. `index/modules.json` MUST exist and be valid UTF-8 JSON (section 3).
4. `integrity.json` MUST exist and be valid UTF-8 JSON (section 4).
5. All application content lives under `app/`. Other paths are reserved for
   the format. Unknown top-level files are rejected in format version 1.
6. `META-INF/signature.json` is optional. When the manifest contains a
   `signature` field, that file MUST exist and verify.

### Path rules

All entry names (both archive entry names and `app/`-relative paths in the
manifest) MUST:

- use `/` as separator and UTF-8 without NUL;
- be relative: no leading `/`, no `\`, no drive letters, no empty segments,
  no `.` or `..` segments, no trailing `/`;
- be at most 255 bytes per segment and 1024 bytes in total;
- not appear twice in the archive. Names that differ only by case are
  rejected as well to keep packages portable;
- consist of printable characters (no control characters).

### Reader safety limits (defaults)

Readers MUST enforce limits before decompressing content, using the sizes
recorded in the ZIP central directory, and MUST reject packages that exceed
them:

| Limit | Default |
| --- | --- |
| Maximum entry count | 4096 |
| Maximum size of one uncompressed entry | 128 MiB |
| Maximum total uncompressed size | 384 MiB |
| Maximum compression ratio of one entry | 200:1 (unless stored) |
| Maximum manifest size | 2 MiB |
| Maximum package size accepted for install | 512 MiB |

Readers MUST reject: encrypted entries, unsupported compression methods,
entry names that fail the path rules, duplicate names, missing mandatory
entries, size or checksum mismatches, and manifest/schema violations.
Decompression must never be performed before the central directory has been
validated.

## 2. Manifest — `hmng.json`

```json
{
  "format": "hmng",
  "formatVersion": 1,
  "id": "com.example.myapp",
  "name": "My App",
  "version": "1.0.0",
  "description": "What the application does",
  "author": "Example Author",
  "license": "MIT",
  "homepage": "https://example.com",
  "icon": "app/assets/icon.png",
  "category": "Utilities",
  "createdAt": "2026-12-21T00:00:00.000Z",
  "entry": { "html": "app/index.html" },
  "runtimes": ["html", "esm", "wasm"],
  "window": { "width": 900, "height": 600, "minWidth": 320, "minHeight": 240, "resizable": true },
  "permissions": ["storage"],
  "network": { "allowedHosts": ["api.example.com"] },
  "capabilities": {
    "wasm": { "gc": false, "simd": true, "threads": false, "exceptions": false, "componentModel": false }
  },
  "compatibility": { "minRuntime": "1.0.0" },
  "imports": { "react": "@hummingos/react", "react-dom/client": "@hummingos/react" },
  "dependencies": [{ "name": "react", "version": "19.2.0", "shared": true }],
  "source": { "languages": ["html", "typescript", "rust"], "adapters": ["html", "esbuild", "rust"] },
  "build": { "compiler": "hmngc", "compilerVersion": "1.0.0", "builtAt": "2026-12-21T00:00:00.000Z" },
  "signature": { "path": "META-INF/signature.json" }
}
```

### Required fields

- `format`: the literal string `hmng`.
- `formatVersion`: integer `1`. Readers reject unknown major versions and
  version numbers greater than the highest version they implement.
- `id`: application identifier matching
  `^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$` (reverse-DNS style, 3–128
  characters, for example `com.example.myapp`).
- `name`: 1–60 characters.
- `version`: semantic version `MAJOR.MINOR.PATCH` with optional
  `-prerelease` / `+build`.
- `entry`: object with at least one entry kind. Supported kinds:
  - `html`: package path to the HTML document that hosts the application.
  - `module`: package path to an ES module that boots the application
    without an HTML entry (the runtime provides the host page).
  - `worker`: package path to a worker script used as the headless entry.
  - `variant`: object mapping capability names (`default`, `wasm-gc`,
    `simd`, `threads`, `no-wasm-gc`) to `{ "html" | "module": "path" }`.
    The runtime picks `wasm-gc` when WasmGC is supported, else `default`.
- `runtimes`: non-empty array of execution technologies the package contains.
  Known values: `html`, `css`, `esm`, `javascript`, `react`, `svelte`,
  `lit`, `webcomponents`, `wasm`, `wasm-gc`, `wasm-simd`, `wasm-threads`,
  `wasm-exceptions`, `wasm-component`, `worker`. Unknown values are allowed
  for forward compatibility; a runtime that does not implement a listed
  value may still run the package when its entry does not require it, and
  must reject it when it does (see `requiredRuntimes`).
- `permissions`: array of permission identifiers (section 5). Empty array
  when the application needs none.

### Optional fields

- `requiredRuntimes`: subset of `runtimes` that must be supported by the
  runtime; the package is rejected when a required runtime is unavailable.
  Defaults to the entry kind and to `wasm` when any module has type `wasm*`.
- `description` (≤ 200 chars), `author` (≤ 80), `license` (≤ 40),
  `homepage` (https URL), `category` (one of `Development`, `Graphics`,
  `Help`, `Internet`, `Multimedia`, `Office`, `System`, `Utilities`).
- `icon`: package path to a bundled image (png, svg, webp, jpeg, gif, ico).
- `window`: default window dimensions; each is an integer, width/height
  160–8192.
- `network.allowedHosts`: host names or `*.domain` wildcards the package
  expects to contact. Only meaningful with the `network` permission.
- `capabilities.wasm`: booleans `gc`, `simd`, `threads`, `exceptions`,
  `componentModel`. Defaults are `false`. When `true`, the runtime performs
  feature detection and rejects the package with a clear message if the
  browser cannot run it (unless an entry variant avoids the feature).
- `compatibility.minRuntime`: minimum HummingOS platform version.
- `imports`: bare module specifier → shared runtime module name. Shared
  modules are provided by HummingOS and loaded on demand
  (`@hummingos/react`, `@hummingos/svelte`, `@hummingos/lit`).
- `dependencies`: bundled or shared libraries with optional version.
- `source`: build information about source languages and adapters.
- `build`: compiler name, version and build timestamp.
- `signature`: `{ "path": "META-INF/signature.json" }`.
- `update`: `{ "feed": "https://...", "channel": "stable" }` reserved for
  future update discovery; ignored by v1 runtimes.

## 3. Module index — `index/modules.json`

```json
{
  "format": 1,
  "entry": { "html": "app/index.html" },
  "modules": [
    { "id": "main", "type": "esm", "path": "app/main.js", "language": "typescript", "entry": true, "dependencies": ["react"] },
    { "id": "engine", "type": "wasm", "path": "app/engine.wasm", "language": "rust", "features": { "simd": true } },
    { "id": "ui", "type": "webcomponent", "path": "app/ui.js", "language": "typescript" }
  ],
  "assets": [
    { "path": "app/assets/logo.png", "mediaType": "image/png", "size": 1234 }
  ],
  "packages": ["react"]
}
```

- `modules`: array of module descriptors. Required per module: `id`
  (`^[a-z0-9][a-z0-9._-]{0,63}$`, unique), `type`, `path`.
  Types: `html`, `css`, `esm`, `script`, `worker`, `wasm`, `wasm-gc`,
  `wasmgc` (alias of `wasm-gc`), `wasm-component`, `webcomponent`, `json`,
  `asset`.
  Optional: `language` (source language), `entry` (boolean), `dependencies`
  (bare specifier names), `features` (object of wasm feature booleans),
  `integrity` (`sha256-<hex>`).
- `assets`: non-code resources (images, fonts, audio, video, data,
  translations). `path` and `mediaType` required; `size` optional.
- `packages`: bare specifiers resolved through the manifest `imports` map.
- Every path referenced by the index MUST exist in the archive under `app/`.

The module index is derived data. The runtime treats `hmng.json` as
authoritative and verifies that the index is consistent with it.

## 4. Integrity and signatures

`integrity.json`:

```json
{
  "algorithm": "sha256",
  "files": {
    "hmng.json": { "size": 812, "sha256": "…64 hex…" },
    "index/modules.json": { "size": 420, "sha256": "…" },
    "app/index.html": { "size": 510, "sha256": "…" }
  }
}
```

- `files` MUST list every archive entry except `mimetype`, `integrity.json`
  and `META-INF/signature.json` (and `META-INF/*` entries are excluded).
- `size` is the uncompressed byte size and `sha256` the lowercase hex digest
  of the uncompressed content.
- Readers recompute digests for every entry after extraction and reject the
  package on any mismatch, missing record or unlisted entry.

### Optional publisher signature

`META-INF/signature.json`:

```json
{
  "algorithm": "Ed25519",
  "keyId": "publisher-key-name",
  "publicKey": "<base64 raw 32-byte Ed25519 public key>",
  "publisher": "Publisher name",
  "signedAt": "2026-12-21T00:00:00.000Z",
  "signature": "<base64 Ed25519 signature over the raw UTF-8 bytes of integrity.json>"
}
```

The signature covers the exact bytes of `integrity.json`, which in turn
covers the whole package content. Readers verify the signature when the
manifest has a `signature` field and expose the result as `signed`,
`signatureValid`, `publisher` and `keyId`. An invalid signature is a hard
error for installers; an unsigned package is valid but reported as unsigned.
Signatures identify publishers; they do not replace user permission prompts.

## 5. Permissions

Applications start with no host access. Declared permissions are requested
from the user at install time and may be revised by the user afterwards.
Undeclared permissions are denied.

| Permission | Grants |
| --- | --- |
| `storage` | App-private persistent key/value storage and app-private files |
| `files.read` | Read access to user-selected workspace files |
| `files.write` | Write access to user-selected workspace files |
| `notifications` | Send desktop notifications |
| `clipboard.read` | Read clipboard text |
| `clipboard.write` | Write clipboard text |
| `downloads` | Save files to the user's downloads |
| `network` | Direct outbound network requests (restricted by `network.allowedHosts` when present) |
| `windows` | Open additional HummingOS windows |
| `apps` | Launch other installed applications |
| `account` | Read the active account display name and picture |
| `fullscreen` | Request fullscreen inside the app frame |

Applications can always control their own window (title, minimize,
maximize, close, resize) and exchange messages with the host through the
HummingOS SDK.

## 6. Shared runtime modules

HummingOS provides optional shared modules that packages can map through
`imports`:

- `@hummingos/react` → exports `react` and `react-dom/client` compatible
  entry points. Loaded only when an application imports it.
- `@hummingos/svelte` → Svelte 5 client runtime (`svelte/internal/client`).
- `@hummingos/lit` → Lit runtime.

A package that maps a specifier to a shared module must list it in
`index/modules.json` `packages`. The runtime rejects packages that request
unknown shared modules.

## 7. Extensibility

- New execution technologies add new `runtimes` values, module types and
  entry kinds. Readers ignore unknown optional fields and module types they
  do not execute, but reject a package whose required runtime they do not
  support.
- New manifest fields are optional and namespaced or documented here.
- `formatVersion` is incremented for breaking container changes only.
  Additive changes keep version 1.
- Signature algorithms are identified by `algorithm`; readers refuse
  algorithms they do not implement instead of ignoring the signature.

## 8. Validation summary

A conforming reader performs, in order:

1. ZIP structure and entry count/size/ratio checks from the central
   directory; reject encryption, unknown methods, unsafe or duplicate paths.
2. `mimetype` check (first entry, stored, exact content).
3. Extract with limits enforcement.
4. Manifest JSON parse and schema validation; format/id/version checks.
5. Module index parse and consistency check against the manifest and files.
6. Integrity record verification for every entry.
7. Signature verification when present.
8. Runtime capability detection against `requiredRuntimes` and
   `capabilities.wasm` (or selection of a supported entry variant).

Any failure produces a typed error (`HmngError`) with a stable code
(`HMNG_*`) and a readable message. Installers must not register or execute a
package that failed validation.
