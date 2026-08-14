import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../src/theme/ThemeContext';
import { Platform } from 'react-native';

export default function TabLayout() {
  const { colors, isDark } = useTheme();
  const tabBgColor = isDark ? '#1C1C1E' : '#FFFFFF';

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#A78BFA',
        tabBarInactiveTintColor: '#4A4A6A',
        tabBarStyle: {
          backgroundColor: '#0D0D20',
          borderTopColor: '#7C3AED30',
          borderTopWidth: 1,
          height: 105,
          paddingBottom: 30,
          paddingTop: 8,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: 0,
          marginTop: 0,
        },
        tabBarIconStyle: {
          marginTop: 0,
          marginBottom: -4,
        },
        headerStyle: {
          backgroundColor: '#0A0A1A',
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: '#E2E8F0',
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 20,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: 'Goals',
          tabBarIcon: ({ color }) => (
            <Ionicons name="flag" size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="habits"
        options={{
          title: 'Habits',
          tabBarIcon: ({ color }) => (
            <Ionicons name="repeat" size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="achievements"
        options={{
          title: 'Progress',
          tabBarIcon: ({ color }) => (
            <Ionicons name="trophy" size={20} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color }) => (
            <Ionicons name="settings-outline" size={20} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}