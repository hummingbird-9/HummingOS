export interface IconPoint {
  x: number;
  y: number;
}

export const ICON_WIDTH = 82;
export const ICON_HEIGHT = 88;
export const ICON_MARGIN = 18;
export const ICON_GAP = 12;

export function workspaceSize(): { width: number; height: number } {
  const element = document.querySelector('#os-workspace');
  if (element) return { width: element.clientWidth, height: element.clientHeight };
  return { width: window.innerWidth, height: Math.max(200, window.innerHeight - 44) };
}

export function clampIconPosition(x: number, y: number, width = ICON_WIDTH, height = ICON_HEIGHT): IconPoint {
  const area = workspaceSize();
  const margin = 4;
  const maxX = Math.max(margin, area.width - width - margin);
  const maxY = Math.max(margin, area.height - height - margin);
  return {
    x: Math.round(Math.max(margin, Math.min(maxX, x))),
    y: Math.round(Math.max(margin, Math.min(maxY, y)))
  };
}

export function arrangePositions(ids: string[], mode: 'top' | 'left' | 'right'): Record<string, IconPoint> {
  const area = workspaceSize();
  const width = ICON_WIDTH;
  const height = ICON_HEIGHT;
  const columns = Math.max(1, Math.floor((area.width - ICON_MARGIN * 2 + ICON_GAP) / (width + ICON_GAP)));
  const rows = Math.max(1, Math.floor((area.height - ICON_MARGIN * 2 + ICON_GAP) / (height + ICON_GAP)));
  const positions: Record<string, IconPoint> = {};
  ids.forEach((id, index) => {
    let x = ICON_MARGIN;
    let y = ICON_MARGIN;
    if (mode === 'right') {
      x = area.width - ICON_MARGIN - width - Math.floor(index / rows) * (width + ICON_GAP);
      y = ICON_MARGIN + (index % rows) * (height + ICON_GAP);
    } else if (mode === 'left') {
      x = ICON_MARGIN + Math.floor(index / rows) * (width + ICON_GAP);
      y = ICON_MARGIN + (index % rows) * (height + ICON_GAP);
    } else {
      x = ICON_MARGIN + (index % columns) * (width + ICON_GAP);
      y = ICON_MARGIN + Math.floor(index / columns) * (height + ICON_GAP);
    }
    positions[id] = clampIconPosition(x, y, width, height);
  });
  return positions;
}

export function resolveIconPositions(ids: string[], saved: Record<string, IconPoint> | null | undefined): Record<string, IconPoint> {
  const valid = saved && ids.every(id => saved[id] && Number.isFinite(Number(saved[id].x)) && Number.isFinite(Number(saved[id].y)));
  if (!valid) return arrangePositions(ids, 'left');
  const positions: Record<string, IconPoint> = {};
  for (const id of ids) positions[id] = clampIconPosition(Number(saved![id].x), Number(saved![id].y));
  return positions;
}
