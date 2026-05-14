import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { StyleSheet, View, Platform } from 'react-native';
import { COLORS } from '../../src/theme';

function TabIcon({
  name,
  focused,
  color,
}: {
  name: keyof typeof Ionicons.glyphMap;
  focused: boolean;
  color: string;
}) {
  return (
    <View style={[styles.tabIconWrap, focused && styles.tabIconWrapActive]}>
      <Ionicons name={name} size={22} color={color} />
      {focused ? <View style={styles.activeDot} /> : null}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarShowLabel: true,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '800',
          letterSpacing: 1.2,
          marginTop: -2,
        },
        tabBarStyle: {
          position: 'absolute',
          backgroundColor:
            Platform.OS === 'web' ? 'rgba(10,10,24,0.85)' : 'transparent',
          borderTopWidth: 1,
          borderTopColor: 'rgba(0,229,255,0.12)',
          height: 70,
          paddingTop: 6,
          paddingBottom: Platform.OS === 'ios' ? 18 : 8,
        },
        tabBarBackground:
          Platform.OS === 'web'
            ? undefined
            : () => (
                <BlurView
                  tint="dark"
                  intensity={60}
                  style={StyleSheet.absoluteFill}
                />
              ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'HOME',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon name={focused ? 'home' : 'home-outline'} focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="daily"
        options={{
          title: 'DAILY',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon name={focused ? 'flash' : 'flash-outline'} focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="leaderboard"
        options={{
          title: 'RANKS',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon name={focused ? 'trophy' : 'trophy-outline'} focused={focused} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'SHOP',
          tabBarIcon: ({ focused, color }) => (
            <TabIcon name={focused ? 'bag-handle' : 'bag-handle-outline'} focused={focused} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabIconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 40,
    height: 32,
    borderRadius: 16,
  },
  tabIconWrapActive: {
    backgroundColor: 'rgba(0,229,255,0.08)',
  },
  activeDot: {
    position: 'absolute',
    bottom: -2,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOpacity: 0.8,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 0 },
  },
});
