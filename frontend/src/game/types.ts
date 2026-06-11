export type Direction = 'up' | 'down' | 'left' | 'right';

export type Position = { row: number; col: number };

/**
 * A path-based arrow. `path` is an ordered list of waypoints (grid cells)
 * defining the shape from TAIL to HEAD. Consecutive waypoints are connected
 * by an axis-aligned segment (only horizontal or vertical bends — no
 * diagonals). The arrow exits in `direction` from the HEAD (the last
 * waypoint). The cells the arrow occupies are all cells covered by those
 * segments inclusively.
 */
export type Arrow = {
  id: string;
  path: Position[];
  direction: Direction;
};

export type LevelDef = {
  id: number;
  size: number; // square grid NxN
  arrows: Arrow[];
  maxHearts: number;
  name?: string;
};

export type LevelProgress = {
  levelId: number;
  stars: number;
  bestMoves: number;
  completed: boolean;
};

export type UserProgress = {
  userId: string;
  coins: number;
  hints: number;
  levels: Record<number, LevelProgress>;
  totalStars: number;
  soundEnabled: boolean;
  musicEnabled: boolean;
  hapticsEnabled: boolean;
};
