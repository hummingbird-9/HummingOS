import type { StudioProject, TemplateInfo, TemplateKind } from './types';

export const TEMPLATES: TemplateInfo[] = [
  { kind: 'html', title: 'HTML app', description: 'HTML, CSS and JavaScript. No build step needed.', language: 'HTML', badge: 'HTML' },
  { kind: 'hmng', title: 'HMNG app', description: 'HTML app that uses the HummingOS SDK (notifications, storage).', language: 'HTML', badge: 'HMNG' },
  { kind: 'react', title: 'React app', description: 'React with JSX. React comes from the shared HummingOS runtime.', language: 'React', badge: 'React' },
  { kind: 'svelte', title: 'Svelte app', description: 'Svelte 5 components compiled inside App Studio.', language: 'Svelte', badge: 'Svelte' },
  { kind: 'webcomponent', title: 'Web Component app', description: 'Custom element with Shadow DOM. No framework needed.', language: 'Web Components', badge: 'Custom element' },
  { kind: 'javascript', title: 'JavaScript project', description: 'Several ES modules bundled into one file.', language: 'JavaScript', badge: 'JS' },
  { kind: 'typescript', title: 'TypeScript project', description: 'Typed code compiled to JavaScript during the build.', language: 'TypeScript', badge: 'TS' },
  { kind: 'advanced', title: 'Advanced compiled project', description: 'TypeScript and WebAssembly modules, plus a CLI config for Rust, C, C++ and Kotlin builds.', language: 'TypeScript + Wasm', badge: 'Advanced' }
];

const HTML_INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="app">
    <h1>My App</h1>
    <p>Hello from a HummingOS app.</p>
    <button id="hello">Click me</button>
    <p id="out"></p>
  </main>
  <script src="app.js"></script>
</body>
</html>
`;

const HTML_CSS = `* { box-sizing: border-box; }
:root { color-scheme: light; --bg: #f4f7fb; --surface: #fff; --text: #1d2731; --muted: #5a6975; --border: #d8e1e9; --shadow: #1d273122; --accent: #2f7f4f; --result: #1e6b3a; }
:root[data-hummingos-theme="dark"] { color-scheme: dark; --bg: #1b2128; --surface: #202730; --text: #e7edf3; --muted: #a9b5c0; --border: #3a4652; --shadow: #00000066; --accent: #4f9e6b; --result: #8fe3aa; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, sans-serif; }
.app { width: min(420px, 90vw); padding: 28px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); box-shadow: 0 8px 30px var(--shadow); text-align: center; }
h1 { margin: 0 0 8px; font-size: 24px; }
p { margin: 8px 0; color: var(--muted); line-height: 1.5; }
button { margin-top: 10px; padding: 9px 16px; border: 0; border-radius: 8px; background: var(--accent); color: #fff; font: inherit; cursor: pointer; }
button:hover { filter: brightness(.92); }
#out { color: var(--result); font-weight: 600; }
`;

const HTML_JS = `const button = document.getElementById("hello");
const out = document.getElementById("out");
let clicks = 0;
button.addEventListener("click", () => {
  clicks += 1;
  out.textContent = "You clicked " + clicks + " time" + (clicks === 1 ? "" : "s") + ".";
});
`;

const HMNG_INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My HMNG App</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="app">
    <h1>My HMNG App</h1>
    <p>This app can use the HummingOS SDK.</p>
    <div class="row">
      <button id="notify">Send notification</button>
      <button id="count">Save a click</button>
    </div>
    <p id="out">Stored clicks: 0</p>
  </main>
  <script src="app.js"></script>
</body>
</html>
`;

const HMNG_CSS = `* { box-sizing: border-box; }
:root { color-scheme: light; --bg: #f4f7fb; --surface: #fff; --text: #1d2731; --muted: #5a6975; --border: #d8e1e9; --shadow: #1d273122; --accent: #2f7fb8; --result: #1e6b3a; }
:root[data-hummingos-theme="dark"] { color-scheme: dark; --bg: #1b2128; --surface: #202730; --text: #e7edf3; --muted: #a9b5c0; --border: #3a4652; --shadow: #00000066; --accent: #4f96c1; --result: #8fe3aa; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, sans-serif; }
.app { width: min(460px, 92vw); padding: 28px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); box-shadow: 0 8px 30px var(--shadow); text-align: center; }
h1 { margin: 0 0 8px; font-size: 24px; }
p { margin: 8px 0; color: var(--muted); line-height: 1.5; }
.row { display: flex; gap: 10px; justify-content: center; margin-top: 14px; }
button { padding: 9px 14px; border: 0; border-radius: 8px; background: var(--accent); color: #fff; font: inherit; cursor: pointer; }
button:hover { filter: brightness(.92); }
#out { margin-top: 16px; color: var(--result); font-weight: 600; }
`;

const HMNG_JS = `const out = document.getElementById("out");
const sdk = window.hummingos;

async function refresh() {
  const count = sdk ? await sdk.storage.get("clicks", 0) : 0;
  out.textContent = "Stored clicks: " + count;
}

document.getElementById("notify").addEventListener("click", () => {
  if (sdk && sdk.notifications) sdk.notifications.send("My HMNG App", "Hello from the app.");
  else out.textContent = "Notifications need the HummingOS runtime.";
});

document.getElementById("count").addEventListener("click", async () => {
  const count = (sdk ? await sdk.storage.get("clicks", 0) : 0) + 1;
  if (sdk) await sdk.storage.set("clicks", count);
  out.textContent = "Stored clicks: " + count;
});

refresh();
`;

const REACT_INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My React App</title>
</head>
<body>
  <div id="root"></div>
  <script type="module" src="./src/main.jsx"></script>
</body>
</html>
`;

const REACT_MAIN = `import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

createRoot(document.getElementById("root")).render(<App />);
`;

const REACT_APP = `import React, { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <main className="app">
      <h1>My React App</h1>
      <p>Built with React and packaged as one .hmng file.</p>
      <button onClick={() => setCount(count + 1)}>Clicked {count} times</button>
    </main>
  );
}
`;

const REACT_CSS = `* { box-sizing: border-box; }
:root { color-scheme: light; --bg: #f4f7fb; --surface: #fff; --text: #1d2731; --muted: #5a6975; --border: #d8e1e9; --shadow: #1d273122; --accent: #2f7fb8; }
:root[data-hummingos-theme="dark"] { color-scheme: dark; --bg: #1b2128; --surface: #202730; --text: #e7edf3; --muted: #a9b5c0; --border: #3a4652; --shadow: #00000066; --accent: #4b8fd6; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, sans-serif; }
.app { width: min(440px, 90vw); padding: 28px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); box-shadow: 0 8px 30px var(--shadow); text-align: center; }
h1 { margin: 0 0 8px; font-size: 24px; }
p { color: var(--muted); line-height: 1.5; }
button { margin-top: 10px; padding: 9px 16px; border: 0; border-radius: 8px; background: var(--accent); color: #fff; font: inherit; cursor: pointer; }
button:hover { filter: brightness(.92); }
`;

const SVELTE_INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Svelte App</title>
</head>
<body>
  <div id="app"></div>
  <script type="module" src="./src/main.js"></script>
</body>
</html>
`;

const SVELTE_MAIN = `import { mount } from "svelte";
import App from "./App.svelte";
import "./styles.css";

mount(App, { target: document.getElementById("app") });
`;

const SVELTE_APP = `<script>
  let count = $state(0);
</script>

<main class="app">
  <h1>My Svelte App</h1>
  <p>Compiled in App Studio with Svelte 5.</p>
  <button onclick={() => count += 1}>Clicked {count} times</button>
</main>

<style>
  .app { width: min(440px, 90vw); padding: 28px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); box-shadow: 0 8px 30px var(--shadow); text-align: center; }
  h1 { margin: 0 0 8px; font-size: 24px; }
  p { color: var(--muted); line-height: 1.5; }
  button { margin-top: 10px; padding: 9px 16px; border: 0; border-radius: 8px; background: var(--accent); color: #fff; font: inherit; cursor: pointer; }
  button:hover { filter: brightness(.92); }
</style>
`;

const SVELTE_CSS = `* { box-sizing: border-box; }
:root { color-scheme: light; --bg: #f4f7fb; --surface: #fff; --text: #1d2731; --muted: #5a6975; --border: #d8e1e9; --shadow: #1d273122; --accent: #d9532f; }
:root[data-hummingos-theme="dark"] { color-scheme: dark; --bg: #1b2128; --surface: #202730; --text: #e7edf3; --muted: #a9b5c0; --border: #3a4652; --shadow: #00000066; --accent: #e0603c; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, sans-serif; }
`;

const WC_INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Web Component</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <h1>My Web Component</h1>
  <my-counter></my-counter>
  <script type="module" src="./src/main.js"></script>
</body>
</html>
`;

const WC_MAIN = `class MyCounter extends HTMLElement {
  constructor() {
    super();
    this.count = 0;
    const root = this.attachShadow({ mode: "open" });
    root.innerHTML = \`
      <style>
        .box { padding: 24px; border: 1px solid var(--border, #d8e1e9); border-radius: 14px; background: var(--surface, #fff); color: var(--text, #1d2731); box-shadow: 0 8px 30px var(--shadow, #1d273122); text-align: center; font-family: "Segoe UI", system-ui, sans-serif; }
        button { margin-top: 10px; padding: 9px 16px; border: 0; border-radius: 8px; background: var(--accent, #6f5bd4); color: #fff; font: inherit; cursor: pointer; }
      </style>
      <div class="box">
        <strong>Web Component</strong>
        <p id="value">Clicked 0 times</p>
        <button id="go">Click me</button>
      </div>\`;
    root.getElementById("go").addEventListener("click", () => {
      this.count += 1;
      root.getElementById("value").textContent = "Clicked " + this.count + " times";
    });
  }
}
customElements.define("my-counter", MyCounter);
`;

const WC_CSS = `* { box-sizing: border-box; }
:root { color-scheme: light; --bg: #f4f7fb; --surface: #fff; --text: #1d2731; --muted: #5a6975; --border: #d8e1e9; --shadow: #1d273122; --accent: #6f5bd4; }
:root[data-hummingos-theme="dark"] { color-scheme: dark; --bg: #1b2128; --surface: #202730; --text: #e7edf3; --muted: #a9b5c0; --border: #3a4652; --shadow: #00000066; --accent: #7b68e0; }
body { margin: 0; min-height: 100vh; display: grid; place-content: center; gap: 18px; justify-items: center; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, sans-serif; }
h1 { margin: 0; font-size: 22px; font-weight: 600; }
`;

const JS_INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My JavaScript App</title>
  <link rel="stylesheet" href="./styles.css">
</head>
<body>
  <main class="app">
    <h1>My JavaScript App</h1>
    <p id="time">Loading…</p>
  </main>
  <script type="module" src="./src/main.js"></script>
</body>
</html>
`;

const JS_MAIN = `import { formatTime } from "./util.js";

document.getElementById("time").textContent = "Opened at " + formatTime(new Date());
`;

const JS_UTIL = `export function formatTime(date) {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}
`;

const JS_CSS = `* { box-sizing: border-box; }
:root { color-scheme: light; --bg: #f4f7fb; --surface: #fff; --text: #1d2731; --muted: #5a6975; --border: #d8e1e9; --shadow: #1d273122; --result: #1e6b3a; }
:root[data-hummingos-theme="dark"] { color-scheme: dark; --bg: #1b2128; --surface: #202730; --text: #e7edf3; --muted: #a9b5c0; --border: #3a4652; --shadow: #00000066; --result: #8fe3aa; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, sans-serif; }
.app { padding: 26px 32px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); box-shadow: 0 8px 30px var(--shadow); text-align: center; }
h1 { margin: 0 0 8px; font-size: 22px; }
#time { color: var(--result); }
`;

const TS_INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My TypeScript App</title>
  <link rel="stylesheet" href="./styles.css">
</head>
<body>
  <main class="app">
    <h1>My TypeScript App</h1>
    <p id="sum">Calculating…</p>
  </main>
  <script type="module" src="./src/main.ts"></script>
</body>
</html>
`;

const TS_MAIN = `import { sum, type Range } from "./math.ts";

const range: Range = { from: 1, to: 10 };
const target = document.getElementById("sum");
if (target) target.textContent = "1 + 2 + … + 10 = " + sum(range);
`;

const TS_MATH = `export interface Range {
  from: number;
  to: number;
}

export function sum(range: Range): number {
  let total = 0;
  for (let value = range.from; value <= range.to; value++) total += value;
  return total;
}
`;

const TS_CSS = `* { box-sizing: border-box; }
:root { color-scheme: light; --bg: #f4f7fb; --surface: #fff; --text: #1d2731; --muted: #5a6975; --border: #d8e1e9; --shadow: #1d273122; --result: #1e5e8c; }
:root[data-hummingos-theme="dark"] { color-scheme: dark; --bg: #1b2128; --surface: #202730; --text: #e7edf3; --muted: #a9b5c0; --border: #3a4652; --shadow: #00000066; --result: #8fd0ff; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, sans-serif; }
.app { padding: 26px 32px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); box-shadow: 0 8px 30px var(--shadow); text-align: center; }
h1 { margin: 0 0 8px; font-size: 22px; }
#sum { color: var(--result); font-weight: 600; }
`;

const ADV_INDEX = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Advanced App</title>
  <link rel="stylesheet" href="./styles.css">
</head>
<body>
  <main class="app">
    <h1>My Advanced App</h1>
    <p id="result">Starting WebAssembly…</p>
  </main>
  <script type="module" src="./src/main.ts"></script>
</body>
</html>
`;

const ADV_MAIN = `import { add, probeCapabilities } from "./engine.ts";

async function start() {
  const result = document.getElementById("result");
  const engine = await add(20, 22);
  const caps = probeCapabilities();
  if (result) result.textContent = "WebAssembly add(20, 22) = " + engine + " · " + caps;
}

void start();
`;

const ADV_ENGINE = `const wasmBytes = new Uint8Array([
  0, 97, 115, 109, 1, 0, 0, 0, 1, 7, 1, 96, 2, 127, 127, 1, 127, 3, 2, 1, 0, 7, 7, 1, 3, 97, 100, 100, 0, 0, 10, 9, 1, 7, 0, 32, 0, 32, 1, 106, 11
]);

export async function add(a: number, b: number): Promise<number> {
  const { instance } = await WebAssembly.instantiate(wasmBytes, {});
  const fn = instance.exports.add as (x: number, y: number) => number;
  return fn(a, b);
}

export function probeCapabilities(): string {
  const simd = WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]));
  return "SIMD " + (simd ? "yes" : "no");
}
`;

const ADV_CSS = `* { box-sizing: border-box; }
:root { color-scheme: light; --bg: #f4f7fb; --surface: #fff; --text: #1d2731; --muted: #5a6975; --border: #d8e1e9; --shadow: #1d273122; --result: #5b45b8; }
:root[data-hummingos-theme="dark"] { color-scheme: dark; --bg: #1b2128; --surface: #202730; --text: #e7edf3; --muted: #a9b5c0; --border: #3a4652; --shadow: #00000066; --result: #b9a4ff; }
body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: var(--bg); color: var(--text); font-family: "Segoe UI", system-ui, sans-serif; }
.app { padding: 26px 32px; border: 1px solid var(--border); border-radius: 14px; background: var(--surface); box-shadow: 0 8px 30px var(--shadow); text-align: center; }
h1 { margin: 0 0 8px; font-size: 22px; }
#result { color: var(--result); font-weight: 600; }
`;

const ADV_CONFIG = `{
  "id": "com.hummingos.my-advanced-app",
  "name": "My Advanced App",
  "version": "1.0.0",
  "entry": { "html": "index.html" },
  "permissions": ["storage"],
  "adapters": {
    "typescript": { "entry": "src/main.ts", "bundle": true },
    "wasm": { "features": ["simd"] },
    "rust": { "module": "wasm/engine.wasm", "features": [] },
    "c": { "source": "native/engine.c", "output": "wasm/engine.wasm" },
    "cpp": { "source": "native/engine.cpp", "output": "wasm/engine.wasm" },
    "kotlin": { "source": "wasm/App.kt", "output": "wasm/engine.wasm", "target": "wasm-js" }
  }
}
`;

const ADV_README = `My Advanced App
===============

This project mixes TypeScript and WebAssembly.

App Studio compiles TypeScript with esbuild and runs the WebAssembly module
inside the app frame. Rust, C, C++ and Kotlin sources need native toolchains,
so hmngc compiles them on your computer:

  hmngc build          builds the project into one .hmng file
  hmngc inspect app.hmng   shows modules, runtimes and permissions
  hmngc validate app.hmng  verifies integrity and compatibility

Add a Rust module with:
  cargo build --target wasm32-unknown-unknown --release
and place the .wasm file in wasm/. hmngc picks it up through hmng.config.json.
`;

interface TemplateSource {
  files: Record<string, string>;
  dependencies: StudioProject['dependencies'];
  permissions: string[];
  runtimeEntry: string;
}

export function normalizeSlug(value: string): string {
  const slug = String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return slug || 'app';
}

export function defaultAppId(name: string): string {
  return 'com.hummingos.' + normalizeSlug(name);
}

export function isValidAppId(value: string): boolean {
  return /^[a-z0-9][a-z0-9-]*(\.[a-z0-9][a-z0-9-]*)+$/.test(value) && value.length >= 3 && value.length <= 128;
}

export function isValidVersion(value: string): boolean {
  return /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?$/.test(value);
}

function templateSource(kind: TemplateKind): TemplateSource {
  switch (kind) {
    case 'hmng':
      return {
        files: { 'index.html': HMNG_INDEX, 'style.css': HMNG_CSS, 'app.js': HMNG_JS },
        dependencies: [],
        permissions: ['storage', 'notifications'],
        runtimeEntry: 'app.js'
      };
    case 'react':
      return {
        files: { 'index.html': REACT_INDEX, 'src/main.jsx': REACT_MAIN, 'src/App.jsx': REACT_APP, 'src/styles.css': REACT_CSS },
        dependencies: [
          { name: 'react', version: '19.2.0', shared: true },
          { name: 'react-dom', version: '19.2.0', shared: true }
        ],
        permissions: [],
        runtimeEntry: 'src/main.jsx'
      };
    case 'svelte':
      return {
        files: { 'index.html': SVELTE_INDEX, 'src/main.js': SVELTE_MAIN, 'src/App.svelte': SVELTE_APP, 'src/styles.css': SVELTE_CSS },
        dependencies: [],
        permissions: [],
        runtimeEntry: 'src/main.js'
      };
    case 'webcomponent':
      return {
        files: { 'index.html': WC_INDEX, 'styles.css': WC_CSS, 'src/main.js': WC_MAIN },
        dependencies: [],
        permissions: [],
        runtimeEntry: 'src/main.js'
      };
    case 'javascript':
      return {
        files: { 'index.html': JS_INDEX, 'styles.css': JS_CSS, 'src/main.js': JS_MAIN, 'src/util.js': JS_UTIL },
        dependencies: [],
        permissions: [],
        runtimeEntry: 'src/main.js'
      };
    case 'typescript':
      return {
        files: { 'index.html': TS_INDEX, 'styles.css': TS_CSS, 'src/main.ts': TS_MAIN, 'src/math.ts': TS_MATH },
        dependencies: [],
        permissions: [],
        runtimeEntry: 'src/main.ts'
      };
    case 'advanced':
      return {
        files: {
          'index.html': ADV_INDEX,
          'styles.css': ADV_CSS,
          'src/main.ts': ADV_MAIN,
          'src/engine.ts': ADV_ENGINE,
          'hmng.config.json': ADV_CONFIG,
          'README.md': ADV_README
        },
        dependencies: [],
        permissions: ['storage'],
        runtimeEntry: 'src/main.ts'
      };
    case 'html':
    default:
      return {
        files: { 'index.html': HTML_INDEX, 'style.css': HTML_CSS, 'app.js': HTML_JS },
        dependencies: [],
        permissions: [],
        runtimeEntry: 'app.js'
      };
  }
}

let localCounter = 0;

export function createProject(kind: TemplateKind, name?: string): StudioProject {
  localCounter += 1;
  const info = TEMPLATES.find(item => item.kind === kind) || TEMPLATES[0];
  const source = templateSource(kind);
  const title = name || (info.title.startsWith('My ') ? info.title : 'My ' + info.title);
  return {
    localKey: 'project-' + Date.now().toString(36) + '-' + localCounter,
    appId: defaultAppId(title),
    name: title,
    version: '1.0.0',
    description: info.description,
    category: 'Utilities',
    icon: '',
    templateKind: kind,
    files: { ...source.files },
    dependencies: source.dependencies.map(item => ({ ...item })),
    permissions: [...source.permissions],
    window: { width: 760, height: 560 }
  };
}

export function filesToPackage(project: StudioProject): Record<string, Uint8Array> {
  const out: Record<string, Uint8Array> = {};
  const encoder = new TextEncoder();
  for (const [name, content] of Object.entries(project.files)) {
    if (typeof content !== 'string') continue;
    out['app/' + name.replace(/^\.?\//, '')] = encoder.encode(content);
  }
  return out;
}

export function projectFromImport(manifest: Record<string, unknown>, files: Record<string, Uint8Array>, source: 'installed' | 'custom'): StudioProject {
  localCounter += 1;
  const textFiles: Record<string, string> = {};
  const decoder = new TextDecoder();
  for (const [rawPath, bytes] of Object.entries(files)) {
    const path = rawPath.replace(/^app\//, '');
    if (/\.(html?|css|m?js|jsx|tsx?|json|svg|txt|md|svelte|wat|toml)$/i.test(path)) {
      textFiles[path] = decoder.decode(bytes);
    }
  }
  const entry = (manifest.entry || {}) as { html?: string; module?: string };
  const entryPath = (entry.html || entry.module || '').replace(/^app\//, '');
  if (entryPath && textFiles[entryPath] && !textFiles['index.html'] && entryPath !== 'index.html') {
    textFiles['index.html'] = textFiles[entryPath];
  }
  if (!Object.keys(textFiles).length) textFiles['index.html'] = HTML_INDEX;
  const runtimes = Array.isArray(manifest.runtimes) ? (manifest.runtimes as string[]) : [];
  const hasSvelte = Object.keys(textFiles).some(name => name.endsWith('.svelte'));
  const hasTs = Object.keys(textFiles).some(name => /\.tsx?$/.test(name));
  const deps = Array.isArray(manifest.dependencies)
    ? (manifest.dependencies as { name: string; version?: string; shared?: boolean }[]).map(item => ({ name: String(item.name), version: String(item.version || 'latest'), shared: Boolean(item.shared) }))
    : [];
  const kind: TemplateKind = hasSvelte ? 'svelte' : runtimes.includes('react') || deps.some(d => d.name === 'react') ? 'react' : hasTs ? 'typescript' : 'html';
  const windowInfo = (manifest.window || {}) as { width?: number; height?: number };
  const rawId = typeof manifest.id === 'string' ? manifest.id : '';
  return {
    localKey: 'import-' + Date.now().toString(36) + '-' + localCounter,
    savedId: source === 'custom' && rawId ? rawId : undefined,
    appId: isValidAppId(rawId) ? rawId : defaultAppId(String(manifest.name || 'Imported App')),
    name: String(manifest.name || 'Imported App'),
    version: typeof manifest.version === 'string' ? manifest.version : '1.0.0',
    description: String(manifest.description || ''),
    category: typeof manifest.category === 'string' ? manifest.category : 'Utilities',
    icon: '',
    templateKind: kind,
    files: textFiles,
    dependencies: deps,
    permissions: Array.isArray(manifest.permissions) ? (manifest.permissions as string[]) : [],
    window: { width: Number(windowInfo.width) || 760, height: Number(windowInfo.height) || 560 }
  };
}
