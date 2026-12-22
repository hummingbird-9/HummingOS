export interface IconPoint {
  x: number;
  y: number;
}

export const ICON_WIDTH = 72;
export const ICON_HEIGHT = 78;
export const ICON_MARGIN = 16;
export const ICON_GAP = 10;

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
  const positions: Record<string, IconPoint> = {};
  const occupied: IconPoint[] = [];
  const missing: string[] = [];
  for (const id of ids) {
    const point = saved?.[id];
    if (point && Number.isFinite(Number(point.x)) && Number.isFinite(Number(point.y))) {
      const clamped = clampIconPosition(Number(point.x), Number(point.y));
      positions[id] = clamped;
      occupied.push(clamped);
    } else {
      missing.push(id);
    }
  }
  if (!Object.keys(positions).length) return arrangePositions(ids, 'left');
  if (!missing.length) return positions;
  const area = workspaceSize();
  const stepX = ICON_WIDTH + ICON_GAP;
  const stepY = ICON_HEIGHT + ICON_GAP;
  const cols = Math.max(1, Math.floor((area.width - ICON_MARGIN * 2 + ICON_GAP) / stepX));
  const rows = Math.max(1, Math.floor((area.height - ICON_MARGIN * 2 + ICON_GAP) / stepY));
  const overlaps = (x: number, y: number) => occupied.some(point => Math.abs(point.x - x) < ICON_WIDTH * 0.7 && Math.abs(point.y - y) < ICON_HEIGHT * 0.7);
  for (const id of missing) {
    let placed: IconPoint | null = null;
    for (let pass = 0; pass < 3 && !placed; pass++) {
      for (let index = 0; index < cols * rows; index++) {
        let col = 0;
        let row = 0;
        if (pass === 0) {
          col = Math.floor(index / rows);
          row = index % rows;
        } else if (pass === 1) {
          row = Math.floor(index / cols);
          col = index % cols;
        } else {
          col = (Math.floor(index / rows) + 1) % cols;
          row = index % rows;
        }
        const x = ICON_MARGIN + col * stepX;
        const y = ICON_MARGIN + row * stepY;
        if (x + ICON_WIDTH > area.width || y + ICON_HEIGHT > area.height) continue;
        if (!overlaps(x, y)) { placed = { x, y }; break; }
      }
    }
    const point = placed || clampIconPosition(ICON_MARGIN + cols * stepX, ICON_MARGIN);
    const clamped = clampIconPosition(point.x, point.y);
    positions[id] = clamped;
    occupied.push(clamped);
  }
  return positions;
}
