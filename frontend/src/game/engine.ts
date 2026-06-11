import { Arrow, Direction, LevelDef, Position } from './types';

export const DIRECTION_ROTATIONS: Record<Direction, number> = {
  right: 0,
  down: 90,
  left: 180,
  up: -90,
};

/**
 * Cells (row, col) an arrow currently occupies. Walks each axis-aligned
 * segment between consecutive waypoints and adds every cell traversed
 * (inclusive). Duplicates suppressed.
 */
export function cellsOf(a: Arrow): Position[] {
  const out: Position[] = [];
  const seen = new Set<string>();
  const add = (r: number, c: number) => {
    const k = r + ',' + c;
    if (!seen.has(k)) {
      seen.add(k);
      out.push({ row: r, col: c });
    }
  };
  if (a.path.length === 1) {
    add(a.path[0].row, a.path[0].col);
    return out;
  }
  for (let i = 0; i < a.path.length - 1; i++) {
    const p1 = a.path[i];
    const p2 = a.path[i + 1];
    if (p1.row === p2.row) {
      const lo = Math.min(p1.col, p2.col);
      const hi = Math.max(p1.col, p2.col);
      for (let c = lo; c <= hi; c++) add(p1.row, c);
    } else if (p1.col === p2.col) {
      const lo = Math.min(p1.row, p2.row);
      const hi = Math.max(p1.row, p2.row);
      for (let r = lo; r <= hi; r++) add(r, p1.col);
    }
    // Diagonals are invalid; silently ignored.
  }
  return out;
}

export function occupancyGrid(level: LevelDef, active: Arrow[]): (string | null)[][] {
  const g: (string | null)[][] = Array.from({ length: level.size }, () =>
    Array(level.size).fill(null)
  );
  for (const a of active) {
    for (const p of cellsOf(a)) {
      if (p.row >= 0 && p.row < level.size && p.col >= 0 && p.col < level.size) {
        g[p.row][p.col] = a.id;
      }
    }
  }
  return g;
}

const DIR_OFFSETS: Record<Direction, [number, number]> = {
  up: [-1, 0],
  down: [1, 0],
  left: [0, -1],
  right: [0, 1],
};

/**
 * Blocked? Walks from the HEAD waypoint in `direction` to the grid edge; any
 * cell occupied by another arrow blocks. The head's own cell does not count
 * (it's the arrow itself).
 */
export function isBlocked(level: LevelDef, active: Arrow[], a: Arrow): boolean {
  const g = occupancyGrid(level, active);
  const head = a.path[a.path.length - 1];
  const [dr, dc] = DIR_OFFSETS[a.direction];
  let r = head.row + dr;
  let c = head.col + dc;
  const N = level.size;
  while (r >= 0 && r < N && c >= 0 && c < N) {
    if (g[r][c] && g[r][c] !== a.id) return true;
    r += dr;
    c += dc;
  }
  return false;
}

export function slideArrow(active: Arrow[], arrowId: string): Arrow[] {
  return active.filter((a) => a.id !== arrowId);
}

export function checkWin(active: Arrow[]): boolean {
  return active.length === 0;
}

export function arrowAt(active: Arrow[], pos: Position): Arrow | null {
  for (const a of active) {
    if (cellsOf(a).some((p) => p.row === pos.row && p.col === pos.col)) return a;
  }
  return null;
}
