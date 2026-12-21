export async function loadPlatformModule(name: string, version: string): Promise<any> {
  const url = new URL(`./assets/platform/${name}.js?v=${encodeURIComponent(version)}`, document.baseURI).href;
  return import(/* @vite-ignore */ url);
}
