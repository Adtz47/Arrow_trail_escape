export type Direction = 'up' | 'down' | 'left' | 'right';

export type Cell = {
  id: string;
  direction: Direction;
} | null;

export type Grid = Cell[][];

export type Position = { row: number; col: number };

export type ArrowDef = {
  row: number;
  col: number;
  direction: Direction;
};

export type LevelDef = {
  id: number;
  size: number; // grid size NxN
  arrows: ArrowDef[];
  maxMoves: number;
  optimalMoves: number;
  name?: string;
};

export type FireResult = {
  newGrid: Grid;
  eliminated: Position[]; // order in which arrows were eliminated (for sequenced animation)
  chains: Position[][]; // grouped by wave for animation timing
};

export type LevelProgress = {
  levelId: number;
  stars: number; // 0-3
  bestMoves: number; // lowest moves used to clear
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
