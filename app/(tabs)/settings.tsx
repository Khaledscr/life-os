import React from 'react';
import { ScrollView, Switch, View, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaWrapper } from '../../src/components/SafeAreaWrapper';
import { ThemedView } from '../../src/components/ThemedView';
import { ThemedText } from '../../src/components/ThemedText';
import { useTheme } from '../../src/theme/ThemeContext';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const { colors, spacing, isDark, toggleTheme } = useTheme();

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <ThemedText variant="h1" style={{ marginBottom: spacing.lg }}>
          Settings
        </ThemedText>

        {/* About */}
        <ThemedText variant="h2" style={{ marginBottom: spacing.sm }}>
          About
        </ThemedText>
        <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm }}>
            <Ionicons name="information-circle" size={20} color={colors.primary} style={{ marginRight: spacing.sm }} />
            <View style={{ flex: 1 }}>
              <ThemedText variant="body">Life OS</ThemedText>
              <ThemedText variant="caption" color="textSecondary">
                Version 1.0.0
              </ThemedText>
            </View>
          </View>
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.sm }} />
          
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.sm }} />
          <ThemedText variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>
            Built with React Native & Expo
          </ThemedText>
        </ThemedView>

        {/* Danger Zone */}
        <ThemedText variant="h2" style={{ marginBottom: spacing.sm }}>
          Danger Zone
        </ThemedText>
        <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16, marginBottom: spacing.lg }}>
          <TouchableOpacity
            onPress={() => {
              Alert.alert(
                'Reset App',
                'This will delete ALL data. This cannot be undone.',
                [
                  { text: 'Cancel', style: 'cancel' },
                  {
                    text: 'Reset Everything',
                    style: 'destructive',
                    onPress: async () => {
                      try {
                        await AsyncStorage.clear();
                        Alert.alert('Done', 'App reset successfully! Close and reopen the app.');
                      } catch (e) {
                        Alert.alert('Error', 'Could not reset app.');
                      }
                    }
                  },
                ]
              );
            }}
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm }}
          >
            <Ionicons name="trash" size={20} color={colors.error} style={{ marginRight: spacing.sm }} />
            <ThemedText variant="body" style={{ color: colors.error }}>Reset App (Clear All Data)</ThemedText>
          </TouchableOpacity>
        </ThemedView>
      </ScrollView>
    </SafeAreaWrapper>
  );
};