

const app = document.querySelector('#app');
const LAUNCH_MODE_KEY = 'hummingos.launchMode';
const APP_BASE = (() => { try { return new URL('./', window.__HUMMINGOS_BASE__ || document.baseURI || location.href).href; } catch { return './'; } })();
const state = { mode: 'gex', distro: 'debian', desktop: 'hummingos', rootfs: null, vmImage: null };
const $ = selector => document.querySelector(selector);
const esc = value => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
const size = value => value < 1048576 ? `${Math.ceil(value / 1024)} KB` : `${(value / 1048576).toFixed(1)} MB`;
const distros = [
  ['debian','Debian','Stable base; prepared GEX environment'],
  ['alpine','Alpine Linux','Small musl-based system'],
  ['arch','Arch Linux','Rolling release with pacman'],
  ['ubuntu','Ubuntu','Debian-based userspace'],
  ['custom','Custom root filesystem','Use your own compatible archive']
];
const desktops = [
  ['hummingos','H','HummingOS','Use the HummingOS desktop shell'],
  ['kde','K','KDE Plasma','Full-featured Plasma session'],
  ['xfce','X','XFCE','Traditional lightweight desktop'],
  ['lxqt','L','LXQt','Light Qt-based desktop'],
  ['terminal','>_','Terminal only','Start at a Linux terminal']
];

function layout(content) {
  app.innerHTML = `<div class="setup-shell"><header class="setup-top"><a class="setup-brand" href="#"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"><span>HummingOS</span></a><button class="setup-about" data-about>About</button></header><main class="setup-main">${content}</main><footer class="setup-footer"><span>HummingOS</span><a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">humming[bird]Tech</a></footer></div><div id="setup-modal"></div><div class="setup-toast" id="setup-toast" role="status"></div>`;
  $('[data-about]').onclick = showAbout;
  $('.setup-brand').onclick = event => { event.preventDefault(); showModes(); };
}
function toast(message) {
  const element = $('#setup-toast'); if (!element) return;
  element.textContent = message; element.classList.add('visible');
  clearTimeout(toast.timer); toast.timer = setTimeout(() => element.classList.remove('visible'), 2400);
}
function showAbout() {
  $('#setup-modal').innerHTML = `<div class="setup-scrim" data-dismiss><section class="setup-dialog" role="dialog" aria-modal="true"><h2>About HummingOS</h2><p>A browser-based desktop with selectable execution environments.</p><p class="setup-credit">Original code and materials by humming[bird]Tech. Used under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p><button class="setup-button" data-close>Close</button></section></div>`;
  $('[data-close]').onclick = () => $('#setup-modal').replaceChildren();
  $('[data-dismiss]').onclick = event => { if (event.target === event.currentTarget) $('#setup-modal').replaceChildren(); };
}
function requestedLaunchMode() {
  try {
    const value = localStorage.getItem(LAUNCH_MODE_KEY);
    return value === 'blob' || value === 'about:blank' ? value : 'normal';
  } catch { return 'normal'; }
}
function inLaunchedTab() {
  return window.__HUMMINGOS_LAUNCHED__ === true || location.protocol === 'blob:' || (location.protocol === 'about:' && location.href === 'about:blank');
}
function launchDocument() {
  const base = APP_BASE.replace(/"/g, '&quot;');
  const baseScript = JSON.stringify(APP_BASE).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#dee1e6">
  <base href="${base}">
  <title>HummingOS</title>
  <link rel="icon" href="./assets/humming.png?v=20261222-favicon-pixel-bird">
  <link rel="stylesheet" href="./styles.css?v=20261218-remove-notes-cleanup">
  <link rel="stylesheet" href="./desktop.css?v=20261222-launch-tab-1">
  <script>window.__HUMMINGOS_LAUNCHED__=true;window.__HUMMINGOS_BASE__=${baseScript};<\/script>
</head>
<body>
  <main id="app" aria-live="polite"><div class="initial-loading" role="status">Loading HummingOS…</div></main>
  <script type="module" src="./app.js?v=20261222-launch-tab-1"><\/script>
</body>
</html>`;
}
function fillLaunchDocument(doc) {
  doc.title = 'HummingOS';
  const base = doc.createElement('base');
  base.href = APP_BASE;
  doc.head.appendChild(base);
  const viewport = doc.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  doc.head.appendChild(viewport);
  const icon = doc.createElement('link');
  icon.rel = 'icon';
  icon.href = APP_BASE + 'assets/humming.png?v=20261222-favicon-pixel-bird';
  doc.head.appendChild(icon);
  for (const href of [APP_BASE + 'styles.css?v=20261218-remove-notes-cleanup', APP_BASE + 'desktop.css?v=20261222-launch-tab-1']) {
    const link = doc.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    doc.head.appendChild(link);
  }
  const flag = doc.createElement('script');
  const baseScript = JSON.stringify(APP_BASE).replace(/</g, '\\u003c');
  flag.textContent = 'window.__HUMMINGOS_LAUNCHED__=true;window.__HUMMINGOS_BASE__=' + baseScript + ';';
  doc.head.appendChild(flag);
  const main = doc.createElement('main');
  main.id = 'app';
  main.setAttribute('aria-live', 'polite');
  const loading = doc.createElement('div');
  loading.className = 'initial-loading';
  loading.setAttribute('role', 'status');
  loading.textContent = 'Loading HummingOS…';
  main.appendChild(loading);
  doc.body.replaceChildren(main);
  const module = doc.createElement('script');
  module.type = 'module';
  module.src = APP_BASE + 'app.js?v=20261222-launch-tab-1';
  doc.body.appendChild(module);
}
function launchHummingOS(mode) {
  const note = $('#launch-note');
  let tab = null;
  try {
    if (mode === 'blob') {
      const url = URL.createObjectURL(new Blob([launchDocument()], { type: 'text/html' }));
      tab = window.open(url, '_blank');
    } else {
      tab = window.open('about:blank', '_blank');
      if (tab) fillLaunchDocument(tab.document);
    }
  } catch (error) {
    if (note) { note.textContent = 'Could not open the new tab: ' + (error && error.message ? error.message : String(error)); note.hidden = false; }
    return;
  }
  if (note) {
    note.textContent = tab ? 'Opened in a new tab.' : 'The browser blocked the new tab. Allow pop-ups for this page and try again.';
    note.hidden = false;
  }
  if (tab) { try { tab.focus(); } catch {} }
}
function showLaunchScreen() {
  const mode = requestedLaunchMode();
  const blobMode = mode === 'blob';
  const label = blobMode ? 'blob' : 'about:blank';
  layout(`<p class="setup-kicker">HummingOS</p><h1>Launch ${label}</h1><p class="setup-lede">HummingOS is set to open in a new browser tab as <code>${blobMode ? 'blob:' : 'about:blank'}</code>. Press the button to open a new tab. Each launch makes a new ${blobMode ? 'blob address' : 'about:blank tab'}.</p><div class="setup-actions"><span>This page stays open in the current tab.</span><button class="setup-primary" data-launch>Launch ${label}</button></div><p class="setup-lede" id="launch-note" hidden></p><div class="setup-actions"><span></span><button class="setup-back" data-normal-launch>Open on this page instead</button></div>`);
  $('[data-launch]').onclick = () => launchHummingOS(mode);
  $('[data-normal-launch]').onclick = showModes;
}
const BOOT_CACHE_VERSION = "hummingos-fallback-17";
const FALLBACK_BOOT_FILES = [
  ["index.html", true, 717],
  ["app.js", true, 25180],
  ["storage.js", true, 36824],
  ["desktop.js", true, 624864],
  ["desktop.css", true, 201387],
  ["styles.css", true, 19497],
  ["assets/humminglogo.png", true, 11218],
  ["assets/humming.png", true, 5342],
  ["assets/wallpapers/defaulthummingbirdwallpaperwowthisnameislong.png", true, 6657988],
  ["assets/apps/Files/index.html", true, 3916],
  ["assets/apps/Calculator/index.html", true, 1940],
  ["assets/apps/Console/index.html", true, 6587],
  ["assets/apps/Settings/index.html", true, 6428],
  ["assets/apps/About/index.html", true, 1575],
  ["assets/apps/HummingWeb/index.html", true, 144018],
  ["assets/apps/HummingWeb/engine/hummingos.html", true, 33007],
  ["assets/apps/HummingWeb/engine/style.css", true, 20777],
  ["assets/apps/HummingWeb/engine/app-runtime-v14.js", true, 193513]
].map(([path, required, bytes]) => ({ path, bytes: Number(bytes) || 0, required: Boolean(required) }));
async function loadBootManifest() {
  try {
    const response = await fetch('./assets/boot-manifest.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const manifest = await response.json();
    if (!manifest || typeof manifest.version !== 'string' || !Array.isArray(manifest.files) || !manifest.files.length) throw new Error('Invalid boot manifest');
    const files = manifest.files
      .filter(file => file && typeof file.path === 'string' && typeof file.bytes === 'number' && !file.path.startsWith('assets/wallpapers/') && !file.path.startsWith('../'))
      .map(file => ({ path: file.path, bytes: file.bytes, required: file.required !== false }));
    if (!files.length) throw new Error('Boot manifest lists no files');
    return { version: manifest.version, files };
  } catch (error) {
    console.warn('[HummingOS boot] Boot manifest unavailable; using the built-in fallback file list.', error);
    return { version: BOOT_CACHE_VERSION, files: FALLBACK_BOOT_FILES };
  }
}
function showModes() {
  document.body.classList.remove("hummingos-booting");
  layout(`<p class="setup-kicker">Welcome</p><h1>Choose how to start HummingOS</h1><p class="setup-lede">Choose an environment. The HummingOS desktop remains consistent across modes.</p><div class="mode-grid">${[
    ['gex','⌘','GEX','Run compatible Linux programs and desktop environments in the browser','Linux userspace'],
    ['v64','▣','v64','Run a virtual PC with x86-64, ARM64 and 32-bit x86 guest support','64-bit virtual machine'],
    ['javascript','JS','JavaScript only','A complete browser desktop with built-in applications','Browser desktop']
  ].map(item => `<button class="mode-card ${state.mode === item[0] ? 'selected' : ''}" data-mode="${item[0]}" aria-pressed="${state.mode === item[0]}"><span class="mode-mark">${item[1]}</span><span class="mode-copy"><strong>${item[2]}</strong><small>${item[3]}</small><em>${item[4]}</em></span><span class="mode-arrow">↗</span></button>`).join('')}</div><div class="setup-actions"><span>You can return here to switch environments.</span><button class="setup-primary" data-continue>Continue <span>→</span></button></div>`);
  app.querySelectorAll('[data-mode]').forEach(button => button.onclick = () => { state.mode = button.dataset.mode; showModes(); });
  $('[data-continue]').onclick = () => state.mode === 'gex' ? showGex() : state.mode === 'v64' ? showV64() : startJavaScriptDesktop();
  if (state.mode === 'javascript') document.querySelector('.setup-lede')?.insertAdjacentHTML('afterend','<p class="setup-hint">JavaScript mode downloads the desktop files and caches them in OPFS + IndexedDB before opening.</p>');
}
async function startJavaScriptDesktop() {
  const bootLog = [];
  document.body.classList.add("hummingos-booting");
  layout('<section class="boot-terminal"><pre id="boot-log-output" class="boot-log-output" aria-live="polite"></pre><span id="boot-floating-cursor" class="terminal-floating-cursor is-visible" aria-hidden="true"></span><div class="boot-terminal-actions" id="boot-actions"><button class="setup-back" data-boot-cancel>Cancel</button></div></section>');
  let stopped = false;
  $('[data-boot-cancel]').onclick = () => { stopped = true; showModes(); };
  const output = $('#boot-log-output');
  if (output) output.textContent = "";
  const bootTerminal = document.querySelector(".boot-terminal");
  const bootCursor = $("#boot-floating-cursor");
  const placeBootCursor = () => {
    if(!output||!bootCursor||!bootTerminal)return;
    const outputRect=output.getBoundingClientRect(),terminalRect=bootTerminal.getBoundingClientRect();
    const style=getComputedStyle(output),canvas=document.createElement("canvas"),context=canvas.getContext("2d");
    const lastLine=output.textContent.split("\n").at(-1)||"";
    const lineHeight=parseFloat(style.lineHeight)||15;
    let x=outputRect.left-terminalRect.left;
    if(context){context.font=style.font;x+=context.measureText(lastLine).width-output.scrollLeft;}
    const y=outputRect.top-terminalRect.top+output.scrollHeight-output.scrollTop-lineHeight;
    bootCursor.style.left=Math.max(0,Math.min(bootTerminal.clientWidth-9,x))+"px";
    bootCursor.style.top=Math.max(0,Math.min(bootTerminal.clientHeight-18,y))+"px";
    bootCursor.classList.add("is-visible");
  };
  placeBootCursor();
  const writeLog = (level, message, detail = '') => {
    const entry = {time:new Date().toLocaleTimeString(),level:String(level||'info').toLowerCase(),message:String(message||''),detail:String(detail||'')};
    bootLog.push(entry);
    const line='['+entry.time+'] '+entry.level.toUpperCase().padEnd(5)+' '+entry.message+(entry.detail?'  '+entry.detail:'');
    if(output){
      output.textContent += line+'\n';
      const rows=output.textContent.split('\n');
      if(rows.length>520)output.textContent=rows.slice(-520).join('\n');
      output.scrollTop=output.scrollHeight;
      placeBootCursor();
    }
    const method=entry.level==='error'?'error':entry.level==='warn'?'warn':'log';
    console[method]('[HummingOS boot] '+entry.message,entry.detail||'');
  };
  const lastProgress = new Map();
  const setStageProgress = (stage, percent, phase, index = 0, total = 0, bytes = 0) => {
    if(stopped)return;
    const value=Math.max(0,Math.min(100,Math.round(percent)));
    const bucket=Math.floor(value/5);
    const previous=lastProgress.get(stage);
    if(!previous||previous.phase!==phase||previous.bucket!==bucket||value===100){
      writeLog('info',stage.toUpperCase()+' '+value+'%',phase+' · '+Math.min(index,total)+'/'+total+' files · '+(bytes/1048576).toFixed(1)+' MB');
      lastProgress.set(stage,{phase,bucket});
    }
  };
  try {
    writeLog('info','Boot sequence entered','mode=javascript-only');
    writeLog('code','fetch("./assets/boot-manifest.json", { cache: "no-cache" })');
    const bootManifest = await loadBootManifest(); if(stopped)return;
    const bootVersion = bootManifest.version;
    const bootFiles = bootManifest.files;
    writeLog('info','Boot manifest loaded',bootVersion+' · '+bootFiles.length+' files · '+(bootFiles.reduce((sum,item)=>sum+item.bytes,0)/1048576).toFixed(1)+' MB');
    writeLog('code','import("./storage.js")');
    const storageModule=await import('./storage.js');if(stopped)return;
    writeLog('code','openHummingStorage({ database: "hummingos-runtime", backend: "OPFS" })');
    const storage=await storageModule.openHummingStorage({onLog:writeLog});if(stopped)return;
    writeLog('code','downloadResources(bootFiles, { version: "'+bootVersion+'" })');
    setStageProgress('download',0,'Starting file downloads…',0,bootFiles.length,0);
    const downloaded=await storage.downloadResources(bootFiles,{
      version:bootVersion,
      baseURL:APP_BASE,
      onProgress:(percent,phase,index,total,bytes)=>setStageProgress('download',percent,phase,index,total,bytes)
    });
    if(stopped)return;
    writeLog('info','DOWNLOAD RESULT',downloaded.downloaded+' files downloaded · '+downloaded.reused+' already cached');
    writeLog('info','DOWNLOAD PHASE FINISHED','All available files have been fetched before any install writes begin.');
    writeLog('code','installResources(downloadedBatch, { target: "OPFS + IndexedDB" })');
    writeLog('info','INSTALL PHASE STARTED','Writing the completed download batch to persistent storage.');
    setStageProgress('install',0,'Opening OPFS destinations and IndexedDB transactions…',0,downloaded.files.length,0);
    const installed=await storage.installResources(downloaded,{
      onProgress:(percent,phase,index,total,bytes)=>setStageProgress('install',percent,phase,index,total,bytes)
    });
    if(stopped)return;
    writeLog('info','INSTALL PHASE FINISHED','Persistent storage is ready.');
    const [initialState,initialFiles]=await Promise.all([storage.loadAppState(),storage.listFiles()]);
    writeLog('info','Desktop preferences loaded',Object.keys(initialState).join(', ')||'first run');
    writeLog('info','Workspace metadata loaded',initialFiles.length+' files');
    writeLog('info','OPFS INSTALL COMPLETE',installed.installed+' files installed · '+installed.reused+' existing cache entries reused');
    writeLog('code','storage.getCachedAsset("desktop.js", "'+bootVersion+'")');
    const cachedDesktop=await storage.getCachedAsset("desktop.js",bootVersion);
    const desktopSource=await cachedDesktop.text();
    writeLog('info','Loading desktop module from installed cache',cachedDesktop.size+' bytes');
    const desktopModuleUrl=URL.createObjectURL(new Blob([desktopSource],{type:"text/javascript"}));
    let desktop;
    try{writeLog('code','import(OPFS/IndexedDB cached desktop module)');desktop=await import(desktopModuleUrl);}
    finally{URL.revokeObjectURL(desktopModuleUrl);}
    if(stopped)return;
    writeLog('info','Startup complete','Mounting the HummingOS desktop window manager.');
    document.body.classList.remove("hummingos-booting");
    const launchOptions={onExit:showModes,storage,initialState,initialFiles,bootLog,mode:state.mode||'javascript',version:bootVersion};
    try {
      desktop.startDesktop(launchOptions);
    } catch (desktopError) {
      writeLog('warn','Svelte desktop failed to start',desktopError?.message||String(desktopError));
      writeLog('code','import("./desktop-legacy.js")');
      const legacy=await import(new URL('./desktop-legacy.js',APP_BASE).href);
      legacy.startDesktop({onExit:showModes,storage,initialState,initialFiles,bootLog,mode:state.mode||'javascript'});
    }
  } catch(error) {
    writeLog('error','HummingOS boot failed',error?.stack||error?.message||String(error));
    const actions=document.querySelector('#boot-actions');
    if(actions)actions.innerHTML='<span>Storage could not finish preparing.</span><button class="setup-primary" id="boot-retry">Retry</button>';
    $('#boot-retry')?.addEventListener('click',()=>startJavaScriptDesktop());
  }
}
function showGex() {
  layout(`<div class="setup-backline"><button class="setup-back" data-back>← Startup</button><span>GEX environment</span></div><p class="setup-kicker">Linux userspace</p><h1>Choose your Linux setup</h1><p class="setup-lede">Select a distribution and desktop environment. GEX provides the runtime; the root filesystem supplies Linux programs and packages.</p><div class="setup-section-title"><strong>1. Choose a Linux distribution</strong><span>Choose one</span></div><div class="distro-grid">${distros.map(item => `<button class="choice-card ${state.distro === item[0] ? 'selected' : ''}" data-distro="${item[0]}" aria-pressed="${state.distro === item[0]}"><strong>${item[1]}</strong><small>${item[2]}</small></button>`).join('')}</div>${state.distro === 'custom' ? `<section class="rootfs-upload"><strong>Custom root filesystem</strong><p>Upload a root filesystem archive, not a normal Linux installer ISO.</p><label class="upload-drop" for="rootfs"><span>＋</span><span><b>Choose archive or drop it here</b><small>.tar.zst · .tar.gz · .tgz · .tar.xz · .tar · .zip</small></span></label><input class="visually-hidden" type="file" id="rootfs" accept=".tar.zst,.tar.gz,.tgz,.tar.xz,.tar,.zip"><div class="upload-status" id="rootfs-status">${state.rootfs ? `${esc(state.rootfs.name)} · ${size(state.rootfs.size)}` : 'No archive selected'}</div><p class="upload-help" id="rootfs-help">The archive should contain Linux directories such as bin, etc, usr and var. The filesystem and architecture will be checked before import.</p></section>` : ''}<div class="setup-section-title"><strong>2. Choose the desktop</strong><span>Choose one</span></div><div class="desktop-choice-grid">${desktops.map(item => `<button class="desktop-choice ${state.desktop === item[0] ? 'selected' : ''}" data-desktop="${item[0]}" aria-pressed="${state.desktop === item[0]}"><span>${item[1]}</span><b>${item[2]}</b><small>${item[3]}</small></button>`).join('')}</div><div class="setup-actions"><span>GEX runtime integration is not connected yet.</span><button class="setup-primary" data-review>Review setup <span>→</span></button></div>`);
  $('[data-back]').onclick = showModes;
  app.querySelectorAll('[data-distro]').forEach(button => button.onclick = () => { state.distro = button.dataset.distro; if (state.distro !== 'custom') state.rootfs = null; showGex(); });
  app.querySelectorAll('[data-desktop]').forEach(button => button.onclick = () => { state.desktop = button.dataset.desktop; showGex(); });
  if (state.distro === 'custom') wireRootfs();
  $('[data-review]').onclick = () => {
    if (state.distro === 'custom' && !state.rootfs) { toast('Choose a root filesystem archive first.'); return; }
    toast('Setup choices saved for the GEX runtime integration.');
  };
}
async function inspectArchive(file) {
  const name = file.name.toLowerCase();
  const ext = ['.tar.zst','.tar.gz','.tgz','.tar.xz','.tar','.zip'].find(item => name.endsWith(item));
  if (!ext) return { ok:false, message:name.endsWith('.iso') ? 'Linux installer ISOs are for v64, not GEX. Choose a root filesystem archive.' : 'Choose a supported TAR or ZIP archive.' };
  if (!file.size) return { ok:false, message:'The selected archive is empty.' };
  const head = new Uint8Array(await file.slice(0,512).arrayBuffer());
  const matches = (signature, offset = 0) => signature.every((byte,index) => head[offset+index] === byte);
  let valid = true;
  if (ext === '.zip') valid = matches([80,75,3,4]) || matches([80,75,5,6]) || matches([80,75,7,8]);
  else if (ext === '.tar.zst') valid = matches([40,181,47,253]);
  else if (ext === '.tar.gz' || ext === '.tgz') valid = matches([31,139]);
  else if (ext === '.tar.xz') valid = matches([253,55,122,88,90,0]);
  else if (ext === '.tar') valid = matches([117,115,116,97,114],257) || matches([0,0,0,0],257);
  return valid ? { ok:true, message:'Archive signature recognized. Root contents and runtime compatibility still need inspection.' } : { ok:false, message:'The file signature does not match its extension.' };
}
function wireRootfs() {
  const input = $('#rootfs'), drop = $('.upload-drop'), status = $('#rootfs-status'), help = $('#rootfs-help');
  const select = async file => {
    if (!file) return;
    const result = await inspectArchive(file);
    if (!result.ok) { state.rootfs = null; status.textContent = 'No archive selected'; help.textContent = result.message; help.classList.add('error'); return; }
    state.rootfs = file; status.textContent = `${file.name} · ${size(file.size)}`; help.textContent = result.message; help.classList.remove('error');
  };
  input.onchange = () => select(input.files[0]);
  drop.ondragover = event => { event.preventDefault(); drop.classList.add('drag'); };
  drop.ondragleave = () => drop.classList.remove('drag');
  drop.ondrop = event => { event.preventDefault(); drop.classList.remove('drag'); select(event.dataTransfer.files[0]); };
}
function showV64() {
  layout(`<div class="setup-backline"><button class="setup-back" data-back>← Startup</button><span>v64 virtual machine</span></div><p class="setup-kicker">Full virtual machine</p><h1>Set up v64</h1><p class="setup-lede">v64 can run 64-bit x86-64 and ARM64 guests, as well as 32-bit x86. Unlike GEX, it boots a guest operating system with its own kernel.</p><section class="rootfs-upload"><strong>Boot media or virtual disk</strong><p>Upload a normal Linux installer ISO, or an existing VM disk image.</p><label class="upload-drop" for="v64-image"><span>＋</span><span><b>Choose boot image or virtual disk</b><small>.iso · .img · .raw · .qcow2 · .vdi · .vmdk · .vhd · .vhdx · .ova</small></span></label><input class="visually-hidden" id="v64-image" type="file" accept=".iso,.img,.raw,.qcow2,.vdi,.vmdk,.vhd,.vhdx,.ova"><div class="upload-status" id="v64-status">${state.vmImage ? `${esc(state.vmImage.name)} · ${size(state.vmImage.size)}` : 'No image selected'}</div></section><p class="setup-note">The v64 runtime and virtual machine controls still need to be connected. Selecting an image does not boot it yet.</p><div class="setup-actions"><span>v64 is the 64-bit-capable VM engine.</span><button class="setup-back" data-back>Back</button></div>`);
  app.querySelectorAll('[data-back]').forEach(button => button.onclick = showModes);
  $('#v64-image').onchange = event => { const file = event.target.files[0]; if (!file) return; if (!/\.(iso|img|raw|qcow2|vdi|vmdk|vhd|vhdx|ova)$/i.test(file.name) || !file.size) { toast('Choose a supported, non-empty VM image.'); return; } state.vmImage = file; $('#v64-status').textContent = `${file.name} · ${size(file.size)}`; };
}
if (inLaunchedTab() || requestedLaunchMode() === 'normal') showModes();
else showLaunchScreen();
