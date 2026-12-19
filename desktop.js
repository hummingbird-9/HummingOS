const STORE = {
  prefs: "hummingos.desktop.prefs.v1",
  files: "hummingos.desktop.files.v1",
  bookmarks: "hummingos.desktop.bookmarks.v1",
  history: "hummingos.desktop.history.v1"
};

const APPS = [
  ["browser","◎","Browser","Browse websites","./assets/apps/HummingWeb/assets/icon.png","./assets/apps/HummingWeb/assets/icon.png"],
  ["files","▰","Files","Workspace and downloads","./assets/apps/Files/assets/icon.png","./assets/apps/Files/assets/baked-icon.png"],
  ["calculator","＋","Calculator","Quick calculations","./assets/apps/Calculator/assets/icon.png","./assets/apps/Calculator/assets/icon.png"],
  ["console",">_","Console","Desktop command panel","./assets/apps/Console/assets/icon.png","./assets/apps/Console/assets/baked-icon.png"],
  ["settings","⚙","Settings","Appearance and desktop","./assets/apps/Settings/assets/icon.png","./assets/apps/Settings/assets/baked-icon.png"],
  ["about","ⓘ","About HummingOS","Version and credits","./assets/apps/About/assets/icon.png","./assets/apps/About/assets/icon.png"]
];
const APP_CATEGORIES = {browser:"Internet",files:"System",calculator:"Utilities",console:"Development",settings:"System",about:"Help"};
const FAVORITE_APPS = new Set(["browser","files","settings"]);
  const APP_SOURCE_FOLDERS={files:"Files",calculator:"Calculator",console:"Console",settings:"Settings",about:"About"};
  const APP_SOURCE_CACHE=new Map();
  const APP_SOURCE_VERSION="20261218-1";
  async function loadAppSource(appId){
    const folder=APP_SOURCE_FOLDERS[appId];
    if(!folder)return null;
    if(APP_SOURCE_CACHE.has(appId))return APP_SOURCE_CACHE.get(appId);
    const response=await fetch("./assets/apps/"+folder+"/index.html?v="+APP_SOURCE_VERSION,{cache:"no-cache"});
    if(!response.ok)throw new Error("Could not load "+folder+"/index.html");
    const parsed=new DOMParser().parseFromString(await response.text(),"text/html");
    const styleId="hummingos-app-style-"+appId;
    if(!document.getElementById(styleId)){
      const style=document.createElement("style");style.id=styleId;
      parsed.head.querySelectorAll("style").forEach(node=>style.append(node.textContent||""));
      document.head.append(style);
    }
    const scriptId="hummingos-app-script-"+appId;
    if(!document.getElementById(scriptId)){
      const scripts=[...parsed.querySelectorAll("script")];
      for(const source of scripts){
        const script=document.createElement("script");script.id=scriptId;
        script.textContent=source.textContent||"";
        document.head.append(script);
      }
    }
    const record={markup:parsed.body.innerHTML};
    APP_SOURCE_CACHE.set(appId,record);return record;
  }
  function appSourceMarkup(appId){return APP_SOURCE_CACHE.get(appId)?.markup||"";}

const WALLPAPERS = [
  ["hummingbird","Hummingbird","defaulthummingbirdwallpaperwowthisnameislong.png"],
  ["blue-abstract","Blue abstract","blue-abstract.png"],
  ["cloudy-lake-mountains","Cloudy lake","cloudy-lake-mountains.png"],
  ["droplet-on-feather","Droplet on feather","droplet-on-feather.png"],
  ["flower","Flower","flower.png"],
  ["foggy-forest","Foggy forest","foggy-forest.png"],
  ["forest-waterfall","Forest waterfall","forest-waterfall.png"],
  ["ocean-horizon","Ocean horizon","ocean-horizon.png"],
  ["ocean-top","Ocean surface","ocean-top.png"],
  ["sunset","Sunset","sunset.png"]
];
const HUMMINGFETCH_ASCII = "                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                            \n                                                                                             ':>~\"\n                                                                                     .''`'.           .`,>(CM$$L_.\n                                                                                  ']/|\\/\\tff}}[_>+[jva$$q<^....\n                                                                                ,tY0mC@o$qMBkqq&$$$$jI..\n                                                                               +Opo#Xw$$$$&Xff0p%t`\n                  '^,,\"`.                                                     `chh0Ja@$aQcxxYm%a;\n            lcko*#MMWWMM#*hpmQu\\]>;\"'                                         ;kaOLZbamJur\\rwa$i\n           .C$$$$$$$@B%%8888%%%BB@$$$$8wv)<,`. .                              -hLuCLmLXYYOq0M%r\n             IL*8$$$$$$@8M#**M&%$$$$$$$$$$$$$$$$pJUj<\"'..                    '|rUC0X0UmmZQm$wo'\n                `\\qdqmOLUYXXYUC0wb*&%B@@$$$$$$$$$$$$o$$$#kX_\".             :-l\\vxzLvYYXbqd@$q<\n                  '!xhM&&M*akbqZ0LCCQOZwdha**M@$$$$$$$a%8&*$$@%dY/+:..   ;j|]~<_\\zj{1fxYJ*$k>.\n                     .<LZOLUXcunnuvcXUJCL0OmwmOOdW$$$$$$$$MaMW$$BdhqZu\\?}\\ju\\+iil++<_<<??[|i\n                        `-uqbdqZLUvrt\\((|txcULLYcvcXq#8%%B$$8*#$$&$$@*bCnuXvx|-~-t_+[1)11|/`\n                           luCQLQ0OmwmOQYx({1|xYXc/)rnuLb#a&&$*&@$$$$$*wUxntuxru|1{[~+unrY<\n                               ;xXzvvuuvYQZ0v(})vJu{fXn(uLB$bdoh*@$$$$kpmOmXczrr[/xrtYnxUz\n                                  `-tzzcvxrvQpJ\\\\nZY|xQYrLjJ0ad0*%@&#&ww0nUUJYcOCzUjYOzQZ]\n                                     .\"~/vYUzzJp0uxUdCz0JnOrYpYko$kq#LpJ0u0wCCmqQJZJbqUw0;\n                                           ^l>|JLZwQLbOzLZcZpXqo$aMhZLQbpJmdwwCLXCYCcCt[<.\n                                                  i1rX0mCJabQak%$%%MOmdbphdqkbbZdwOQwLdx;\n                                                       <rqZqWh8@$$%@$hWWpkW%*hbwkdUpphq1.\n                                                          'v8WM@$$$@#paWWM&aooh&oh**a$X\n                                                         lwha@$@&B$$$WoB$MM$kd$$&M$$%c'\n                                                       ^rCmmh#W%%B$$$$%$&bW#b$$$8@$a+\n                                                    '-(uXwkkp#$$8@$$$$$$$oB$%$$$$%).\n                                                \"]jvJYYLXwbhk*a$$$$$$$$$$$$$$$$*(`\n                                          \"i?(rJZpJwQUUa$Mh*W$$WbWM@$$$$$$@$$b+\n                                   ^i_)Z$$$$&W&%$$$$$$W*$@#$@$%8QunzCLb$$$$$$i\n                               .+jb$$$$$$$$$$$$$$$$$$$$$$$@8$oM$$&QUYOM$$$$$C.\n                               ;\\\"..IUX#$$$*X-l\\zYzCM$$$$$$$$$$$B0l....fj$$$`\n                                   .^'                   .\">!l\".      ,vf!.\n                                                                      ..";
const WALLPAPER_ALIASES={"blue-hour":"blue-abstract","mountain-dusk":"cloudy-lake-mountains","pine":"foggy-forest","plum":"sunset","slate":"ocean-horizon"};
const FALLBACK_FAVICON="./assets/apps/HummingWeb/humming-browser-icon.png";
const read = (key, fallback) => { try { const value = localStorage.getItem(key); return value === null ? fallback : JSON.parse(value); } catch { return fallback; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[char]);
const makeId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const timeText = () => new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date());
const dateText = () => new Intl.DateTimeFormat(undefined, { weekday: "short", month: "short", day: "numeric" }).format(new Date());
const hostName = url => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch { return "New tab"; } };
function addressFor(value) { const text=value.trim(); if(!text||text==="hummingos://start"||text==="about:home")return "hummingos://start"; if(/^(https?:\/\/|ftp:\/\/)/i.test(text))return text; if(/^[\w-]+\.[\w.-]{2,}(\/.*)?$/.test(text)||/^localhost(?::\d+)?(\/.*)?$/i.test(text))return `https://${text}`; return `https://www.google.com/search?q=${encodeURIComponent(text)}`; }

export function startDesktop({ onExit = () => {}, storage = null, initialState = {}, initialFiles = [], bootLog = [] } = {}) {
  const prefs=initialState.prefs??read(STORE.prefs,{}), savedFiles=Array.isArray(initialFiles)?initialFiles:read(STORE.files,[]), bookmarks=initialState.bookmarks??read(STORE.bookmarks,[{title:"Google",url:"https://www.google.com/"},{title:"Wikipedia",url:"https://www.wikipedia.org/"},{title:"YouTube",url:"https://www.youtube.com/"},{title:"GitHub",url:"https://github.com/"}]), visitHistory=initialState.history??read(STORE.history,[]);
  let files=Array.isArray(savedFiles)?savedFiles:[], fileResults=files, savedBookmarks=Array.isArray(bookmarks)?bookmarks:[], history=Array.isArray(visitHistory)?visitHistory:[];
  let theme=prefs.theme||"night", wallpaper=prefs.wallpaper||"hummingbird", selectedWallpaper=wallpaper, reduceMotion=Boolean(prefs.reduceMotion);
  let storedTransparency=Number(prefs.taskbarTransparency),taskbarTransparency=Number.isFinite(storedTransparency)?Math.max(0,Math.min(80,storedTransparency)):12;
  let taskbarAutoHide=prefs.taskbarAutoHide===true;
  let browserOpenMode=["normal","about:blank","blob"].includes(prefs.browserOpenMode)?prefs.browserOpenMode:"normal", browserAutoOpenMode=prefs.browserAutoOpenMode===true;
  const wallpaperPreviewCache=new Map();
  const windows=new Map(), crashedApps=new Set();
  let serial=0, topZ=20, focusedId=null, launcherVisible=false, launcherCategory="Favorites", quickVisible=false, contextVisible=false, selectedFile=null, toastTimer=0;
  const root=document.createElement("section"); root.className="os-root"; root.dataset.theme=theme; root.dataset.wallpaper=wallpaper; root.dataset.reduceMotion=String(reduceMotion);root.dataset.taskbarAutohide=String(taskbarAutoHide);root.style.setProperty("--taskbar-alpha",String(1-taskbarTransparency/100));
  root.innerHTML=`
    <div class="os-wallpaper"></div>
    <header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"><span>HummingOS</span></div><button class="os-top-button" data-action="launcher">Activities</button><span class="os-top-separator"></span><span class="os-workspace-label">Desktop</span></div>
    <div class="os-top-right"><button class="os-top-button os-status" data-action="quick">◖◗ <span>Browser mode</span></button><button class="os-clock" data-action="quick"><strong data-clock>${timeText()}</strong><small data-date>${dateText()}</small></button></div></header>
    <div class="os-workspace" id="os-workspace"><div class="os-desktop-icons">${["browser","files","console"].map(id=>{const item=appFor(id);return `<button class="os-desktop-icon" data-desktop-app="${id}"><span class="os-app-icon" data-app-icon="${id}">${appIconMarkup(item)}</span><small>${item[2]}</small></button>`;}).join("")}</div>
    <div class="os-window-layer" id="os-window-layer"></div>
    <section class="os-launcher" id="os-launcher" hidden>
      <div class="os-menu-header">
        <div class="os-launch-user"><span class="os-user-avatar">H</span><span>HummingOS user</span></div>
        <label class="os-launch-search"><span>⌕</span><input type="search" id="os-launch-search" placeholder="Search..." autocomplete="off" spellcheck="false"></label>
        <button class="os-menu-close" data-action="close-panels" aria-label="Close">×</button>
      </div>
      <div class="os-menu-content">
        <aside class="os-launch-categories" id="os-launch-categories">
          <button class="active" data-launch-category="Favorites"><span>☆</span><b>Favorites</b></button>
          <button data-launch-category="All Applications"><span>▦</span><b>All Applications</b></button>
          <button data-launch-category="Development"><span>⚒</span><b>Development</b></button>
          <button data-launch-category="Graphics"><span>◉</span><b>Graphics</b></button>
          <button data-launch-category="Help"><span>ⓘ</span><b>Help</b></button>
          <button data-launch-category="Internet"><span>◎</span><b>Internet</b></button>
          <button data-launch-category="Multimedia"><span>▣</span><b>Multimedia</b></button>
          <button data-launch-category="Office"><span>▤</span><b>Office</b></button>
          <button data-launch-category="System"><span>⚙</span><b>System</b></button>
          <button data-launch-category="Utilities"><span>▱</span><b>Utilities</b></button>
        </aside>
        <div class="os-launch-main">
          <div class="os-launch-section-heading" id="os-launch-section-heading">Favorites</div>
          <div class="os-launch-grid" id="os-launch-grid"></div>
        </div>
      </div>
      <div class="os-launch-footer"><span>Applications</span><button data-action="startup">Return to startup</button></div>
    </section>
    <section class="os-quick-panel" id="os-quick" hidden><div class="os-panel-heading"><strong>Quick settings</strong><small data-date>${dateText()}</small></div><div class="os-quick-grid"><button data-action="theme"><span>◐</span><b>Appearance</b><small>Change theme</small></button><button data-action="settings"><span>▧</span><b>Wallpaper</b><small>Desktop background</small></button><button data-action="browser"><span>◎</span><b>Browser</b><small>Open a window</small></button><button data-action="settings"><span>⚙</span><b>Settings</b><small>Desktop settings</small></button></div><div class="os-panel-foot"><span>JavaScript desktop</span><span>Browser environment</span></div></section>
    <section class="os-context-menu" id="os-context" hidden><button data-action="settings">Change wallpaper</button><button data-action="refresh">Refresh desktop</button></section></div>
    <nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" data-action="launcher" aria-label="Applications"><img src="./assets/humming.png" alt=""></button><span class="os-task-separator"></span><div class="os-pinned-apps">${["browser","files","console","settings"].map(id=>{const item=appFor(id);return `<button data-open-app="${id}" title="${item[2]}" aria-label="${item[2]}"><span class="os-pinned-icon" data-app-icon="${id}">${appIconMarkup(item)}</span></button>`;}).join("")}</div><span class="os-task-separator"></span><div class="os-running-apps" id="os-running-apps"></div><div class="os-tray"><button data-action="quick" title="Quick settings">⌃</button><button class="os-tray-clock" data-action="quick"><strong data-clock>${timeText()}</strong><small data-date>${dateText()}</small></button></div></nav>
    <div class="os-toast" id="os-toast" role="status"></div>`;
  document.querySelector("#app").replaceChildren(root);
  const $=(selector,scope=root)=>scope.querySelector(selector), $$=(selector,scope=root)=>[...scope.querySelectorAll(selector)], layer=$("#os-window-layer");
  function appIconMarkup(item){
    if(!item)return "";
    const crashed=crashedApps.has(item[0]),source=crashed?(item[5]||item[4]):item[4];
    return source?'<img src="'+esc(source)+'" alt="" onerror="this.hidden=true">':esc(item[1]||"");
  }
  function refreshAppIcons(appId){
    const item=appFor(appId);
    $$("[data-app-icon=\""+appId+"\"]").forEach(node=>{node.innerHTML=appIconMarkup(item);});
    if(!$("#os-launcher").hidden)renderLauncher($("#os-launch-search").value);
    drawTaskbar();
  }
  function wallpaperInfo(id){return WALLPAPERS.find(item=>item[0]===id)||WALLPAPERS.find(item=>item[0]===WALLPAPER_ALIASES[id])||WALLPAPERS[0];}
  function applyWallpaper(){const item=wallpaperInfo(wallpaper);root.dataset.wallpaper=item[0];root.style.setProperty("--wallpaper-image",`url("./assets/wallpapers/${item[2]}")`);}
  applyWallpaper();
  function persistState(key,value){if(storage?.setAppState){storage.setAppState(key,value).catch(error=>console.error("[HummingOS] IndexedDB write failed",key,error));}else{const legacy=STORE[key];if(legacy)write(legacy,value);}}
  function savePrefs(){persistState("prefs",{theme,wallpaper,reduceMotion,browserOpenMode,browserAutoOpenMode,taskbarAutoHide,taskbarTransparency});}
  function showToast(message){const element=$("#os-toast");element.textContent=message;element.classList.add("visible");clearTimeout(toastTimer);toastTimer=setTimeout(()=>element.classList.remove("visible"),2300);}
  function setTheme(value){theme=value;root.dataset.theme=theme;savePrefs();refreshSettings();}
  function setWallpaper(value){wallpaper=value;applyWallpaper();savePrefs();refreshSettings();closePanels();}
  function closePanels(){launcherVisible=quickVisible=contextVisible=false;$("#os-launcher").hidden=$("#os-quick").hidden=$("#os-context").hidden=true;}
  function renderLauncher(query=""){
    const term=query.trim().toLowerCase();
    const matches=APPS.filter(item=>{
      if(term)return `${item[2]} ${item[3]} ${APP_CATEGORIES[item[0]]||""}`.toLowerCase().includes(term);
      if(launcherCategory==="Favorites")return FAVORITE_APPS.has(item[0]);
      return launcherCategory==="All Applications"||APP_CATEGORIES[item[0]]===launcherCategory;
    });
    $("#os-launch-section-heading").textContent=term?"Search Results":launcherCategory;
    $$("#os-launch-categories button").forEach(button=>button.classList.toggle("active",!term&&button.dataset.launchCategory===launcherCategory));
    const grid=$("#os-launch-grid");
    grid.innerHTML=matches.length?matches.map(item=>`<button class="os-launch-item" data-launch-app="${item[0]}" type="button"><span class="os-app-icon" data-app-icon="${item[0]}">${appIconMarkup(item)}</span><b>${item[2]}</b><small>${item[3]}</small></button>`).join(""):`<p class="os-no-results">${term?"No applications match your search.":"No applications in this category yet."}</p>`;
    grid.querySelectorAll("[data-launch-app]").forEach(button=>button.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();openApp(button.dataset.launchApp);}));
  }
  function toggleLauncher(force){
    const next=typeof force==="boolean"?force:!launcherVisible;
    if(next&&!launcherVisible){launcherCategory="Favorites";$("#os-launch-search").value="";}
    launcherVisible=next;quickVisible=contextVisible=false;
    $("#os-launcher").hidden=!launcherVisible;$("#os-quick").hidden=$("#os-context").hidden=true;
    if(launcherVisible){
      renderLauncher($("#os-launch-search").value);
      requestAnimationFrame(()=>{
        if(!launcherVisible||!root.isConnected)return;
        const input=$("#os-launch-search");input.focus({preventScroll:true});
        const end=input.value.length;input.setSelectionRange(end,end);
      });
    }
  }
  function toggleQuick(force){quickVisible=typeof force==="boolean"?force:!quickVisible;launcherVisible=contextVisible=false;$("#os-quick").hidden=!quickVisible;$("#os-launcher").hidden=$("#os-context").hidden=true;}
  function appFor(id){return APPS.find(item=>item[0]===id)||APPS[0];}
  function crashApp(win,error){
    if(!win||win.crashed||windows.get(win.appId)!==win)return false;
    win.crashed=true;crashedApps.add(win.appId);
    console.error("[HummingOS] "+appFor(win.appId)[2]+" app crashed:",error);
    closeWindow(win);refreshAppIcons(win.appId);
    showToast(appFor(win.appId)[2]+" crashed. Reopen it to restart.");
    return true;
  }
  function runAppSafely(win,operation){
    if(!win||win.crashed||windows.get(win.appId)!==win)return;
    try{
      const result=operation();
      if(result&&typeof result.then==="function")return Promise.resolve(result).catch(error=>{crashApp(win,error);});
      return result;
    }catch(error){crashApp(win,error);return;}
  }
  function guardAppHandler(win,handler){
    return function(...args){return runAppSafely(win,()=>handler.apply(this,args));};
  }
  function drawTaskbar(){$("#os-running-apps").innerHTML=[...windows.values()].map(win=>{const item=appFor(win.appId);return `<button class="os-running-item ${win.id===focusedId?"active":""} ${win.minimized?"minimized":""}" data-task-window="${win.id}" title="${item[2]}"><span class="os-task-icon" data-app-icon="${win.appId}">${appIconMarkup(item)}</span><small>${item[2]}</small></button>`;}).join("");}
  function focusWindow(win){if(!win)return;focusedId=win.id;win.minimized=false;win.element.classList.remove("minimized");win.element.style.zIndex=String(++topZ);drawTaskbar();}
  function minimizeWindow(win){if(!win)return;win.minimized=true;win.element.classList.add("minimized");if(focusedId===win.id)focusedId=null;const next=[...windows.values()].filter(item=>!item.minimized).sort((a,b)=>Number(b.element.style.zIndex)-Number(a.element.style.zIndex))[0];if(next)focusWindow(next);else drawTaskbar();}
  function closeWindow(win){if(!win)return;win.browserDispose?.();if(win.browserBlobUrl){URL.revokeObjectURL(win.browserBlobUrl);win.browserBlobUrl=null;}if(win.element)win.element.remove();windows.delete(win.appId);if(focusedId===win.id)focusedId=null;const next=[...windows.values()].filter(item=>!item.minimized).sort((a,b)=>Number(b.element.style.zIndex)-Number(a.element.style.zIndex))[0];if(next)focusWindow(next);else drawTaskbar();}
  function toggleMaximize(win){if(!win)return;if(!win.maximized){const rect=win.element.getBoundingClientRect();win.restore={left:rect.left,top:rect.top,width:rect.width,height:rect.height};win.maximized=true;win.element.classList.add("maximized");}else{win.maximized=false;win.element.classList.remove("maximized");if(win.restore)Object.assign(win.element.style,{left:`${win.restore.left}px`,top:`${win.restore.top}px`,width:`${win.restore.width}px`,height:`${win.restore.height}px`});}focusWindow(win);}
  function attachWindow(win){
    const bar=win.appId==="browser"?$(".humming-browser-tabbar",win.element):$(".os-window-titlebar",win.element);
    bar.addEventListener("pointerdown",event=>{
      if(event.target.closest("button,.humming-browser-tab")||win.maximized||event.button!==0)return;
      focusWindow(win);
      const rect=win.element.getBoundingClientRect();
      const origin={x:event.clientX,y:event.clientY,left:rect.left,top:rect.top};
      bar.setPointerCapture(event.pointerId);
      const move=pointer=>{
        win.element.style.left=Math.max(0,Math.min(innerWidth-130,origin.left+pointer.clientX-origin.x))+"px";
        win.element.style.top=Math.max(34,Math.min(innerHeight-100,origin.top+pointer.clientY-origin.y))+"px";
      };
      const end=()=>{
        bar.removeEventListener("pointermove",move);
        bar.removeEventListener("pointerup",end);
        bar.removeEventListener("pointercancel",end);
      };
      bar.addEventListener("pointermove",move);
      bar.addEventListener("pointerup",end);
      bar.addEventListener("pointercancel",end);
    });
    bar.addEventListener("dblclick",event=>{
      if(!event.target.closest("button,.humming-browser-tab"))toggleMaximize(win);
    });
    win.element.addEventListener("pointerdown",()=>focusWindow(win));
    $$('[data-window-action]',win.element).forEach(button=>button.onclick=event=>{
      event.stopPropagation();
      const action=button.dataset.windowAction;
      if(action==="close")closeWindow(win);
      if(action==="minimize")minimizeWindow(win);
      if(action==="maximize")toggleMaximize(win);
    });
  }
  function shellFor(win,title,iconHtml,html){return `<section class="os-window" data-app="${win.appId}" data-window="${win.id}" role="dialog" aria-label="${esc(title)}" style="left:${win.left}px;top:${win.top}px;width:${win.width}px;height:${win.height}px;z-index:${++topZ}"><header class="os-window-titlebar"><div class="os-window-caption"><span class="os-window-app-icon" data-app-icon="${win.appId}">${iconHtml}</span><strong>${esc(title)}</strong></div><div class="os-window-controls"><button data-window-action="minimize" title="Minimize">−</button><button data-window-action="maximize" title="Maximize">□</button><button data-window-action="close" class="close" title="Close">×</button></div></header><div class="os-window-body" id="body-${win.id}">${html}</div><div class="os-window-resize" aria-hidden="true"></div></section>`;}
  async function openApp(appId){
    if(appId==="computer")appId="files";
    const existing=windows.get(appId);
    if(existing){if(existing.element)focusWindow(existing);closePanels();return;}
    closePanels();
    crashedApps.delete(appId);refreshAppIcons(appId);
    const sizes={browser:[1320,780],files:[790,545],calculator:[340,475],console:[1040,720],settings:[770,580],about:[550,420]};
    const [w,h]=sizes[appId]||[650,460],width=Math.min(w,innerWidth-28),height=Math.min(h,innerHeight-106),stagger=(windows.size%5)*14;
    const initialTop=Math.max(44,Math.min(innerHeight-height-65,(innerHeight-height-44)/2+34+stagger));
    const win={id:"w"+(++serial),appId,width,height,left:Math.max(10,(innerWidth-width)/2+stagger),top:initialTop,minimized:false,maximized:false,tabs:null,activeTab:null,element:null,crashed:false};
    windows.set(appId,win);
    let html;
    try{if(APP_SOURCE_FOLDERS[appId])await loadAppSource(appId);}
    catch(error){console.error("[HummingOS] Could not load "+appFor(appId)[2]+" source:",error);}
    html=runAppSafely(win,()=>appContent(win));
    if(win.crashed||!windows.has(appId))return;
    layer.insertAdjacentHTML("beforeend",shellFor(win,appFor(appId)[2],appIconMarkup(appFor(appId)),html));
    win.element=$('[data-window="'+win.id+'"]');
    if(!win.element){crashApp(win,new Error("The app window could not be created."));return;}
    attachWindow(win);runAppSafely(win,()=>wireApp(win));
    if(!win.crashed&&windows.get(appId)===win)focusWindow(win);
  }
  function appContent(win){
    if(win.appId==="browser")return browserMarkup(win);
    if(win.appId==="files")return filesMarkup();
    if(win.appId==="calculator")return calculatorMarkup();
    if(win.appId==="console"){
      const logs=bootLog.map(entry=>'<p class="console-boot">['+esc(entry.time||"")+'] '+esc(entry.level||"INFO").toUpperCase()+' '+esc(entry.message||"")+(entry.detail?"  "+esc(entry.detail):"")+'</p>').join("");
      const source=appSourceMarkup("console");
      return source?source.replace("{{BOOT_LOG}}",logs):'<div class="console-app"><div class="console-output" id="console-output" role="log" aria-label="Terminal scrollback"><p class="terminal-banner">HummingOS terminal</p>'+logs+'</div><div class="terminal-context-menu" id="terminal-context-menu" role="menu" hidden><button type="button" data-terminal-action="copy" role="menuitem">Copy selected text</button><button type="button" data-terminal-action="paste" role="menuitem">Paste</button><button type="button" data-terminal-action="select-all" role="menuitem">Select all</button><div class="terminal-context-divider"></div><button type="button" data-terminal-action="clear" role="menuitem">Clear scrollback</button><button type="button" data-terminal-action="reset" role="menuitem">Reset terminal</button></div></div>';
    }
    if(win.appId==="settings")return settingsMarkup();
    return aboutMarkup();
  }
  const PROXY_PAGE_PATH="/proxy/HummingEngine/hummingos.html";
  function proxyPageUrl(){return new URL(PROXY_PAGE_PATH+"?popup=1&hummingos-host=1&v=hummingos-chrome-mockup-20261218-3",location.origin).href;}
  function browserMarkup(win){
    return `<div class="humming-browser" data-browser-theme="light">
      <div class="humming-browser-windowbar"><div class="humming-browser-windowbar-space"></div><div class="humming-browser-window-controls" aria-label="Window controls">
        <button type="button" data-window-action="minimize" title="Minimize" aria-label="Minimize">−</button><button type="button" data-window-action="maximize" title="Maximize" aria-label="Maximize">□</button><button type="button" data-window-action="close" title="Close" aria-label="Close" class="close">×</button>
      </div></div>
      <div class="humming-browser-tabbar">
        <button class="humming-browser-tab-menu" data-action="tab-menu" type="button" title="Search tabs" aria-label="Search tabs" aria-expanded="false" aria-controls="humming-browser-tab-picker"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg></button>
        <section class="humming-browser-tab-picker" id="humming-browser-tab-picker" data-tab-picker hidden aria-label="Open tabs"><label class="humming-browser-tab-picker-search"><span>⌕</span><input data-tab-picker-search type="search" placeholder="Search tabs" autocomplete="off"></label><h2>Open Tabs</h2><div class="humming-browser-tab-picker-list" data-tab-picker-list role="listbox" aria-label="Open tabs"></div></section>
        <div class="humming-browser-tabs" data-tabs role="tablist" aria-label="Browser tabs"></div><button class="humming-browser-newtab" data-action="new" type="button" title="New tab" aria-label="New tab">+</button>
      </div>
      <div class="humming-browser-tab-preview" data-tab-preview hidden><div class="humming-browser-tab-preview-shot" data-preview-shot><span>Page preview</span></div><div class="humming-browser-tab-preview-info"><b data-preview-title>New tab</b><small data-preview-url></small></div></div>
      <div class="humming-browser-toolbar">
        <div class="humming-browser-nav"><button data-action="back" type="button" title="Back" aria-label="Back">←</button><button data-action="forward" type="button" title="Forward" aria-label="Forward">→</button><button data-action="reload" type="button" title="Reload" aria-label="Reload">↻</button><button data-action="home" type="button" title="New tab" aria-label="New tab">⌂</button></div>
        <form class="humming-browser-address" data-address-form><span class="humming-browser-address-icon">◎</span><input data-address type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Search the web" aria-label="Address bar" role="combobox" aria-autocomplete="list" aria-expanded="false"><button data-action="bookmark" type="button" title="Bookmark this page" aria-label="Bookmark this page">☆</button></form>
        <button class="humming-browser-tool" data-action="history" type="button" title="History" aria-label="History">◷</button><button class="humming-browser-tool" data-action="settings" type="button" title="Browser settings" aria-label="Browser settings">⚙</button>
      </div>
      <div class="humming-browser-bookmarks" data-bookmarks></div>
      <main class="humming-browser-viewport">
        <iframe class="humming-browser-engine" id="proxy-frame-${win.id}" title="Browser content" allow="fullscreen; autoplay; clipboard-read; clipboard-write" loading="eager"></iframe>
        <section class="humming-browser-start" data-home>
          <div class="humming-browser-ntp-header"><span>HummingWeb</span><span class="humming-browser-apps-grid">⠿</span><span class="humming-browser-profile">H</span></div>
          <div class="humming-browser-start-content">
            <div class="humming-browser-wordmark" aria-label="HummingWeb"><span>Humming</span><span>Web</span></div>
            <form class="humming-browser-ntp-search" data-home-form><span class="humming-browser-search-plus">+</span><input data-home-search type="text" placeholder="Search the web" aria-label="Search the web" autocomplete="off" autocapitalize="off" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false"><span class="humming-browser-search-tool">♩</span><span class="humming-browser-search-tool">◉</span></form>
            <p class="humming-browser-tagline">We launch hummingbirds through scramjets to get search results.</p>
            <div class="humming-browser-shortcuts">
              <button type="button" data-url="https://www.google.com/"><span class="humming-browser-shortcut-icon google">G</span><span>Google</span></button>
              <button type="button" data-url="https://www.wikipedia.org/"><span class="humming-browser-shortcut-icon wikipedia">W</span><span>Wikipedia</span></button>
              <button type="button" data-url="https://www.youtube.com/"><span class="humming-browser-shortcut-icon youtube">▶</span><span>YouTube</span></button>
              <button type="button" data-url="https://github.com/"><span class="humming-browser-shortcut-icon github">GH</span><span>GitHub</span></button>
            </div>
          </div>
          <button class="humming-browser-customize-open" data-action="customize" type="button">Customize HummingWeb</button>
        </section>
        <section class="humming-browser-panel" data-history-panel hidden><header><div><h2>History</h2><p>Pages visited in HummingOS Browser</p></div><button type="button" data-action="close-panel" aria-label="Close history">×</button></header><div class="humming-browser-history-list" data-history-items></div></section>
        <section class="humming-browser-panel humming-browser-settings" data-settings-panel hidden><header><div><h2>Browser settings</h2><p>Proxy and search preferences</p></div><button type="button" data-action="close-panel" aria-label="Close browser settings">×</button></header><div class="humming-browser-settings-content">
          <label><span>Search engine</span><select data-proxy-setting="engine"><option value="google">Google</option><option value="duckduckgo">DuckDuckGo</option><option value="firefox">Firefox search</option></select></label>
          <label><span>Transport</span><select data-proxy-setting="transport"><option value="libcurl">libcurl</option><option value="epoxy">Epoxy</option></select></label>
          <label><span>Relay</span><select data-proxy-setting="relayMode"><option value="auto">Automatic</option><option value="anura">Anura</option><option value="mercury">Mercury</option></select></label>
          <label class="check"><span><b>Block ads and trackers</b><small>Uses the proxy's built-in filter.</small></span><input type="checkbox" data-proxy-setting="adblock"></label>
          <label class="check"><span><b>Automatic engine fallback</b><small>Try a compatible Scramjet version if startup fails.</small></span><input type="checkbox" data-proxy-setting="autoFallback"></label>
          <p class="humming-browser-settings-note">Website loading, relay handling, filtering, and search suggestions use the proxy engine configured on your website.</p></div>
        </section>
        <aside class="humming-browser-customize-panel" data-customize-panel hidden aria-label="Customize HummingWeb">
          <header><div><h2>Customize HummingWeb</h2><p>Choose how your new tab looks.</p></div><button type="button" data-action="close-customize" aria-label="Close customization">×</button></header>
          <section class="humming-browser-theme-section"><h3>Color and theme</h3><p>Pick a color theme for HummingWeb.</p><div class="humming-browser-theme-grid">
            <button type="button" data-browser-theme-choice="light" aria-pressed="true"><span class="humming-browser-theme-preview theme-light"><i></i><i></i><i></i></span><b>Light</b><small>Classic light</small></button>
            <button type="button" data-browser-theme-choice="dark" aria-pressed="false"><span class="humming-browser-theme-preview theme-dark"><i></i><i></i><i></i></span><b>Dark</b><small>Low-light browsing</small></button>
            <button type="button" data-browser-theme-choice="blue" aria-pressed="false"><span class="humming-browser-theme-preview theme-blue"><i></i><i></i><i></i></span><b>Blue</b><small>Cool blue</small></button>
            <button type="button" data-browser-theme-choice="rose" aria-pressed="false"><span class="humming-browser-theme-preview theme-rose"><i></i><i></i><i></i></span><b>Rose</b><small>Soft rose</small></button>
          </div></section><div class="humming-browser-customize-footer"><button type="button" data-action="close-customize">Done</button></div>
        </aside>
      </main>
      <footer class="humming-browser-status"><span data-status>Starting browser engine…</span><span>HummingOS Browser</span></footer>
    </div>`;
  }
  function browserWrapperDocument(){
    return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>HummingOS Browser</title><style>html,body{width:100%;height:100%;margin:0;padding:0;overflow:hidden;background:transparent}iframe{display:block;width:100%;height:100%;border:0;background:transparent}</style></head><body><iframe id="proxy-app-frame" title="Browser engine"></iframe></body></html>';
  }
  function proxyDocument(win){
    const frame=$("#proxy-frame-"+win.id,win.element);
    try{
      const outer=frame?.contentDocument;
      const nested=outer?.getElementById("proxy-app-frame");
      if(nested){
        const inner=nested.contentDocument;
        return inner?.getElementById("hummingProxyApp")?inner:null;
      }
      return outer?.getElementById("hummingProxyApp")?outer:null;
    }catch{return null;}
  }
  function styleProxyCanvas(doc){
    if(!doc||doc.getElementById("hummingos-proxy-canvas-style"))return;
    doc.documentElement.classList.add("proxy-only");
    const style=doc.createElement("style");
    style.id="hummingos-proxy-canvas-style";
    style.textContent=`
      html,body{width:100%!important;height:100%!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;background:transparent!important}
      body{display:block!important;animation:none!important}
      #hummingProxyApp{display:block!important;width:100%!important;height:100%!important;min-height:0!important;margin:0!important;padding:0!important;background:transparent!important}
      #hummingProxyApp .shell{display:flex!important;width:100%!important;height:100%!important;min-height:0!important;margin:0!important;padding:0!important;align-items:stretch!important;justify-content:flex-start!important}
      #hummingProxyApp main{display:flex!important;flex:1 1 auto!important;width:100%!important;height:100%!important;min-height:0!important;margin:0!important;padding:0!important;align-items:stretch!important;justify-content:flex-start!important}
      #hummingProxyApp .top-button-container,#hummingProxyApp .utility-controls-container,#hummingProxyApp footer,#hummingProxyApp #home,#hummingProxyApp .tabs-header,#hummingProxyApp .viewport-navbar,#hummingProxyApp .bookmark-bar,#hummingProxyApp #emptyTab,#hummingProxyApp #settings,#hummingProxyApp #diagnosticsPanel,#hummingProxyApp #recoveryHelp{display:none!important}
      #hummingProxyApp #browser,#hummingProxyApp #browser.browser:not(.hidden){display:flex!important;position:relative!important;inset:auto!important;flex:1 1 auto!important;width:100%!important;height:100%!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;overflow:hidden!important;background:transparent!important}
      #hummingProxyApp #frameHost{position:relative!important;display:block!important;flex:1 1 auto!important;width:100%!important;height:100%!important;min-height:0!important;margin:0!important;padding:0!important;overflow:hidden!important;background:#fff!important}
      #hummingProxyApp #frameHost iframe{position:absolute!important;inset:0!important;display:block!important;width:100%!important;height:100%!important;border:0!important;background:#fff!important}
      #hummingProxyApp .loader{position:absolute!important;inset:0 0 auto!important;z-index:999!important;pointer-events:none!important}
      #hummingProxyApp .loader>*:not(.load-progress){display:none!important}
    `;
    (doc.head||doc.documentElement).append(style);
  }
  function sendProxyShortcut(win,event){
    const commands=win?.browserCommands;
    if(!commands)return false;
    const key=String(event.key||"").toLowerCase(),modified=event.ctrlKey||event.metaKey;
    if(modified&&(key==="t"||key==="n")){commands.newTab();return true;}
    if(modified&&key==="w"){commands.closeTab();return true;}
    if(modified&&key==="l"){commands.focusAddress();return true;}
    if(modified&&key==="d"){commands.bookmark();return true;}
    if(modified&&key==="h"){commands.history();return true;}
    if(modified&&key==="r"){commands.reload();return true;}
    if(modified&&key==="tab"){commands.cycle(event.shiftKey?-1:1);return true;}
    if(event.key==="F5"){commands.reload();return true;}
    if(event.altKey&&event.key==="ArrowLeft"){commands.back();return true;}
    if(event.altKey&&event.key==="ArrowRight"){commands.forward();return true;}
    return false;
  }
  function wireBrowser(win){
    const root=$(".humming-browser",win.element);if(!root)return;
    const tabsNode=$("[data-tabs]",root),address=$("[data-address]",root),homeSearch=$("[data-home-search]",root);
    const homeView=$("[data-home]",root),historyPanel=$("[data-history-panel]",root),historyItems=$("[data-history-items]",root),settingsPanel=$("[data-settings-panel]",root);
    const status=$("[data-status]",root),bookmarkBar=$("[data-bookmarks]",root),outerFrame=$("#proxy-frame-"+win.id,win.element);
    const tabMenu=$("[data-action='tab-menu']",root),tabPicker=$("[data-tab-picker]",root),tabPickerSearch=$("[data-tab-picker-search]",root),tabPickerList=$("[data-tab-picker-list]",root),customizePanel=$("[data-customize-panel]",root),customizeOpen=$("[data-action='customize']",root);
    const browserThemeKey="hummingos.browser.theme.v1";
    let browserTheme=read(browserThemeKey,"light");
    if(!["light","dark","blue","rose"].includes(browserTheme))browserTheme="light";
    root.dataset.browserTheme=browserTheme;
    const state={tabs:[],active:null,next:0,dragId:null,proxyDoc:null,proxyFrame:null,proxyReady:false,initialTabRequested:false,proxyObserver:null,connectTimer:0,connectGeneration:0,pendingUrl:"",lastSubmittedUrl:"",showHistory:false,showSettings:false,showCustomize:false,showTabPicker:false};
    win.browserState=state;win.browserTabs=state.tabs;
    const current=()=>state.tabs.find(tab=>tab.id===state.active)||state.tabs[0]||null;
    const proxyDoc=()=>state.proxyDoc?.documentElement?.isConnected?state.proxyDoc:proxyDocument(win);
    const proxyWindow=()=>proxyDoc()?.defaultView||null;
    function saveHistoryVisit(url,title){
      if(!/^https?:\/\//i.test(url))return;
      const previous=history[0];
      if(previous?.url===url)return;
      history.unshift({url,title:title||hostName(url),visitedAt:Date.now()});
      if(history.length>250)history.length=250;
      persistState("history",history);
    }
    function sizeTabStrip(){
      const tabbar=root.querySelector(".humming-browser-tabbar");
      const available=Math.max(0,tabbar.clientWidth-70);
      const count=Math.max(1,state.tabs.length);
      const width=Math.max(52,Math.min(225,available/count));
      tabsNode.style.setProperty("--browser-tab-width",width+"px");
      tabsNode.style.width=(state.tabs.length?Math.min(available,state.tabs.length*width):0)+"px";
      tabsNode.dataset.density=width<112?"icons":width<160?"compact":"normal";
    }
    function renderTabs(){
      tabsNode.innerHTML=state.tabs.map(tab=>{
        const icon=tab.icon?'<img data-site-icon="true" src="'+esc(tab.icon)+'" alt="">':'<span class="browser-tab-globe"><span class="browser-tab-globe">◎</span></span>';
        return '<div class="humming-browser-tab '+(tab.id===state.active?"active":"")+'" data-tab="'+esc(tab.id)+'" draggable="true" role="presentation"><div class="humming-browser-tab-pill"><button class="humming-browser-tab-select" type="button" title="'+esc(tab.title||"New tab")+'" role="tab" aria-selected="'+(tab.id===state.active)+'">'+icon+'<span>'+esc(tab.title||"New tab")+'</span></button><button class="humming-browser-tab-close" type="button" data-close-tab="'+esc(tab.id)+'" title="Close tab" aria-label="Close '+esc(tab.title||"tab")+'">×</button></div></div>';
      }).join("");
      tabsNode.querySelectorAll("img[data-site-icon]").forEach(image=>image.addEventListener("error",()=>{image.src=FALLBACK_FAVICON;image.removeAttribute("data-site-icon");},{once:true}));
      sizeTabStrip();
    }
    function renderTabPicker(){
      if(!tabPickerList)return;
      const query=String(tabPickerSearch?.value||"").trim().toLowerCase();
      const matches=state.tabs.filter(tab=>(String(tab.title||"New tab")+" "+String(tab.url||"")).toLowerCase().includes(query));
      tabPickerList.innerHTML=matches.length?matches.map(tab=>'<button type="button" class="humming-browser-tab-picker-row" data-picker-tab="'+esc(tab.id)+'" aria-current="'+(tab.id===state.active)+'"><span class="humming-browser-tab-picker-icon">'+(tab.icon?'<img src="'+esc(tab.icon)+'" alt="">':'<span class="browser-tab-globe">◎</span>')+'</span><span class="humming-browser-tab-picker-copy"><b>'+esc(tab.title||"New tab")+'</b><small>'+esc(tab.url?tab.url.replace(/^https?:\/\//i,""):"New Tab")+'</small></span></button>').join(""):'<p class="humming-browser-tab-picker-empty">No matching tabs</p>';
      if(tabMenu)tabMenu.setAttribute("aria-expanded",String(state.showTabPicker));
    }
    function setBrowserTheme(value){
      if(!["light","dark","blue","rose"].includes(value))return;
      browserTheme=value;root.dataset.browserTheme=value;write(browserThemeKey,value);
      $$("[data-browser-theme-choice]",root).forEach(button=>{const selected=button.dataset.browserThemeChoice===value;button.classList.toggle("selected",selected);button.setAttribute("aria-pressed",String(selected));});
    }
    const preview=$("[data-tab-preview]",root),previewShot=$("[data-preview-shot]",root),previewTitle=$("[data-preview-title]",root),previewUrl=$("[data-preview-url]",root);
    let hoverTimer=0,hidePreviewTimer=0,hoveredTabId=null;
    function hideTabPreview(){
      clearTimeout(hoverTimer);clearTimeout(hidePreviewTimer);
      hoverTimer=0;hidePreviewTimer=0;hoveredTabId=null;
      preview.hidden=true;previewShot.replaceChildren();
    }
    function previewDocumentFor(tab){
      const doc=proxyDoc();
      const frame=doc?.querySelector('#frameHost iframe[data-humming-proxy-tab-id="'+tab.proxyId+'"]');
      try{
        const page=frame?.contentDocument;
        if(!page?.documentElement)return "";
        const clone=page.documentElement.cloneNode(true);
        const originals=[page.documentElement,...page.querySelectorAll("*")];
        const copies=[clone,...clone.querySelectorAll("*")];
        for(let index=0;index<Math.min(originals.length,copies.length);index++){
          const original=originals[index],copy=copies[index],tag=original.tagName;
          if(tag==="INPUT"){
            if(original.type==="checkbox"||original.type==="radio"){
              if(original.checked)copy.setAttribute("checked","");else copy.removeAttribute("checked");
            }else copy.setAttribute("value",original.value);
          }else if(tag==="TEXTAREA"){
            copy.textContent=original.value;
          }else if(tag==="SELECT"){
            [...copy.options].forEach((option,optionIndex)=>{
              if(original.options[optionIndex]?.selected)option.setAttribute("selected","");else option.removeAttribute("selected");
            });
          }else if(tag==="CANVAS"){
            try{
              const image=page.createElement("img");
              image.src=original.toDataURL("image/png");
              image.width=original.width;image.height=original.height;
              image.alt="Canvas preview";
              image.style.cssText=original.getAttribute("style")||"";
              copy.replaceWith(image);
            }catch{}
          }else if(tag==="VIDEO"&&original.readyState>=2){
            try{
              const canvas=page.createElement("canvas");
              canvas.width=original.videoWidth||320;canvas.height=original.videoHeight||180;
              canvas.getContext("2d")?.drawImage(original,0,0,canvas.width,canvas.height);
              const image=page.createElement("img");
              image.src=canvas.toDataURL("image/png");image.width=canvas.width;image.height=canvas.height;
              image.alt="Video frame preview";copy.replaceWith(image);
            }catch{if(original.poster)copy.setAttribute("poster",original.poster);}
          }
          if(tag==="IMG")copy.setAttribute("loading","eager");
          if(tag==="SCRIPT"||tag==="NOSCRIPT"||(tag==="META"&&copy.httpEquiv?.toLowerCase()==="refresh")){
            copy.remove();
            continue;
          }
          for(const attr of [...copy.attributes]){
            if(/^on/i.test(attr.name)||["autoplay","autofocus"].includes(attr.name.toLowerCase()))copy.removeAttribute(attr.name);
          }
        }
        const head=clone.querySelector("head");
        if(head){
          head.querySelectorAll("base").forEach(base=>base.remove());
          const base=page.createElement("base");base.href=frame.contentWindow.location.href;head.prepend(base);
          const style=page.createElement("style");
          const scrollY=page.defaultView?.scrollY||page.documentElement.scrollTop||0;
          style.textContent="html{zoom:.32!important;overflow:hidden!important}body{width:312.5%!important;min-height:0!important;overflow:hidden!important;transform:translateY(-"+scrollY+"px)!important}*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important;pointer-events:none!important;cursor:default!important}iframe,frame,object,embed,video,audio{pointer-events:none!important}img,svg{max-width:100%!important}";
          head.append(style);
        }
        return "<!doctype html>"+clone.outerHTML;
      }catch(error){console.debug("[HummingOS] Tab preview snapshot unavailable",error);return "";}
    }
    function showBlankTabPreview(){
      const clone=homeView.cloneNode(true);
      clone.hidden=false;
      clone.removeAttribute("hidden");
      clone.style.position="absolute";
      clone.style.inset="0 auto auto 0";
      clone.style.width="312.5%";
      clone.style.height="312.5%";
      clone.style.transform="scale(.32)";
      clone.style.transformOrigin="top left";
      clone.style.pointerEvents="none";
      clone.querySelectorAll("input,button,form").forEach(element=>element.style.pointerEvents="none");
      previewShot.append(clone);
    }
    function showTabPreview(id,node){
      const tab=state.tabs.find(item=>item.id===id);if(!tab||!node?.isConnected)return;
      previewTitle.textContent=tab.title||"New tab";
      previewUrl.textContent=tab.url||"New tab";
      const nodeRect=node.getBoundingClientRect(),rootRect=root.getBoundingClientRect();
      const left=Math.max(8,Math.min(root.clientWidth-326,nodeRect.left-rootRect.left));
      preview.style.left=left+"px";preview.style.top="68px";
      preview.hidden=false;previewShot.replaceChildren();
      const source=previewDocumentFor(tab);
      if(source){
        const frame=document.createElement("iframe");
        frame.setAttribute("sandbox","allow-same-origin");
        frame.setAttribute("tabindex","-1");
        frame.title="Preview of "+(tab.title||"New tab");
        frame.loading="lazy";
        frame.srcdoc=source;
        previewShot.append(frame);
      }else if(!tab.url){
        showBlankTabPreview();
      }else{
        const fallback=document.createElement("div");
        fallback.className="humming-browser-preview-fallback";
        const label=document.createElement("small");label.textContent="Page preview unavailable";
        fallback.append(label);previewShot.append(fallback);
      }
    }
    function scheduleTabPreview(node){
      clearTimeout(hoverTimer);clearTimeout(hidePreviewTimer);
      const id=node?.dataset.tab;if(!id)return;
      hoveredTabId=id;
      hoverTimer=setTimeout(()=>showTabPreview(id,node),550);
    }
    function renderBookmarks(){
      bookmarkBar.innerHTML=savedBookmarks.filter(item=>item&&item.url).slice(0,30).map(item=>'<button type="button" data-bookmark-url="'+esc(item.url)+'" title="'+esc(item.url)+'">'+esc(item.title||hostName(item.url))+'</button>').join("");
      bookmarkBar.hidden=!savedBookmarks.length;
    }
    function renderHistory(){
      historyItems.innerHTML=history.filter(item=>item&&item.url).slice(0,100).map(item=>'<button class="humming-browser-history-row" type="button" data-history-url="'+esc(item.url)+'"><b>'+esc(item.title||hostName(item.url))+'</b><small>'+esc(item.url)+'</small><time>'+esc(item.visitedAt?new Date(item.visitedAt).toLocaleString():"")+'</time></button>').join("")||'<p class="humming-browser-empty-history">No browsing history yet.</p>';
    }
    function render(){
      const tab=current();
      renderTabs();renderBookmarks();
      if(document.activeElement!==address)address.value=tab?.url||"";
      const isStart=!tab?.url&&!state.showHistory&&!state.showSettings;
      homeView.hidden=!isStart;
      historyPanel.hidden=!state.showHistory;
      settingsPanel.hidden=!state.showSettings;
      customizePanel.hidden=!state.showCustomize;
      if(customizeOpen)customizeOpen.hidden=!isStart;
      if(tabPicker)tabPicker.hidden=!state.showTabPicker;
      if(tabMenu)tabMenu.setAttribute("aria-expanded",String(state.showTabPicker));
      if(state.showTabPicker)renderTabPicker();
      setBrowserTheme(browserTheme);
      const engine=proxyDoc();
      const back=engine?.getElementById("back"),forward=engine?.getElementById("forward");
      $("[data-action='back']",root).disabled=!back||back.disabled;
      $("[data-action='forward']",root).disabled=!forward||forward.disabled;
      $("[data-action='reload']",root).disabled=!tab?.url||!state.proxyReady;
      const isMarked=Boolean(tab?.url&&savedBookmarks.some(item=>item.url===tab.url));
      $("[data-action='bookmark']",root).textContent=isMarked?"★":"☆";
      $("[data-action='bookmark']",root).disabled=!tab?.url;
      $("[data-action='new']",root).disabled=!state.proxyReady;
      const engineStatus=engine?.getElementById("status")?.textContent?.trim()||"";
      status.textContent=state.proxyReady?(engineStatus||"Proxy engine ready"):"Starting proxy engine…";
    }
    function syncProxyState(){
      const doc=proxyDoc();if(!doc)return;
      state.proxyDoc=doc;
      const nodes=[...doc.querySelectorAll("#tabStrip > .tab[data-tab-id]")];
      if(!nodes.length){
        if(state.proxyReady&&!state.initialTabRequested){
          state.initialTabRequested=true;
          const newTabButton=doc.getElementById("newTab");
          if(newTabButton){newTabButton.click();setTimeout(syncProxyState,90);}
        }
        render();return;
      }
      state.initialTabRequested=false;
      const valid=new Set(nodes.map(node=>String(node.dataset.tabId)));
      state.tabs=state.tabs.filter(tab=>valid.has(String(tab.proxyId)));
      for(const node of nodes){
        const proxyId=Number(node.dataset.tabId);
        let tab=state.tabs.find(item=>item.proxyId===proxyId);
        if(!tab){
          tab={id:"browser-"+(++state.next),proxyId,title:"New tab",url:"",icon:"",lastVisitUrl:""};
          state.tabs.push(tab);
        }
        tab.title=node.querySelector(".tab-caption")?.textContent?.trim()||tab.title||"New tab";
        tab.icon=node.querySelector(".tab-site-icon img")?.getAttribute("src")||"";
        if(node.classList.contains("active"))state.active=tab.id;
      }
      const active=current();
      const addressField=doc.getElementById("browserAddress");
      const pageUrl=String(addressField?.value||"").trim();
      if(active&&pageUrl){
        const previous=active.url;
        active.url=pageUrl;
        if(previous!==pageUrl){
          active.title=active.title&&active.title!=="New tab"?active.title:hostName(pageUrl);
          if(/^https?:\/\//i.test(pageUrl))saveHistoryVisit(pageUrl,active.title);
        }
      }else if(active&&!pageUrl){
        active.url="";
        active.title="New tab";
        active.icon="";
      }
      win.browserTabs=state.tabs;
      render();
    }
    function addProxyObserver(doc){
      if(state.proxyObserver)state.proxyObserver.disconnect();
      const Observer=doc.defaultView?.MutationObserver||MutationObserver;
      state.proxyObserver=new Observer(()=>syncProxyState());
      const strip=doc.getElementById("tabStrip"),host=doc.getElementById("frameHost"),engineStatus=doc.getElementById("status");
      if(strip)state.proxyObserver.observe(strip,{subtree:true,childList:true,attributes:true,characterData:true,attributeFilter:["class","src","title"]});
      if(host)state.proxyObserver.observe(host,{subtree:true,childList:true,attributes:true,attributeFilter:["class"]});
      if(engineStatus)state.proxyObserver.observe(engineStatus,{subtree:true,childList:true,characterData:true});
    }
    function attachBackend(engineFrame){
      if(engineFrame&&!engineFrame.dataset.hummingosReconnect){
        engineFrame.dataset.hummingosReconnect="1";
        engineFrame.addEventListener("load",()=>{
          if(!root.isConnected)return;
          state.pendingUrl=state.lastSubmittedUrl||"";
          state.proxyReady=false;state.proxyDoc=null;state.proxyFrame=null;
          attachBackend(engineFrame);
        });
      }
      const generation=++state.connectGeneration;
      const attempt=()=>{
        if(generation!==state.connectGeneration||!root.isConnected)return;
        let doc=null;try{doc=engineFrame.contentDocument;}catch{}
        if(!doc||!doc.getElementById("hummingProxyApp")||typeof doc.defaultView?.HummingProxyNavigate!=="function"){
          state.connectTimer=setTimeout(attempt,120);return;
        }
        state.proxyFrame=engineFrame;state.proxyDoc=doc;state.proxyReady=true;
        styleProxyCanvas(doc);installProxyBridge(doc);addProxyObserver(doc);syncProxyState();
        if(state.pendingUrl){const pending=state.pendingUrl;state.pendingUrl="";navigate(pending);}
        else if(state.lastSubmittedUrl&&!current()?.url){navigate(state.lastSubmittedUrl);}
        else render();
      };
      attempt();
    }
    function connectNested(doc){
      try{
        const nested=doc?.getElementById("proxy-app-frame");
        if(nested){nested.addEventListener("load",()=>attachBackend(nested));nested.src=proxyPageUrl();}
        else attachBackend(outerFrame);
      }catch(error){console.error("[HummingOS] Browser proxy engine frame could not be opened",error);status.textContent="Could not start browser engine";}
    }
    function startProxy(){
      const mode=browserAutoOpenMode?browserOpenMode:"normal",url=proxyPageUrl();
      if(mode==="normal"){
        outerFrame.addEventListener("load",()=>attachBackend(outerFrame));
        outerFrame.src=url;return;
      }
      if(mode==="about:blank"){
        outerFrame.addEventListener("load",()=>{
          try{const doc=outerFrame.contentDocument;doc.open();doc.write(browserWrapperDocument());doc.close();connectNested(doc);}
          catch(error){console.error("[HummingOS] about:blank browser wrapper failed",error);outerFrame.src=url;}
        },{once:true});
        outerFrame.src="about:blank";return;
      }
      win.browserBlobUrl=URL.createObjectURL(new Blob([browserWrapperDocument()],{type:"text/html"}));
      outerFrame.addEventListener("load",()=>connectNested(outerFrame.contentDocument),{once:true});
      outerFrame.src=win.browserBlobUrl;
    }
    function createTab(){
      const doc=proxyDoc();
      if(!state.proxyReady||!doc){showToast("Browser engine is still starting.");return;}
      doc.getElementById("newTab")?.click();
      state.lastSubmittedUrl="";
      state.showHistory=false;state.showSettings=false;
      syncProxyState();
      setTimeout(syncProxyState,40);
    }
    function selectTab(id){
      const tab=state.tabs.find(item=>item.id===id);if(!tab)return;
      const doc=proxyDoc(),pick=doc?.querySelector('.tab[data-tab-id="'+tab.proxyId+'"] .tab-pick');
      if(!pick)return;
      pick.click();state.active=id;state.lastSubmittedUrl=tab.url||"";state.showHistory=false;state.showSettings=false;state.showCustomize=false;state.showTabPicker=false;
      syncProxyState();
    }
    function closeTab(id){
      const tab=state.tabs.find(item=>item.id===id);if(!tab)return;
      const doc=proxyDoc(),close=doc?.querySelector('.tab[data-tab-id="'+tab.proxyId+'"] .tab-close');
      close?.click();
      state.tabs=state.tabs.filter(item=>item.id!==id);
      state.lastSubmittedUrl=current()?.url||"";
      state.showHistory=false;state.showSettings=false;
      if(!state.tabs.length&&state.proxyReady)doc?.getElementById("newTab")?.click();
      syncProxyState();setTimeout(syncProxyState,40);
    }
    function navigate(value){
      const input=String(value||"").trim();if(!input)return;
      if(!current()){if(state.proxyReady)createTab();else{state.pendingUrl=input;return;}}
      if(!state.proxyReady||!proxyWindow()?.HummingProxyNavigate){state.pendingUrl=input;status.textContent="Waiting for the proxy engine…";return;}
      state.showHistory=false;state.showSettings=false;
      state.lastSubmittedUrl=input;
      const active=current();if(active){active.url=input;active.title=hostName(addressFor(input));}
      render();
      try{proxyWindow().HummingProxyNavigate(input);status.textContent="Loading…";setTimeout(syncProxyState,250);}
      catch(error){status.textContent="Navigation failed";showToast("The proxy engine could not navigate to that address.");console.error("[HummingOS] Browser navigation failed",error);}
    }
    function goBack(){proxyDoc()?.getElementById("back")?.click();state.showHistory=false;state.showSettings=false;setTimeout(syncProxyState,80);}
    function goForward(){proxyDoc()?.getElementById("forward")?.click();state.showHistory=false;state.showSettings=false;setTimeout(syncProxyState,80);}
    function reload(){proxyDoc()?.getElementById("reload")?.click();}
    function bookmark(){
      const tab=current();if(!tab?.url)return;
      const index=savedBookmarks.findIndex(item=>item&&item.url===tab.url);
      if(index>=0)savedBookmarks.splice(index,1);
      else if(savedBookmarks.length<100)savedBookmarks.unshift({title:tab.title||hostName(tab.url),url:tab.url});
      persistState("bookmarks",savedBookmarks);render();showToast(index>=0?"Bookmark removed":"Bookmark saved");
    }
    function showHistory(){
      state.showHistory=!state.showHistory;state.showSettings=false;state.showCustomize=false;state.showTabPicker=false;
      if(state.showHistory)renderHistory();
      render();
    }
    function syncSettings(){
      const doc=proxyDoc();
      $$("[data-proxy-setting]",root).forEach(control=>{
        const target=doc?.getElementById(control.dataset.proxySetting);if(!target)return;
        if(target.type==="checkbox")control.checked=target.checked;else control.value=target.value;
      });
    }
    function showSettings(){
      state.showSettings=!state.showSettings;state.showHistory=false;state.showCustomize=false;state.showTabPicker=false;
      if(state.showSettings)syncSettings();
      render();
    }
    function setProxySetting(control){
      const target=proxyDoc()?.getElementById(control.dataset.proxySetting);if(!target)return;
      if(target.type==="checkbox")target.checked=control.checked;else target.value=control.value;
      target.dispatchEvent(new (proxyWindow().Event)("change",{bubbles:true}));
    }
    function action(name){
      if(name==="new"){createTab();return;}
      if(name==="back"){goBack();return;}
      if(name==="forward"){goForward();return;}
      if(name==="reload"){reload();return;}
      if(name==="home"){createTab();return;}
      if(name==="bookmark"){bookmark();return;}
      if(name==="history"){showHistory();return;}
      if(name==="settings"){showSettings();return;}
      if(name==="customize"){state.showCustomize=!state.showCustomize;state.showHistory=false;state.showSettings=false;state.showTabPicker=false;render();return;}
      if(name==="close-customize"){state.showCustomize=false;render();return;}
      if(name==="tab-menu"){state.showTabPicker=!state.showTabPicker;state.showCustomize=false;state.showSettings=false;state.showHistory=false;if(state.showTabPicker)renderTabPicker();render();return;}
      if(name==="close-panel"){state.showHistory=false;state.showSettings=false;state.showCustomize=false;state.showTabPicker=false;render();}
    }
    root.addEventListener("click",event=>{
      hideTabPreview();
      const themeChoice=event.target.closest("[data-browser-theme-choice]");
      if(themeChoice){setBrowserTheme(themeChoice.dataset.browserThemeChoice);return;}
      const pickerTab=event.target.closest("[data-picker-tab]");
      if(pickerTab){selectTab(pickerTab.dataset.pickerTab);state.showTabPicker=false;render();return;}
      const close=event.target.closest("[data-close-tab]");
      if(close){event.preventDefault();event.stopPropagation();closeTab(close.dataset.closeTab);return;}
      const tab=event.target.closest("[data-tab]");
      if(tab){selectTab(tab.dataset.tab);return;}
      const bookmarkLink=event.target.closest("[data-bookmark-url]");
      if(bookmarkLink){navigate(bookmarkLink.dataset.bookmarkUrl);return;}
      const historyLink=event.target.closest("[data-history-url]");
      if(historyLink){navigate(historyLink.dataset.historyUrl);return;}
      const shortcut=event.target.closest("[data-url]");
      if(shortcut){navigate(shortcut.dataset.url);return;}
      const button=event.target.closest("[data-action]");
      if(button){event.preventDefault();event.stopPropagation();action(button.dataset.action);}
    });
    function installSearchSuggestions(input){
      if(!input||!input.form)return;
      const form=input.form,panel=document.createElement("div");
      panel.className="humming-browser-suggestions";panel.hidden=true;panel.setAttribute("role","listbox");panel.setAttribute("aria-label","Search suggestions");form.append(panel);
      let timer=0,requestId=0,values=[],activeIndex=-1;
      const close=()=>{panel.hidden=true;input.setAttribute("aria-expanded","false");input.removeAttribute("aria-activedescendant");activeIndex=-1;};
      const renderSuggestions=()=>{
        panel.replaceChildren();
        values.forEach((value,index)=>{
          const button=document.createElement("button");button.type="button";button.className="humming-browser-suggestion";button.id=panel.id+"-"+index;button.setAttribute("role","option");button.setAttribute("aria-selected",String(index===activeIndex));
          const icon=document.createElement("span");icon.className="humming-browser-suggestion-icon";icon.textContent="⌕";
          const label=document.createElement("span");label.className="humming-browser-suggestion-label";label.textContent=value;
          button.append(icon,label);button.addEventListener("pointerdown",event=>event.preventDefault());button.addEventListener("click",()=>choose(value));panel.append(button);
        });
        panel.hidden=!values.length;input.setAttribute("aria-expanded",String(values.length>0));
      };
      const choose=value=>{input.value=value;close();if(form.requestSubmit)form.requestSubmit();else navigate(value);};
      const request=async(query,id)=>{
        const proxy=proxyWindow(),suggest=proxy?.HummingProxySuggest;
        if(typeof suggest!=="function")return;
        try{
          const result=await suggest.call(proxy,query);
          if(id!==requestId||input.value.trim()!==query||document.activeElement!==input)return;
          values=Array.isArray(result)?result.filter(item=>typeof item==="string"&&item.trim()).slice(0,8):[];
          activeIndex=-1;renderSuggestions();
        }catch{if(id===requestId)close();}
      };
      input.addEventListener("input",()=>{
        clearTimeout(timer);const query=input.value.trim(),id=++requestId;values=[];close();
        if(query.length<2||/^(?:https?:\/\/|ftp:\/\/|www\.)/i.test(query)||/^[^\s/]+\.[a-z]{2,}(?::\d+)?(?:[/?#]|$)/i.test(query))return;
        timer=setTimeout(()=>request(query,id),230);
      });
      input.addEventListener("keydown",event=>{
        if(panel.hidden)return;
        if(event.key==="ArrowDown"||event.key==="ArrowUp"){
          event.preventDefault();if(!values.length)return;
          activeIndex=event.key==="ArrowDown"?(activeIndex+1)%values.length:(activeIndex<=0?values.length-1:activeIndex-1);renderSuggestions();
        }else if(event.key==="Enter"&&activeIndex>=0){event.preventDefault();event.stopPropagation();choose(values[activeIndex]);}
        else if(event.key==="Escape"){event.preventDefault();close();}
      });
      form.addEventListener("submit",close);
      document.addEventListener("pointerdown",event=>{if(!form.contains(event.target))close();});
    }
    installSearchSuggestions(address);
    installSearchSuggestions(homeSearch);
    $("[data-address-form]",root).addEventListener("submit",event=>{event.preventDefault();navigate(address.value);});
    $("[data-home-form]",root).addEventListener("submit",event=>{event.preventDefault();navigate(homeSearch.value);});
    tabPickerSearch?.addEventListener("input",renderTabPicker);
    root.addEventListener("pointerdown",event=>{if(state.showTabPicker&&!tabPicker.contains(event.target)&&!tabMenu.contains(event.target)){state.showTabPicker=false;render();}});
    root.addEventListener("keydown",event=>{if(event.key==="Escape"&&state.showCustomize){state.showCustomize=false;render();}else if(event.key==="Escape"&&state.showTabPicker){state.showTabPicker=false;render();}});
    $$("[data-proxy-setting]",root).forEach(control=>control.addEventListener("change",()=>setProxySetting(control)));
    tabsNode.addEventListener("pointerover",event=>{
      const item=event.target.closest("[data-tab]");
      if(item&&!item.contains(event.relatedTarget))scheduleTabPreview(item);
    });
    tabsNode.addEventListener("pointerout",event=>{
      const item=event.target.closest("[data-tab]");
      if(!item||item.contains(event.relatedTarget))return;
      clearTimeout(hoverTimer);
      hidePreviewTimer=setTimeout(()=>{if(!preview.matches(":hover"))hideTabPreview();},350);
    });
    preview.addEventListener("pointerenter",()=>{clearTimeout(hidePreviewTimer);});
    preview.addEventListener("pointerleave",()=>{hideTabPreview();});
    tabsNode.addEventListener("scroll",()=>{if(!preview.hidden)hideTabPreview();},{passive:true});
    tabsNode.addEventListener("dragstart",event=>{
      hideTabPreview();
      const item=event.target.closest("[data-tab]");if(!item)return;
      state.dragId=item.dataset.tab;event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",state.dragId);item.classList.add("dragging");
    });
    tabsNode.addEventListener("dragover",event=>{if(state.dragId)event.preventDefault();});
    tabsNode.addEventListener("drop",event=>{
      event.preventDefault();const target=event.target.closest("[data-tab]");
      const from=state.tabs.findIndex(item=>item.id===state.dragId),to=target?state.tabs.findIndex(item=>item.id===target.dataset.tab):-1;
      if(from>=0&&to>=0&&from!==to){const [item]=state.tabs.splice(from,1);state.tabs.splice(to,0,item);renderTabs();}
      state.dragId=null;
    });
    tabsNode.addEventListener("dragend",()=>{state.dragId=null;tabsNode.querySelectorAll(".dragging").forEach(item=>item.classList.remove("dragging"));});
    win.browserCommands={
      newTab:createTab,closeTab:()=>closeTab(state.active),
      focusAddress:()=>{address.focus({preventScroll:true});address.select();},
      bookmark,history:showHistory,back:goBack,forward:goForward,reload,
      cycle:delta=>{const index=state.tabs.findIndex(item=>item.id===state.active);if(index<0||!state.tabs.length)return;selectTab(state.tabs[(index+delta+state.tabs.length)%state.tabs.length].id);}
    };
    const resizeObserver=typeof ResizeObserver!=="undefined"?new ResizeObserver(sizeTabStrip):null;
    resizeObserver?.observe(root.querySelector(".humming-browser-tabbar"));
    win.browserDispose=()=>{
      hideTabPreview();
      resizeObserver?.disconnect();
      if(state.proxyObserver)state.proxyObserver.disconnect();
      if(state.connectTimer)clearTimeout(state.connectTimer);
      state.connectGeneration++;
    };
    startProxy();render();
  }
  function filesMarkup(){
    const source=appSourceMarkup("files");
    if(source)return source.replace("{{STORAGE_PRIMARY}}",storage?.opfsAvailable?"OPFS file contents":"IndexedDB file contents").replace("{{FILES_ROWS}}",renderFileRows()).replace("{{FILE_COUNT}}",String(files.length));
    return `<div class="files-app"><div class="files-toolbar"><span>⌂　Home</span><div><button data-file-new>＋ New file</button><button data-file-import>Import</button><input id="file-import" type="file" multiple accept=".txt,.md,.json,.html,.css,.js,.csv,.xml" hidden></div></div><div class="files-content"><aside><b>Places</b><span>⌂　Home</span><span>▤　Workspace</span><small>Storage</small><em>${storage?.opfsAvailable?"OPFS file contents":"IndexedDB file contents"}</em><em>IndexedDB metadata + search</em></aside><section class="files-list" id="files-list">${renderFileRows()}</section><section class="file-detail" id="file-detail"><span>▤</span><p>Select a file to preview it.</p></section></div><div class="files-foot"><span>${files.length} files</span><span>OPFS · IndexedDB</span></div></div>`;
  }
  function renderFileRows(items=fileResults){return items.length?`<div class="file-row-head"><span>Name</span><span>Modified</span></div>${items.map(file=>`<button class="file-row ${file.id===selectedFile?"selected":""}" data-file-select="${esc(file.id)}"><span>▤　${esc(file.name)}</span><small>${new Date(file.updated).toLocaleDateString()}</small></button>`).join("")}`:`<div class="files-empty"><span>▱</span><b>No files yet</b><small>Create a text file or import one from your device.</small></div>`;}
  async function renderFileDetail(win){
    const file=files.find(item=>item.id===selectedFile),detail=$("#file-detail",win.element);
    if(!file){detail.innerHTML=`<span>▤</span><p>Select a file to preview it.</p>`;return;}
    if(typeof file.content!=="string"){
      const id=file.id;detail.innerHTML=`<span>◌</span><p>Loading file from virtual storage…</p>`;
      try{const value=storage?await storage.readFile(id):"";file.content=typeof value==="string"?value:await value.text();}
      catch(error){detail.innerHTML=`<span>⚠</span><p>Could not read this file.</p><small>${esc(error.message||String(error))}</small>`;return;}
      if(selectedFile!==id)return;
    }
    detail.innerHTML=`<div class="file-detail-top"><b>${esc(file.name)}</b><span><button data-file-download>↓ Download</button><button data-file-delete>Delete</button></span></div><textarea id="file-text" spellcheck="false">${esc(file.content)}</textarea><div class="file-detail-bottom"><small id="file-status">Saved in ${storage?.opfsAvailable?"OPFS":"IndexedDB"}</small><button data-file-save>Save</button></div>`;
  }
  function calculatorMarkup(){return appSourceMarkup("calculator")||`<div class="calculator-app">
  <input class="calculator-display" id="calc-display" value="0" readonly>
  <div class="calculator-keys">
    <button data-calc="C">C</button><button data-calc="⌫">⌫</button><button data-calc="%">%</button><button data-calc="÷" class="operator">÷</button>
    <button data-calc="7">7</button><button data-calc="8">8</button><button data-calc="9">9</button><button data-calc="×" class="operator">×</button>
    <button data-calc="4">4</button><button data-calc="5">5</button><button data-calc="6">6</button><button data-calc="−" class="operator">−</button>
    <button data-calc="1">1</button><button data-calc="2">2</button><button data-calc="3">3</button><button data-calc="+" class="operator">+</button>
    <button data-calc="±">±</button><button data-calc="0">0</button><button data-calc=".">.</button><button data-calc="=" class="operator">=</button>
  </div>
</div>`;}
  function settingsMarkup(){
    const source=appSourceMarkup("settings");
    if(source){
      const themes=[["night","Night"],["light","Light"],["graphite","Graphite"],["forest","Forest"]];
      const themeHtml=themes.map(item=>'<button data-theme-choice="'+item[0]+'" class="'+(theme===item[0]?"selected":"")+'"><i class="swatch '+item[0]+'"></i>'+item[1]+'</button>').join("");
      const walls=WALLPAPERS.map(item=>'<button data-wall-choice="'+item[0]+'" class="'+(wallpaperInfo(selectedWallpaper)[0]===item[0]?"selected":"")+'"><img class="wall-swatch" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" data-wallpaper-preview="'+item[0]+'" data-wallpaper-source="./assets/wallpapers/'+item[2]+'" alt="" loading="lazy" decoding="async" fetchpriority="low"><b>'+item[1]+'</b></button>').join("");
      const selected=selectedWallpaper===wallpaper;
      return source.replace("{{THEMES}}",themeHtml).replace("{{WALLPAPERS}}",walls).replace("{{WALLPAPER_STATUS}}",selected?"Current background":"Background selected — not applied yet").replace("{{WALLPAPER_DISABLED}}",selected?"disabled":"").replace("{{TASKBAR_AUTOHIDE}}",taskbarAutoHide?"checked":"").replaceAll("{{TASKBAR_TRANSPARENCY}}",String(taskbarTransparency)).replace("{{MODE_NORMAL}}",browserOpenMode==="normal"?"selected":"").replace("{{MODE_BLANK}}",browserOpenMode==="about:blank"?"selected":"").replace("{{MODE_BLOB}}",browserOpenMode==="blob"?"selected":"").replace("{{BROWSER_AUTO_OPEN}}",browserAutoOpenMode?"checked":"").replace("{{REDUCE_MOTION}}",reduceMotion?"checked":"");
    }
    const themes=[["night","Night"],["light","Light"],["graphite","Graphite"],["forest","Forest"]];
    return `<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b><span class="active">▧　Appearance</span><span>▦　Desktop</span><span>ⓘ　About</span></aside><div class="settings-page">
      <section><h2>Appearance</h2><p>Choose the interface palette.</p><div class="theme-grid">${themes.map(item=>`<button data-theme-choice="${item[0]}" class="${theme===item[0]?"selected":""}"><i class="swatch ${item[0]}"></i>${item[1]}</button>`).join("")}</div></section>
      <section><h2>Desktop background</h2><p>Choose a wallpaper, then apply it to the desktop.</p><div class="wall-grid">${WALLPAPERS.map(item=>`<button data-wall-choice="${item[0]}" class="${wallpaperInfo(selectedWallpaper)[0]===item[0]?"selected":""}"><img class="wall-swatch" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" data-wallpaper-preview="${item[0]}" data-wallpaper-source="./assets/wallpapers/${item[2]}" alt="" loading="lazy" decoding="async" fetchpriority="low"><b>${item[1]}</b></button>`).join("")}</div><div class="wall-apply-row"><span>${selectedWallpaper===wallpaper?"Current background":"Background selected — not applied yet"}</span><button data-wall-apply ${selectedWallpaper===wallpaper?"disabled":""}>Apply</button></div></section>
      <section><h2>Home taskbar</h2><label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span><input id="taskbar-autohide" type="checkbox" ${taskbarAutoHide?"checked":""}></label><label class="setting-range"><span><b>Taskbar transparency</b><small>Increase the percentage to make the panel more transparent.</small></span><input id="taskbar-transparency" type="range" min="0" max="80" step="1" value="${taskbarTransparency}"><output id="taskbar-transparency-value">${taskbarTransparency}%</output></label></section>
      <section><h2>Browser opening</h2><label class="field"><b>Open Browser in</b><select id="browser-open-mode"><option value="normal" ${browserOpenMode==="normal"?"selected":""}>Normal page</option><option value="about:blank" ${browserOpenMode==="about:blank"?"selected":""}>about:blank</option><option value="blob" ${browserOpenMode==="blob"?"selected":""}>blob:</option></select></label><label class="setting-check"><span><b>Automatically use this opening mode</b><small>Apply the selected wrapper every time Browser opens.</small></span><input id="browser-auto-open" type="checkbox" ${browserAutoOpenMode?"checked":""}></label><p>about:blank and blob: use a wrapper page for the browser engine. This may keep the wrapper URL out of a normal address-bar history entry, but it does not hide network requests or records kept by websites or network services. Changes apply the next time Browser opens.</p></section>
      <section><h2>Accessibility</h2><label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span><input id="reduce-motion" type="checkbox" ${reduceMotion?"checked":""}></label></section>
      <section><h2>About this desktop</h2><p>JavaScript mode uses OPFS for workspace files and downloaded HummingOS assets. IndexedDB stores system metadata, search indexes, app state and cache entries. The configured website proxy provides the browser engine.</p><button data-action="startup" class="settings-startup">Return to startup</button></section>
    </div></div>`;
  }
  function aboutMarkup(){return appSourceMarkup("about")||`<div class="about-app">
  <img src="./assets/humminglogo.png" alt="humming[bird]Tech"><h2>HummingOS</h2><p>Browser desktop · JavaScript mode</p>
  <dl><div><dt>Environment</dt><dd>JavaScript only</dd></div><div><dt>Storage</dt><dd>Browser storage</dd></div><div><dt>Desktop</dt><dd>HummingOS shell</dd></div></dl>
  <p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p>
</div>`;}
  function wireApp(win){
    const module=window.HummingOSAppModules?.[win.appId];
    if(typeof module?.mount==="function"){module.mount(win.element,createAppApi(win));return;}
    if(win.appId==="browser")wireBrowser(win);
    if(win.appId==="files")wireFiles(win);
    if(win.appId==="calculator")wireCalculator(win);
    if(win.appId==="console")wireConsole(win);
    if(win.appId==="settings")wireSettings(win);
  }
  function createAppApi(win){
    return {
      window:win,root:win.element,storage,showToast,openApp,download,read,write,esc,makeId,
      guard:handler=>guardAppHandler(win,handler),
      get files(){return files;},set files(value){files=value;},
      get bookmarks(){return savedBookmarks;},set bookmarks(value){savedBookmarks=value;},
      get history(){return history;},set history(value){history=value;},
      get theme(){return theme;},set theme(value){setTheme(value);},
      get wallpaper(){return wallpaper;},set wallpaper(value){setWallpaper(value);},
      query:(selector,scope=win.element)=>$(selector,scope),
      queryAll:(selector,scope=win.element)=>$(selector,scope)
    };
  }
  function wireFiles(win){
    $("[data-file-new]",win.element).onclick=guardAppHandler(win,async()=>{
      const item=storage?await storage.createFile("Untitled "+(files.length+1)+".txt",""):{id:makeId(),name:"Untitled "+(files.length+1)+".txt",content:"",updated:Date.now()};
      Object.assign(item,{content:""});files.unshift(item);fileResults=files;selectedFile=item.id;refreshFiles(win);
    });
    $("[data-file-import]",win.element).onclick=guardAppHandler(win,()=>$("#file-import",win.element).click());
    $("#file-import",win.element).onchange=guardAppHandler(win,async event=>{
      for(const file of event.target.files){
        if(file.size>25*1024*1024){showToast(file.name+" is larger than the 25 MB import limit.");continue;}
        const item=storage?await storage.importFile(file):{id:makeId(),name:file.name,content:await file.text(),updated:Date.now()};
        if(file.type.startsWith("text/")||/\.(txt|md|json|html?|css|js|csv|xml)$/i.test(file.name))item.content=await file.text();
        files.unshift(item);selectedFile=item.id;
      }
      fileResults=files;refreshFiles(win);
    });
    let searchTimer=0;
    const searchBox=document.createElement("input");searchBox.className="files-search";searchBox.type="search";searchBox.placeholder="Search workspace";searchBox.setAttribute("aria-label","Search workspace");
    $(".files-toolbar",win.element).append(searchBox);
    searchBox.oninput=guardAppHandler(win,()=>{
      const query=searchBox.value;clearTimeout(searchTimer);
      searchTimer=setTimeout(async()=>{
        const result=storage?await storage.searchFiles(query):files.filter(item=>item.name.toLowerCase().includes(query.toLowerCase()));
        if(!win.element.isConnected||searchBox.value!==query)return;
        fileResults=result;$("#files-list",win.element).innerHTML=renderFileRows(fileResults);
      },110);
    });
    win.element.addEventListener("click",guardAppHandler(win,async event=>{
      const select=event.target.closest("[data-file-select]");
      if(select){selectedFile=select.dataset.fileSelect;await renderFileDetail(win);return;}
      if(event.target.closest("[data-file-save]")){
        const file=files.find(item=>item.id===selectedFile);if(!file)return;
        file.content=$("#file-text",win.element).value;file.updated=Date.now();
        if(storage){const metadata=await storage.writeFile({id:file.id,name:file.name,content:file.content,mime:file.mime||"text/plain",updated:file.updated});Object.assign(file,metadata,{content:file.content});}
        else write(STORE.files,files);
        $("#file-status",win.element).textContent="Saved · "+(storage?.opfsAvailable?"OPFS":"IndexedDB");
      }
      if(event.target.closest("[data-file-delete]")){
        const id=selectedFile,index=files.findIndex(item=>item.id===id);if(index>=0)files.splice(index,1);
        if(storage)await storage.deleteFile(id);else write(STORE.files,files);
        selectedFile=null;fileResults=files;refreshFiles(win);
      }
      if(event.target.closest("[data-file-download]")){
        const file=files.find(item=>item.id===selectedFile);if(file){const value=storage?await storage.readFile(file.id):file.content;download(file.name,value);}
      }
    }));
  }
  function refreshFiles(win){fileResults=files;$("#files-list",win.element).innerHTML=renderFileRows(fileResults);void renderFileDetail(win);}
  function prepareWallpaperPreviews(win){
    const images=$$("[data-wallpaper-preview]",win.element);
    const loadPreview=async image=>{
      const id=image.dataset.wallpaperPreview,cached=wallpaperPreviewCache.get(id);
      if(cached){image.src=cached;return;}
      if(image.dataset.previewLoading==="true")return;
      image.dataset.previewLoading="true";
      try{
        const filename=image.dataset.wallpaperSource.split("/").pop();
        let original=null;
        if(storage){try{original=await storage.getCachedAsset("assets/wallpapers/"+filename);}catch{}}
        if(!original){
          const response=await fetch(image.dataset.wallpaperSource,{cache:"force-cache"});
          if(!response.ok)throw new Error("HTTP "+response.status);
          original=await response.blob();
        }
        if(!window.createImageBitmap)throw new Error("ImageBitmap resizing is not supported.");
        const bitmap=await createImageBitmap(original,{resizeWidth:360,resizeHeight:204,resizeQuality:"low"});
        const canvas=document.createElement("canvas");canvas.width=bitmap.width;canvas.height=bitmap.height;
        const context=canvas.getContext("2d",{alpha:false});context.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close?.();
        let previewBlob=await new Promise(resolve=>canvas.toBlob(resolve,"image/webp",0.58));
        if(!previewBlob)previewBlob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",0.58));
        if(!previewBlob)throw new Error("Could not create a low-resolution thumbnail.");
        const url=URL.createObjectURL(previewBlob);wallpaperPreviewCache.set(id,url);image.src=url;
      }catch(error){
        console.debug("[HummingOS] Wallpaper thumbnail fallback",id,error);
        image.src=image.dataset.wallpaperSource;
      }
    };
    const scrollRoot=$(".os-window-body",win.element);
    if("IntersectionObserver" in window){
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){observer.unobserve(entry.target);void loadPreview(entry.target);}
      }),{root:scrollRoot,rootMargin:"80px"});
      images.forEach(image=>{
        const cached=wallpaperPreviewCache.get(image.dataset.wallpaperPreview);
        if(cached)image.src=cached;else observer.observe(image);
      });
    }else images.forEach(image=>{const cached=wallpaperPreviewCache.get(image.dataset.wallpaperPreview);if(cached)image.src=cached;else void loadPreview(image);});
  }
  function wireSettings(win){
    if(win.settingsClickHandler)win.element.removeEventListener("click",win.settingsClickHandler);
    win.settingsClickHandler=guardAppHandler(win,event=>{
      const themeButton=event.target.closest("[data-theme-choice]"),wallButton=event.target.closest("[data-wall-choice]"),applyButton=event.target.closest("[data-wall-apply]");
      if(themeButton){theme=themeButton.dataset.themeChoice;root.dataset.theme=theme;savePrefs();refreshSettings();return;}
      if(wallButton){selectedWallpaper=wallButton.dataset.wallChoice;refreshSettings();return;}
      if(applyButton){wallpaper=selectedWallpaper;applyWallpaper();savePrefs();showToast("Desktop background applied");refreshSettings();}
    });
    win.element.addEventListener("click",win.settingsClickHandler);
    $("#reduce-motion",win.element).onchange=guardAppHandler(win,event=>{reduceMotion=event.target.checked;root.dataset.reduceMotion=String(reduceMotion);savePrefs();});
    $("#browser-open-mode",win.element).onchange=guardAppHandler(win,event=>{browserOpenMode=event.target.value;savePrefs();});
    $("#browser-auto-open",win.element).onchange=guardAppHandler(win,event=>{browserAutoOpenMode=event.target.checked;savePrefs();});
    $("#taskbar-autohide",win.element).onchange=guardAppHandler(win,event=>{
      taskbarAutoHide=event.target.checked;root.dataset.taskbarAutohide=String(taskbarAutoHide);
      if(!taskbarAutoHide)root.classList.remove("os-taskbar-revealed");
      savePrefs();
    });
    const transparency=$("#taskbar-transparency",win.element),transparencyValue=$("#taskbar-transparency-value",win.element);
    transparency.oninput=guardAppHandler(win,event=>{
      taskbarTransparency=Number(event.target.value);
      root.style.setProperty("--taskbar-alpha",String(1-taskbarTransparency/100));
      transparencyValue.textContent=taskbarTransparency+"%";
    });
    transparency.onchange=guardAppHandler(win,()=>savePrefs());
    prepareWallpaperPreviews(win);
  }
  function refreshSettings(){const win=windows.get("settings");if(!win)return;const body=$(".os-window-body",win.element);body.innerHTML=settingsMarkup();wireSettings(win);}
  function wireConsole(win) {
    const app = $(".console-app", win.element);
    const output = $("#console-output", win.element);
    const menu = $("#terminal-context-menu", win.element);
    const home = "/home/hummingbird";
    const workspace = home + "/Workspace";
    const baseDirs = ["/", "/home", home, workspace, home + "/Downloads", home + "/Documents", home + "/Desktop", home + "/Pictures", home + "/Music", home + "/Videos", "/tmp", "/etc", "/usr", "/usr/bin", "/var", "/apps"];
    const saved = read("hummingos.terminal.fs.v1", { directories: [], files: {}, history: [] });
    const vfs = {
      directories: Array.isArray(saved.directories) ? saved.directories : [],
      files: saved.files && typeof saved.files === "object" ? saved.files : {},
      history: Array.isArray(saved.history) ? saved.history : []
    };
    const environment = { HOME: home, USER: "hummingbird", SHELL: "/bin/hummingbird-shell", PATH: "/usr/local/bin:/usr/bin:/bin", HOSTNAME: "hummingos" };
    const commandNames = ["help","man","pwd","cd","ls","tree","cat","head","tail","wc","grep","find","mkdir","touch","rm","rmdir","cp","mv","echo","printf","clear","reset","date","cal","whoami","hostname","uname","env","export","history","which","whereis","file","stat","du","df","free","uptime","hummingfetch","neofetch","apps","files","open","version","ping","sudo","pacman","git","exit"];
    let cwd = home, previousCwd = home, promptForm = null, historyIndex = 0, startedAt = Date.now();

    const parentPath = path => path === "/" ? null : (path.slice(0, path.lastIndexOf("/")) || "/");
    const baseName = path => path === "/" ? "/" : path.slice(path.lastIndexOf("/") + 1);
    const isDirectory = path => baseDirs.includes(path) || vfs.directories.includes(path);
    function saveVfs() {
      vfs.history = vfs.history.slice(-300);
      write("hummingos.terminal.fs.v1", vfs);
    }
    function resolvePath(value) {
      let path = String(value || "").trim() || cwd;
      if (path === "~") path = home;
      else if (path.startsWith("~/")) path = home + path.slice(1);
      path = path.split("$HOME").join(home).split("$PWD").join(cwd).split("$USER").join("hummingbird");
      const parts = path.startsWith("/") ? [] : cwd.split("/").filter(Boolean);
      for (const part of path.split("/")) {
        if (!part || part === ".") continue;
        if (part === "..") parts.pop();
        else parts.push(part);
      }
      return "/" + parts.join("/");
    }
    function workspaceMetadata(path) {
      return parentPath(path) === workspace ? files.find(file => file.name === baseName(path)) || null : null;
    }
    function exists(path) {
      return isDirectory(path) || Object.prototype.hasOwnProperty.call(vfs.files, path) || Boolean(workspaceMetadata(path));
    }
    function directoryEntries(path) {
      if (!isDirectory(path)) throw new Error("ls: cannot access '" + path + "': No such file or directory");
      const entries = new Map();
      for (const directory of [...baseDirs, ...vfs.directories]) {
        if (parentPath(directory) === path) entries.set(baseName(directory) + "/", "directory");
      }
      for (const filePath of Object.keys(vfs.files)) {
        if (parentPath(filePath) === path) entries.set(baseName(filePath), "file");
      }
      if (path === workspace) {
        for (const file of files) entries.set(file.name, "file");
      }
      return [...entries].sort((a, b) => a[1] === b[1] ? a[0].localeCompare(b[0]) : a[1] === "directory" ? -1 : 1).map(item => item[0]);
    }
    function promptMarkup() {
      const path = cwd === home ? "~" : cwd.startsWith(home + "/") ? "~" + cwd.slice(home.length) : cwd;
      return '<span class="terminal-prompt-user">[hummingbird@hummingos</span> <span class="terminal-prompt-path">' + esc(path) + '</span><span class="terminal-prompt-user">]$</span>';
    }
    function addCommand(source) {
      const line = document.createElement("div");
      const prefix = document.createElement("span");
      const value = document.createElement("span");
      line.className = "terminal-command-line";
      prefix.className = "terminal-prompt";
      prefix.innerHTML = promptMarkup();
      value.className = "terminal-command-text";
      value.textContent = source;
      line.append(prefix, value);
      output.append(line);
    }
    function print(value, kind = "") {
      if (value === undefined || value === null || value === "") return;
      const block = document.createElement("pre");
      block.className = "terminal-result" + (kind ? " " + kind : "");
      block.textContent = String(value);
      output.append(block);
    }
    function scrollToBottom() {
      output.scrollTop = output.scrollHeight;
    }
    function clearScrollback(keep = null) {
      output.replaceChildren();
      if (keep) output.append(keep);
      scrollToBottom();
    }
    function createPrompt() {
      const form = document.createElement("form");
      const prefix = document.createElement("span");
      const input = document.createElement("input");
      form.className = "console-form";
      prefix.className = "terminal-prompt";
      prefix.innerHTML = promptMarkup();
      input.id = "console-input";
      input.type = "text";
      input.autocomplete = "off";
      input.autocapitalize = "off";
      input.spellcheck = false;
      input.setAttribute("aria-label", "Terminal command");
      form.append(prefix, input);
      form.onsubmit = guardAppHandler(win, event => submitCommand(event, form, input));
      input.addEventListener("keydown", guardAppHandler(win, event => {
        if (event.key === "ArrowUp" && vfs.history.length) {
          event.preventDefault();
          historyIndex = Math.max(0, historyIndex - 1);
          input.value = vfs.history[historyIndex] || "";
          input.setSelectionRange(input.value.length, input.value.length);
        } else if (event.key === "ArrowDown" && vfs.history.length) {
          event.preventDefault();
          historyIndex = Math.min(vfs.history.length, historyIndex + 1);
          input.value = vfs.history[historyIndex] || "";
          input.setSelectionRange(input.value.length, input.value.length);
        } else if (event.key === "Tab") {
          event.preventDefault();
          completeInput(input);
        } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "l") {
          event.preventDefault();
          clearScrollback(form);
        } else if (event.key === "Escape") {
          hideContextMenu();
        }
      }));
      promptForm = form;
      output.append(form);
      return form;
    }
    async function readVirtualFile(path) {
      if (Object.prototype.hasOwnProperty.call(vfs.files, path)) return String(vfs.files[path]);
      const file = workspaceMetadata(path);
      if (!file) throw new Error("cat: " + path + ": No such file or directory");
      if (typeof file.content === "string") return file.content;
      if (storage) {
        const value = await storage.readFile(file.id);
        return typeof value === "string" ? value : await value.text();
      }
      return "";
    }
    async function writeVirtualFile(path, content, append = false) {
      if (isDirectory(path)) throw new Error(path + ": Is a directory");
      const value = (append && exists(path) ? await readVirtualFile(path) : "") + String(content);
      if (parentPath(path) === workspace) {
        const oldFile = workspaceMetadata(path);
        if (oldFile && storage) {
          const metadata = await storage.writeFile({ id: oldFile.id, name: oldFile.name, content: value, mime: oldFile.mime || "text/plain", updated: Date.now() });
          Object.assign(oldFile, metadata, { content: value });
        } else if (oldFile) {
          oldFile.content = value;
          oldFile.updated = Date.now();
          write(STORE.files, files);
        } else {
          const file = storage ? await storage.createFile(baseName(path), value) : { id: makeId(), name: baseName(path), content: value, mime: "text/plain", updated: Date.now() };
          file.content = value;
          files.unshift(file);
        }
      } else {
        vfs.files[path] = value;
        saveVfs();
      }
    }
    async function removeVirtualFile(path) {
      const file = workspaceMetadata(path);
      if (file) {
        const index = files.findIndex(item => item.id === file.id);
        if (index >= 0) files.splice(index, 1);
        if (storage) await storage.deleteFile(file.id);
        else write(STORE.files, files);
      } else {
        delete vfs.files[path];
      }
      saveVfs();
    }
    function makeDirectory(path, recursive) {
      let current = "";
      const parts = path.split("/").filter(Boolean);
      for (let index = 0; index < parts.length; index++) {
        current += "/" + parts[index];
        if (isDirectory(current)) continue;
        if (exists(current)) throw new Error("mkdir: cannot create directory '" + current + "': File exists");
        if (!recursive && index !== parts.length - 1) throw new Error("mkdir: cannot create directory '" + path + "': No such file or directory");
        if (!isDirectory(parentPath(current))) throw new Error("mkdir: cannot create directory '" + path + "': No such file or directory");
        vfs.directories.push(current);
      }
      saveVfs();
    }
    function tokenize(source) {
      const matches = source.match(/"[^"]*"|'[^']*'|>>|>|[^\s]+/g) || [];
      return matches.map(value => {
        if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) value = value.slice(1, -1);
        return value.split("$HOME").join(home).split("$PWD").join(cwd).split("$USER").join("hummingbird");
      });
    }
    function completeInput(input) {
      const before = input.value.slice(0, input.selectionStart);
      const word = before.split(/\s+/).pop() || "";
      const matches = directoryEntries(cwd).filter(item => item.toLowerCase().startsWith(word.toLowerCase()));
      if (matches.length === 1) {
        const start = input.selectionStart - word.length;
        input.setRangeText(matches[0], start, input.selectionStart, "end");
      } else if (matches.length > 1) {
        print(matches.join("  "), "terminal-muted");
        scrollToBottom();
      }
    }
    async function executeCommand(args) {
      if (!args.length) return "";
      const command = args.shift();
      const options = args.filter(value => value.startsWith("-")).join("");
      const operands = args.filter(value => !value.startsWith("-"));
      const first = operands[0];
      if (command === "help" || command === "man") {
        return "Navigation: cd [dir], pwd, ls [-la] [path], tree [path]\nFiles: cat, head, tail, wc, grep, find, touch, mkdir [-p], rm [-r], rmdir, cp, mv\nShell: echo, printf, history, clear, redirection (>, >>)\nSystem: date, cal, whoami, hostname, uname, env, export, uptime, df, free, hummingfetch\nApps: apps, open [app], files, version, exit\nWorkspace files are stored in ~/Workspace. This browser terminal does not execute host binaries.";
      }
      if (command === "pwd") return cwd;
      if (command === "cd") {
        const target = args[0] === "-" ? previousCwd : resolvePath(args[0] || home);
        if (!isDirectory(target)) return "cd: " + (args[0] || home) + ": No such file or directory";
        previousCwd = cwd;
        cwd = target;
        return "";
      }
      if (command === "ls") {
        const paths = operands.length ? operands.map(resolvePath) : [cwd];
        return paths.map(path => {
          const entries = directoryEntries(path);
          if (options.includes("a")) entries.unshift("../", "./");
          return paths.length > 1 ? path + ":\n" + entries.join("  ") : entries.join("  ");
        }).join("\n");
      }
      if (command === "tree") {
        const rootPath = resolvePath(first || cwd), rows = [rootPath];
        function walk(path, prefix, depth) {
          if (depth > 5) return;
          const entries = directoryEntries(path);
          entries.forEach((entry, index) => {
            const last = index === entries.length - 1, folder = entry.endsWith("/");
            rows.push(prefix + (last ? "└── " : "├── ") + entry);
            if (folder) walk(resolvePath(path === "/" ? "/" + entry.slice(0, -1) : path + "/" + entry.slice(0, -1)), prefix + (last ? "    " : "│   "), depth + 1);
          });
        }
        walk(rootPath, "", 0);
        return rows.join("\n");
      }
      if (command === "cat" || command === "less") {
        if (!operands.length) return command + ": missing file operand";
        const outputLines = [];
        for (const path of operands) outputLines.push(await readVirtualFile(resolvePath(path)));
        return outputLines.join("\n");
      }
      if (command === "head" || command === "tail" || command === "wc") {
        if (!first) return command + ": missing file operand";
        const content = await readVirtualFile(resolvePath(first)), lines = content.split("\n");
        if (command === "head") return lines.slice(0, 10).join("\n");
        if (command === "tail") return lines.slice(-10).join("\n");
        return lines.length + " lines  " + content.split(/\s+/).filter(Boolean).length + " words  " + content.length + " bytes  " + first;
      }
      if (command === "grep") {
        if (operands.length < 2) return "grep: usage: grep [pattern] [file]";
        return (await readVirtualFile(resolvePath(operands[1]))).split("\n").filter(line => line.includes(operands[0])).join("\n");
      }
      if (command === "find") {
        const rootPath = resolvePath(operands[0] || cwd), nameAt = args.indexOf("-name"), pattern = nameAt >= 0 ? args[nameAt + 1] || "*" : "*";
        const found = [];
        function scan(path) {
          for (const entry of directoryEntries(path)) {
            const folder = entry.endsWith("/"), name = entry.replace(/\/$/, "");
            const child = resolvePath(path === "/" ? "/" + name : path + "/" + name);
            if (pattern === "*" || name.includes(pattern.replace(/\*/g, ""))) found.push(child);
            if (folder) scan(child);
          }
        }
        scan(rootPath);
        return found.join("\n");
      }
      if (command === "mkdir") {
        if (!operands.length) return "mkdir: missing operand";
        for (const path of operands) makeDirectory(resolvePath(path), options.includes("p"));
        return "";
      }
      if (command === "touch") {
        if (!operands.length) return "touch: missing file operand";
        for (const path of operands) {
          const target = resolvePath(path);
          if (!exists(target)) await writeVirtualFile(target, "", false);
        }
        return "";
      }
      if (command === "rm" || command === "rmdir") {
        if (!operands.length) return command + ": missing operand";
        for (const raw of operands) {
          const target = resolvePath(raw);
          if (target === "/" || target === "/home" || target === home) throw new Error("refusing to remove protected directory " + target);
          if (isDirectory(target)) {
            const children = directoryEntries(target);
            if (children.length && !options.includes("r")) throw new Error("rm: cannot remove '" + raw + "': Is a directory (use -r)");
            if (command === "rmdir" && children.length) throw new Error("rmdir: failed to remove '" + raw + "': Directory not empty");
            for (const child of children) {
              const full = resolvePath(target === "/" ? "/" + child.replace(/\/$/, "") : target + "/" + child.replace(/\/$/, ""));
              if (isDirectory(full)) {
                if (directoryEntries(full).length) throw new Error("rm: nested directory removal is not supported by this virtual shell");
                vfs.directories = vfs.directories.filter(path => path !== full);
              } else await removeVirtualFile(full);
            }
            vfs.directories = vfs.directories.filter(path => path !== target);
          } else if (exists(target)) {
            await removeVirtualFile(target);
          } else if (!options.includes("f")) {
            throw new Error("rm: cannot remove '" + raw + "': No such file or directory");
          }
        }
        saveVfs();
        return "";
      }
      if (command === "cp" || command === "mv") {
        if (operands.length < 2) return command + ": missing file operand";
        const source = resolvePath(operands[0]), destinationPath = resolvePath(operands[1]);
        const destination = isDirectory(destinationPath) ? resolvePath(destinationPath + "/" + baseName(source)) : destinationPath;
        await writeVirtualFile(destination, await readVirtualFile(source), false);
        if (command === "mv") await removeVirtualFile(source);
        return "";
      }
      if (command === "echo") return args.join(" ");
      if (command === "printf") return args.join(" ").split("\\n").join("\n").split("\\t").join("\t");
      if (command === "clear" || command === "reset") return "__CLEAR__";
      if (command === "date") return new Date().toString();
      if (command === "cal") {
        const now = new Date(), year = now.getFullYear(), month = now.getMonth();
        const offset = new Date(year, month, 1).getDay(), count = new Date(year, month + 1, 0).getDate();
        let calendar = "Su Mo Tu We Th Fr Sa\n" + "   ".repeat(offset);
        for (let day = 1; day <= count; day++) {
          calendar += String(day).padStart(2, " ") + " ";
          if ((offset + day) % 7 === 0) calendar += "\n";
        }
        return now.toLocaleString(undefined, { month: "long", year: "numeric" }) + "\n" + calendar;
      }
      if (command === "whoami") return "hummingbird";
      if (command === "hostname") return "hummingos";
      if (command === "uname") return args.includes("-a") ? "HummingOS hummingos browser-runtime x86_64 JavaScript-userspace" : "HummingOS";
      if (command === "env") return Object.entries({ ...environment, PWD: cwd }).map(([key, value]) => key + "=" + value).join("\n");
      if (command === "export") {
        for (const item of args) {
          const at = item.indexOf("=");
          if (at > 0) environment[item.slice(0, at)] = item.slice(at + 1);
        }
        return "";
      }
      if (command === "history") return vfs.history.map((line, index) => String(index + 1).padStart(4, " ") + "  " + line).join("\n");
      if (command === "which" || command === "whereis") return operands.map(item => commandNames.includes(item) ? "/usr/bin/" + item : item + ": not found").join("\n");
      if (command === "apps") return APPS.map(item => item[0] + "  " + item[2]).join("\n");
      if (command === "files") return files.map(item => item.name).join("\n") || "No workspace files.";
      if (command === "open") {
        if (!first) return "open: missing application name";
        if (!APPS.some(item => item[0] === first)) return "open: application not found: " + first;
        openApp(first);
        return "Opening " + first;
      }
      if (command === "version") return "HummingOS JavaScript desktop";
      if (command === "uptime") {
        const seconds = Math.floor((Date.now() - startedAt) / 1000);
        return "up " + Math.floor(seconds / 3600) + " hours, " + Math.floor(seconds % 3600 / 60) + " minutes";
      }
      if (command === "hummingfetch" || command === "neofetch") {
        const agent = navigator.userAgent || "";
        const browserName = /Edg\//.test(agent) ? "Microsoft Edge" : /Firefox\//.test(agent) ? "Firefox" : /Chrome\//.test(agent) ? "Chromium" : /Safari\//.test(agent) ? "Safari" : "Unknown browser";
        const display = (screen?.width || "unknown") + " × " + (screen?.height || "unknown") + " CSS px";
        const threads = navigator.hardwareConcurrency ? navigator.hardwareConcurrency + " logical threads" : "not exposed";
        const memory = navigator.deviceMemory ? navigator.deviceMemory + " GiB reported" : "not exposed";
        const sessionSeconds = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
        const session = sessionSeconds < 60 ? sessionSeconds + " seconds" : Math.floor(sessionSeconds / 60) + "m " + (sessionSeconds % 60) + "s";
        const details = [
          "hummingbird@hummingos",
          "----------------------",
          "OS: HummingOS JavaScript Desktop",
          "Release: Browser-hosted desktop",
          "Host: " + (navigator.userAgentData?.platform || navigator.platform || "Browser device"),
          "Kernel: Browser JavaScript runtime",
          "Shell: HummingOS virtual shell",
          "Terminal: HummingOS Console",
          "Display: " + display,
          "Browser: " + browserName,
          "CPU: " + threads,
          "Memory: " + memory,
          "Desktop: HummingOS window manager",
          "Theme: " + theme,
          "Storage: OPFS + IndexedDB",
          "Filesystem: Virtual shell + Workspace",
          "Workspace: " + workspace,
          "Applications: " + APPS.length + " available",
          "Session: " + session,
          "Mode: JavaScript userspace"
        ];
        const art = HUMMINGFETCH_ASCII.split("\n");
        while (art.length && !art[0].trim()) art.shift();
        for (let index = 0; index < art.length; index++) art[index] = art[index].replace(/\s+$/, "");
        const column = Math.max(...art.map(line => line.length)) + 4;
        return Array.from({length: Math.max(art.length, details.length)}, (_, index) =>
          (art[index] || "").padEnd(column) + (details[index] || "")
        ).join("\n");
      }
      if (command === "df" || command === "du" || command === "free") {
        const estimate = await navigator.storage?.estimate?.().catch(() => null);
        if (!estimate) return "Browser storage estimate is unavailable.";
        const mb = value => (Number(value || 0) / 1048576).toFixed(1) + " MiB";
        return "Origin storage used: " + mb(estimate.usage) + " / " + mb(estimate.quota);
      }
      if (command === "file") return operands.map(raw => {
        const path = resolvePath(raw);
        return exists(path) ? (isDirectory(path) ? "directory: " : "regular file: ") + path : "cannot open '" + raw + "': No such file";
      }).join("\n");
      if (command === "stat") return operands.map(raw => {
        const path = resolvePath(raw), file = workspaceMetadata(path);
        return exists(path) ? "  File: " + path + "\n  Type: " + (isDirectory(path) ? "directory" : "regular file") + "\n  Size: " + (file?.size || (vfs.files[path] || "").length) + " bytes" : "stat: cannot stat '" + raw + "': No such file or directory";
      }).join("\n\n");
      if (command === "ping") return "ping: raw ICMP sockets are unavailable in browser JavaScript mode";
      if (command === "sudo") return "sudo: elevated host access is not available in the HummingOS JavaScript runtime";
      if (command === "pacman") return "pacman: package management is not connected in the JavaScript desktop";
      if (command === "git") return "git: Git is not installed in this JavaScript shell";
      if (command === "exit") {
        minimizeWindow(win);
        return "Leaving terminal.";
      }
      return command + ": command not found. Type 'help' for available commands.";
    }
    async function submitCommand(event, form, input) {
      event.preventDefault();
      hideContextMenu();
      const source = input.value.trim();
      if (!source) {
        form.remove();
        createPrompt();
        scrollToBottom();
        focusActivePrompt();
        return;
      }
      vfs.history.push(source);
      historyIndex = vfs.history.length;
      saveVfs();
      const tokens = tokenize(source);
      const redirectAt = tokens.findIndex(item => item === ">" || item === ">>");
      let redirectPath = "", append = false;
      if (redirectAt >= 0) {
        append = tokens[redirectAt] === ">>";
        redirectPath = tokens[redirectAt + 1] || "";
        tokens.splice(redirectAt);
      }
      input.disabled = true;
      input.classList.add("terminal-submitted-input");
      if (tokens[0] === "clear" || tokens[0] === "reset") {
        clearScrollback();
      } else {
        form.classList.add("terminal-submitted-line");
      }
      try {
        let result = await executeCommand(tokens);
        if (redirectAt >= 0) {
          if (!redirectPath) throw new Error("syntax error: missing file name after redirection");
          await writeVirtualFile(resolvePath(redirectPath), result, append);
          result = "";
        }
        if (result === "__CLEAR__") {
          clearScrollback();
          result = "";
        }
        if (result) print(result, tokens[0] === "hummingfetch" || tokens[0] === "neofetch" ? "hummingfetch-output" : "");
      } catch (error) {
        print(error?.message || String(error), "terminal-error");
      }
      createPrompt();
      scrollToBottom();
      focusActivePrompt();
    }
    function completeWord(input) {
      const before = input.value.slice(0, input.selectionStart);
      const word = before.split(/\s+/).pop() || "";
      const match = directoryEntries(cwd).filter(item => item.toLowerCase().startsWith(word.toLowerCase()));
      if (match.length === 1) {
        const start = input.selectionStart - word.length;
        input.setRangeText(match[0], start, input.selectionStart, "end");
      } else if (match.length > 1) {
        print(match.join("  "), "terminal-muted");
        scrollToBottom();
      }
    }
    function hideContextMenu() {
      menu.hidden = true;
    }
    async function copySelection() {
      let selected = window.getSelection()?.toString() || "";
      const input = promptForm?.querySelector("input");
      if (!selected && input && input.selectionStart !== input.selectionEnd) selected = input.value.slice(input.selectionStart, input.selectionEnd);
      if (!selected) {
        showToast("Select terminal text to copy.");
        return;
      }
      try {
        await navigator.clipboard.writeText(selected);
        showToast("Copied selected text.");
      } catch (error) {
        const helper = document.createElement("textarea");
        helper.value = selected;
        document.body.append(helper);
        helper.select();
        try {
          document.execCommand("copy");
          showToast("Copied selected text.");
        } catch {
          showToast("Clipboard access was blocked.");
        }
        helper.remove();
      }
    }
    async function pasteText() {
      const input = promptForm?.querySelector("input");
      if (!input) return;
      try {
        const value = await navigator.clipboard.readText();
        input.focus();
        input.setRangeText(value, input.selectionStart, input.selectionEnd, "end");
      } catch {
        showToast("Clipboard access was blocked. Use Ctrl+V in the prompt.");
      }
    }
    function showContextMenu(event) {
      event.preventDefault();
      const rect = app.getBoundingClientRect();
      menu.style.left = Math.max(4, Math.min(rect.width - 196, event.clientX - rect.left)) + "px";
      menu.style.top = Math.max(4, Math.min(rect.height - 214, event.clientY - rect.top)) + "px";
      menu.hidden = false;
    }
    function selectAllText() {
      const range = document.createRange();
      range.selectNodeContents(output);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    function resetTerminal() {
      output.innerHTML = '<p class="terminal-banner">HummingOS terminal</p>';
      hideContextMenu();
      createPrompt();
      scrollToBottom();
      focusActivePrompt();
    }
    function handleContextAction(action) {
      hideContextMenu();
      if (action === "copy") void copySelection();
      if (action === "paste") void pasteText();
      if (action === "select-all") selectAllText();
      if (action === "clear") clearScrollback(promptForm);
      if (action === "reset") resetTerminal();
    }
    function tokenizeKey(event) {
      if (event.key === "Escape") hideContextMenu();
    }
    app.addEventListener("contextmenu", showContextMenu);
    app.addEventListener("pointerdown", event => {
      if (!menu.contains(event.target)) hideContextMenu();
    });
    app.addEventListener("keydown", tokenizeKey);
    menu.addEventListener("click", event => {
      const button = event.target.closest("[data-terminal-action]");
      if (button) handleContextAction(button.dataset.terminalAction);
    });
    const floatingCursor = document.createElement("span");
    floatingCursor.className = "terminal-floating-cursor";
    floatingCursor.setAttribute("aria-hidden", "true");
    app.append(floatingCursor);
    function placeFloatingCursor(x,y){
      floatingCursor.style.left=Math.max(0,Math.min(app.clientWidth-9,x))+"px";
      floatingCursor.style.top=Math.max(0,Math.min(app.clientHeight-18,y))+"px";
      floatingCursor.classList.add("is-visible");
    }
    function placeCursorAtPrompt(input){
      if(!input?.isConnected)return;
      const canvas=document.createElement("canvas"),context=canvas.getContext("2d");
      if(!context)return;
      context.font=getComputedStyle(input).font;
      const inputRect=input.getBoundingClientRect(),appRect=app.getBoundingClientRect();
      const textBeforeCaret=input.value.slice(0,input.selectionStart);
      placeFloatingCursor(inputRect.left-appRect.left+context.measureText(textBeforeCaret).width-input.scrollLeft,
        inputRect.top-appRect.top+1);
    }
    function focusActivePrompt(){
      const input=promptForm?.querySelector("input");
      if(!input||input.disabled)return;
      input.focus({preventScroll:true});
      input.setSelectionRange(input.value.length,input.value.length);
      requestAnimationFrame(()=>placeCursorAtPrompt(input));
    }
    app.addEventListener("click",event=>{
      if(menu.contains(event.target))return;
      const input=promptForm?.querySelector("input");
      if(!input||input.disabled)return;
      if(event.target===input){
        requestAnimationFrame(()=>placeCursorAtPrompt(input));
        return;
      }
      if(window.getSelection()?.toString())return;
      focusActivePrompt();
    });
    app.addEventListener("input",event=>{
      if(event.target===promptForm?.querySelector("input"))placeCursorAtPrompt(event.target);
    });
    app.addEventListener("keyup",event=>{
      if(event.target===promptForm?.querySelector("input"))placeCursorAtPrompt(event.target);
    });
    app.addEventListener("focusin",event=>{
      if(event.target===promptForm?.querySelector("input"))placeCursorAtPrompt(event.target);
    });
        createPrompt();
    scrollToBottom();
    focusActivePrompt();
  }
    function evaluateMath(source){if(!/^[\d\s()+\-*/%.]+$/.test(source))throw new Error("Invalid input");const tokens=source.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);if(!tokens||tokens.join("")!==source.replace(/\s+/g,""))throw new Error("Invalid input");const values=[],ops=[],priority={"+":1,"-":1,"*":2,"/":2,"%":2,"neg":3};let prev="start";const apply=()=>{const op=ops.pop();if(op==="neg"){values.push(-values.pop());return;}const b=values.pop(),a=values.pop();if(a===undefined||b===undefined)throw new Error("Incomplete expression");values.push(op==="+"?a+b:op==="-"?a-b:op==="*"?a*b:op==="/"?a/b:a%b);};for(const token of tokens){if(/^\d/.test(token)||/^\.\d/.test(token)){values.push(Number(token));prev="value";}else if(token==="("){ops.push(token);prev="open";}else if(token===")"){while(ops.length&&ops.at(-1)!=="(")apply();if(ops.pop()!=="(")throw new Error("Mismatched parentheses");prev="value";}else{let op=token;if(op==="-"&&["start","operator","open"].includes(prev))op="neg";if(op!=="neg")while(ops.length&&ops.at(-1)!=="("&&priority[ops.at(-1)]>=priority[op])apply();ops.push(op);prev="operator";}}while(ops.length){if(ops.at(-1)==="(")throw new Error("Mismatched parentheses");apply();}if(values.length!==1||!Number.isFinite(values[0]))throw new Error("Cannot calculate");return Number(values[0].toPrecision(11)).toString();}
  function wireCalculator(win){let expression="";const display=$("#calc-display",win.element);win.element.addEventListener("click",guardAppHandler(win,event=>{const button=event.target.closest("[data-calc]");if(!button)return;const key=button.dataset.calc;if(key==="C")expression="";else if(key==="⌫")expression=expression.slice(0,-1);else if(key==="="){try{expression=evaluateMath(expression);}catch{display.value="Error";expression="";return;}}else if(key==="±")expression=expression.startsWith("-")?expression.slice(1):`-${expression}`;else expression+=({"÷":"/","×":"*","−":"-"})[key]||key;display.value=expression||"0";}));}
  function download(name,content){const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"})),link=document.createElement("a");link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function action(name){if(name==="launcher")toggleLauncher();else if(name==="close-panels")closePanels();else if(name==="quick")toggleQuick();else if(name==="startup")onExit();else if(["browser","files","settings"].includes(name))openApp(name);else if(name==="theme")setTheme(theme==="light"?"night":"light");else if(name==="refresh"){closePanels();showToast("Desktop refreshed");}}
  root.addEventListener("click",event=>{
    const actionButton=event.target.closest("[data-action]");
    if(actionButton){const owner=actionButton.closest(".os-window"),ownerWin=owner&&[...windows.values()].find(item=>item.id===owner.dataset.window);if(ownerWin)runAppSafely(ownerWin,()=>action(actionButton.dataset.action));else action(actionButton.dataset.action);return;}
    const openButton=event.target.closest("[data-open-app],[data-launch-app]");
    if(openButton){openApp(openButton.dataset.openApp||openButton.dataset.launchApp||openButton.dataset.desktopApp);return;}
    const taskButton=event.target.closest("[data-task-window]");
    if(taskButton){const win=[...windows.values()].find(item=>item.id===taskButton.dataset.taskWindow);if(win&&win.id===focusedId&&!win.minimized)minimizeWindow(win);else focusWindow(win);return;}
  });
  root.addEventListener("pointermove",event=>{
    if(!taskbarAutoHide)return;
    if(event.clientY>=innerHeight-9)root.classList.add("os-taskbar-revealed");
    else if(!event.target.closest(".os-taskbar"))root.classList.remove("os-taskbar-revealed");
  },{passive:true});
  root.addEventListener("pointerleave",()=>root.classList.remove("os-taskbar-revealed"));
  $("#os-launch-search").oninput=event=>renderLauncher(event.target.value);
  $$("#os-launch-categories [data-launch-category]").forEach(button=>button.addEventListener("click",event=>{
    event.preventDefault();event.stopPropagation();launcherCategory=button.dataset.launchCategory;
    $("#os-launch-search").value="";renderLauncher("");
    requestAnimationFrame(()=>$("#os-launch-search").focus({preventScroll:true}));
  }));
  $("#os-workspace").addEventListener("contextmenu",event=>{if(event.target.closest(".os-window")||event.target.closest(".os-desktop-icon"))return;event.preventDefault();closePanels();contextVisible=true;const menu=$("#os-context");menu.hidden=false;menu.style.left=`${Math.min(event.clientX,innerWidth-200)}px`;menu.style.top=`${Math.min(event.clientY,innerHeight-170)}px`;});
  $$(".os-desktop-icon").forEach(button=>button.ondblclick=()=>openApp(button.dataset.desktopApp));
  function updateClock(){const time=timeText(),date=dateText();$$("[data-clock]").forEach(element=>element.textContent=time);$$("[data-date]").forEach(element=>element.textContent=date);}
  const clock=setInterval(()=>{if(!root.isConnected){clearInterval(clock);return;}updateClock();},15000);
  let superKeyHandled=false;
  function isHomeKey(event){
    const key=String(event.key||"").toLowerCase();
    return ["meta","os","super","hyper"].includes(key)||["MetaLeft","MetaRight","OSLeft","OSRight","Super_L","Super_R","Hyper_L","Hyper_R"].includes(event.code);
  }
  function shortcuts(event){
    if(!root.isConnected){document.removeEventListener("keydown",shortcuts,true);document.removeEventListener("keyup",homeKeyRelease,true);return;}
    if(isHomeKey(event)){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();if(!event.repeat){superKeyHandled=true;toggleLauncher();}return;}
    if(event.key==="Escape"){closePanels();return;}
    const win=[...windows.values()].find(item=>item.id===focusedId&&!item.minimized);
    const modified=event.ctrlKey||event.metaKey,key=String(event.key||"").toLowerCase();
    const reserved=new Set(["t","n","w","l","r","tab","d","h"]);
    const devtools=event.shiftKey&&["i","j","c"].includes(key);
    if(modified&&(reserved.has(key)||devtools)){
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      if(win?.appId==="browser")sendProxyShortcut(win,event);
      return;
    }
    if(event.key==="F5"||event.key==="F12"){
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      if(win?.appId==="browser")sendProxyShortcut(win,event);
      return;
    }
    if(event.altKey&&(event.key==="ArrowLeft"||event.key==="ArrowRight")){
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      if(win?.appId==="browser")sendProxyShortcut(win,event);
      return;
    }
    if(event.altKey&&event.key==="F4"&&win){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();closeWindow(win);}
  }
  function homeKeyRelease(event){
    if(!isHomeKey(event))return;
    event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
    if(!superKeyHandled)toggleLauncher();
    superKeyHandled=false;
  }
  document.addEventListener("keydown",shortcuts,true);
  document.addEventListener("keyup",homeKeyRelease,true);
}
