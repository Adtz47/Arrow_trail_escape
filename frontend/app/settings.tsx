import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Switch,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SPACING } from '../src/theme';
import { GameButton } from '../src/components/GameButton';
import { loadProgress, saveProgress, resetProgress } from '../src/storage/progress';
import { setSoundEnabled, setMusicEnabled } from '../src/audio/sounds';
import { useAuth } from '../src/auth/AuthContext';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const [sound, setSound] = useState(true);
  const [music, setMusic] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [userId, setUserId] = useState('');

  useEffect(() => {
    loadProgress().then((p) => {
      setSound(p.soundEnabled);
      setMusic(p.musicEnabled);
      setHaptics(p.hapticsEnabled);
      setUserId(p.userId);
    });
  }, []);

  const update = async (patch: any) => {
    const p = await loadProgress();
    await saveProgress({ ...p, ...patch });
  };

  const handleReset = () => {
    Alert.alert(
      'Reset Progress?',
      'This will erase all your stars, coins, and unlocked levels. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            const fresh = await resetProgress();
            setUserId(fresh.userId);
            router.replace('/');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <LinearGradient colors={['#050510', '#0A0820', '#050510']} style={StyleSheet.absoluteFill} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.replace('/')}
          style={styles.iconBtn}
          testID="settings-back-button"
        >
          <Ionicons name="chevron-back" size={22} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.title}>SETTINGS</Text>
        <View style={{ width: 42 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Row
          icon="volume-high"
          label="Sound Effects"
          value={sound}
          onChange={(v) => {
            setSound(v);
            setSoundEnabled(v);
            update({ soundEnabled: v });
          }}
          testID="settings-sound-switch"
        />
        <Row
          icon="musical-notes"
          label="Background Music"
          value={music}
          onChange={(v) => {
            setMusic(v);
            setMusicEnabled(v);
            update({ musicEnabled: v });
          }}
          testID="settings-music-switch"
        />
        <Row
          icon="phone-portrait"
          label="Haptic Feedback"
          value={haptics}
          onChange={(v) => {
            setHaptics(v);
            update({ hapticsEnabled: v });
          }}
          testID="settings-haptics-switch"
        />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>HOW TO PLAY</Text>
          <View style={styles.tipCard}>
            <Tip num="1" text="Tap any arrow to fire it in its pointed direction." />
            <Tip num="2" text="Arrows trigger every other arrow in their path — creating chain reactions." />
            <Tip num="3" text="Clear ALL arrows from the board within the move limit." />
            <Tip num="4" text="Fewer moves = more stars. 3 stars unlock bonus coins." />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ABOUT</Text>
          <View style={styles.tipCard}>
            <Text style={styles.aboutText}>Arrows Puzzle Escape v1.0</Text>
            <Text style={styles.aboutSub}>Player ID: {userId.slice(0, 12)}…</Text>
          </View>
        </View>

        <View style={{ marginTop: SPACING.xl, alignItems: 'center' }}>
          <GameButton
            label="RESET PROGRESS"
            variant="danger"
            small
            onPress={handleReset}
            testID="settings-reset-button"
            icon={<Ionicons name="trash" size={14} color="#000" />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({
  icon,
  label,
  value,
  onChange,
  testID,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
  testID?: string;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.rowLeft}>
        <View style={styles.rowIcon}>
          <Ionicons name={icon} size={20} color={COLORS.primary} />
        </View>
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: '#2A2B36', true: COLORS.primary + '80' }}
        thumbColor={value ? COLORS.primary : '#666'}
        testID={testID}
      />
    </View>
  );
}

function Tip({ num, text }: { num: string; text: string }) {
  return (
    <View style={styles.tipRow}>
      <View style={styles.tipNum}>
        <Text style={styles.tipNumText}>{num}</Text>
      </View>
      <Text style={styles.tipText}>{text}</Text>
    </View>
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
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(0,229,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  section: {
    marginTop: SPACING.xl,
  },
  sectionTitle: {
    color: COLORS.textMuted,
    fontSize: 11,
    letterSpacing: 3,
    fontWeight: '800',
    marginBottom: SPACING.sm,
    marginLeft: 4,
  },
  tipCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    gap: SPACING.sm,
  },
  tipRow: {
    flexDirection: 'row',
    gap: SPACING.sm,
    alignItems: 'flex-start',
  },
  tipNum: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipNumText: {
    color: '#000',
    fontWeight: '900',
    fontSize: 12,
  },
  tipText: {
    flex: 1,
    color: COLORS.text,
    fontSize: 13,
    lineHeight: 19,
  },
  aboutText: {
    color: COLORS.text,
    fontWeight: '800',
    fontSize: 14,
  },
  aboutSub: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 4,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.primary + '30',
  },
  userAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,229,255,0.1)',
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userName: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '800',
  },
  userEmail: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  signOutBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,0,60,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
