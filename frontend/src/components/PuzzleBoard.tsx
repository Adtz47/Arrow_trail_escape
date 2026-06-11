import React, { useCallback, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { Arrow, Direction, LevelDef } from '../game/types';
import { isBlocked, cellsOf } from '../game/engine';
import { ArrowPiece } from './ArrowPiece';

type Props = {
  level: LevelDef;
  active: Arrow[];
  size: number;
  onExtract: (arrowId: string) => void;
  onBlocked: () => void;
};

type Anim =
  | { kind: 'none' }
  | { kind: 'exit'; arrowId: string; direction: Direction }
  | { kind: 'shake'; arrowId: string };

/**
 * Invisible-grid board. Each arrow is placed at its full bounding box (covers
 * every cell of its path) and drawn as a thin polyline + arrowhead. Tap any
 * cell of an arrow -> slide it off if its exit path is clear, else shake.
 */
export const PuzzleBoard: React.FC<Props> = ({ level, active, size, onExtract, onBlocked }) => {
  // Tap-target cell size (full). Visual cell size is smaller so adjacent
  // parallel lines render closer together (denser-maze feel), while tap
  // targets stay generous. Centered inside the same board area.
  const cellSize = size / level.size;
  const VISUAL_SCALE = 0.45;
  const visualCell = cellSize * VISUAL_SCALE;
  const visualBoard = visualCell * level.size;
  const visualOffset = (size - visualBoard) / 2;
  const [anim, setAnim] = useState<Anim>({ kind: 'none' });

  const handlePress = useCallback(
    (a: Arrow) => {
      if (anim.kind !== 'none') return;
      if (isBlocked(level, active, a)) {
        setAnim({ kind: 'shake', arrowId: a.id });
        onBlocked();
      } else {
        setAnim({ kind: 'exit', arrowId: a.id, direction: a.direction });
      }
    },
    [active, anim.kind, level, onBlocked]
  );

  const handleExitDone = useCallback(() => {
    if (anim.kind !== 'exit') return;
    const id = anim.arrowId;
    setAnim({ kind: 'none' });
    onExtract(id);
  }, [anim, onExtract]);

  const handleShakeDone = useCallback(() => {
    if (anim.kind !== 'shake') return;
    setAnim({ kind: 'none' });
  }, [anim]);

  return (
    <View style={[styles.board, { width: size, height: size }]}>
      {/* Inner container positions everything centered using the shrunk
          visual cell. ArrowPiece still receives `offsetX = minC * cellSize`
          so its internal waypoint math (which subtracts offsetX) is correct. */}
      <View style={{ position: 'absolute', left: visualOffset, top: visualOffset, width: visualBoard, height: visualBoard }}>
        {active.map((a) => {
          const cs = cellsOf(a);
          const minR = Math.min(...cs.map((c) => c.row));
          const maxR = Math.max(...cs.map((c) => c.row));
          const minC = Math.min(...cs.map((c) => c.col));
          const maxC = Math.max(...cs.map((c) => c.col));
          const w = (maxC - minC + 1) * visualCell;
          const h = (maxR - minR + 1) * visualCell;
          return (
            <ArrowPiece
              key={a.id}
              arrow={a}
              cellSize={visualCell}
              offsetX={minC * visualCell}
              offsetY={minR * visualCell}
              width={w}
              height={h}
              onPress={() => handlePress(a)}
              exiting={anim.kind === 'exit' && anim.arrowId === a.id ? anim.direction : null}
              onExitDone={handleExitDone}
              shake={anim.kind === 'shake' && anim.arrowId === a.id}
              onShakeDone={handleShakeDone}
              slideDistance={size + cellSize * 2}
            />
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  board: { backgroundColor: 'transparent', position: 'relative', overflow: 'visible' },
});
