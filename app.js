

const app = document.querySelector('#app');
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
const BOOT_CACHE_VERSION = "hummingos-20261219-hummingweb-source-1";
const BOOT_FILES = [
  {
    "path": "index.html",
    "bytes": 680,
    "required": true
  },
  {
    "path": "app.js",
    "bytes": 27344,
    "required": true
  },
  {
    "path": "storage.js",
    "bytes": 23021,
    "required": true
  },
  {
    "path": "desktop.js",
    "bytes": 86378,
    "required": true
  },
  {
    "path": "desktop.css",
    "bytes": 103854,
    "required": true
  },
  {
    "path": "styles.css",
    "bytes": 19826,
    "required": true
  },
  {
    "path": "assets/humminglogo.png",
    "bytes": 11218,
    "required": true
  },
  {
    "path": "assets/humming.png",
    "bytes": 423,
    "required": true
  },
  {
    "path": "assets/wallpapers/blue-abstract.png",
    "bytes": 2666616
  },
  {
    "path": "assets/wallpapers/cloudy-lake-mountains.png",
    "bytes": 1763780
  },
  {
    "path": "assets/wallpapers/defaulthummingbirdwallpaperwowthisnameislong.png",
    "bytes": 6657988,
    "required": true
  },
  {
    "path": "assets/wallpapers/droplet-on-feather.png",
    "bytes": 3027765
  },
  {
    "path": "assets/wallpapers/flower.png",
    "bytes": 6045567
  },
  {
    "path": "assets/wallpapers/foggy-forest.png",
    "bytes": 3751873
  },
  {
    "path": "assets/wallpapers/forest-waterfall.png",
    "bytes": 4805650
  },
  {
    "path": "assets/wallpapers/ocean-horizon.png",
    "bytes": 5709279
  },
  {
    "path": "assets/wallpapers/ocean-top.png",
    "bytes": 5678678
  },
  {
    "path": "assets/wallpapers/sunset.png",
    "bytes": 885691
  },
  {
    "path": "../proxy/HummingEngine/hummingos.html",
    "bytes": 15425,
    "required": true
  },
  {
    "path": "../proxy/HummingEngine/style.css",
    "bytes": 20678,
    "required": true
  },
  {
    "path": "../proxy/runtime/HummingProxy/app-runtime-v14.js",
    "bytes": 134959,
    "required": true
  },
  {
    "path": "assets/apps/Files/assets/icon.png",
    "bytes": 96186,
    "required": true
  },
  {
    "path": "assets/apps/Files/assets/baked-icon.png",
    "bytes": 34831,
    "required": false
  },
  {
    "path": "assets/apps/HummingWeb/assets/icon.png",
    "bytes": 340867,
    "required": true
  },
  {
    "path": "assets/apps/HummingWeb/assets/baked-icon.png",
    "bytes": 91684,
    "required": false
  },
  {
    "path": "assets/apps/Settings/assets/icon.png",
    "bytes": 126481,
    "required": true
  },
  {
    "path": "assets/apps/Settings/assets/baked-icon.png",
    "bytes": 68304,
    "required": false
  },
  {
    "path": "assets/apps/Console/assets/icon.png",
    "bytes": 29007,
    "required": true
  },
  {
    "path": "assets/apps/Console/assets/baked-icon.png",
    "bytes": 26546,
    "required": false
  },
  {
    "path": "assets/apps/x86Terminal/assets/icon.png",
    "bytes": 47808,
    "required": false
  },
  {
    "path": "assets/apps/x86Terminal/assets/baked-icon.png",
    "bytes": 30715,
    "required": false
  },
  {
    "path": "assets/apps/Files/index.html",
    "bytes": 3916,
    "required": true
  },
  {
    "path": "assets/apps/Calculator/index.html",
    "bytes": 1940,
    "required": true
  },
  {
    "path": "assets/apps/Console/index.html",
    "bytes": 7189,
    "required": true
  },
  {
    "path": "assets/apps/Settings/index.html",
    "bytes": 6404,
    "required": true
  },
  {
    "path": "assets/apps/About/index.html",
    "bytes": 1575,
    "required": true
  }
  {
    "path": "assets/apps/HummingWeb/index.html",
    "bytes": 61069,
    "required": true
  },
].filter(file => !file.path.startsWith("assets/wallpapers/") && !file.path.startsWith("../proxy/"));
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
const BOOT_HUMMINGFETCH_ASCII = "                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                             ':>~\"\n                                                                                     .''`'.           .`,>(CM$$L_.\n                                                                                  ']/|\\/\\tff}}[_>+[jva$$q<^....\n                                                                                ,tY0mC@o$qMBkqq&$$$$jI..\n                                                                               +Opo#Xw$$$$&Xff0p%t`\n                  '^,,\"`.                                                     `chh0Ja@$aQcxxYm%a;\n            lcko*#MMWWMM#*hpmQu\\]>;\"'                                         ;kaOLZbamJur\\rwa$i\n           .C$$$$$$$@B%%8888%%%BB@$$$$8wv)<,`. .                              -hLuCLmLXYYOq0M%r\n             IL*8$$$$$$@8M#**M&%$$$$$$$$$$$$$$$$pJUj<\"'..                    '|rUC0X0UmmZQm$wo'\n                `\\qdqmOLUYXXYUC0wb*&%B@@$$$$$$$$$$$$o$$$#kX_\".             :-l\\vxzLvYYXbqd@$q<\n                  '!xhM&&M*akbqZ0LCCQOZwdha**M@$$$$$$$a%8&*$$@%dY/+:..   ;j|]~<_\\zj{1fxYJ*$k>.\n                     .<LZOLUXcunnuvcXUJCL0OmwmOOdW$$$$$$$$MaMW$$BdhqZu\\?}\\ju\\+iil++<_<<??[|i\n                        `-uqbdqZLUvrt\\((|txcULLYcvcXq#8%%B$$8*#$$&$$@*bCnuXvx|-~-t_+[1)11|/`\n                           luCQLQ0OmwmOQYx({1|xYXc/)rnuLb#a&&$*&@$$$$$*wUxntuxru|1{[~+unrY<\n                               ;xXzvvuuvYQZ0v(})vJu{fXn(uLB$bdoh*@$$$$kpmOmXczrr[/xrtYnxUz\n                                  `-tzzcvxrvQpJ\\\\nZY|xQYrLjJ0ad0*%@&#&ww0nUUJYcOCzUjYOzQZ]\n                                     .\"~/vYUzzJp0uxUdCz0JnOrYpYko$kq#LpJ0u0wCCmqQJZJbqUw0;\n                                           ^l>|JLZwQLbOzLZcZpXqo$aMhZLQbpJmdwwCLXCYCcCt[<.\n                                                  i1rX0mCJabQak%$%%MOmdbphdqkbbZdwOQwLdx;\n                                                       <rqZqWh8@$$%@$hWWpkW%*hbwkdUpphq1.\n                                                          'v8WM@$$$@#paWWM&aooh&oh**a$X\n                                                         lwha@$@&B$$$WoB$MM$kd$$&M$$%c'\n                                                       ^rCmmh#W%%B$$$$%$&bW#b$$$8@$a+\n                                                    '-(uXwkkp#$$8@$$$$$$$oB$%$$$$%).\n                                                \"]jvJYYLXwbhk*a$$$$$$$$$$$$$$$$*(`\n                                          \"i?(rJZpJwQUUa$Mh*W$$WbWM@$$$$$$@$$b+\n                                   ^i_)Z$$$$&W&%$$$$$$W*$@#$@$%8QunzCLb$$$$$$i\n                               .+jb$$$$$$$$$$$$$$$$$$$$$$$@8$oM$$&QUYOM$$$$$C.\n                               ;\\\"..IUX#$$$*X-l\\zYzCM$$$$$$$$$$$B0l....fj$$$`\n                                   .^'                   .\">!l\".      ,vf!.\n                                                                      ..";
function buildBootHummingfetch() {
  const agent = navigator.userAgent || "";
  const browser = /Edg\//.test(agent) ? "Microsoft Edge" : /Firefox\//.test(agent) ? "Firefox" : /Chrome\//.test(agent) ? "Chromium" : /Safari\//.test(agent) ? "Safari" : "Unknown browser";
  const display = (screen?.width || "unknown") + " × " + (screen?.height || "unknown") + " CSS px";
  const details = [
    "hummingbird@hummingos",
    "----------------------",
    "OS: HummingOS JavaScript Desktop",
    "Release: Browser-hosted desktop",
    "Host: " + (navigator.userAgentData?.platform || navigator.platform || "Browser device"),
    "Kernel: Browser JavaScript runtime",
    "Shell: HummingOS virtual shell",
    "Display: " + display,
    "Browser: " + browser,
    "CPU: " + (navigator.hardwareConcurrency ? navigator.hardwareConcurrency + " logical threads" : "not exposed"),
    "Memory: " + (navigator.deviceMemory ? navigator.deviceMemory + " GiB reported" : "not exposed"),
    "Desktop: HummingOS window manager",
    "Storage: OPFS + IndexedDB",
    "Filesystem: Virtual shell + Workspace",
    "Workspace: /home/hummingbird/Workspace",
    "Applications: 7 available",
    "Mode: JavaScript userspace"
  ];
  const art = BOOT_HUMMINGFETCH_ASCII.split("\n");
  while (art.length && !art[0].trim()) art.shift();
  for (let index = 0; index < art.length; index++) art[index] = art[index].replace(/\s+$/, "");
  const column = Math.max(...art.map(line => line.length)) + 4;
  return Array.from({length: Math.max(art.length, details.length)}, (_, index) =>
    (art[index] || "").padEnd(column) + (details[index] || "")
  ).join("\n");
}
async function startJavaScriptDesktop() {
  const bootLog = [];
  document.body.classList.add("hummingos-booting");
  layout('<section class="boot-terminal"><pre id="boot-hummingfetch-output" class="boot-hummingfetch-output" aria-label="Hummingfetch system summary"></pre><pre id="boot-log-output" class="boot-log-output" aria-live="polite"></pre><span id="boot-floating-cursor" class="terminal-floating-cursor is-visible" aria-hidden="true"></span><div class="boot-terminal-actions" id="boot-actions"><button class="setup-back" data-boot-cancel>Cancel</button></div></section>');
  let stopped = false;
  $('[data-boot-cancel]').onclick = () => { stopped = true; showModes(); };
  const output = $('#boot-log-output');
  const intro = $('#boot-hummingfetch-output');
  if (intro) intro.textContent = buildBootHummingfetch();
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
  const setStageProgress = (stage, percent, phase, index = 0, total = BOOT_FILES.length, bytes = 0) => {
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
    writeLog('info','Boot sequence entered','mode=javascript-only · build='+BOOT_CACHE_VERSION);
    writeLog('code','import("./storage.js")');
    const storageModule=await import('./storage.js');if(stopped)return;
    writeLog('code','openHummingStorage({ database: "hummingos-runtime", backend: "OPFS" })');
    const storage=await storageModule.openHummingStorage({onLog:writeLog});if(stopped)return;
    writeLog('info','Asset manifest loaded',BOOT_FILES.length+' files · '+(BOOT_FILES.reduce((sum,item)=>sum+item.bytes,0)/1048576).toFixed(1)+' MB');
    writeLog('code','downloadResources(BOOT_FILES, { version: "'+BOOT_CACHE_VERSION+'" })');
    setStageProgress('download',0,'Starting file downloads…',0,BOOT_FILES.length,0);
    const downloaded=await storage.downloadResources(BOOT_FILES,{
      version:BOOT_CACHE_VERSION,
      baseURL:new URL('./',location.href).href,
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
    writeLog('code','storage.getCachedAsset("desktop.js", BOOT_CACHE_VERSION)');
    const cachedDesktop=await storage.getCachedAsset("desktop.js",BOOT_CACHE_VERSION);
    const desktopSource=await cachedDesktop.text();
    writeLog('info','Loading desktop module from installed cache',cachedDesktop.size+' bytes');
    const desktopModuleUrl=URL.createObjectURL(new Blob([desktopSource],{type:"text/javascript"}));
    let desktop;
    try{writeLog('code','import(OPFS/IndexedDB cached desktop module)');desktop=await import(desktopModuleUrl);}
    finally{URL.revokeObjectURL(desktopModuleUrl);}
    if(stopped)return;
    writeLog('info','Startup complete','Mounting the HummingOS desktop window manager.');
    document.body.classList.remove("hummingos-booting");
    desktop.startDesktop({onExit:showModes,storage,initialState,initialFiles,bootLog});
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
showModes();
