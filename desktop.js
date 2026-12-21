const STORE = {
  prefs: "hummingos.desktop.prefs.v1",
  files: "hummingos.desktop.files.v1",
  bookmarks: "hummingos.desktop.bookmarks.v1",
  history: "hummingos.desktop.history.v1"
};

const APPS = [
  ["browser","◎","Browser","Browse websites","./assets/apps/HummingWeb/img/icon.png","./assets/apps/HummingWeb/img/baked-icon.png"],
  ["files","▰","Files","Workspace and downloads","./assets/apps/Files/img/icon.png","./assets/apps/Files/img/baked-icon.png"],
  ["calculator","＋","Calculator","Quick calculations","./assets/apps/Calculator/img/icon.png","./assets/apps/Calculator/img/icon.png"],
  ["console",">_","Console","Desktop command panel","./assets/apps/Console/img/icon.png","./assets/apps/Console/img/baked-icon.png"],
  ["settings","⚙","Settings","Appearance and desktop","./assets/apps/Settings/img/icon.png","./assets/apps/Settings/img/baked-icon.png"],
  ["about","ⓘ","About HummingOS","Version and credits","./assets/apps/About/img/icon.png","./assets/apps/About/img/icon.png"],
  ["appwriter","✎","App Writer","Create and edit apps","",""]
];
const APP_CATEGORIES = {browser:"Internet",files:"System",calculator:"Utilities",console:"Development",settings:"System",about:"Help",appwriter:"Development"};
const FAVORITE_APPS = new Set(["browser","files","settings","appwriter"]);
  const APP_SOURCE_FOLDERS={files:"Files",calculator:"Calculator",console:"Console",settings:"Settings",about:"About",appwriter:"AppWriter"};
  const APP_SOURCE_CACHE=new Map();
  const APP_SOURCE_VERSION="20261221-account-1";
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
  const DISCOVERED_APPS_KEY="hummingos.discovered-apps.v1";
  const KNOWN_APP_FOLDERS=new Set([...Object.values(APP_SOURCE_FOLDERS),"HummingWeb","x86Terminal"].map(name=>name.toLowerCase()));
  const DYNAMIC_APP_FOLDERS=new Map();
  const APP_CATEGORY_NAMES=["Development","Graphics","Help","Internet","Multimedia","Office","System","Utilities"];
  function appFolderFor(appId){return APP_SOURCE_FOLDERS[appId]||DYNAMIC_APP_FOLDERS.get(appId)||"";}
  function appSlug(value,used){
    const base=String(value||"").replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"app";
    let id=base,n=2;
    while(used.has(id)||APP_CATEGORIES[id]||id==="computer")id=base+"-"+(n++);
    used.add(id);return id;
  }
  function cleanAppTitle(raw,folder){
    let title=String(raw||"").replace(/\s+/g," ").trim().replace(/\s*[·|–—-]\s*HummingOS\s*$/i,"").trim();
    if(!title)title=String(folder||"").replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/[_-]+/g," ").replace(/\b\w/g,char=>char.toUpperCase()).trim();
    return (title||"App").slice(0,50);
  }
  function registerDiscoveredApp(app){
    if(!app||typeof app.id!=="string"||typeof app.folder!=="string")return false;
    const existing=APPS.find(item=>item[0]===app.id);
    const icon=typeof app.icon==="string"?app.icon:"";
    const row=[app.id,app.mark||"▣",app.title||app.id,app.desc||"App from assets/apps",icon,icon];
    if(existing){for(let i=0;i<row.length;i++)existing[i]=row[i];}
    else APPS.push(row);
    APP_CATEGORIES[app.id]=APP_CATEGORY_NAMES.includes(app.category)?app.category:"Utilities";
    DYNAMIC_APP_FOLDERS.set(app.id,app.folder);
    return !existing;
  }
  function loadCachedDiscoveredApps(){
    try{
      const cached=JSON.parse(localStorage.getItem(DISCOVERED_APPS_KEY)||"null");
      if(cached&&Array.isArray(cached.apps))cached.apps.forEach(registerDiscoveredApp);
    }catch{}
  }
  async function fetchWithTimeout(url,options={},timeout=5000){
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeout);
    try{return await fetch(url,{...options,signal:controller.signal});}
    finally{clearTimeout(timer);}
  }
  async function discoverAppFolderNames(){
    const localHost=location.protocol==="file:"||/^(localhost|127\.0\.0\.1|\[::1\])$/i.test(location.hostname);
    if(localHost){
      try{
        const base=new URL("./assets/apps/",location.href);
        const response=await fetchWithTimeout(base.href,{cache:"no-cache"},3000);
        if(response.ok&&/text\/html/i.test(response.headers.get("content-type")||"")){
          const doc=new DOMParser().parseFromString(await response.text(),"text/html");
          const prefix=decodeURIComponent(base.pathname);
          const folders=[];
          doc.querySelectorAll("a[href]").forEach(link=>{
            try{
              const target=new URL(link.getAttribute("href"),base);
              if(target.origin!==location.origin)return;
              const path=decodeURIComponent(target.pathname);
              if(!path.startsWith(prefix))return;
              const rest=path.slice(prefix.length);
              if(/^[^/]+\/$/.test(rest))folders.push(rest.replace(/\/$/,""));
            }catch{}
          });
          if(folders.length)return folders;
        }
      }catch{}
    }
    try{
      const response=await fetchWithTimeout("https://api.github.com/repos/hummingbird-9/HummingOS/contents/assets/apps",{headers:{Accept:"application/vnd.github+json"},cache:"no-store"},5000);
      if(response.ok){
        const list=await response.json();
        if(Array.isArray(list))return list.filter(item=>item&&item.type==="dir"&&typeof item.name==="string").map(item=>item.name);
      }
    }catch{}
    return [];
  }
  async function buildDiscoveredApp(folder,usedIds){
    const encoded=encodeURIComponent(folder);
    let html="";
    try{
      const response=await fetchWithTimeout("./assets/apps/"+encoded+"/index.html",{cache:"no-cache"},5000);
      if(!response.ok)return null;
      html=await response.text();
    }catch{return null;}
    const doc=new DOMParser().parseFromString(html,"text/html");
    const title=cleanAppTitle(doc.querySelector("title")?.textContent||"",folder);
    const desc=(doc.querySelector('meta[name="description"]')?.getAttribute("content")||"").replace(/\s+/g," ").trim().slice(0,120)||"App from assets/apps";
    const categoryValue=(doc.querySelector('meta[name="hummingos-category"]')?.getAttribute("content")||"").trim().toLowerCase();
    const category=APP_CATEGORY_NAMES.find(name=>name.toLowerCase()===categoryValue)||"Utilities";
    const id=appSlug(folder,usedIds);
    let icon="";
    const iconHref=doc.querySelector('link[rel~="icon"][href],link[rel="shortcut icon"][href]')?.getAttribute("href")||"";
    if(iconHref){
      try{
        const appBase=new URL("./assets/apps/"+encoded+"/",location.href);
        const iconUrl=new URL(iconHref,appBase);
        if(iconUrl.origin===location.origin&&iconUrl.pathname.startsWith(appBase.pathname))icon=iconUrl.href;
      }catch{}
    }
    const mark=(title.match(/[A-Za-z0-9]/)||["A"])[0].toUpperCase();
    return {id,folder,title,desc,icon,mark,category};
  }
  async function loadDiscoveredApps(){
    const folderNames=await discoverAppFolderNames();
    if(!folderNames.length)return false;
    const usedIds=new Set(APPS.map(item=>item[0]));
    const seen=new Set();
    const fresh=[];
    let added=false;
    for(const folder of folderNames){
      const key=folder.toLowerCase();
      if(!folder||KNOWN_APP_FOLDERS.has(key)||seen.has(key))continue;
      seen.add(key);
      const app=await buildDiscoveredApp(folder,usedIds);
      if(!app)continue;
      fresh.push(app);
      if(registerDiscoveredApp(app))added=true;
    }
    try{localStorage.setItem(DISCOVERED_APPS_KEY,JSON.stringify({time:Date.now(),apps:fresh}));}catch{}
    return added;
  }
  const CUSTOM_APPS_KEY="hummingos.custom-apps.v1";
  const CUSTOM_APP_MAP=new Map();
  function readCustomApps(){
    try{
      const list=JSON.parse(localStorage.getItem(CUSTOM_APPS_KEY)||"[]");
      return Array.isArray(list)?list.filter(app=>app&&typeof app.id==="string"&&/^custom-[a-z0-9-]+$/i.test(app.id)&&typeof app.name==="string"&&app.files&&typeof app.files==="object"):[];
    }catch{return [];}
  }
  function writeCustomApps(list){
    try{localStorage.setItem(CUSTOM_APPS_KEY,JSON.stringify(list));return true;}catch{return false;}
  }
  function syncCustomApps(){
    const list=readCustomApps();
    for(let i=APPS.length-1;i>=0;i--){
      const id=APPS[i][0];
      if(typeof id==="string"&&id.startsWith("custom-")&&!list.some(app=>app.id===id)){delete APP_CATEGORIES[id];APPS.splice(i,1);}
    }
    CUSTOM_APP_MAP.clear();
    for(const app of list){
      const id=app.id;
      const name=String(app.name||"Custom app").slice(0,50);
      const desc=String(app.desc||"Custom app").slice(0,120);
      const icon=typeof app.icon==="string"&&/^data:image\//i.test(app.icon)?app.icon:"";
      const mark=String(app.mark||name.trim().charAt(0)||"A").slice(0,2).toUpperCase();
      const row=[id,mark,name,desc,icon,icon];
      const existing=APPS.find(item=>item[0]===id);
      if(existing){for(let i=0;i<row.length;i++)existing[i]=row[i];}
      else APPS.push(row);
      APP_CATEGORIES[id]=APP_CATEGORY_NAMES.includes(app.category)?app.category:"Utilities";
      CUSTOM_APP_MAP.set(id,app);
    }
  }
  function buildCustomAppHtml(app){
    const files=app&&app.files&&typeof app.files==="object"?app.files:{};
    let html=typeof files["index.html"]==="string"?files["index.html"]:"";
    if(!html.trim())html='<!doctype html><html><head><meta charset="utf-8"><title>'+esc(app?.name||"App")+'</title></head><body><h1>'+esc(app?.name||"App")+'</h1></body></html>';
    for(const [rawName,rawContent] of Object.entries(files)){
      if(rawName==="index.html"||typeof rawContent!=="string")continue;
      const name=rawName.replace(/\\/g,"/").replace(/^\.?\//,"");
      const safe=name.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
      if(/\.css$/i.test(name)){
        const content=rawContent.replace(/<\/style/gi,"<\\/style");
        const re=new RegExp("<link\\b[^>]*href=[\\\"'](?:\\./)?"+safe+"[\\\"'][^>]*>","gi");
        const injection="<style>\n"+content+"\n</style>";
        if(re.test(html))html=html.replace(re,()=>injection);
        else if(/<\/head>/i.test(html))html=html.replace(/<\/head>/i,()=>injection+"</head>");
        else html=injection+html;
      }else if(/\.js$/i.test(name)){
        const content=rawContent.replace(/<\/script/gi,"<\\/script");
        const re=new RegExp("<script\\b[^>]*src=[\\\"'](?:\\./)?"+safe+"[\\\"'][^>]*>\\s*</script>","gi");
        const injection="<script>\n"+content+"\n</script>";
        if(re.test(html))html=html.replace(re,()=>injection);
        else if(/<\/body>/i.test(html))html=html.replace(/<\/body>/i,()=>injection+"</body>");
        else html+=injection;
      }
    }
    return html;
  }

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

export function startDesktop({ onExit = () => {}, storage = null, initialState = {}, initialFiles = [], bootLog = [], mode = "javascript" } = {}) {
  loadCachedDiscoveredApps();
  syncCustomApps();
  const prefs=initialState.prefs??read(STORE.prefs,{}), savedFiles=Array.isArray(initialFiles)?initialFiles:read(STORE.files,[]), bookmarks=initialState.bookmarks??read(STORE.bookmarks,[{title:"Google",url:"https://www.google.com/"},{title:"Wikipedia",url:"https://www.wikipedia.org/"},{title:"YouTube",url:"https://www.youtube.com/"},{title:"GitHub",url:"https://github.com/"}]), visitHistory=initialState.history??read(STORE.history,[]);
  let files=Array.isArray(savedFiles)?savedFiles:[], fileResults=files, savedBookmarks=Array.isArray(bookmarks)?bookmarks:[], history=Array.isArray(visitHistory)?visitHistory:[];
  let theme=prefs.theme||"light", wallpaper=prefs.wallpaper||"hummingbird", selectedWallpaper=wallpaper, reduceMotion=Boolean(prefs.reduceMotion);
  let userName=typeof prefs.userName==="string"?prefs.userName.trim().slice(0,40):"";
  let lockOnOpen=prefs.lockOnOpen===true;
  let lockVisible=false,lockReason="signin";
  let iconPositions=prefs.desktopIcons&&typeof prefs.desktopIcons==="object"?prefs.desktopIcons:null;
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
        <button class="os-launch-user" id="os-user-button" type="button" title="Sign in"><span class="os-user-avatar" id="os-user-avatar">H</span><span id="os-user-name">HummingOS user</span><small class="os-user-action" id="os-user-action">Sign in</small></button>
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
    <section class="os-context-menu" id="os-context" hidden><button data-action="arrange-top">Arrange icons to top</button><button data-action="arrange-left">Arrange icons to left</button><button data-action="arrange-right">Arrange icons to right</button><div class="os-context-divider"></div><button data-action="settings">Change wallpaper</button><button data-action="refresh">Refresh desktop</button></section></div>
    <section class="os-lock" id="os-lock" aria-label="Sign in" hidden>
      <div class="os-lock-brand"><img src="./assets/humminglogo.png" alt=""><span>HummingOS</span></div>
      <div class="os-lock-clock"><strong data-clock>${timeText()}</strong><span data-date>${dateText()}</span></div>
      <div class="os-lock-panel">
        <div id="os-lock-signin">
          <div class="os-lock-avatar" id="os-lock-avatar" aria-hidden="true">H</div>
          <h1 id="os-lock-title">Sign in to HummingOS</h1>
          <p class="os-lock-subtitle" id="os-lock-subtitle">Sign in with a local profile. Signing in is optional.</p>
          <form class="os-lock-form" id="os-lock-form" autocomplete="off">
            <label class="os-lock-field"><span>User name</span><input id="os-lock-name" type="text" maxlength="40" placeholder="HummingOS user" autocomplete="off" spellcheck="false"></label>
            <label class="os-lock-field"><span>Password <small>optional</small></span><input id="os-lock-password" type="password" maxlength="80" autocomplete="off"></label>
            <p class="os-lock-error" id="os-lock-error" role="alert" hidden></p>
            <p class="os-lock-note">This profile stays in this browser. HummingOS does not check the password.</p>
            <div class="os-lock-actions"><button type="button" class="os-lock-skip" data-lock-action="skip">Skip</button><button type="submit" class="os-lock-submit">Sign in</button></div>
          </form>
        </div>
        <div class="os-lock-ask" id="os-lock-ask" hidden>
          <div class="os-lock-avatar" id="os-lock-ask-avatar" aria-hidden="true">H</div>
          <h2>Add a login screen when HummingOS opens?</h2>
          <p>Show this sign-in screen each time you open the HummingOS website. You can change this later in Settings.</p>
          <div class="os-lock-actions"><button type="button" class="os-lock-skip" data-lock-action="no-login">Not now</button><button type="button" class="os-lock-submit" data-lock-action="use-login">Use login screen</button></div>
        </div>
      </div>
    </section>
    <nav class="os-taskbar" aria-label="Home taskbar"><button class="os-start-button" data-action="launcher" aria-label="Applications"><img src="./assets/humming.png" alt=""></button><span class="os-task-separator"></span><div class="os-pinned-apps">${["browser","files","console","settings"].map(id=>{const item=appFor(id);return `<button data-open-app="${id}" title="${item[2]}" aria-label="${item[2]}"><span class="os-pinned-icon" data-app-icon="${id}">${appIconMarkup(item)}</span></button>`;}).join("")}</div><span class="os-task-separator"></span><div class="os-running-apps" id="os-running-apps"></div><div class="os-tray"><button data-action="quick" title="Quick settings">⌃</button><button class="os-tray-clock" data-action="quick"><strong data-clock>${timeText()}</strong><small data-date>${dateText()}</small></button></div></nav>
    <div class="os-toast" id="os-toast" role="status"></div>`;
  document.querySelector("#app").replaceChildren(root);
  document.documentElement.classList.add("os-desktop-active");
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
  function savePrefs(){persistState("prefs",{theme,wallpaper,reduceMotion,browserOpenMode,browserAutoOpenMode,taskbarAutoHide,taskbarTransparency,userName,lockOnOpen,...(iconPositions?{desktopIcons:iconPositions}:{})});}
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
  async function refreshDiscoveredApps(){
    try{
      await loadDiscoveredApps();
      const launcher=$("#os-launcher");
      if(launcher&&!launcher.hidden)renderLauncher($("#os-launch-search").value);
    }catch(error){console.warn("[HummingOS] App discovery failed",error);}
  }
  function updateUserUi(){
    const label=userName||"HummingOS user";
    const nameEl=$("#os-user-name"),avatarEl=$("#os-user-avatar"),actionEl=$("#os-user-action"),button=$("#os-user-button");
    if(nameEl)nameEl.textContent=label;
    if(avatarEl)avatarEl.textContent=(userName||"H").charAt(0).toUpperCase()||"H";
    if(actionEl)actionEl.textContent=userName?"Switch":"Sign in";
    if(button)button.title=userName?"Signed in as "+userName+". Click to open the sign-in screen.":"Open the sign-in screen to sign in.";
  }
  function accountSectionMarkup(){
    const name=userName||"HummingOS user",avatar=(userName||"H").charAt(0).toUpperCase()||"H";
    return `<section class="settings-account"><h2>Account</h2><div class="settings-account-row"><span class="settings-account-avatar" aria-hidden="true">${esc(avatar)}</span><div class="settings-account-info"><b>${esc(name)}</b><small>${userName?"Signed in on this browser":"Not signed in"}</small></div><button type="button" class="settings-signin" data-action="signin">${userName?"Switch account":"Sign in"}</button></div><label class="setting-check"><span><b>Login screen when HummingOS opens</b><small>Show the sign-in screen each time you open the HummingOS website.</small></span><input id="lock-on-open" type="checkbox" ${lockOnOpen?"checked":""}></label><p>Signing in is optional. This account stays in this browser. HummingOS does not check the password.</p></section>`;
  }
  function updateLockUi(reason){
    const signinEl=$("#os-lock-signin"),askEl=$("#os-lock-ask"),titleEl=$("#os-lock-title"),nameInput=$("#os-lock-name"),avatarEl=$("#os-lock-avatar"),subtitleEl=$("#os-lock-subtitle"),errorEl=$("#os-lock-error"),passwordInput=$("#os-lock-password");
    if(signinEl)signinEl.hidden=false;if(askEl)askEl.hidden=true;
    if(titleEl)titleEl.textContent=reason==="startup"&&userName?"Welcome back, "+userName:"Sign in to HummingOS";
    if(subtitleEl)subtitleEl.textContent=reason==="startup"?"Sign in to open the desktop. You can also choose Skip.":"Sign in with a local profile. Signing in is optional.";
    if(nameInput)nameInput.value=userName||"";
    if(avatarEl)avatarEl.textContent=(userName||"H").charAt(0).toUpperCase()||"H";
    if(errorEl){errorEl.hidden=true;errorEl.textContent="";}
    if(passwordInput)passwordInput.value="";
  }
  function focusLockInput(){
    requestAnimationFrame(()=>{
      if(!lockVisible||!root.isConnected)return;
      const input=$("#os-lock-name");if(!input)return;
      input.focus({preventScroll:true});if(input.value)input.select();
    });
  }
  function lockDesktop(reason="signin"){
    const lock=$("#os-lock");if(!lock||!lock.hidden)return;
    closePanels();lockVisible=true;lockReason=reason;
    updateLockUi(reason);lock.hidden=false;
    const workspace=$("#os-workspace"),taskbar=$(".os-taskbar");
    if(workspace)workspace.inert=true;if(taskbar)taskbar.inert=true;
    focusLockInput();
  }
  function unlockDesktop(){
    lockVisible=false;
    const lock=$("#os-lock");if(lock)lock.hidden=true;
    const workspace=$("#os-workspace"),taskbar=$(".os-taskbar");
    if(workspace)workspace.inert=false;if(taskbar)taskbar.inert=false;
    const signinEl=$("#os-lock-signin"),askEl=$("#os-lock-ask");if(signinEl)signinEl.hidden=false;if(askEl)askEl.hidden=true;
    const errorEl=$("#os-lock-error");if(errorEl){errorEl.hidden=true;errorEl.textContent="";}
    const passwordInput=$("#os-lock-password");if(passwordInput)passwordInput.value="";
  }
  function showLockAsk(){
    const signinEl=$("#os-lock-signin"),askEl=$("#os-lock-ask");
    if(signinEl)signinEl.hidden=true;
    if(askEl)askEl.hidden=false;
    const avatarEl=$("#os-lock-ask-avatar");if(avatarEl)avatarEl.textContent=(userName||"H").charAt(0).toUpperCase()||"H";
    requestAnimationFrame(()=>{if(lockVisible){const button=$('[data-lock-action="no-login"]');if(button)button.focus({preventScroll:true});}});
  }
  function finishSignInPrompt(useLoginScreen){
    lockOnOpen=Boolean(useLoginScreen);savePrefs();
    unlockDesktop();refreshSettings();
    showToast(lockOnOpen?"Login screen will show when HummingOS opens":"Login screen off when HummingOS opens");
  }
  function submitLogin(){
    const nameInput=$("#os-lock-name"),errorEl=$("#os-lock-error");
    const name=nameInput.value.replace(/\s+/g," ").trim().slice(0,40);
    if(!name){if(errorEl){errorEl.textContent="Enter a user name, or choose Skip.";errorEl.hidden=false;}nameInput.focus({preventScroll:true});return;}
    userName=name;savePrefs();updateUserUi();
    if(lockReason==="startup"){unlockDesktop();refreshSettings();showToast("Signed in as "+userName);return;}
    showLockAsk();
  }
  function skipLogin(){unlockDesktop();}
  function toggleLauncher(force){
    if(lockVisible)return;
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
  function toggleQuick(force){if(lockVisible)return;quickVisible=typeof force==="boolean"?force:!quickVisible;launcherVisible=contextVisible=false;$("#os-quick").hidden=!quickVisible;$("#os-launcher").hidden=$("#os-context").hidden=true;}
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
  const boundFocusSurfaces=new WeakSet(),boundFocusWindows=new WeakSet();
  function bindFocusSurface(win,frameEl){
    let doc=null,cw=null;
    try{doc=frameEl.contentDocument;cw=frameEl.contentWindow;}catch{return;}
    if(!doc||!cw)return;
    if(!frameEl.dataset.osSurfaceLoad){frameEl.dataset.osSurfaceLoad="1";frameEl.addEventListener("load",()=>bindFocusSurface(win,frameEl));}
    const raise=()=>{
      if(windows.get(win.appId)!==win)return;
      if(focusedId!==win.id||win.minimized)focusWindow(win);
      if(launcherVisible||quickVisible||contextVisible)closePanels();
    };
    if(!boundFocusWindows.has(cw)){
      boundFocusWindows.add(cw);
      try{
        cw.addEventListener("keydown",event=>{if(windows.get(win.appId)!==win)return;if(focusedId!==win.id&&!win.minimized)focusWindow(win);shortcuts(event);},true);
        cw.addEventListener("keyup",homeKeyRelease,true);
        cw.addEventListener("focus",raise);
      }catch{}
    }
    if(boundFocusSurfaces.has(doc))return;
    boundFocusSurfaces.add(doc);
    try{
      doc.addEventListener("pointerdown",raise,true);
      doc.addEventListener("focusin",raise,true);
    }catch{}
    const hook=child=>{
      if(!child||child.dataset.osFocusBound)return;
      child.dataset.osFocusBound="1";
      child.addEventListener("load",()=>bindFocusSurface(win,child));
      try{if(child.contentDocument&&child.contentDocument.URL!=="about:blank")bindFocusSurface(win,child);}catch{}
    };
    try{
      doc.querySelectorAll("iframe,frame").forEach(hook);
      new MutationObserver(records=>{
        for(const record of records)for(const node of record.addedNodes){
          if(!node||node.nodeType!==1)continue;
          if(node.tagName==="IFRAME"||node.tagName==="FRAME")hook(node);
          else if(node.querySelectorAll)node.querySelectorAll("iframe,frame").forEach(hook);
        }
      }).observe(doc,{childList:true,subtree:true});
    }catch{}
  }
  function attachWindow(win){
    const bar=$(".os-window-titlebar",win.element);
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
    $$("iframe",win.element).forEach(frame=>bindFocusSurface(win,frame));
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
    const sizes={browser:[1320,780],files:[790,545],calculator:[340,475],console:[1040,720],settings:[770,580],about:[550,420],appwriter:[1100,720]};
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
    if(win.appId==="appwriter")return appSourceMarkup("appwriter")||'<div class="aw-fallback">App Writer could not load its files.</div>';
    const customApp=CUSTOM_APP_MAP.get(win.appId);
    if(customApp)return '<iframe class="hummingos-custom-app-frame" title="'+esc(customApp.name||"Custom app")+'" allow="fullscreen; autoplay; clipboard-read; clipboard-write" style="display:block;width:100%;height:100%;border:0;background:#fff"></iframe>';
    const discoveredFolder=DYNAMIC_APP_FOLDERS.get(win.appId);
    if(discoveredFolder){
      return '<iframe class="hummingos-discovered-app-frame" title="'+esc(appFor(win.appId)[2])+'" src="./assets/apps/'+encodeURIComponent(discoveredFolder)+'/index.html" allow="fullscreen; autoplay; clipboard-read; clipboard-write" style="display:block;width:100%;height:100%;border:0;background:#fff"></iframe>';
    }
    return aboutMarkup();
  }
  function browserMarkup(win){
    return '<iframe class="hummingweb-app-frame" title="HummingWeb Browser" src="./assets/apps/HummingWeb/index.html?v=hummingweb-fixes-20261221-38" loading="eager" allow="fullscreen; autoplay; clipboard-read; clipboard-write"></iframe>';
  }
  function sendProxyShortcut(win,event){
    const commands=win?.browserCommands;
    if(!commands)return false;
    const key=String(event.key||"").toLowerCase(),modified=event.ctrlKey||event.metaKey;
    if(modified&&(key==="t"||key==="n")){if(key==="t"&&event.shiftKey)commands.reopenTab();else commands.newTab();return true;}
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
    const frame=$(".hummingweb-app-frame",win.element);
    const call=(name,...args)=>{
      try{
        const target=frame?.contentWindow;
        if(target&&typeof target[name]==="function"){target[name](...args);return true;}
      }catch{}
      try{frame?.contentWindow?.postMessage({type:"hummingos-browser-command",action:name,detail:args[0]},location.origin);}catch{}
      return false;
    };
    win.browserCommands={
      newTab:()=>{if(!call("HummingWebOpenTab",""))openBrowserNewTab(false);},
      reopenTab:()=>{if(!call("HummingWebReopenClosedTab"))openBrowserNewTab(true);},
      closeTab:()=>call("HummingWebCloseActiveTab"),
      focusAddress:()=>call("HummingWebFocusAddress"),
      bookmark:()=>call("HummingWebBookmark"),
      history:()=>call("HummingWebHistory"),
      back:()=>call("HummingWebGoBack"),
      forward:()=>call("HummingWebGoForward"),
      reload:()=>call("HummingWebReload"),
      cycle:delta=>call("HummingWebCycleTab",delta)
    };
    win.browserDispose=()=>{
      try{if(frame)frame.src="about:blank";}catch{}
    };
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
      const themes=[["light","Light"],["night","Dark"],["graphite","Graphite"],["forest","Forest"]];
      const themeHtml=themes.map(item=>'<button data-theme-choice="'+item[0]+'" class="'+(theme===item[0]?"selected":"")+'"><i class="swatch '+item[0]+'"></i>'+item[1]+'</button>').join("");
      const walls=WALLPAPERS.map(item=>'<button data-wall-choice="'+item[0]+'" class="'+(wallpaperInfo(selectedWallpaper)[0]===item[0]?"selected":"")+'"><img class="wall-swatch" src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" data-wallpaper-preview="'+item[0]+'" data-wallpaper-source="./assets/wallpapers/'+item[2]+'" alt="" loading="lazy" decoding="async" fetchpriority="low"><b>'+item[1]+'</b></button>').join("");
      const selected=selectedWallpaper===wallpaper;
      return source.replace("{{THEMES}}",themeHtml).replace("{{WALLPAPERS}}",walls).replace("{{WALLPAPER_STATUS}}",selected?"Current background":"Background selected — not applied yet").replace("{{WALLPAPER_DISABLED}}",selected?"disabled":"").replace("{{TASKBAR_AUTOHIDE}}",taskbarAutoHide?"checked":"").replaceAll("{{TASKBAR_TRANSPARENCY}}",String(taskbarTransparency)).replace("{{MODE_NORMAL}}",browserOpenMode==="normal"?"selected":"").replace("{{MODE_BLANK}}",browserOpenMode==="about:blank"?"selected":"").replace("{{MODE_BLOB}}",browserOpenMode==="blob"?"selected":"").replace("{{BROWSER_AUTO_OPEN}}",browserAutoOpenMode?"checked":"").replace("{{REDUCE_MOTION}}",reduceMotion?"checked":"").replace("{{ACCOUNT_SECTION}}",accountSectionMarkup());
    }
    const themes=[["light","Light"],["night","Dark"],["graphite","Graphite"],["forest","Forest"]];
    return `<div class="settings-app"><aside class="settings-sidebar"><b>Settings</b><span class="active">▧　Appearance</span><span>▦　Desktop</span><span>ⓘ　About</span></aside><div class="settings-page">
      ${accountSectionMarkup()}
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
    const customApp=CUSTOM_APP_MAP.get(win.appId);
    if(customApp){const frame=$(".hummingos-custom-app-frame",win.element);if(frame)frame.srcdoc=buildCustomAppHtml(customApp);}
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
  window.HummingOSDesktop = {
    listApps(){
      syncCustomApps();
      return APPS.filter(item=>item[0]!=="computer").map(item=>({
        id:item[0],mark:item[1],name:item[2],desc:item[3],icon:item[4]||"",
        folder:item[0]==="browser"?"HummingWeb":appFolderFor(item[0]),
        custom:CUSTOM_APP_MAP.has(item[0]),discovered:DYNAMIC_APP_FOLDERS.has(item[0])
      }));
    },
    getCustomApps(){return readCustomApps();},
    saveCustomApps(list){
      const ok=writeCustomApps(Array.isArray(list)?list:[]);
      syncCustomApps();
      for(const app of CUSTOM_APP_MAP.values())refreshAppIcons(app.id);
      if(!$("#os-launcher").hidden)renderLauncher($("#os-launch-search").value);
      drawTaskbar();
      return ok;
    },
    refreshCustomApps(){
      syncCustomApps();
      for(const app of CUSTOM_APP_MAP.values())refreshAppIcons(app.id);
      if(!$("#os-launcher").hidden)renderLauncher($("#os-launch-search").value);
      drawTaskbar();
    },
    openApp
  };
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
    const lockOnOpenInput=$("#lock-on-open",win.element);
    if(lockOnOpenInput)lockOnOpenInput.onchange=guardAppHandler(win,event=>{
      lockOnOpen=event.target.checked;savePrefs();
      showToast(lockOnOpen?"Login screen will show when HummingOS opens":"Login screen off when HummingOS opens");
    });
    prepareWallpaperPreviews(win);
  }
  function refreshSettings(){const win=windows.get("settings");if(!win)return;const body=$(".os-window-body",win.element);const previous=$(".settings-page",body);const scrollTop=previous?previous.scrollTop:0,scrollLeft=previous?previous.scrollLeft:0;body.innerHTML=settingsMarkup();wireSettings(win);const page=$(".settings-page",body);if(page){page.scrollTop=scrollTop;page.scrollLeft=scrollLeft;}}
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
  function action(name){if(name==="launcher")toggleLauncher();else if(name==="close-panels")closePanels();else if(name==="quick")toggleQuick();else if(name==="signin")lockDesktop("signin");else if(name==="startup"){lockVisible=false;document.documentElement.classList.remove("os-desktop-active");onExit();}else if(name.startsWith("arrange-"))arrangeIcons(name.slice(8));else if(["browser","files","settings"].includes(name))openApp(name);else if(name==="theme")setTheme(theme==="light"?"night":"light");else if(name==="refresh"){closePanels();showToast("Desktop refreshed");void refreshDiscoveredApps();}}
  function iconElements(){return $$(".os-desktop-icon");}
  function workspaceArea(){const el=$("#os-workspace");return {width:el.clientWidth,height:el.clientHeight};}
  function clampIconPosition(x,y,w,h){const {width:W,height:H}=workspaceArea(),margin=4;return {x:Math.round(Math.max(margin,Math.min(Math.max(margin,W-w-margin),x))),y:Math.round(Math.max(margin,Math.min(Math.max(margin,H-h-margin),y)))};}
  function placeIcon(el,x,y){el.style.left=x+"px";el.style.top=y+"px";}
  function readIconPositions(){const positions={};iconElements().forEach(el=>{positions[el.dataset.desktopApp]={x:Math.round(parseFloat(el.style.left)||0),y:Math.round(parseFloat(el.style.top)||0)};});return positions;}
  function arrangeIcons(mode="left"){
    const els=iconElements();if(!els.length)return;
    const {width:W,height:H}=workspaceArea();
    const w=els[0].offsetWidth||82,h=els[0].offsetHeight||88,margin=18,gap=12;
    const columns=Math.max(1,Math.floor((W-margin*2+gap)/(w+gap)));
    const rows=Math.max(1,Math.floor((H-margin*2+gap)/(h+gap)));
    els.forEach((el,index)=>{
      let x=margin,y=margin;
      if(mode==="right"){x=W-margin-w-Math.floor(index/rows)*(w+gap);y=margin+(index%rows)*(h+gap);}
      else if(mode==="left"){x=margin+Math.floor(index/rows)*(w+gap);y=margin+(index%rows)*(h+gap);}
      else {x=margin+(index%columns)*(w+gap);y=margin+Math.floor(index/columns)*(h+gap);}
      const p=clampIconPosition(x,y,w,h);placeIcon(el,p.x,p.y);
    });
    iconPositions=readIconPositions();savePrefs();
  }
  function restoreIcons(){
    const els=iconElements();if(!els.length)return;
    const w=els[0].offsetWidth||82,h=els[0].offsetHeight||88;
    const saved=iconPositions;
    const valid=saved&&els.every(el=>saved[el.dataset.desktopApp]&&Number.isFinite(Number(saved[el.dataset.desktopApp].x))&&Number.isFinite(Number(saved[el.dataset.desktopApp].y)));
    if(!valid){arrangeIcons("left");return;}
    els.forEach(el=>{const item=saved[el.dataset.desktopApp];const p=clampIconPosition(Number(item.x),Number(item.y),w,h);placeIcon(el,p.x,p.y);});
    iconPositions=readIconPositions();
  }
  function clampAllIcons(){
    const els=iconElements();if(!els.length)return;
    const w=els[0].offsetWidth||82,h=els[0].offsetHeight||88;let changed=false;
    els.forEach(el=>{const x=parseFloat(el.style.left),y=parseFloat(el.style.top);const p=clampIconPosition(Number.isFinite(x)?x:18,Number.isFinite(y)?y:18,w,h);if(p.x!==x||p.y!==y)changed=true;placeIcon(el,p.x,p.y);});
    if(changed){iconPositions=readIconPositions();savePrefs();}
  }
  function setupDesktopIcons(){
    iconElements().forEach(el=>{
      let dragged=false,suppressDblclick=false,start=null;
      el.draggable=false;
      el.querySelectorAll("img").forEach(image=>{image.draggable=false;});
      el.addEventListener("dragstart",event=>event.preventDefault());
      el.addEventListener("pointerdown",event=>{
        if(event.button!==0)return;
        dragged=false;
        start={pointerX:event.clientX,pointerY:event.clientY,left:parseFloat(el.style.left)||0,top:parseFloat(el.style.top)||0,w:el.offsetWidth||82,h:el.offsetHeight||88,pointerId:event.pointerId};
        try{el.setPointerCapture(event.pointerId);}catch{}
      });
      el.addEventListener("pointermove",event=>{
        if(!start||event.pointerId!==start.pointerId)return;
        const dx=event.clientX-start.pointerX,dy=event.clientY-start.pointerY;
        if(!dragged&&Math.hypot(dx,dy)<5)return;
        if(!dragged){dragged=true;suppressDblclick=true;el.classList.add("dragging");}
        event.preventDefault();
        const p=clampIconPosition(start.left+dx,start.top+dy,start.w,start.h);
        placeIcon(el,p.x,p.y);
      });
      const finish=event=>{
        if(!start||event.pointerId!==start.pointerId)return;
        start=null;
        try{el.releasePointerCapture(event.pointerId);}catch{}
        if(dragged){el.classList.remove("dragging");iconPositions=readIconPositions();savePrefs();setTimeout(()=>{suppressDblclick=false;},500);}
      };
      el.addEventListener("pointerup",finish);
      el.addEventListener("pointercancel",finish);
      el.addEventListener("dblclick",()=>{if(dragged||suppressDblclick){suppressDblclick=false;return;}openApp(el.dataset.desktopApp);});
    });
    restoreIcons();
    window.addEventListener("resize",()=>{if(root.isConnected)clampAllIcons();});
  }
  root.addEventListener("pointerdown",event=>{
    if(launcherVisible&&!event.target.closest("#os-launcher")&&!event.target.closest('[data-action="launcher"]')){launcherVisible=false;$("#os-launcher").hidden=true;}
    if(quickVisible&&!event.target.closest("#os-quick")&&!event.target.closest('[data-action="quick"]')){quickVisible=false;$("#os-quick").hidden=true;}
    if(contextVisible&&!event.target.closest("#os-context")){contextVisible=false;$("#os-context").hidden=true;}
  },true);
  root.addEventListener("click",event=>{
    const lockButton=event.target.closest("[data-lock-action]");
    if(lockButton){event.preventDefault();const lockAction=lockButton.dataset.lockAction;if(lockAction==="skip")skipLogin();else if(lockAction==="no-login")finishSignInPrompt(false);else if(lockAction==="use-login")finishSignInPrompt(true);return;}
    if(event.target.closest("#os-user-button")){lockDesktop("signin");return;}
    if(contextVisible&&!event.target.closest(".os-context-menu"))closePanels();
    else if(quickVisible&&!event.target.closest(".os-quick-panel")&&!event.target.closest("[data-action=\"quick\"]"))closePanels();
    const actionButton=event.target.closest("[data-action]");
    if(actionButton){const owner=actionButton.closest(".os-window"),ownerWin=owner&&[...windows.values()].find(item=>item.id===owner.dataset.window);if(ownerWin)runAppSafely(ownerWin,()=>action(actionButton.dataset.action));else action(actionButton.dataset.action);if(actionButton.closest(".os-context-menu"))closePanels();return;}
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
  $("#os-lock-form").addEventListener("submit",event=>{event.preventDefault();submitLogin();});
  $$("#os-launch-categories [data-launch-category]").forEach(button=>button.addEventListener("click",event=>{
    event.preventDefault();event.stopPropagation();launcherCategory=button.dataset.launchCategory;
    $("#os-launch-search").value="";renderLauncher("");
    requestAnimationFrame(()=>$("#os-launch-search").focus({preventScroll:true}));
  }));
  $("#os-workspace").addEventListener("contextmenu",event=>{
    if(event.target.closest(".os-context-menu")){event.preventDefault();return;}
    closePanels();
    if(event.target.closest(".os-window")||event.target.closest(".os-desktop-icon"))return;
    event.preventDefault();contextVisible=true;const menu=$("#os-context");menu.hidden=false;
    const area=$("#os-workspace").getBoundingClientRect(),menuWidth=menu.offsetWidth||200,menuHeight=menu.offsetHeight||190;
    menu.style.left=`${Math.round(Math.max(6,Math.min(event.clientX-area.left,area.width-menuWidth-6)))}px`;
    menu.style.top=`${Math.round(Math.max(6,Math.min(event.clientY-area.top,area.height-menuHeight-6)))}px`;
  });
  root.addEventListener("contextmenu",event=>{if(lockVisible||event.target.closest("#os-lock")){event.preventDefault();return;}if(!event.target.closest(".os-workspace")&&!event.target.closest(".os-context-menu"))closePanels();});
  setupDesktopIcons();
  updateUserUi();
  if(lockOnOpen)lockDesktop("startup");
  setTimeout(()=>{void refreshDiscoveredApps();},0);
  function updateClock(){const time=timeText(),date=dateText();$$("[data-clock]").forEach(element=>element.textContent=time);$$("[data-date]").forEach(element=>element.textContent=date);}
  const clock=setInterval(()=>{if(!root.isConnected){clearInterval(clock);return;}updateClock();},15000);
  let superKeyHandled=false;
  function isHomeKey(event){
    const key=String(event.key||"").toLowerCase();
    return ["meta","os","super","hyper"].includes(key)||["MetaLeft","MetaRight","OSLeft","OSRight","Super_L","Super_R","Hyper_L","Hyper_R"].includes(event.code);
  }
  function browserFrameFor(win){try{return win?.element?.querySelector(".hummingweb-app-frame")||null;}catch{return null;}}
  function openBrowserNewTab(reopen=false){
    const trigger=targetWin=>{
      const frame=browserFrameFor(targetWin);if(!frame)return false;
      try{
        const cw=frame.contentWindow;
        if(reopen){if(typeof cw?.HummingWebReopenClosedTab==="function"){cw.HummingWebReopenClosedTab();return true;}}
        else if(typeof cw?.HummingWebOpenTab==="function"){cw.HummingWebOpenTab("");return true;}
      }catch{}
      return false;
    };
    const win=windows.get("browser");
    if(win){
      focusWindow(win);
      if(trigger(win))return true;
      const frame=browserFrameFor(win);
      if(frame)frame.addEventListener("load",()=>{trigger(win);},{once:true});
      return false;
    }
    void openApp("browser").then(()=>{
      const opened=windows.get("browser");if(!opened)return;
      focusWindow(opened);
      if(trigger(opened))return;
      const frame=browserFrameFor(opened);
      if(frame)frame.addEventListener("load",()=>{trigger(opened);},{once:true});
    });
    return true;
  }
  function openTerminalApp(){
    const modeName=String(mode||"").toLowerCase();
    if(modeName!=="javascript"&&modeName!=="js"){
      const x86=APPS.find(item=>/x86/i.test(String(item[0]))&&/terminal|console/i.test(String(item[0])+" "+String(item[2])))||APPS.find(item=>/x86/i.test(String(item[0])));
      if(x86){void openApp(x86[0]);return;}
    }
    void openApp("console");
  }
  function shortcuts(event){
    if(!root.isConnected){document.removeEventListener("keydown",shortcuts,true);document.removeEventListener("keyup",homeKeyRelease,true);return;}
    if(lockVisible){
      if(isHomeKey(event)){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();if(!event.repeat)superKeyHandled=true;}
      return;
    }
    if(isHomeKey(event)){event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();if(!event.repeat){superKeyHandled=true;toggleLauncher();}return;}
    if(event.key==="Escape"){closePanels();return;}
    const win=[...windows.values()].find(item=>item.id===focusedId&&!item.minimized);
    const modified=event.ctrlKey||event.metaKey,key=String(event.key||"").toLowerCase();
    const letterT=key==="t"||event.code==="KeyT";
    if(event.ctrlKey&&event.altKey&&letterT&&!event.metaKey){
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      openTerminalApp();
      return;
    }
    if(modified&&letterT&&!event.altKey){
      event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
      openBrowserNewTab(event.shiftKey);
      return;
    }
    const reserved=new Set(["n","w","l","r","tab","d","h"]);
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
    if(lockVisible){superKeyHandled=false;return;}
    if(!superKeyHandled)toggleLauncher();
    superKeyHandled=false;
  }
  document.addEventListener("keydown",shortcuts,true);
  document.addEventListener("keyup",homeKeyRelease,true);
}
