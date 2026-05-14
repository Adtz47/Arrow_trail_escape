import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
  withDelay,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

import { ArrowTile } from '../src/components/ArrowTile';
import { GameButton } from '../src/components/GameButton';
import { StarRow } from '../src/components/StarRow';
import { COLORS, SPACING } from '../src/theme';
import { LEVELS, getLevel } from '../src/data/levels';
import { dailyLevel } from '../src/game/levelGenerator';
import {
  buildGridFromLevel,
  fireArrow,
  countArrows,
  calcStars,
} from '../src/game/engine';
import { Cell, Direction, Grid, Position } from '../src/game/types';
import { loadProgress, recordLevelResult, saveProgress } from '../src/storage/progress';
import { playSfx } from '../src/audio/sounds';
import { api } from '../src/api/client';
import { useAuth } from '../src/auth/AuthContext';

const WAVE_MS = 380;

type TileState = {
  cell: Cell;
  state: 'idle' | 'firing' | 'gone';
  fireDelay: number;
  direction: Direction | null;
};

export default function GameScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ levelId?: string; daily?: string }>();
  const { user } = useAuth();
  const levelId = parseInt(params.levelId || '1', 10);
  const isDaily = params.daily === '1';
  const dailyDateStr = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const level = useMemo(
    () => (isDaily ? dailyLevel(dailyDateStr) : (getLevel(levelId) || LEVELS[0])),
    [isDaily, dailyDateStr, levelId]
  );

  const [grid, setGrid] = useState<Grid>(() => buildGridFromLevel(level));
  const [tileStates, setTileStates] = useState<TileState[][]>(() =>
    grid.map((row) =>
      row.map((cell) => ({
        cell,
        state: 'idle' as const,
        fireDelay: 0,
        direction: cell?.direction ?? null,
      }))
    )
  );
  const [moves, setMoves] = useState(0);
  const [hintCell, setHintCell] = useState<Position | null>(null);
  const [coins, setCoins] = useState(0);
  const [hints, setHints] = useState(0);
  const [hapticsEnabled, setHapticsEnabled] = useState(true);
  const [winData, setWinData] = useState<{ stars: number; coins: number } | null>(null);
  const [lost, setLost] = useState(false);
  const [paused, setPaused] = useState(false);
  const isAnimatingRef = useRef(false);

  const screenWidth = Dimensions.get('window').width;
  const boardPadding = SPACING.md;
  const boardWidth = Math.min(screenWidth - SPACING.lg * 2, 420);
  const tileSize = (boardWidth - boardPadding * 2 - (level.size - 1) * 6) / level.size;

  useEffect(() => {
    loadProgress().then((p) => {
      setCoins(p.coins);
      setHints(p.hints);
      setHapticsEnabled(p.hapticsEnabled);
    });
  }, []);

  // Reset when level changes
  useEffect(() => {
    const fresh = buildGridFromLevel(level);
    setGrid(fresh);
    setTileStates(
      fresh.map((row) =>
        row.map((cell) => ({
          cell,
          state: 'idle' as const,
          fireDelay: 0,
          direction: cell?.direction ?? null,
        }))
      )
    );
    setMoves(0);
    setHintCell(null);
    setWinData(null);
    setLost(false);
    isAnimatingRef.current = false;
  }, [levelId, level.id]);

  const remaining = countArrows(grid);
  const movesLeft = level.maxMoves - moves;

  const triggerHaptic = useCallback(
    (style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Medium) => {
      if (hapticsEnabled) {
        Haptics.impactAsync(style).catch(() => {});
      }
    },
    [hapticsEnabled]
  );

  const handleTilePress = useCallback(
    (row: number, col: number) => {
      if (isAnimatingRef.current) return;
      if (winData || lost || paused) return;
      const cell = grid[row][col];
      if (!cell) return;
      if (moves >= level.maxMoves) return;

      isAnimatingRef.current = true;
      triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
      void playSfx('fire');

      const result = fireArrow(grid, row, col);

      // Update tile states with animation delays per wave
      const newTileStates = tileStates.map((r) => r.map((t) => ({ ...t })));
      result.chains.forEach((wave, waveIdx) => {
        for (const pos of wave) {
          newTileStates[pos.row][pos.col] = {
            ...newTileStates[pos.row][pos.col],
            state: 'firing',
            fireDelay: waveIdx * WAVE_MS,
            direction: grid[pos.row][pos.col]?.direction ?? null,
          };
        }
      });
      setTileStates(newTileStates);
      setHintCell(null);

      // After all animations complete, finalize the grid
      const totalDuration = result.chains.length * WAVE_MS + 450;
      setTimeout(() => {
        setGrid(result.newGrid);
        setTileStates(
          result.newGrid.map((r, ri) =>
            r.map((c, ci) => ({
              cell: c,
              state: 'idle' as const,
              fireDelay: 0,
              direction: c?.direction ?? null,
            }))
          )
        );
        const newMoves = moves + 1;
        setMoves(newMoves);
        isAnimatingRef.current = false;

        const remainingAfter = countArrows(result.newGrid);
        if (remainingAfter === 0) {
          // Win
          const stars = calcStars(newMoves, level.optimalMoves, level.maxMoves);
          const coinsEarned = 20 + stars * 15;
          triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
          void playSfx('win');
          setWinData({ stars, coins: coinsEarned });
          (async () => {
            const p = await loadProgress();
            // Daily challenge: persist + submit to leaderboard; don't pollute level grid
            if (isDaily) {
              const dateStr = new Date().toISOString().slice(0, 10);
              const dailyMap = ((p as any).daily as Record<string, any>) || {};
              const prev = dailyMap[dateStr];
              const better = !prev || stars > prev.stars || (stars === prev.stars && newMoves < prev.moves);
              if (better) {
                (p as any).daily = { ...dailyMap, [dateStr]: { stars, moves: newMoves } };
                await saveProgress(p);
              }
              try {
                await api.dailySubmit({ dateStr, stars, moves: newMoves });
              } catch {}
              setCoins(p.coins);
            } else {
              const updated = await recordLevelResult(p, level.id, stars, newMoves, coinsEarned);
              setCoins(updated.coins);
              // Cloud sync best effort
              try {
                await api.syncProgress({
                  userId: user?.user_id ?? updated.userId,
                  coins: updated.coins,
                  hints: updated.hints,
                  totalStars: updated.totalStars,
                  levels: updated.levels,
                } as any);
              } catch {}
            }
          })();
        } else if (newMoves >= level.maxMoves) {
          // Lose
          triggerHaptic(Haptics.ImpactFeedbackStyle.Heavy);
          void playSfx('lose');
          setLost(true);
        }
      }, totalDuration);
    },
    [grid, tileStates, moves, level, winData, lost, paused, triggerHaptic]
  );

  const handleHint = useCallback(async () => {
    if (isAnimatingRef.current || winData || lost) return;
    // Find best move: try every arrow; pick the one that eliminates the most arrows
    let best: { pos: Position; killed: number } | null = null;
    for (let r = 0; r < grid.length; r++) {
      for (let c = 0; c < grid[0].length; c++) {
        if (!grid[r][c]) continue;
        const res = fireArrow(grid, r, c);
        const before = countArrows(grid);
        const after = countArrows(res.newGrid);
        const killed = before - after;
        if (!best || killed > best.killed) {
          best = { pos: { row: r, col: c }, killed };
        }
      }
    }
    if (!best) return;

    // Charge a hint OR use coins
    const p = await loadProgress();
    if (p.hints > 0) {
      p.hints -= 1;
    } else if (p.coins >= 50) {
      p.coins -= 50;
    } else {
      // Show inline notice via lost state? Easier: just highlight free for first time
      // For now, allow free if no coins (don't block UX)
    }
    await saveProgress(p);
    setHints(p.hints);
    setCoins(p.coins);

    triggerHaptic(Haptics.ImpactFeedbackStyle.Light);
    setHintCell(best.pos);
  }, [grid, winData, lost, triggerHaptic]);

  const handleRestart = useCallback(() => {
    triggerHaptic(Haptics.ImpactFeedbackStyle.Medium);
    const fresh = buildGridFromLevel(level);
    setGrid(fresh);
    setTileStates(
      fresh.map((row) =>
        row.map((cell) => ({
          cell,
          state: 'idle' as const,
          fireDelay: 0,
          direction: cell?.direction ?? null,
        }))
      )
    );
    setMoves(0);
    setHintCell(null);
    setWinData(null);
    setLost(false);
    isAnimatingRef.current = false;
  }, [level, triggerHaptic]);

  const handleNext = useCallback(() => {
    if (isDaily) {
      router.replace('/daily');
      return;
    }
    const nextId = Math.min(level.id + 1, LEVELS.length);
    if (nextId === level.id) {
      router.replace('/levels');
    } else {
      router.replace(`/game?levelId=${nextId}`);
    }
  }, [level, router, isDaily]);

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      {/* Top HUD */}
      <View style={styles.hud}>
        <TouchableOpacity
          onPress={() => router.replace('/levels')}
          style={styles.iconBtn}
          testID="back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>

        <View style={styles.hudCenter}>
          <Text style={styles.hudLevelLabel}>LEVEL {level.id}</Text>
          <Text style={styles.hudLevelName}>{level.name}</Text>
        </View>

        <TouchableOpacity
          onPress={() => setPaused(true)}
          style={styles.iconBtn}
          testID="pause-button"
        >
          <Ionicons name="pause" size={22} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      {/* Stat strip */}
      <View style={styles.statStrip}>
        <StatBox label="MOVES" value={`${movesLeft}/${level.maxMoves}`} color={COLORS.primary} testID="moves-stat" />
        <StatBox label="LEFT" value={`${remaining}`} color={COLORS.secondary} testID="remaining-stat" />
        <StatBox label="BEST" value={`${level.optimalMoves}`} color={COLORS.success} testID="optimal-stat" />
      </View>

      {/* Board */}
      <View style={styles.boardWrap}>
        <View
          style={[
            styles.board,
            {
              width: boardWidth,
              height: boardWidth,
              padding: boardPadding,
            },
          ]}
          testID="game-board"
        >
          {tileStates.map((row, ri) => (
            <View key={ri} style={styles.boardRow}>
              {row.map((tile, ci) => (
                <TouchableOpacity
                  key={`${ri}-${ci}`}
                  activeOpacity={tile.cell ? 0.7 : 1}
                  onPress={() => handleTilePress(ri, ci)}
                  style={[
                    styles.cellWrap,
                    {
                      width: tileSize,
                      height: tileSize,
                      marginRight: ci < row.length - 1 ? 6 : 0,
                      marginBottom: ri < tileStates.length - 1 ? 6 : 0,
                    },
                  ]}
                  testID={`tile-${ri}-${ci}`}
                >
                  <View
                    style={[
                      styles.cellBg,
                      { width: tileSize, height: tileSize },
                      tile.cell && styles.cellBgFilled,
                    ]}
                  />
                  <ArrowTile
                    direction={tile.direction}
                    size={tileSize}
                    state={tile.state}
                    fireDelay={tile.fireDelay}
                    highlight={
                      hintCell !== null && hintCell.row === ri && hintCell.col === ci
                    }
                    testID={`arrow-${ri}-${ci}`}
                  />
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </View>
      </View>

      {/* Bottom controls */}
      <View style={styles.bottomControls}>
        <TouchableOpacity
          style={styles.controlBtn}
          onPress={handleRestart}
          testID="restart-button"
        >
          <Ionicons name="refresh" size={20} color={COLORS.text} />
          <Text style={styles.controlBtnText}>Restart</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.controlBtn, styles.hintBtn]}
          onPress={handleHint}
          testID="hint-button"
        >
          <Ionicons name="bulb" size={20} color={COLORS.warning} />
          <Text style={[styles.controlBtnText, { color: COLORS.warning }]}>
            Hint {hints > 0 ? `(${hints})` : '· 50¢'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* WIN MODAL */}
      <Modal visible={!!winData} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} testID="win-modal">
            <Text style={styles.modalEyebrow}>LEVEL COMPLETE</Text>
            <Text style={styles.modalTitle}>{level.name}</Text>
            <View style={{ marginVertical: SPACING.lg }}>
              <StarRow count={winData?.stars ?? 0} size={42} spacing={8} />
            </View>
            <View style={styles.rewardRow}>
              <Ionicons name="cash" size={20} color={COLORS.coin} />
              <Text style={styles.rewardText}>+{winData?.coins ?? 0} coins</Text>
            </View>
            <View style={styles.modalActions}>
              <GameButton
                label="REPLAY"
                variant="ghost"
                small
                onPress={handleRestart}
                testID="win-replay-button"
              />
              <GameButton
                label="NEXT"
                variant="primary"
                small
                onPress={handleNext}
                testID="win-next-button"
                icon={<Ionicons name="play-forward" size={14} color="#000" />}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* LOSE MODAL */}
      <Modal visible={lost} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} testID="lose-modal">
            <Text style={[styles.modalEyebrow, { color: COLORS.error }]}>OUT OF MOVES</Text>
            <Text style={styles.modalTitle}>Try Again?</Text>
            <Text style={styles.modalSub}>
              {remaining} arrow{remaining === 1 ? '' : 's'} left on the board.
            </Text>
            <View style={styles.modalActions}>
              <GameButton
                label="MENU"
                variant="ghost"
                small
                onPress={() => router.replace('/levels')}
                testID="lose-menu-button"
              />
              <GameButton
                label="RETRY"
                variant="secondary"
                small
                onPress={handleRestart}
                testID="lose-retry-button"
                icon={<Ionicons name="refresh" size={14} color="#000" />}
              />
            </View>
          </View>
        </View>
      </Modal>

      {/* PAUSE MODAL */}
      <Modal visible={paused} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard} testID="pause-modal">
            <Text style={styles.modalEyebrow}>PAUSED</Text>
            <Text style={styles.modalTitle}>Take a Breath</Text>
            <View style={[styles.modalActions, { flexDirection: 'column', gap: SPACING.sm }]}>
              <GameButton
                label="RESUME"
                variant="primary"
                onPress={() => setPaused(false)}
                testID="pause-resume-button"
              />
              <GameButton
                label="RESTART"
                variant="ghost"
                small
                onPress={() => {
                  setPaused(false);
                  handleRestart();
                }}
                testID="pause-restart-button"
              />
              <GameButton
                label="QUIT"
                variant="danger"
                small
                onPress={() => router.replace('/levels')}
                testID="pause-quit-button"
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

function StatBox({
  label,
  value,
  color,
  testID,
}: {
  label: string;
  value: string;
  color: string;
  testID?: string;
}) {
  return (
    <View style={[styles.statBox, { borderColor: color + '40' }]} testID={testID}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  hud: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  hudCenter: {
    flex: 1,
    alignItems: 'center',
  },
  hudLevelLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '700',
  },
  hudLevelName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 1,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  statStrip: {
    flexDirection: 'row',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
    marginBottom: SPACING.md,
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 22,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '700',
    marginTop: 2,
  },
  boardWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  board: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 24,
  },
  boardRow: {
    flexDirection: 'row',
  },
  cellWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  cellBg: {
    position: 'absolute',
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.02)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.05)',
  },
  cellBgFilled: {
    backgroundColor: 'rgba(0, 229, 255, 0.04)',
  },
  bottomControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingBottom: SPACING.md,
  },
  controlBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(255,255,255,0.05)',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
  },
  hintBtn: {
    borderColor: 'rgba(255,234,0,0.3)',
  },
  controlBtnText: {
    color: COLORS.text,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 0.5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    padding: SPACING.lg,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.primary + '40',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.5,
    shadowRadius: 30,
    shadowOffset: { width: 0, height: 0 },
    elevation: 20,
  },
  modalEyebrow: {
    color: COLORS.primary,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 8,
  },
  modalTitle: {
    color: COLORS.text,
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 1,
    textAlign: 'center',
  },
  modalSub: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  rewardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'rgba(255,215,0,0.1)',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,215,0,0.3)',
  },
  rewardText: {
    color: COLORS.coin,
    fontWeight: '900',
    fontSize: 14,
  },
  modalActions: {
    flexDirection: 'row',
    gap: SPACING.md,
    marginTop: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
