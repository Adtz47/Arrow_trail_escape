import { Direction, Grid, Cell, Position, FireResult, LevelDef, ArrowDef } from './types';

export const DIRECTION_OFFSETS: Record<Direction, [number, number]> = {
  up: [-1, 0],
  down: [1, 0],
  left: [0, -1],
  right: [0, 1],
};

export const DIRECTION_ROTATIONS: Record<Direction, number> = {
  up: -90,
  right: 0,
  down: 90,
  left: 180,
};

export function buildGridFromLevel(level: LevelDef): Grid {
  const grid: Grid = Array.from({ length: level.size }, () =>
    Array.from({ length: level.size }, () => null as Cell)
  );
  for (const a of level.arrows) {
    grid[a.row][a.col] = {
      id: `${a.row}-${a.col}-${a.direction}`,
      direction: a.direction,
    };
  }
  return grid;
}

export function cloneGrid(grid: Grid): Grid {
  return grid.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

export function inBounds(grid: Grid, row: number, col: number): boolean {
  return row >= 0 && row < grid.length && col >= 0 && col < grid[0].length;
}

export function countArrows(grid: Grid): number {
  let count = 0;
  for (const row of grid) {
    for (const cell of row) {
      if (cell) count++;
    }
  }
  return count;
}

/**
 * Fire an arrow at (row, col). Returns the new grid and animation waves.
 * Each "wave" is the set of arrows that fire simultaneously (BFS by chain depth).
 */
export function fireArrow(grid: Grid, row: number, col: number): FireResult {
  const newGrid = cloneGrid(grid);
  const eliminated: Position[] = [];
  const chains: Position[][] = [];

  if (!newGrid[row]?.[col]) {
    return { newGrid, eliminated, chains };
  }

  let currentWave: Position[] = [{ row, col }];

  while (currentWave.length > 0) {
    const nextWave: Position[] = [];
    const waveSnapshot: Position[] = [];

    for (const { row: r, col: c } of currentWave) {
      const arrow = newGrid[r][c];
      if (!arrow) continue;
      waveSnapshot.push({ row: r, col: c });
      eliminated.push({ row: r, col: c });
      const [dr, dc] = DIRECTION_OFFSETS[arrow.direction];
      newGrid[r][c] = null;

      // Walk along the direction; trigger every arrow in line of sight
      let nr = r + dr;
      let nc = c + dc;
      while (inBounds(newGrid, nr, nc)) {
        if (newGrid[nr][nc]) {
          // Add to next wave (avoid duplicates)
          if (!nextWave.some((p) => p.row === nr && p.col === nc)) {
            nextWave.push({ row: nr, col: nc });
          }
        }
        nr += dr;
        nc += dc;
      }
    }

    if (waveSnapshot.length > 0) chains.push(waveSnapshot);
    currentWave = nextWave;
  }

  return { newGrid, eliminated, chains };
}

/**
 * Calculate stars earned based on moves vs optimal.
 */
export function calcStars(movesUsed: number, optimalMoves: number, maxMoves: number): number {
  if (movesUsed <= optimalMoves) return 3;
  if (movesUsed <= optimalMoves + 1) return 2;
  if (movesUsed <= maxMoves) return 1;
  return 0;
}
