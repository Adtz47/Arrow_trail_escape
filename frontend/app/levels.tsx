import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { LEVELS } from '../src/data/levels';
import { loadProgress } from '../src/storage/progress';
import { UserProgress } from '../src/game/types';
import { COLORS, SPACING } from '../src/theme';

const SCREEN_WIDTH = Dimensions.get('window').width;
const COLS = 4;
const ITEM_GAP = SPACING.md;
const ITEM_SIZE = Math.floor((SCREEN_WIDTH - SPACING.lg * 2 - ITEM_GAP * (COLS - 1)) / COLS);

export default function LevelsScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadProgress().then(setProgress);
    }, [])
  );

  const lastCompletedId = progress
    ? Object.values(progress.levels)
        .filter((l) => l.completed)
        .map((l) => l.levelId)
        .sort((a, b) => b - a)[0] ?? 0
    : 0;

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          style={styles.iconBtn}
          testID="levels-back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>SELECT LEVEL</Text>
        <View style={styles.iconBtn}>
          <Ionicons name="star" size={16} color={COLORS.star} />
          <Text style={styles.headerStar} testID="levels-total-stars">
            {progress?.totalStars ?? 0}
          </Text>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.grid}>
          {LEVELS.map((level) => {
            const lp = progress?.levels[level.id];
            const isLocked = level.id > lastCompletedId + 1;
            const stars = lp?.stars ?? 0;
            const completed = lp?.completed ?? false;

            return (
              <TouchableOpacity
                key={level.id}
                activeOpacity={isLocked ? 1 : 0.7}
                onPress={() => {
                  if (!isLocked) router.replace(`/game?levelId=${level.id}`);
                }}
                disabled={isLocked}
                style={[
                  styles.levelCard,
                  {
                    width: ITEM_SIZE,
                    height: ITEM_SIZE,
                  },
                  isLocked && styles.levelCardLocked,
                  completed && styles.levelCardCompleted,
                ]}
                testID={`level-${level.id}-button`}
              >
                {isLocked ? (
                  <Ionicons name="lock-closed" size={26} color={COLORS.textDim} />
                ) : (
                  <>
                    <Text
                      style={[
                        styles.levelNumber,
                        completed && { color: COLORS.primary },
                      ]}
                    >
                      {level.id}
                    </Text>
                    <View style={styles.starsRow}>
                      {[1, 2, 3].map((i) => (
                        <Ionicons
                          key={i}
                          name="star"
                          size={11}
                          color={i <= stars ? COLORS.star : COLORS.starEmpty}
                          style={i <= stars ? styles.starGlow : undefined}
                        />
                      ))}
                    </View>
                  </>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    gap: SPACING.sm,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 3,
    textShadowColor: COLORS.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  iconBtn: {
    minWidth: 42,
    height: 42,
    paddingHorizontal: 10,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  headerStar: {
    color: COLORS.star,
    fontWeight: '900',
    fontSize: 13,
  },
  scroll: {
    padding: SPACING.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: ITEM_GAP,
  },
  levelCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  levelCardLocked: {
    opacity: 0.4,
    borderColor: COLORS.starEmpty,
  },
  levelCardCompleted: {
    borderColor: COLORS.primary + '60',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  levelNumber: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: '900',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 2,
  },
  starGlow: {
    textShadowColor: COLORS.star,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
});
