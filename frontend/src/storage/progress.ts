import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProgress, LevelProgress } from '../game/types';

const STORAGE_KEY = '@arrows_puzzle_progress_v1';

const DEFAULT_PROGRESS: UserProgress = {
  userId: '',
  coins: 100,
  hints: 3,
  levels: {},
  totalStars: 0,
  soundEnabled: true,
  musicEnabled: true,
  hapticsEnabled: true,
};

function generateUserId(): string {
  return 'u_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

export async function loadProgress(): Promise<UserProgress> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = { ...DEFAULT_PROGRESS, userId: generateUserId() };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw) as UserProgress;
    if (!parsed.userId) parsed.userId = generateUserId();
    return { ...DEFAULT_PROGRESS, ...parsed };
  } catch {
    return { ...DEFAULT_PROGRESS, userId: generateUserId() };
  }
}

export async function saveProgress(progress: UserProgress): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore
  }
}

export function totalStarsOf(levels: Record<number, LevelProgress>): number {
  return Object.values(levels).reduce((sum, l) => sum + (l.stars || 0), 0);
}

export async function recordLevelResult(
  progress: UserProgress,
  levelId: number,
  stars: number,
  movesUsed: number,
  coinsEarned: number
): Promise<UserProgress> {
  const prev = progress.levels[levelId];
  const newLevel: LevelProgress = {
    levelId,
    stars: Math.max(prev?.stars ?? 0, stars),
    bestMoves:
      prev && prev.completed
        ? Math.min(prev.bestMoves, movesUsed)
        : movesUsed,
    completed: true,
  };
  const newLevels = { ...progress.levels, [levelId]: newLevel };
  const next: UserProgress = {
    ...progress,
    levels: newLevels,
    totalStars: totalStarsOf(newLevels),
    coins: progress.coins + coinsEarned,
  };
  await saveProgress(next);
  return next;
}

export async function resetProgress(): Promise<UserProgress> {
  const fresh = { ...DEFAULT_PROGRESS, userId: generateUserId() };
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  return fresh;
}
