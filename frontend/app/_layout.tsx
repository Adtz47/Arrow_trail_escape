import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { View } from 'react-native';
import { COLORS } from '../src/theme';
import { AuthProvider } from '../src/auth/AuthContext';
import { initAudio, playMusic } from '../src/audio/sounds';
import { loadProgress } from '../src/storage/progress';
import { initAds } from '../src/ads/rewarded';
import { preloadInterstitial } from '../src/ads/interstitial';

export default function RootLayout() {
  useEffect(() => {
    void initAds();
    preloadInterstitial();
    (async () => {
      try {
        const p = await loadProgress();
        await initAudio(p.soundEnabled, p.musicEnabled);
        if (p.musicEnabled) void playMusic();
      } catch {
        // ignore
      }
    })();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: COLORS.bg }}>
      <SafeAreaProvider>
        <AuthProvider>
          <View style={{ flex: 1, backgroundColor: COLORS.bg }}>
            <StatusBar style="light" />
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: COLORS.bg },
                animation: 'fade',
              }}
            />
          </View>
        </AuthProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
