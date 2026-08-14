import { Stack } from 'expo-router';
import { View } from 'react-native';
import React from 'react';
import { ThemeProvider } from '../src/theme/ThemeContext';
import { Toast } from '../src/components/Toast';
import { useTheme } from '../src/theme/ThemeContext';

function RootLayoutNav() {
  const { colors } = useTheme();

  return (
    <View style={{ flex: 1 }}>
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
