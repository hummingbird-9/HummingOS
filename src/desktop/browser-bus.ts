export interface BrowserCommands {
  newTab(): boolean;
  reopenTab(): boolean;
  closeTab(): boolean;
  focusAddress(): boolean;
  bookmark(): boolean;
  history(): boolean;
  back(): boolean;
  forward(): boolean;
  reload(): boolean;
  cycle(delta: number): boolean;
}

const registry = new Map<string, BrowserCommands>();

export function registerBrowser(winId: string, commands: BrowserCommands): void {
  registry.set(winId, commands);
}

export function unregisterBrowser(winId: string): void {
  registry.delete(winId);
}

export function browserCommandsFor(winId: string | null | undefined): BrowserCommands | undefined {
  return winId ? registry.get(winId) : undefined;
}
