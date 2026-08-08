import React from 'react';
import { Stack } from 'expo-router';
import { View } from 'react-native';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { Toast } from '../src/components/Toast';
import { ReducedModeBanner } from '../src/components/ReducedModeBanner';
import { useNotifications } from '../src/hooks/useNotifications';
import { useTheme } from '../src/theme/ThemeContext';

function RootLayoutNav() {
  useNotifications();
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1 }}>
      <ReducedModeBanner />
      <View style={{ flex: 1 }}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen 
            name="daily-review" 
            options={{ 
              headerShown: true,
              title: 'Daily Review',
              headerStyle: { backgroundColor: colors.background },
              headerTintColor: colors.text,
              headerBackTitle: 'Back',
            }} 
          />
          <Stack.Screen 
            name="weekly-review" 
            options={{ 
              headerShown: true,
              title: 'Weekly Review',
              headerStyle: { backgroundColor: colors.background },
              headerTintColor: colors.text,
              headerBackTitle: 'Back',
            }} 
          />
        </Stack>
      </View>
      <Toast />
    </View>
  );
}

export default function RootLayout() {
  return (
    <ThemeProvider>
      <RootLayoutNav />
    </ThemeProvider>
  );
};