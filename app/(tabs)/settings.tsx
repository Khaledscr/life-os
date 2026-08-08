import React from 'react';
import { ScrollView, Switch, View, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaWrapper } from '../../src/components/SafeAreaWrapper';
import { ThemedView } from '../../src/components/ThemedView';
import { ThemedText } from '../../src/components/ThemedText';
import { NotificationSettings } from '../../src/components/NotificationSettings';
import { useTheme } from '../../src/theme/ThemeContext';
import { useReducedModeStore } from '../../src/store/useReducedModeStore';
import { exportAllData, downloadData, importAllData } from '../../src/utils/dataExport';
import { Ionicons } from '@expo/vector-icons';
import * as Updates from 'expo-updates';

export default function SettingsScreen() {
  const { colors, spacing, isDark, toggleTheme } = useTheme();
  const { enabled: reducedMode, toggleReducedMode } = useReducedModeStore();

  const handleExport = () => {
    try {
      const data = exportAllData();
      const filename = `life-os-backup-${new Date().toISOString().split('T')[0]}.json`;
      downloadData(data, filename);
    } catch (error) {
      Alert.alert('Error', 'Failed to export data.');
    }
  };

  const handleImport = () => {
    if (typeof window === 'undefined') return;
    
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e: any) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const result = importAllData(event.target?.result as string);
          if (result) {
            Alert.alert('Success', 'Data imported successfully!');
            window.location.reload();
          }
        } catch (error: any) {
          Alert.alert('Import Failed', error.message || 'Could not import data.');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleClearData = () => {
    if (typeof window !== 'undefined') {
      const confirmed = window.confirm('This will delete ALL your data. This cannot be undone. Are you sure?');
      if (confirmed) {
        localStorage.clear();
        window.location.reload();
      }
    }
  };

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg }}>
        <ThemedText variant="h1" style={{ marginBottom: spacing.lg }}>
          Settings
        </ThemedText>

        {/* Reduced Mode */}
        <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16, marginBottom: spacing.lg }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: colors.warning + '20',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: spacing.md,
                }}
              >
                <Ionicons name="eye-off" size={20} color={colors.warning} />
              </View>
              <View>
                <ThemedText variant="body">Reduced Mode</ThemedText>
                <ThemedText variant="caption" color="textSecondary">
                  Show only essential habits
                </ThemedText>
              </View>
            </View>
            <Switch
              value={reducedMode}
              onValueChange={toggleReducedMode}
              trackColor={{ false: colors.border, true: colors.warning }}
              thumbColor={colors.background}
            />
          </View>
        </ThemedView>

        {/* Notifications */}
        <NotificationSettings />

        {/* Appearance */}
        <ThemedText variant="h2" style={{ marginBottom: spacing.sm }}>
          Appearance
        </ThemedText>
        <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16, marginBottom: spacing.lg }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: isDark ? '#FFD60A' + '20' : '#5856D6' + '20',
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginRight: spacing.md,
                }}
              >
                <Ionicons
                  name={isDark ? 'moon' : 'sunny'}
                  size={20}
                  color={isDark ? '#FFD60A' : '#5856D6'}
                />
              </View>
              <View>
                <ThemedText variant="body">Dark Mode</ThemedText>
                <ThemedText variant="caption" color="textSecondary">
                  {isDark ? 'Dark theme active' : 'Light theme active'}
                </ThemedText>
              </View>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.background}
            />
          </View>
        </ThemedView>

        {/* Data Management */}
        <ThemedText variant="h2" style={{ marginBottom: spacing.sm }}>
          Data
        </ThemedText>
        <ThemedView variant="surface" style={{ padding: spacing.md, borderRadius: 16, marginBottom: spacing.lg }}>
          <TouchableOpacity
            onPress={handleExport}
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm }}
          >
            <Ionicons name="cloud-download" size={20} color={colors.primary} style={{ marginRight: spacing.sm }} />
            <ThemedText variant="body">Export Data</ThemedText>
          </TouchableOpacity>
          
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.xs }} />
          
          <TouchableOpacity
            onPress={handleImport}
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm }}
          >
            <Ionicons name="cloud-upload" size={20} color={colors.primary} style={{ marginRight: spacing.sm }} />
            <ThemedText variant="body">Import Data</ThemedText>
          </TouchableOpacity>
          
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.xs }} />
          
          <TouchableOpacity
            onPress={handleClearData}
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.sm }}
          >
            <Ionicons name="trash" size={20} color={colors.error} style={{ marginRight: spacing.sm }} />
            <ThemedText variant="body" style={{ color: colors.error }}>Clear All Data</ThemedText>
          </TouchableOpacity>
        </ThemedView>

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
          
          {/* Check for Updates Button */}
          <TouchableOpacity
            onPress={async () => {
              try {
                const update = await Updates.checkForUpdateAsync();
                if (update.isAvailable) {
                  await Updates.fetchUpdateAsync();
                  Alert.alert('Update Ready', 'Restart to apply?', [
                    { text: 'Later' },
                    { text: 'Restart', onPress: () => Updates.reloadAsync() },
                  ]);
                } else {
                  Alert.alert('Up to Date', 'You have the latest version.');
                }
              } catch (e: any) {
                Alert.alert('Update Error', 'Updates not configured. Please install the latest APK from the build link.');
              }
            }}
            style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.xs }}
          >
            <Ionicons name="cloud-download" size={18} color={colors.primary} style={{ marginRight: spacing.sm }} />
            <ThemedText variant="body">Check for Updates</ThemedText>
          </TouchableOpacity>
          
          <View style={{ height: 1, backgroundColor: colors.border, marginVertical: spacing.sm }} />
          <ThemedText variant="caption" color="textSecondary" style={{ textAlign: 'center' }}>
            Built with React Native & Expo
          </ThemedText>
        </ThemedView>
      </ScrollView>
    </SafeAreaWrapper>
  );
};