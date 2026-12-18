const STORE = {
  prefs: "hummingos.desktop.prefs.v1",
  notes: "hummingos.desktop.notes.v1",
  files: "hummingos.desktop.files.v1",
  bookmarks: "hummingos.desktop.bookmarks.v1",
  history: "hummingos.desktop.history.v1"
};

const APPS = [
  ["browser","◎","Browser","Browse websites","./assets/apps/HummingWeb/humming-browser-icon.png","./assets/apps/HummingWeb/humming-browser-baked-icon.png"],
  ["files","▰","Files","Workspace and downloads","./assets/apps/Files/humming-files-icon.png","./assets/apps/Files/humming-files-baked-icon.png"],
  ["notes","▤","Notes","Write something down","",""],
  ["calculator","＋","Calculator","Quick calculations","",""],
  ["console",">_","Console","Desktop command panel","./assets/apps/jsTerminal/humming-console-icon.png","./assets/apps/jsTerminal/humming-console-baked-icon.png"],
  ["settings","⚙","Settings","Appearance and desktop","./assets/apps/Settings/humming-settings-icon.png","./assets/apps/Settings/humming-settings-baked-icon.png"],
  ["about","ⓘ","About HummingOS","Version and credits","",""]
];
const APP_CATEGORIES = {browser:"Internet",files:"System",notes:"Office",calculator:"Utilities",console:"Development",settings:"System",about:"Help"};
const FAVORITE_APPS = new Set(["browser","files","notes","settings"]);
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
const WALLPAPER_ALIASES={"blue-hour":"blue-abstract","mountain-dusk":"cloudy-lake-mountains","pine":"foggy-forest","plum":"sunset","slate":"ocean-horizon"};
const FALLBACK_FAVICON="https://upload.wikimedia.org/wikipedia/commons/7/74/Globe_icon_2014-06-26_22-09.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original";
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
  let notes=String(initialState.notes??localStorage.getItem(STORE.notes)??""), files=Array.isArray(savedFiles)?savedFiles:[], fileResults=files, savedBookmarks=Array.isArray(bookmarks)?bookmarks:[], history=Array.isArray(visitHistory)?visitHistory:[];
  let theme=prefs.theme||"night", wallpaper=prefs.wallpaper||"hummingbird", selectedWallpaper=wallpaper, reduceMotion=Boolean(prefs.reduceMotion), notesSaveTimer=0;
  let storedTransparency=Number(prefs.taskbarTransparency),taskbarTransparency=Number.isFinite(storedTransparency)?Math.max(0,Math.min(80,storedTransparency)):12;
  let taskbarAutoHide=prefs.taskbarAutoHide===true;
  let browserSearchEngine=["google","ddg","brave","ecosia","bing"].includes(prefs.browserSearchEngine)?prefs.browserSearchEngine:"google";
  const wallpaperPreviewCache=new Map();
  const windows=new Map(), crashedApps=new Set();
  let serial=0, topZ=20, focusedId=null, launcherVisible=false, launcherCategory="Favorites", quickVisible=false, contextVisible=false, selectedFile=null, toastTimer=0;
  const root=document.createElement("section"); root.className="os-root"; root.dataset.theme=theme; root.dataset.wallpaper=wallpaper; root.dataset.reduceMotion=String(reduceMotion);root.dataset.taskbarAutohide=String(taskbarAutoHide);root.style.setProperty("--taskbar-alpha",String(1-taskbarTransparency/100));
  root.innerHTML=`
    <div class="os-wallpaper"></div>
    <header class="os-topbar"><div class="os-top-left"><div class="os-brand"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"><span>HummingOS</span></div><button class="os-top-button" data-action="launcher">Activities</button><span class="os-top-separator"></span><span class="os-workspace-label">Desktop</span></div>
    <div class="os-top-right"><button class="os-top-button os-status" data-action="quick">◖◗ <span>Browser mode</span></button><button class="os-clock" data-action="quick"><strong data-clock>${timeText()}</strong><small data-date>${dateText()}</small></button></div></header>
    <div class="os-workspace" id="os-workspace"><div class="os-desktop-icons">${["browser","files","notes","console"].map(id=>{const item=appFor(id);return `<button class="os-desktop-icon" data-desktop-app="${id}"><span class="os-app-icon" data-app-icon="${id}">${appIconMarkup(item)}</span><small>${item[2]}</small></button>`;}).join("")}</div>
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
    <section class="os-context-menu" id="os-context" hidden><button data-action="notes">New note</button><button data-action="settings">Change wallpaper</button><button data-action="refresh">Refresh desktop</button></section></div>
    <nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" data-action="launcher" aria-label="Applications"><img src="./assets/humming.png" alt=""></button><span class="os-task-separator"></span><div class="os-pinned-apps">${["browser","files","notes","console","settings"].map(id=>{const item=appFor(id);return `<button data-open-app="${id}" title="${item[2]}" aria-label="${item[2]}"><span class="os-pinned-icon" data-app-icon="${id}">${appIconMarkup(item)}</span></button>`;}).join("")}</div><span class="os-task-separator"></span><div class="os-running-apps" id="os-running-apps"></div><div class="os-tray"><button data-action="quick" title="Quick settings">⌃</button><button class="os-tray-clock" data-action="quick"><strong data-clock>${timeText()}</strong><small data-date>${dateText()}</small></button></div></nav>
    <div class="os-toast" id="os-toast" role="status"></div>`;
  document.querySelector("#app").replaceChildren(root);
  const $=(selector,scope=root)=>scope.querySelector(selector), $$=(selector,scope=root)=>[...scope.querySelectorAll(selector)], layer=$("#os-window-layer");
  function appIconMarkup(item){
    if(!item)return "";
    const crashed=crashedApps.has(item[0]),source=crashed?(item[5]||item[4]):item[4];
    return source?'<img src="'+esc(source)+'" alt="">':esc(item[1]||"");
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
  function savePrefs(){persistState("prefs",{theme,wallpaper,reduceMotion,browserSearchEngine,taskbarAutoHide,taskbarTransparency});}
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
  function closeWindow(win){if(!win)return;if(win.browserTabs)win.browserTabs.forEach(tab=>{try{if(tab.external&&!tab.external.closed)tab.external.close();}catch{}});if(win.element)win.element.remove();windows.delete(win.appId);if(focusedId===win.id)focusedId=null;const next=[...windows.values()].filter(item=>!item.minimized).sort((a,b)=>Number(b.element.style.zIndex)-Number(a.element.style.zIndex))[0];if(next)focusWindow(next);else drawTaskbar();}
  function toggleMaximize(win){if(!win)return;if(!win.maximized){const rect=win.element.getBoundingClientRect();win.restore={left:rect.left,top:rect.top,width:rect.width,height:rect.height};win.maximized=true;win.element.classList.add("maximized");}else{win.maximized=false;win.element.classList.remove("maximized");if(win.restore)Object.assign(win.element.style,{left:`${win.restore.left}px`,top:`${win.restore.top}px`,width:`${win.restore.width}px`,height:`${win.restore.height}px`});}focusWindow(win);}
  function attachWindow(win){const bar=$(".os-window-titlebar",win.element);bar.addEventListener("pointerdown",event=>{if(event.target.closest("button")||win.maximized||event.button!==0)return;focusWindow(win);const rect=win.element.getBoundingClientRect(),origin={x:event.clientX,y:event.clientY,left:rect.left,top:rect.top};bar.setPointerCapture(event.pointerId);const move=pointer=>{win.element.style.left=`${Math.max(0,Math.min(innerWidth-130,origin.left+pointer.clientX-origin.x))}px`;win.element.style.top=`${Math.max(34,Math.min(innerHeight-100,origin.top+pointer.clientY-origin.y))}px`;};const end=()=>{bar.removeEventListener("pointermove",move);bar.removeEventListener("pointerup",end);bar.removeEventListener("pointercancel",end);};bar.addEventListener("pointermove",move);bar.addEventListener("pointerup",end);bar.addEventListener("pointercancel",end);});bar.addEventListener("dblclick",event=>{if(!event.target.closest("button"))toggleMaximize(win);});win.element.addEventListener("pointerdown",()=>focusWindow(win));$$('[data-window-action]',win.element).forEach(button=>button.onclick=event=>{event.stopPropagation();const action=button.dataset.windowAction;if(action==="close")closeWindow(win);if(action==="minimize")minimizeWindow(win);if(action==="maximize")toggleMaximize(win);});}
  function shellFor(win,title,iconHtml,html){return `<section class="os-window" data-app="${win.appId}" data-window="${win.id}" role="dialog" aria-label="${esc(title)}" style="left:${win.left}px;top:${win.top}px;width:${win.width}px;height:${win.height}px;z-index:${++topZ}"><header class="os-window-titlebar"><div class="os-window-caption"><span class="os-window-app-icon" data-app-icon="${win.appId}">${iconHtml}</span><strong>${esc(title)}</strong></div><div class="os-window-controls"><button data-window-action="minimize" title="Minimize">−</button><button data-window-action="maximize" title="Maximize">□</button><button data-window-action="close" class="close" title="Close">×</button></div></header><div class="os-window-body" id="body-${win.id}">${html}</div><div class="os-window-resize" aria-hidden="true"></div></section>`;}
  function openApp(appId){
    if(appId==="computer")appId="files";
    const existing=windows.get(appId);
    if(existing){focusWindow(existing);closePanels();return;}
    closePanels();
    crashedApps.delete(appId);refreshAppIcons(appId);
    const sizes={browser:[1050,690],files:[790,545],notes:[690,520],calculator:[340,475],console:[700,480],settings:[770,580],about:[550,420]};
    const [w,h]=sizes[appId]||[650,460],width=Math.min(w,innerWidth-28),height=Math.min(h,innerHeight-106),stagger=(windows.size%5)*14;
    const initialTop=Math.max(44,Math.min(innerHeight-height-65,(innerHeight-height-44)/2+34+stagger));
    const win={id:"w"+(++serial),appId,width,height,left:Math.max(10,(innerWidth-width)/2+stagger),top:initialTop,minimized:false,maximized:false,tabs:null,activeTab:null,element:null,crashed:false};
    windows.set(appId,win);
    const html=runAppSafely(win,()=>appContent(win));
    if(win.crashed||!windows.has(appId))return;
    layer.insertAdjacentHTML("beforeend",shellFor(win,appFor(appId)[2],appIconMarkup(appFor(appId)),html));
    win.element=$('[data-window="'+win.id+'"]');
    if(!win.element){crashApp(win,new Error("The app window could not be created."));return;}
    attachWindow(win);runAppSafely(win,()=>wireApp(win));
    if(!win.crashed&&windows.get(appId)===win)focusWindow(win);
  }
  function appContent(win){if(win.appId==="browser")return browserMarkup(win);if(win.appId==="files")return filesMarkup();if(win.appId==="notes")return `<div class="notes-app"><div class="app-toolbar"><span>Personal notes</span><small id="notes-status">Saved in IndexedDB</small></div><textarea id="notes-editor" placeholder="Start writing…" spellcheck="true">${esc(notes)}</textarea></div>`;if(win.appId==="calculator")return calculatorMarkup();if(win.appId==="console")return `<div class="console-app"><div class="console-output" id="console-output"><p>HummingOS Console · JavaScript session</p><p>OPFS virtual filesystem · IndexedDB system state and cache index</p>${bootLog.map(entry=>`<p class="console-boot console-${esc(entry.level||"info")}">[${esc(entry.time||"")}] ${esc(entry.level||"INFO")} ${esc(entry.message||"")}${entry.detail?" — "+esc(entry.detail):""}</p>`).join("")}<p>Type <b>help</b> for commands.</p></div><form class="console-form"><span>hummingos $</span><input id="console-input" autocomplete="off" spellcheck="false"></form></div>`;if(win.appId==="settings")return settingsMarkup();return aboutMarkup();}
  function browserMarkup(){
    return '<div class="galaxy-browser-app"><div class="galaxy-tab-bar"><div class="galaxy-tab-list" data-tabs role="tablist"></div><button class="galaxy-new-tab" data-action="new" title="New tab">+</button></div><div class="galaxy-tool-bar"><div class="galaxy-nav-left"><button data-action="back" title="Back">‹</button><button data-action="forward" title="Forward">›</button><button data-action="reload" title="Reload">↻</button><button data-action="home" title="Home">⌂</button></div><form data-address-form><span>⌕</span><input data-address autocomplete="off" spellcheck="false" placeholder="Search or enter an address"><button type="button" data-action="bookmark">☆</button></form><select data-engine aria-label="Search engine"><option value="google">Google</option><option value="ddg">DuckDuckGo</option><option value="brave">Brave</option><option value="ecosia">Ecosia</option><option value="bing">Bing</option></select><button data-action="history" title="History">◷</button></div><div class="galaxy-bookmarks" data-bookmarks></div><main class="galaxy-view"><section data-home><p data-greeting></p><h1>Search</h1><form data-home-form><input data-home-search type="search" placeholder="Search the web" autocomplete="off"></form><div class="galaxy-shortcuts"><button data-url="https://youtube.com/">▶ YouTube</button><button data-url="https://discord.com/app">◈ Discord</button><button data-url="https://reddit.com/">◉ Reddit</button><button data-url="https://github.com/">⌘ GitHub</button></div></section><section data-opened hidden><h2 data-open-title>Website opened in browser tab</h2><p>This site is open in a normal browser tab. HummingOS does not embed websites.</p><code data-open-url></code><button data-action="focus">Focus website tab</button><button data-action="reopen">Open again</button></section><section data-history hidden><h2>History</h2><div data-history-items></div></section></main><footer><span data-status>Ready</span><span>HummingOS Browser</span></footer></div>';
  }
  function wireBrowser(win){
    const root=$(".galaxy-browser-app",win.element);if(!root)return;
    const tabs=$("[data-tabs]",root),address=$("[data-address]",root),engine=$("[data-engine]",root),bookmarks=$("[data-bookmarks]",root);
    const homeView=$("[data-home]",root),openedView=$("[data-opened]",root),historyView=$("[data-history]",root),historyItems=$("[data-history-items]",root);
    const homeSearch=$("[data-home-search]",root),status=$("[data-status]",root);
    const searchURL={google:"https://www.google.com/search?q=",ddg:"https://duckduckgo.com/?q=",brave:"https://search.brave.com/search?q=",ecosia:"https://www.ecosia.org/search?q=",bing:"https://www.bing.com/search?q="};
    const state={tabs:[],active:null,next:0,drag:null,showHistory:false};win.browserTabs=state.tabs;
    const current=()=>state.tabs.find(t=>t.id===state.active)||state.tabs[0];
    function render(){
      tabs.innerHTML=state.tabs.map(t=>'<div class="galaxy-tab '+(t.id===state.active?"active":"")+'" data-tab="'+esc(t.id)+'" role="tab" aria-selected="'+(t.id===state.active)+'" draggable="true"><span>'+esc(t.title)+'</span><button type="button" data-close-tab="'+esc(t.id)+'" aria-label="Close tab">×</button></div>').join("");
      bookmarks.innerHTML=savedBookmarks.filter(b=>b&&b.url).slice(0,30).map(b=>'<button data-url="'+esc(b.url)+'">'+esc(b.title||b.url)+'</button>').join("");
      bookmarks.hidden=!savedBookmarks.length;
      const t=current(),home=!state.showHistory&&!t?.url;
      homeView.hidden=!home;openedView.hidden=state.showHistory||home;historyView.hidden=!state.showHistory;
      address.value=t?.url||"";engine.value=browserSearchEngine;status.textContent=state.showHistory?"History":t?.url?"Opened in browser tab":"Ready";
      const mark=$("[data-action='bookmark']",root);mark.disabled=!t?.url;mark.textContent=t?.url&&savedBookmarks.some(b=>b.url===t.url)?"★":"☆";
      if(t?.url){$("[data-open-title]",root).textContent=t.blocked?"Popup blocked":"Website opened in browser tab";$("[data-open-url]",root).textContent=t.url;}
      if(state.showHistory)historyItems.innerHTML=history.filter(h=>h&&h.url).slice(0,60).map(h=>'<button class="galaxy-history-row" data-url="'+esc(h.url)+'"><b>'+esc(h.title||h.url)+'</b><small>'+esc(h.url)+'</small></button>').join("")||"<p>No history yet.</p>";
    }
    function newTab(){
      const id="tab-"+(++state.next),t={id,title:"New Tab",url:"",list:[],index:-1,target:"hummingos-"+win.id+"-"+id,external:null,blocked:false};
      state.tabs.push(t);state.active=id;state.showHistory=false;render();address.focus({preventScroll:true});
    }
    function focusSite(){
      const t=current();if(!t||!t.url)return;
      try{if(t.external&&!t.external.closed){t.external.focus();return;}}catch{}
      openSite(t,t.url,false);
    }
    function selectTab(id){if(!state.tabs.some(t=>t.id===id))return;state.active=id;state.showHistory=false;render();focusSite();}
    function resolve(value){
      const raw=String(value||"").trim();if(!raw)return "";
      if(/^https?:\/\//i.test(raw)){try{return new URL(raw).href;}catch{return "";}}
      if(/^[a-z][a-z0-9+.-]*:/i.test(raw)){showToast("Only http and https addresses are supported.");return "";}
      if(/^(localhost(?::\d+)?|(?:[a-z0-9-]+\.)+[a-z]{2,}(?::\d+)?)(?:[/?#]|$)/i.test(raw)){try{return new URL("https://"+raw).href;}catch{return "";}}
      return (searchURL[browserSearchEngine]||searchURL.google)+encodeURIComponent(raw);
    }
    function siteTitle(url){try{return new URL(url).hostname.replace(/^www\./,"");}catch{return "Website";}}
    function addHistory(url,title){history=history.filter(h=>h&&h.url!==url);history.unshift({url,title,visitedAt:Date.now()});if(history.length>250)history.length=250;persistState("history",history);}
    function openSite(t,url,record=true){
      let opened=t.external;
      try{if(opened&&!opened.closed)opened.location.href=url;else opened=window.open(url,t.target);}
      catch{opened=window.open(url,t.target);}
      t.external=opened||null;t.url=url;t.title=siteTitle(url);t.blocked=!opened;
      if(record){if(t.index<t.list.length-1)t.list=t.list.slice(0,t.index+1);t.list.push(url);t.index++;addHistory(url,t.title);}
      state.showHistory=false;render();if(!opened)showToast("Popup blocked. Allow pop-ups for HummingOS, then select Open again.");
    }
    function go(value){const url=resolve(value),t=current();if(url&&t)openSite(t,url,true);}
    function back(delta){const t=current(),n=t?.index+delta;if(!t||n<0||n>=t.list.length)return;t.index=n;openSite(t,t.list[n],false);}
    function home(){const t=current();if(!t)return;try{if(t.external&&!t.external.closed)t.external.close();}catch{}t.external=null;t.url="";t.title="New Tab";t.blocked=false;state.showHistory=false;render();}
    function bookmark(){
      const t=current();if(!t||!t.url)return;const i=savedBookmarks.findIndex(b=>b&&b.url===t.url);
      if(i>=0)savedBookmarks.splice(i,1);else savedBookmarks.unshift({title:t.title,url:t.url});
      persistState("bookmarks",savedBookmarks);render();showToast(i>=0?"Bookmark removed":"Bookmark saved");
    }
    function closeTab(id){
      const i=state.tabs.findIndex(t=>t.id===id);if(i<0)return;
      try{const w=state.tabs[i].external;if(w&&!w.closed)w.close();}catch{}
      state.tabs.splice(i,1);if(!state.tabs.length){newTab();return;}
      if(state.active===id)state.active=state.tabs[Math.min(i,state.tabs.length-1)].id;render();focusSite();
    }
    function action(name){
      const t=current();
      if(name==="new"){newTab();return;}if(name==="back"){back(-1);return;}if(name==="forward"){back(1);return;}
      if(name==="reload"&&t&&t.url){try{if(t.external&&!t.external.closed){t.external.location.reload();return;}}catch{}openSite(t,t.url,false);return;}
      if(name==="home"){home();return;}if(name==="bookmark"){bookmark();return;}
      if(name==="history"){state.showHistory=!state.showHistory;render();return;}
      if(name==="focus"){focusSite();return;}if(name==="reopen"&&t&&t.url)openSite(t,t.url,false);
    }
    root.addEventListener("click",event=>{
      const close=event.target.closest("[data-close-tab]");if(close){event.preventDefault();event.stopPropagation();closeTab(close.dataset.closeTab);return;}
      const tab=event.target.closest("[data-tab]");if(tab){selectTab(tab.dataset.tab);return;}
      const button=event.target.closest("[data-action]");if(button){event.preventDefault();action(button.dataset.action);return;}
      const link=event.target.closest("[data-url]");if(link)go(link.dataset.url);
    });
    $("[data-address-form]",root).addEventListener("submit",event=>{event.preventDefault();go(address.value);});
    $("[data-home-form]",root).addEventListener("submit",event=>{event.preventDefault();go(homeSearch.value);});
    engine.addEventListener("change",()=>{browserSearchEngine=engine.value;savePrefs();});
    tabs.addEventListener("dragstart",event=>{const t=event.target.closest("[data-tab]");if(!t)return;state.drag=t.dataset.tab;event.dataTransfer.effectAllowed="move";event.dataTransfer.setData("text/plain",state.drag);t.classList.add("dragging");});
    tabs.addEventListener("dragover",event=>{if(state.drag)event.preventDefault();});
    tabs.addEventListener("drop",event=>{event.preventDefault();const target=event.target.closest("[data-tab]"),from=state.tabs.findIndex(t=>t.id===state.drag),to=target?state.tabs.findIndex(t=>t.id===target.dataset.tab):-1;if(from>=0&&to>=0&&from!==to){const item=state.tabs.splice(from,1)[0];state.tabs.splice(to,0,item);}state.drag=null;render();});
    tabs.addEventListener("dragend",()=>{state.drag=null;tabs.querySelectorAll(".dragging").forEach(t=>t.classList.remove("dragging"));});
    const hour=new Date().getHours();$("[data-greeting]",root).textContent=hour<12?"Good morning":hour<18?"Good afternoon":"Good evening";
    newTab();
    win.browserCommands={newTab,closeTab:()=>closeTab(state.active),focusAddress:()=>{address.focus();address.select();},bookmark,history:()=>{state.showHistory=!state.showHistory;render();},back:()=>back(-1),forward:()=>back(1),reload:()=>action("reload"),cycle:n=>{const i=state.tabs.findIndex(t=>t.id===state.active);selectTab(state.tabs[(i+n+state.tabs.length)%state.tabs.length].id);}};
  }
  function handleBrowserShortcut(win,event){
    const commands=win?.browserCommands;if(!commands)return false;const key=String(event.key||"").toLowerCase(),modified=event.ctrlKey||event.metaKey;
    if(modified&&key==="t"){commands.newTab();return true;}if(modified&&key==="w"){commands.closeTab();return true;}
    if(modified&&key==="l"){commands.focusAddress();return true;}if(modified&&key==="d"){commands.bookmark();return true;}
    if(modified&&key==="h"){commands.history();return true;}if(modified&&key==="r"){commands.reload();return true;}
    if(modified&&key==="tab"){commands.cycle(event.shiftKey?-1:1);return true;}
    if(event.key==="F5"){commands.reload();return true;}
    if(event.altKey&&event.key==="ArrowLeft"){commands.back();return true;}
    if(event.altKey&&event.key==="ArrowRight"){commands.forward();return true;}
    return false;
  }
  function filesMarkup(){return `<div class="files-app"><div class="files-toolbar"><span>⌂　Home</span><div><button data-file-new>＋ New file</button><button data-file-import>Import</button><input id="file-import" type="file" multiple accept=".txt,.md,.json,.html,.css,.js,.csv,.xml" hidden></div></div><div class="files-content"><aside><b>Places</b><span>⌂　Home</span><span>▤　Workspace</span><small>Storage</small><em>${storage?.opfsAvailable?"OPFS file contents":"IndexedDB file contents"}</em><em>IndexedDB metadata + search</em></aside><section class="files-list" id="files-list">${renderFileRows()}</section><section class="file-detail" id="file-detail"><span>▤</span><p>Select a file to preview it.</p></section></div><div class="files-foot"><span>${files.length} files</span><span>OPFS · IndexedDB</span></div></div>`;}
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
  function calculatorMarkup(){return `<div class="calculator-app"><input class="calculator-display" id="calc-display" value="0" readonly><div class="calculator-keys">${["C","⌫","%","÷","7","8","9","×","4","5","6","−","1","2","3","+","±","0",".","="].map(key=>`<button data-calc="${key}" class="${["÷","×","−","+","="].includes(key)?"operator":""}">${key}</button>`).join("")}</div></div>`;}
  function settingsMarkup(){
    const themes=[["night","Night"],["light","Light"],["graphite","Graphite"],["forest","Forest"]];
    return `<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b><span class="active">▧　Appearance</span><span>▦　Desktop</span><span>ⓘ　About</span></aside><div class="settings-page">
      <section><h2>Appearance</h2><p>Choose the interface palette.</p><div class="theme-grid">${themes.map(item=>`<button data-theme-choice="${item[0]}" class="${theme===item[0]?"selected":""}"><i class="swatch ${item[0]}"></i>${item[1]}</button>`).join("")}</div></section>
      <section><h2>Desktop background</h2><p>Choose a wallpaper, then apply it to the desktop.</p><div class="wall-grid">${WALLPAPERS.map(item=>`<button data-wall-choice="${item[0]}" class="${wallpaperInfo(selectedWallpaper)[0]===item[0]?"selected":""}"><img class="wall-swatch" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" data-wallpaper-preview="${item[0]}" data-wallpaper-source="./assets/wallpapers/${item[2]}" alt="" loading="lazy" decoding="async" fetchpriority="low"><b>${item[1]}</b></button>`).join("")}</div><div class="wall-apply-row"><span>${selectedWallpaper===wallpaper?"Current background":"Background selected — not applied yet"}</span><button data-wall-apply ${selectedWallpaper===wallpaper?"disabled":""}>Apply</button></div></section>
      <section><h2>Home taskbar</h2><label class="setting-check"><span><b>Automatically hide Home taskbar</b><small>Move the pointer to the bottom edge to reveal it.</small></span><input id="taskbar-autohide" type="checkbox" ${taskbarAutoHide?"checked":""}></label><label class="setting-range"><span><b>Taskbar transparency</b><small>Increase the percentage to make the panel more transparent.</small></span><input id="taskbar-transparency" type="range" min="0" max="80" step="1" value="${taskbarTransparency}"><output id="taskbar-transparency-value">${taskbarTransparency}%</output></label></section>
      <section><h2>Browser</h2><label class="field"><b>Search engine</b><select id="browser-search-engine"><option value="google" ${browserSearchEngine==="google"?"selected":""}>Google</option><option value="ddg" ${browserSearchEngine==="ddg"?"selected":""}>DuckDuckGo</option><option value="brave" ${browserSearchEngine==="brave"?"selected":""}>Brave</option><option value="ecosia" ${browserSearchEngine==="ecosia"?"selected":""}>Ecosia</option><option value="bing" ${browserSearchEngine==="bing"?"selected":""}>Bing</option></select></label><p>The browser interface is stored locally and opens websites in normal browser tabs. It does not embed websites.</p></section>
      <section><h2>Accessibility</h2><label class="setting-check"><span><b>Reduce motion</b><small>Shorten transitions and animations.</small></span><input id="reduce-motion" type="checkbox" ${reduceMotion?"checked":""}></label></section>
      <section><h2>About this desktop</h2><p>JavaScript mode uses OPFS for workspace files and downloaded HummingOS assets. IndexedDB stores system metadata, search indexes, app state and cache entries. The browser uses HummingOS local files.</p><button data-action="startup" class="settings-startup">Return to startup</button></section>
    </div></div>`;
  }
  function aboutMarkup(){return `<div class="about-app"><img src="./assets/humminglogo.png" alt="humming[bird]Tech"><h2>HummingOS</h2><p>Browser desktop · JavaScript mode</p><dl><div><dt>Environment</dt><dd>JavaScript only</dd></div><div><dt>Storage</dt><dd>Browser storage</dd></div><div><dt>Desktop</dt><dd>HummingOS shell</dd></div></dl><p class="about-credit">Original code and materials by humming[bird]Tech. Used and modified under HURL. <a href="https://ghp.hummingbird.rf.gd/" target="_blank" rel="noreferrer">Original source</a>.</p></div>`;}
  function wireApp(win){if(win.appId==="browser"){wireBrowser(win);}if(win.appId==="notes"){const editor=$("#notes-editor",win.element),status=$("#notes-status",win.element);const save=()=>{clearTimeout(notesSaveTimer);notesSaveTimer=0;persistState("notes",notes);if(status)status.textContent="Saved in IndexedDB";};editor.oninput=guardAppHandler(win,()=>{notes=editor.value;status.textContent="Saving…";clearTimeout(notesSaveTimer);notesSaveTimer=setTimeout(save,180);});editor.onblur=guardAppHandler(win,save);}if(win.appId==="files")wireFiles(win);if(win.appId==="calculator")wireCalculator(win);if(win.appId==="console")wireConsole(win);if(win.appId==="settings")wireSettings(win);}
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
    $("#browser-search-engine",win.element).onchange=guardAppHandler(win,event=>{browserSearchEngine=event.target.value;savePrefs();});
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
  function wireConsole(win){const form=$(".console-form",win.element),input=$("#console-input",win.element),output=$("#console-output",win.element);form.onsubmit=guardAppHandler(win,event=>{event.preventDefault();const text=input.value.trim();if(!text)return;const [command,...args]=text.split(/\s+/),result=document.createElement("p"),line=document.createElement("p");line.className="console-command";line.textContent=`hummingos $ ${text}`;output.append(line);if(command==="clear")output.innerHTML="";else if(command==="help")result.textContent="Commands: help, date, version, apps, files, echo [text], open [app], clear";else if(command==="date")result.textContent=new Date().toString();else if(command==="version")result.textContent="HummingOS JavaScript desktop";else if(command==="apps")result.textContent=APPS.map(item=>item[2]).join(", ");else if(command==="files")result.textContent=files.length?files.map(file=>file.name).join(" · "):"No workspace files.";else if(command==="echo")result.textContent=args.join(" ");else if(command==="open"&&APPS.some(item=>item[0]===args[0])){openApp(args[0]);result.textContent=`Opening ${args[0]}`;}else result.textContent=`Command not found: ${command}. Type help.`;if(command!=="clear")output.append(result);input.value="";output.scrollTop=output.scrollHeight;});}
  function evaluateMath(source){if(!/^[\d\s()+\-*/%.]+$/.test(source))throw new Error("Invalid input");const tokens=source.match(/(?:\d+\.?\d*|\.\d+)|[()+\-*/%]/g);if(!tokens||tokens.join("")!==source.replace(/\s+/g,""))throw new Error("Invalid input");const values=[],ops=[],priority={"+":1,"-":1,"*":2,"/":2,"%":2,"neg":3};let prev="start";const apply=()=>{const op=ops.pop();if(op==="neg"){values.push(-values.pop());return;}const b=values.pop(),a=values.pop();if(a===undefined||b===undefined)throw new Error("Incomplete expression");values.push(op==="+"?a+b:op==="-"?a-b:op==="*"?a*b:op==="/"?a/b:a%b);};for(const token of tokens){if(/^\d/.test(token)||/^\.\d/.test(token)){values.push(Number(token));prev="value";}else if(token==="("){ops.push(token);prev="open";}else if(token===")"){while(ops.length&&ops.at(-1)!=="(")apply();if(ops.pop()!=="(")throw new Error("Mismatched parentheses");prev="value";}else{let op=token;if(op==="-"&&["start","operator","open"].includes(prev))op="neg";if(op!=="neg")while(ops.length&&ops.at(-1)!=="("&&priority[ops.at(-1)]>=priority[op])apply();ops.push(op);prev="operator";}}while(ops.length){if(ops.at(-1)==="(")throw new Error("Mismatched parentheses");apply();}if(values.length!==1||!Number.isFinite(values[0]))throw new Error("Cannot calculate");return Number(values[0].toPrecision(11)).toString();}
  function wireCalculator(win){let expression="";const display=$("#calc-display",win.element);win.element.addEventListener("click",guardAppHandler(win,event=>{const button=event.target.closest("[data-calc]");if(!button)return;const key=button.dataset.calc;if(key==="C")expression="";else if(key==="⌫")expression=expression.slice(0,-1);else if(key==="="){try{expression=evaluateMath(expression);}catch{display.value="Error";expression="";return;}}else if(key==="±")expression=expression.startsWith("-")?expression.slice(1):`-${expression}`;else expression+=({"÷":"/","×":"*","−":"-"})[key]||key;display.value=expression||"0";}));}
  function download(name,content){const url=URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"})),link=document.createElement("a");link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  function action(name){if(name==="launcher")toggleLauncher();else if(name==="close-panels")closePanels();else if(name==="quick")toggleQuick();else if(name==="startup")onExit();else if(["browser","files","notes","settings"].includes(name))openApp(name);else if(name==="theme")setTheme(theme==="light"?"night":"light");else if(name==="refresh"){closePanels();showToast("Desktop refreshed");}}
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
    const reserved=new Set(["t","n","w","l","r","tab","d","s","p","h","j","o","u","f","g","e","i"]);
    const devtools=event.shiftKey&&["i","j","c"].includes(key);
    if(modified&&(reserved.has(key)||devtools)){
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      if(win?.appId==="browser")handleBrowserShortcut(win,event);
      return;
    }
    if(event.key==="F5"||event.key==="F12"){
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      if(win?.appId==="browser")handleBrowserShortcut(win,event);
      return;
    }
    if(event.altKey&&(event.key==="ArrowLeft"||event.key==="ArrowRight")){
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      if(win?.appId==="browser")handleBrowserShortcut(win,event);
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
