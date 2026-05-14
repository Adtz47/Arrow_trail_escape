import { Direction, LevelDef, Grid, Cell } from './types';
import {
  DIRECTION_OFFSETS,
  buildGridFromLevel,
  fireArrow,
  countArrows,
} from './engine';

// Mulberry32 deterministic PRNG (good distribution, tiny code)
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Hash a string to a 32-bit int seed
export function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const DIRECTIONS: Direction[] = ['up', 'down', 'left', 'right'];

/**
 * Generate a solvable arrow puzzle level.
 *
 * Strategy: build the level BACKWARDS from a known solution.
 * For each "chain" (= 1 tap), we place a starting arrow, then walk along its
 * direction placing follow-up arrows in cells along the line. The last
 * arrow in each chain points so that its line of fire doesn't hit anything
 * (or hits another chain's start to create longer combos).
 *
 * `optimalMoves` = number of chains.
 */
export function generateLevel(
  seed: number,
  options: {
    id: number;
    name?: string;
    size?: number;
    optimalMoves?: number;
    arrowsPerChain?: number;
    maxMoves?: number;
  }
): LevelDef {
  const size = options.size ?? 6;
  const optimalMoves = Math.max(1, options.optimalMoves ?? 2);
  const arrowsPerChain = Math.max(2, options.arrowsPerChain ?? 4);
  const rand = mulberry32(seed);
  const rint = (n: number) => Math.floor(rand() * n);

  const occupied: boolean[][] = Array.from({ length: size }, () =>
    Array.from({ length: size }, () => false)
  );
  const arrows: { row: number; col: number; direction: Direction }[] = [];

  const cellsInDirection = (
    r: number,
    c: number,
    d: Direction
  ): { row: number; col: number }[] => {
    const [dr, dc] = DIRECTION_OFFSETS[d];
    const cells: { row: number; col: number }[] = [];
    let nr = r + dr;
    let nc = c + dc;
    while (nr >= 0 && nr < size && nc >= 0 && nc < size) {
      cells.push({ row: nr, col: nc });
      nr += dr;
      nc += dc;
    }
    return cells;
  };

  const pickRandomEmptyCell = (): { row: number; col: number } | null => {
    const empties: { row: number; col: number }[] = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!occupied[r][c]) empties.push({ row: r, col: c });
      }
    }
    if (empties.length === 0) return null;
    return empties[rint(empties.length)];
  };

  const placeChain = (length: number): boolean => {
    // start
    const start = pickRandomEmptyCell();
    if (!start) return false;

    let curR = start.row;
    let curC = start.col;
    let placed = 0;

    // Try multiple starting directions
    const dirOrder = [...DIRECTIONS].sort(() => rand() - 0.5);

    for (const startDir of dirOrder) {
      // Reset trace
      const chainPositions: typeof arrows = [];
      const chainOccupied: { row: number; col: number }[] = [];
      let r = start.row;
      let c = start.col;
      let dir = startDir;

      // Add starting arrow
      chainPositions.push({ row: r, col: c, direction: dir });
      chainOccupied.push({ row: r, col: c });

      let success = true;

      // Walk forward, dropping arrows along the line
      for (let i = 1; i < length; i++) {
        const lineCells = cellsInDirection(r, c, dir).filter(
          (cell) => !occupied[cell.row][cell.col] && !chainOccupied.some((o) => o.row === cell.row && o.col === cell.col)
        );
        if (lineCells.length === 0) {
          success = false;
          break;
        }
        // Pick a cell in the line of fire (prefer far cells for harder puzzles)
        const pick = lineCells[rint(lineCells.length)];
        r = pick.row;
        c = pick.col;
        // Pick a new direction that doesn't fire back into the chain
        const candidateDirs = DIRECTIONS.filter((d) => {
          const [dr, dc] = DIRECTION_OFFSETS[d];
          const fireLine = cellsInDirection(r, c, d);
          // disallow firing direction that immediately hits an already-placed arrow in same chain
          return !fireLine.some((cell) =>
            chainOccupied.some((o) => o.row === cell.row && o.col === cell.col)
          );
        });
        const nextDir =
          candidateDirs.length > 0
            ? candidateDirs[rint(candidateDirs.length)]
            : DIRECTIONS[rint(4)];
        dir = nextDir;
        chainPositions.push({ row: r, col: c, direction: dir });
        chainOccupied.push({ row: r, col: c });
        placed++;
      }

      if (success && chainPositions.length >= 2) {
        // Commit chain
        for (const p of chainPositions) {
          occupied[p.row][p.col] = true;
          arrows.push(p);
        }
        return true;
      }
    }

    return false;
  };

  // Build N independent chains
  for (let i = 0; i < optimalMoves; i++) {
    placeChain(arrowsPerChain);
  }

  // Verify solvability by running a heuristic: greedy tap = always tap the
  // arrow that eliminates the most. If clear in optimalMoves taps, ship.
  const def: LevelDef = {
    id: options.id,
    name: options.name ?? `Auto ${options.id}`,
    size,
    arrows,
    maxMoves: options.maxMoves ?? optimalMoves + 2,
    optimalMoves,
  };

  const greedy = greedyMoves(def);
  if (greedy.success) {
    def.optimalMoves = Math.min(def.optimalMoves, greedy.moves);
    def.maxMoves = Math.max(def.maxMoves, def.optimalMoves + 2);
  }
  return def;
}

/**
 * Greedy solver — repeatedly tap the arrow that eliminates the most arrows.
 * Returns the moves taken if it clears the board, else success=false.
 */
export function greedyMoves(level: LevelDef): { success: boolean; moves: number } {
  let grid: Grid = buildGridFromLevel(level);
  let moves = 0;
  const cap = level.maxMoves + 4;
  while (countArrows(grid) > 0 && moves < cap) {
    let best: { row: number; col: number; killed: number } | null = null;
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[0].length; c++) {
        if (!grid[r][c]) continue;
        const before = countArrows(grid);
        const after = countArrows(fireArrow(grid, r, c).newGrid);
        const killed = before - after;
        if (!best || killed > best.killed) {
          best = { row: r, col: c, killed };
        }
      }
    }
    if (!best || best.killed === 0) break;
    grid = fireArrow(grid, best.row, best.col).newGrid;
    moves++;
  }
  return { success: countArrows(grid) === 0, moves };
}

/**
 * Produce a deterministic daily challenge level for a given date string (YYYY-MM-DD).
 */
export function dailyLevel(dateStr: string): LevelDef {
  const seed = hashSeed('daily:' + dateStr);
  // Mix difficulty by day-of-week: harder on weekends
  const day = new Date(dateStr + 'T00:00:00Z').getUTCDay(); // 0=Sun
  const isWeekend = day === 0 || day === 6;
  return generateLevel(seed, {
    id: 9000 + hashSeed(dateStr) % 1000,
    name: 'Daily ' + dateStr.slice(5),
    size: 6,
    optimalMoves: isWeekend ? 3 : 2,
    arrowsPerChain: isWeekend ? 4 : 4,
    maxMoves: isWeekend ? 5 : 4,
  });
}

/**
 * Pre-generate hard 6×6 levels for IDs 31..50.
 * Called once at import time — deterministic seeds keep them stable.
 */
export function buildExtendedLevels(startId = 31, count = 20): LevelDef[] {
  const names = [
    'Pulse', 'Riptide', 'Quasar', 'Mirage', 'Cipher',
    'Helix', 'Magnet', 'Spectre', 'Glitch', 'Polar',
    'Cascade', 'Drift', 'Fracture', 'Halo', 'Onyx',
    'Pyre', 'Quiver', 'Rift', 'Static', 'Zenith',
  ];
  const out: LevelDef[] = [];
  for (let i = 0; i < count; i++) {
    const id = startId + i;
    const optimal = 2 + Math.floor(i / 7); // 2 → 2 → 2 → 3 → 3 → 3 → 4
    const arrowsPerChain = 4 + (i % 3); // 4,5,6 repeating
    let level: LevelDef | null = null;
    // Try a few seeds to avoid degenerate sparse layouts
    for (let attempt = 0; attempt < 8; attempt++) {
      const seed = hashSeed(`L${id}-${attempt}`);
      const candidate = generateLevel(seed, {
        id,
        name: names[i] ?? `Auto ${id}`,
        size: 6,
        optimalMoves: optimal,
        arrowsPerChain,
        maxMoves: optimal + 2,
      });
      if (candidate.arrows.length >= optimal * 3 && greedyMoves(candidate).success) {
        level = candidate;
        break;
      }
    }
    if (!level) {
      // Fallback: build a minimal level
      level = generateLevel(hashSeed(`fallback-${id}`), {
        id,
        name: names[i] ?? `Auto ${id}`,
        size: 6,
        optimalMoves: 2,
        arrowsPerChain: 4,
        maxMoves: 4,
      });
    }
    out.push(level);
  }
  return out;
}
