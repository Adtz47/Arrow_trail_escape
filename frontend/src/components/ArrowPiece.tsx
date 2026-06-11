import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Svg, { Polyline, Polygon } from 'react-native-svg';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withTiming,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import { Arrow, Direction } from '../game/types';
import { COLORS } from '../theme';

type Props = {
  arrow: Arrow;
  cellSize: number;
  /** Pixel offset (top-left) of this arrow's bounding box, in board coords. */
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  onPress: () => void;
  exiting?: Direction | null;
  onExitDone?: () => void;
  shake?: boolean;
  onShakeDone?: () => void;
  /** Pixel distance for the slide-off animation. */
  slideDistance: number;
};

const NAVY = COLORS.arrow;
const RED = '#E05555';

/**
 * Path-based thin-line arrow: an SVG polyline through each waypoint with
 * rounded joins and caps + a small filled triangle arrowhead at the head end.
 * No background, no fill on the line, no border.
 */
export const ArrowPiece: React.FC<Props> = ({
  arrow,
  cellSize,
  offsetX,
  offsetY,
  width,
  height,
  onPress,
  exiting = null,
  onExitDone,
  shake = false,
  onShakeDone,
  slideDistance,
}) => {
  const tx = useSharedValue(0);
  const ty = useSharedValue(0);
  const opacity = useSharedValue(1);
  const shakeX = useSharedValue(0);
  const tint = useSharedValue(0);

  useEffect(() => {
    if (exiting) {
      const dx = exiting === 'left' ? -slideDistance : exiting === 'right' ? slideDistance : 0;
      const dy = exiting === 'up' ? -slideDistance : exiting === 'down' ? slideDistance : 0;
      tx.value = withTiming(dx, { duration: 280, easing: Easing.in(Easing.cubic) });
      ty.value = withTiming(dy, { duration: 280, easing: Easing.in(Easing.cubic) });
      opacity.value = withTiming(0, { duration: 280 }, (f) => {
        if (f && onExitDone) runOnJS(onExitDone)();
      });
    }
  }, [exiting, slideDistance, tx, ty, opacity, onExitDone]);

  useEffect(() => {
    if (shake) {
      tint.value = withSequence(withTiming(1, { duration: 80 }), withTiming(0, { duration: 220 }));
      shakeX.value = withSequence(
        withTiming(-6, { duration: 60 }),
        withTiming(6, { duration: 60 }),
        withTiming(-6, { duration: 60 }),
        withTiming(0, { duration: 60 }, (f) => {
          if (f && onShakeDone) runOnJS(onShakeDone)();
        })
      );
    }
  }, [shake, tint, shakeX, onShakeDone]);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: tx.value + shakeX.value }, { translateY: ty.value }],
    opacity: opacity.value,
  }));
  const overlayStyle = useAnimatedStyle(() => ({ opacity: tint.value }));

  const STROKE = 4;
  const HEAD = 10; // triangle half-base & length

  // Per-end extension. Capped so the arrow NEVER extends past its own cell
  // boundary (otherwise it visually overlaps neighbouring arrows). Each end
  // grows by HALF a cell at most — the shaft starts at the tail cell edge and
  // the triangle head sits at the head cell edge.
  const EXT = Math.min(cellSize * 0.5, cellSize / 2);

  // Convert each waypoint to a local SVG coordinate, shifted by EXT so we
  // have room for the extensions without going negative.
  const points = arrow.path.map((p) => {
    const x = p.col * cellSize + cellSize / 2 - offsetX + EXT;
    const y = p.row * cellSize + cellSize / 2 - offsetY + EXT;
    return { x, y };
  });
  // SAFETY: a single-cell path has no segments to extend, so we'd draw nothing
  // but the arrowhead. Synthesize a 2-point polyline aligned with the exit
  // direction so the shaft is always visible.
  if (points.length === 1) {
    const only = points[0];
    const back = { x: only.x, y: only.y };
    const dx = { right: -1, left: 1, down: 0, up: 0 }[arrow.direction] * cellSize;
    const dy = { right: 0, left: 0, down: -1, up: 1 }[arrow.direction] * cellSize;
    back.x += dx;
    back.y += dy;
    points.unshift(back);
  }
  // Extend the FIRST segment backwards from the tail by EXT (longer shaft).
  if (points.length >= 2) {
    const first = points[0];
    const second = points[1];
    const dx0 = first.x - second.x;
    const dy0 = first.y - second.y;
    const len0 = Math.hypot(dx0, dy0);
    if (len0 > 0) {
      first.x += (dx0 / len0) * EXT;
      first.y += (dy0 / len0) * EXT;
    }
  }
  // Extend the LAST segment forward toward the arrowhead and STOP at the back
  // of the triangle (no gap). Triangle base sits at EXT past the head center.
  if (points.length >= 2) {
    const last = points[points.length - 1];
    const prev = points[points.length - 2];
    const dx = last.x - prev.x;
    const dy = last.y - prev.y;
    const len = Math.hypot(dx, dy);
    if (len > 0) {
      const ux = dx / len;
      const uy = dy / len;
      // forward by EXT (to where triangle base will be), then back by stroke/2
      last.x = last.x + ux * EXT - ux * (HEAD * 0.5);
      last.y = last.y + uy * EXT - uy * (HEAD * 0.5);
    }
  }

  // While exiting, redraw the whole arrow as a STRAIGHT line aligned with the
  // exit direction (snapped to the head cell), so the bent shape doesn't slide
  // off intact — it visually straightens before flying out.
  let polyPoints: string;
  let triCenter: { x: number; y: number };
  const head = arrow.path[arrow.path.length - 1];
  const hcx0 = head.col * cellSize + cellSize / 2 - offsetX + EXT;
  const hcy0 = head.row * cellSize + cellSize / 2 - offsetY + EXT;
  const totalCells = arrow.path.length > 0
    ? // Sum segment lengths in grid cells
      (() => {
        let n = 0;
        for (let i = 0; i < arrow.path.length - 1; i++) {
          n += Math.abs(arrow.path[i + 1].row - arrow.path[i].row) +
            Math.abs(arrow.path[i + 1].col - arrow.path[i].col);
        }
        return n + 1; // inclusive
      })()
    : 1;
  if (exiting) {
    // Build a straight line spanning the arrow's full extent (with extensions),
    // ending at the back of the arrowhead — no gap.
    const straight = [{ x: hcx0, y: hcy0 }, { x: hcx0, y: hcy0 }];
    const totalLen = (totalCells - 1) * cellSize + 2 * EXT;
    if (exiting === 'right') {
      straight[0].x = hcx0 + EXT - totalLen;
      straight[1].x = hcx0 + EXT - HEAD * 0.5;
    } else if (exiting === 'left') {
      straight[0].x = hcx0 - EXT + totalLen;
      straight[1].x = hcx0 - EXT + HEAD * 0.5;
    } else if (exiting === 'down') {
      straight[0].y = hcy0 + EXT - totalLen;
      straight[1].y = hcy0 + EXT - HEAD * 0.5;
    } else {
      straight[0].y = hcy0 - EXT + totalLen;
      straight[1].y = hcy0 - EXT + HEAD * 0.5;
    }
    polyPoints = straight.map((p) => `${p.x},${p.y}`).join(' ');
  } else {
    polyPoints = points.map((p) => `${p.x},${p.y}`).join(' ');
  }
  // Triangle tip sits at EXT past the head waypoint, in the exit direction.
  const dirOff = {
    right: { x: EXT, y: 0 },
    left:  { x: -EXT, y: 0 },
    down:  { x: 0, y: EXT },
    up:    { x: 0, y: -EXT },
  }[arrow.direction];
  triCenter = { x: hcx0 + dirOff.x, y: hcy0 + dirOff.y };
  const hcx = triCenter.x;
  const hcy = triCenter.y;
  let tri = '';
  if (arrow.direction === 'right') {
    tri = `${hcx + HEAD},${hcy} ${hcx - HEAD * 0.2},${hcy - HEAD} ${hcx - HEAD * 0.2},${hcy + HEAD}`;
  } else if (arrow.direction === 'left') {
    tri = `${hcx - HEAD},${hcy} ${hcx + HEAD * 0.2},${hcy - HEAD} ${hcx + HEAD * 0.2},${hcy + HEAD}`;
  } else if (arrow.direction === 'down') {
    tri = `${hcx},${hcy + HEAD} ${hcx - HEAD},${hcy - HEAD * 0.2} ${hcx + HEAD},${hcy - HEAD * 0.2}`;
  } else {
    tri = `${hcx},${hcy - HEAD} ${hcx - HEAD},${hcy + HEAD * 0.2} ${hcx + HEAD},${hcy + HEAD * 0.2}`;
  }

  // Enlarge the SVG canvas by EXT on every side so the tail/head extensions
  // and the straight-exit line all render inside (no clipping on Android).
  // To make the slide animation cover enough distance the SVG is also extended
  // along the exit axis by the full slide path.
  const PAD = EXT;
  const svgW = width + PAD * 2;
  const svgH = height + PAD * 2;
  return (
    <Animated.View
      style={[
        styles.wrap,
        { left: offsetX - PAD, top: offsetY - PAD, width: svgW, height: svgH },
        containerStyle,
      ]}
      onTouchEnd={() => onPress()}
    >
      <Svg width={svgW} height={svgH}>
        <Polyline
          points={polyPoints}
          stroke={NAVY}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <Polygon points={tri} fill={NAVY} />
      </Svg>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, overlayStyle]}>
        <Svg width={svgW} height={svgH}>
          <Polyline
            points={polyPoints}
            stroke={RED}
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <Polygon points={tri} fill={RED} />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrap: { position: 'absolute' },
});
