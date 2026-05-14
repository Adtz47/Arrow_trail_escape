import React, { useEffect, useState, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING } from '../src/theme';
import { loadProgress, saveProgress } from '../src/storage/progress';
import { UserProgress } from '../src/game/types';

type Pack = {
  id: string;
  title: string;
  subtitle: string;
  hints: number;
  coins: number;
  cost: number; // 0 = rewarded ad
  costType: 'ad' | 'coins';
  highlight?: boolean;
};

const PACKS: Pack[] = [
  {
    id: 'ad_hint',
    title: 'FREE HINT',
    subtitle: 'Watch a short ad',
    hints: 1,
    coins: 0,
    cost: 0,
    costType: 'ad',
  },
  {
    id: 'pack_hint_3',
    title: 'Hint Pack',
    subtitle: '3 hints',
    hints: 3,
    coins: 0,
    cost: 100,
    costType: 'coins',
  },
  {
    id: 'pack_hint_10',
    title: 'Hint Bundle',
    subtitle: '10 hints + 50 coins',
    hints: 10,
    coins: 50,
    cost: 300,
    costType: 'coins',
    highlight: true,
  },
  {
    id: 'ad_coins',
    title: 'BONUS COINS',
    subtitle: '+50 coins via ad',
    hints: 0,
    coins: 50,
    cost: 0,
    costType: 'ad',
  },
  {
    id: 'pack_coins_500',
    title: 'Coin Stash',
    subtitle: '+500 coins',
    hints: 0,
    coins: 500,
    cost: 0,
    costType: 'ad',
  },
];

export default function ShopScreen() {
  const router = useRouter();
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [adCooldown, setAdCooldown] = useState<number>(0);

  useFocusEffect(
    useCallback(() => {
      loadProgress().then(setProgress);
    }, [])
  );

  const handlePurchase = async (pack: Pack) => {
    const p = await loadProgress();

    if (pack.costType === 'ad') {
      // Simulate watching a rewarded ad (3-second delay)
      if (adCooldown > Date.now()) {
        Alert.alert('Hold on!', 'Please wait a few seconds before watching another ad.');
        return;
      }
      Alert.alert('Rewarded Ad', `Watching a short ad to earn ${pack.hints} hints and ${pack.coins} coins...`, [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Watch',
          onPress: async () => {
            // Simulate ad
            setTimeout(async () => {
              const fresh = await loadProgress();
              const updated = {
                ...fresh,
                hints: fresh.hints + pack.hints,
                coins: fresh.coins + pack.coins,
              };
              await saveProgress(updated);
              setProgress(updated);
              setAdCooldown(Date.now() + 5000);
              Alert.alert('Reward earned!', `+${pack.hints} hints, +${pack.coins} coins`);
            }, 1500);
          },
        },
      ]);
      return;
    }

    if (p.coins < pack.cost) {
      Alert.alert('Not enough coins', `You need ${pack.cost - p.coins} more coins. Watch an ad to earn some!`);
      return;
    }
    const updated = {
      ...p,
      coins: p.coins - pack.cost + pack.coins,
      hints: p.hints + pack.hints,
    };
    await saveProgress(updated);
    setProgress(updated);
    Alert.alert('Purchased!', `+${pack.hints} hints${pack.coins ? `, +${pack.coins} coins` : ''}`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          style={styles.iconBtn}
          testID="shop-back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>SHOP</Text>
        <View style={{ width: 42 }} />
      </View>

      <View style={styles.balanceRow}>
        <View style={styles.balanceCard} testID="shop-coins-balance">
          <Ionicons name="cash" size={20} color={COLORS.coin} />
          <Text style={styles.balanceValue}>{progress?.coins ?? 0}</Text>
          <Text style={styles.balanceLabel}>COINS</Text>
        </View>
        <View style={styles.balanceCard} testID="shop-hints-balance">
          <Ionicons name="bulb" size={20} color={COLORS.warning} />
          <Text style={styles.balanceValue}>{progress?.hints ?? 0}</Text>
          <Text style={styles.balanceLabel}>HINTS</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>POWER-UPS</Text>
        {PACKS.map((pack) => (
          <TouchableOpacity
            key={pack.id}
            activeOpacity={0.85}
            onPress={() => handlePurchase(pack)}
            style={[styles.packCard, pack.highlight && styles.packHighlight]}
            testID={`shop-pack-${pack.id}`}
          >
            <View style={styles.packIconWrap}>
              <Ionicons
                name={pack.coins > 0 && pack.hints === 0 ? 'cash' : 'bulb'}
                size={24}
                color={pack.coins > 0 && pack.hints === 0 ? COLORS.coin : COLORS.warning}
              />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.packTitle}>{pack.title}</Text>
              <Text style={styles.packSubtitle}>{pack.subtitle}</Text>
            </View>
            <View style={styles.priceBadge}>
              {pack.costType === 'ad' ? (
                <>
                  <Ionicons name="play-circle" size={14} color="#000" />
                  <Text style={styles.priceText}>AD</Text>
                </>
              ) : (
                <>
                  <Ionicons name="cash" size={12} color="#000" />
                  <Text style={styles.priceText}>{pack.cost}</Text>
                </>
              )}
            </View>
          </TouchableOpacity>
        ))}

        <Text style={[styles.sectionTitle, { marginTop: SPACING.xl }]}>DAILY REWARD</Text>
        <View style={[styles.packCard, { borderColor: COLORS.success + '60' }]}>
          <View style={[styles.packIconWrap, { backgroundColor: COLORS.success + '20' }]}>
            <Ionicons name="gift" size={24} color={COLORS.success} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.packTitle}>Daily Login</Text>
            <Text style={styles.packSubtitle}>Come back tomorrow for +25 coins</Text>
          </View>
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
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceRow: {
    flexDirection: 'row',
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.sm,
  },
  balanceCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  balanceValue: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: '900',
    fontVariant: ['tabular-nums'],
  },
  balanceLabel: {
    color: COLORS.textMuted,
    fontSize: 10,
    letterSpacing: 2,
    fontWeight: '800',
    marginLeft: 'auto',
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '800',
    marginBottom: SPACING.sm,
    marginLeft: 4,
  },
  packCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  packHighlight: {
    borderColor: COLORS.primary + '80',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  packIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255,234,0,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  packTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '800',
  },
  packSubtitle: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  priceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
  },
  priceText: {
    color: '#000',
    fontWeight: '900',
    fontSize: 13,
  },
});
