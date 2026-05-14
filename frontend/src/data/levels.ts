import { LevelDef } from '../game/types';
import { buildExtendedLevels } from '../game/levelGenerator';

/**
 * Handcrafted levels for Arrows Puzzle Escape.
 * Difficulty curve:
 *  1-5: Tutorial (small grid, obvious chains)
 *  6-15: Easy (4x4 / 5x5, multi-direction)
 *  16-25: Medium (5x5 / 6x6, longer chains)
 *  26-30: Hard (6x6, tight move limits)
 */
export const LEVELS: LevelDef[] = [
  ...buildBaseLevels(),
  ...buildExtendedLevels(31, 20),
];

function buildBaseLevels(): LevelDef[] {
  return [
  // 1 — first chain: tap right arrow, hits down arrow
  {
    id: 1,
    name: 'First Spark',
    size: 4,
    arrows: [
      { row: 1, col: 0, direction: 'right' },
      { row: 1, col: 2, direction: 'down' },
      { row: 3, col: 2, direction: 'left' },
    ],
    maxMoves: 3,
    optimalMoves: 1,
  },
  // 2 — L-shape chain
  {
    id: 2,
    name: 'Corner Run',
    size: 4,
    arrows: [
      { row: 0, col: 0, direction: 'down' },
      { row: 2, col: 0, direction: 'right' },
      { row: 2, col: 3, direction: 'up' },
      { row: 0, col: 3, direction: 'left' },
    ],
    maxMoves: 3,
    optimalMoves: 1,
  },
  // 3 — split-fire from a single arrow
  {
    id: 3,
    name: 'Crossroads',
    size: 5,
    arrows: [
      { row: 2, col: 2, direction: 'right' },
      { row: 2, col: 4, direction: 'up' },
      { row: 0, col: 4, direction: 'left' },
      { row: 0, col: 1, direction: 'down' },
      { row: 4, col: 1, direction: 'right' },
    ],
    maxMoves: 4,
    optimalMoves: 1,
  },
  // 4 — pairs aiming at each other
  {
    id: 4,
    name: 'Echo',
    size: 4,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 3, direction: 'down' },
      { row: 3, col: 3, direction: 'left' },
      { row: 3, col: 0, direction: 'up' },
    ],
    maxMoves: 3,
    optimalMoves: 1,
  },
  // 5 — diagonal cascade
  {
    id: 5,
    name: 'Stairway',
    size: 5,
    arrows: [
      { row: 0, col: 0, direction: 'down' },
      { row: 2, col: 0, direction: 'right' },
      { row: 2, col: 2, direction: 'down' },
      { row: 4, col: 2, direction: 'right' },
      { row: 4, col: 4, direction: 'up' },
      { row: 0, col: 4, direction: 'left' },
    ],
    maxMoves: 3,
    optimalMoves: 1,
  },
  // 6 — two separate chains
  {
    id: 6,
    name: 'Twin Storm',
    size: 5,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 4, direction: 'down' },
      { row: 4, col: 0, direction: 'right' },
      { row: 4, col: 4, direction: 'up' },
    ],
    maxMoves: 3,
    optimalMoves: 2,
  },
  // 7 — center spiral
  {
    id: 7,
    name: 'Vortex',
    size: 5,
    arrows: [
      { row: 1, col: 1, direction: 'right' },
      { row: 1, col: 3, direction: 'down' },
      { row: 3, col: 3, direction: 'left' },
      { row: 3, col: 1, direction: 'up' },
    ],
    maxMoves: 3,
    optimalMoves: 1,
  },
  // 8 — boundary walls
  {
    id: 8,
    name: 'Edge Walker',
    size: 5,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 2, direction: 'down' },
      { row: 2, col: 2, direction: 'left' },
      { row: 2, col: 0, direction: 'down' },
      { row: 4, col: 0, direction: 'right' },
      { row: 4, col: 4, direction: 'up' },
      { row: 0, col: 4, direction: 'down' },
    ],
    maxMoves: 4,
    optimalMoves: 1,
  },
  // 9
  {
    id: 9,
    name: 'Plus Sign',
    size: 5,
    arrows: [
      { row: 2, col: 0, direction: 'right' },
      { row: 2, col: 2, direction: 'up' },
      { row: 0, col: 2, direction: 'down' },
      { row: 2, col: 4, direction: 'left' },
      { row: 4, col: 2, direction: 'up' },
    ],
    maxMoves: 3,
    optimalMoves: 2,
  },
  // 10
  {
    id: 10,
    name: 'Hex Trap',
    size: 5,
    arrows: [
      { row: 0, col: 1, direction: 'right' },
      { row: 0, col: 3, direction: 'down' },
      { row: 2, col: 3, direction: 'left' },
      { row: 2, col: 1, direction: 'down' },
      { row: 4, col: 1, direction: 'right' },
      { row: 4, col: 3, direction: 'up' },
    ],
    maxMoves: 3,
    optimalMoves: 1,
  },
  // 11
  {
    id: 11,
    name: 'Diamond',
    size: 5,
    arrows: [
      { row: 0, col: 2, direction: 'down' },
      { row: 2, col: 0, direction: 'right' },
      { row: 2, col: 4, direction: 'left' },
      { row: 4, col: 2, direction: 'up' },
      { row: 2, col: 2, direction: 'right' },
    ],
    maxMoves: 3,
    optimalMoves: 2,
  },
  // 12
  {
    id: 12,
    name: 'Domino',
    size: 5,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 2, direction: 'down' },
      { row: 2, col: 2, direction: 'right' },
      { row: 2, col: 4, direction: 'down' },
      { row: 4, col: 4, direction: 'left' },
      { row: 4, col: 0, direction: 'up' },
    ],
    maxMoves: 3,
    optimalMoves: 1,
  },
  // 13
  {
    id: 13,
    name: 'Maze Heart',
    size: 6,
    arrows: [
      { row: 1, col: 1, direction: 'right' },
      { row: 1, col: 4, direction: 'down' },
      { row: 4, col: 4, direction: 'left' },
      { row: 4, col: 1, direction: 'up' },
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 5, direction: 'down' },
      { row: 5, col: 5, direction: 'left' },
      { row: 5, col: 0, direction: 'up' },
    ],
    maxMoves: 4,
    optimalMoves: 2,
  },
  // 14
  {
    id: 14,
    name: 'Tornado',
    size: 6,
    arrows: [
      { row: 0, col: 2, direction: 'down' },
      { row: 3, col: 2, direction: 'right' },
      { row: 3, col: 5, direction: 'up' },
      { row: 0, col: 5, direction: 'left' },
      { row: 5, col: 0, direction: 'right' },
      { row: 5, col: 4, direction: 'up' },
    ],
    maxMoves: 4,
    optimalMoves: 2,
  },
  // 15
  {
    id: 15,
    name: 'Lightning',
    size: 5,
    arrows: [
      { row: 0, col: 0, direction: 'down' },
      { row: 2, col: 0, direction: 'right' },
      { row: 2, col: 2, direction: 'down' },
      { row: 4, col: 2, direction: 'right' },
      { row: 4, col: 4, direction: 'up' },
      { row: 1, col: 4, direction: 'left' },
      { row: 1, col: 3, direction: 'up' },
    ],
    maxMoves: 3,
    optimalMoves: 1,
  },
  // 16
  {
    id: 16,
    name: 'Web',
    size: 6,
    arrows: [
      { row: 1, col: 1, direction: 'right' },
      { row: 1, col: 4, direction: 'down' },
      { row: 4, col: 4, direction: 'left' },
      { row: 4, col: 1, direction: 'up' },
      { row: 2, col: 2, direction: 'right' },
      { row: 2, col: 3, direction: 'down' },
      { row: 3, col: 3, direction: 'left' },
      { row: 3, col: 2, direction: 'up' },
    ],
    maxMoves: 4,
    optimalMoves: 2,
  },
  // 17
  {
    id: 17,
    name: 'Funnel',
    size: 6,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 5, direction: 'down' },
      { row: 1, col: 1, direction: 'right' },
      { row: 1, col: 4, direction: 'down' },
      { row: 2, col: 2, direction: 'right' },
      { row: 2, col: 3, direction: 'down' },
      { row: 5, col: 3, direction: 'left' },
    ],
    maxMoves: 4,
    optimalMoves: 2,
  },
  // 18
  {
    id: 18,
    name: 'Snake',
    size: 6,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 5, direction: 'down' },
      { row: 2, col: 5, direction: 'left' },
      { row: 2, col: 0, direction: 'down' },
      { row: 4, col: 0, direction: 'right' },
      { row: 4, col: 5, direction: 'down' },
      { row: 5, col: 5, direction: 'left' },
    ],
    maxMoves: 4,
    optimalMoves: 1,
  },
  // 19
  {
    id: 19,
    name: 'Mosaic',
    size: 6,
    arrows: [
      { row: 0, col: 1, direction: 'down' },
      { row: 0, col: 4, direction: 'down' },
      { row: 3, col: 1, direction: 'right' },
      { row: 3, col: 4, direction: 'up' },
      { row: 5, col: 2, direction: 'up' },
      { row: 5, col: 5, direction: 'left' },
      { row: 1, col: 5, direction: 'left' },
    ],
    maxMoves: 4,
    optimalMoves: 2,
  },
  // 20
  {
    id: 20,
    name: 'Phoenix',
    size: 6,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 3, direction: 'down' },
      { row: 3, col: 3, direction: 'right' },
      { row: 3, col: 5, direction: 'up' },
      { row: 1, col: 5, direction: 'left' },
      { row: 1, col: 1, direction: 'down' },
      { row: 5, col: 1, direction: 'right' },
      { row: 5, col: 4, direction: 'up' },
      { row: 4, col: 4, direction: 'left' },
    ],
    maxMoves: 4,
    optimalMoves: 1,
  },
  // 21
  {
    id: 21,
    name: 'Galaxy',
    size: 6,
    arrows: [
      { row: 0, col: 2, direction: 'right' },
      { row: 0, col: 5, direction: 'down' },
      { row: 2, col: 5, direction: 'left' },
      { row: 2, col: 0, direction: 'down' },
      { row: 5, col: 0, direction: 'right' },
      { row: 5, col: 3, direction: 'up' },
      { row: 3, col: 3, direction: 'left' },
      { row: 3, col: 2, direction: 'up' },
    ],
    maxMoves: 4,
    optimalMoves: 2,
  },
  // 22
  {
    id: 22,
    name: 'Prism',
    size: 6,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 5, direction: 'down' },
      { row: 5, col: 5, direction: 'left' },
      { row: 5, col: 0, direction: 'up' },
      { row: 2, col: 2, direction: 'right' },
      { row: 2, col: 3, direction: 'down' },
      { row: 3, col: 3, direction: 'left' },
      { row: 3, col: 2, direction: 'up' },
    ],
    maxMoves: 4,
    optimalMoves: 2,
  },
  // 23
  {
    id: 23,
    name: 'Tempest',
    size: 6,
    arrows: [
      { row: 1, col: 0, direction: 'right' },
      { row: 1, col: 5, direction: 'down' },
      { row: 4, col: 5, direction: 'left' },
      { row: 4, col: 0, direction: 'up' },
      { row: 2, col: 2, direction: 'down' },
      { row: 3, col: 3, direction: 'up' },
      { row: 0, col: 3, direction: 'right' },
      { row: 5, col: 2, direction: 'left' },
    ],
    maxMoves: 5,
    optimalMoves: 2,
  },
  // 24
  {
    id: 24,
    name: 'Inferno',
    size: 6,
    arrows: [
      { row: 0, col: 1, direction: 'right' },
      { row: 0, col: 4, direction: 'down' },
      { row: 2, col: 4, direction: 'left' },
      { row: 2, col: 1, direction: 'down' },
      { row: 5, col: 1, direction: 'right' },
      { row: 5, col: 4, direction: 'up' },
      { row: 3, col: 0, direction: 'right' },
      { row: 3, col: 5, direction: 'up' },
    ],
    maxMoves: 4,
    optimalMoves: 1,
  },
  // 25
  {
    id: 25,
    name: 'Nebula',
    size: 6,
    arrows: [
      { row: 0, col: 0, direction: 'down' },
      { row: 3, col: 0, direction: 'right' },
      { row: 3, col: 2, direction: 'up' },
      { row: 1, col: 2, direction: 'right' },
      { row: 1, col: 4, direction: 'down' },
      { row: 4, col: 4, direction: 'left' },
      { row: 4, col: 1, direction: 'up' },
      { row: 2, col: 5, direction: 'left' },
      { row: 5, col: 5, direction: 'up' },
    ],
    maxMoves: 5,
    optimalMoves: 2,
  },
  // 26
  {
    id: 26,
    name: 'Apex',
    size: 6,
    arrows: [
      { row: 0, col: 2, direction: 'down' },
      { row: 2, col: 0, direction: 'right' },
      { row: 2, col: 5, direction: 'left' },
      { row: 2, col: 2, direction: 'down' },
      { row: 5, col: 2, direction: 'right' },
      { row: 5, col: 5, direction: 'up' },
      { row: 0, col: 5, direction: 'left' },
      { row: 0, col: 0, direction: 'right' },
    ],
    maxMoves: 4,
    optimalMoves: 1,
  },
  // 27
  {
    id: 27,
    name: 'Crucible',
    size: 6,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 5, direction: 'down' },
      { row: 5, col: 5, direction: 'left' },
      { row: 5, col: 0, direction: 'up' },
      { row: 1, col: 1, direction: 'right' },
      { row: 1, col: 4, direction: 'down' },
      { row: 4, col: 4, direction: 'left' },
      { row: 4, col: 1, direction: 'up' },
      { row: 2, col: 2, direction: 'right' },
      { row: 2, col: 3, direction: 'down' },
    ],
    maxMoves: 5,
    optimalMoves: 2,
  },
  // 28
  {
    id: 28,
    name: 'Singularity',
    size: 6,
    arrows: [
      { row: 0, col: 0, direction: 'down' },
      { row: 0, col: 5, direction: 'down' },
      { row: 5, col: 0, direction: 'up' },
      { row: 5, col: 5, direction: 'up' },
      { row: 2, col: 0, direction: 'right' },
      { row: 2, col: 5, direction: 'left' },
      { row: 3, col: 2, direction: 'down' },
      { row: 3, col: 3, direction: 'up' },
    ],
    maxMoves: 4,
    optimalMoves: 2,
  },
  // 29
  {
    id: 29,
    name: 'Eclipse',
    size: 6,
    arrows: [
      { row: 0, col: 1, direction: 'right' },
      { row: 0, col: 4, direction: 'down' },
      { row: 5, col: 4, direction: 'left' },
      { row: 5, col: 1, direction: 'up' },
      { row: 1, col: 2, direction: 'down' },
      { row: 3, col: 2, direction: 'right' },
      { row: 3, col: 4, direction: 'up' },
      { row: 1, col: 4, direction: 'left' },
      { row: 1, col: 0, direction: 'down' },
    ],
    maxMoves: 5,
    optimalMoves: 2,
  },
  // 30 — final master level
  {
    id: 30,
    name: 'Escape',
    size: 6,
    arrows: [
      { row: 0, col: 0, direction: 'right' },
      { row: 0, col: 2, direction: 'down' },
      { row: 0, col: 5, direction: 'down' },
      { row: 2, col: 0, direction: 'down' },
      { row: 2, col: 2, direction: 'right' },
      { row: 2, col: 5, direction: 'left' },
      { row: 5, col: 0, direction: 'up' },
      { row: 5, col: 2, direction: 'up' },
      { row: 5, col: 5, direction: 'left' },
      { row: 3, col: 3, direction: 'up' },
    ],
    maxMoves: 5,
    optimalMoves: 2,
  },
];
}

export function getLevel(id: number): LevelDef | undefined {
  return LEVELS.find((l) => l.id === id);
}
