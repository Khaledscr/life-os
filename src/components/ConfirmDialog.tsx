import React from 'react';
import { Modal, TouchableOpacity, View } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';

interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  visible,
  title,
  message,
  onConfirm,
  onCancel,
}) => {
  const { colors, spacing } = useTheme();

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <ThemedView variant="surface" style={{ margin: spacing.lg, borderRadius: 16, padding: spacing.lg, width: '80%' }}>
          <ThemedText variant="h2" style={{ marginBottom: spacing.sm }}>
            {title}
          </ThemedText>
          <ThemedText variant="body" color="textSecondary" style={{ marginBottom: spacing.lg }}>
            {message}
          </ThemedText>
          
          <View style={{ flexDirection: 'row', gap: spacing.sm }}>
            <TouchableOpacity
              onPress={onCancel}
              style={{
                flex: 1,
                padding: spacing.md,
                borderRadius: 8,
                backgroundColor: colors.border,
                alignItems: 'center',
              }}
            >
              <ThemedText variant="body">Cancel</ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={onConfirm}
              style={{
                flex: 1,
                padding: spacing.md,
                borderRadius: 8,
                backgroundColor: colors.error,
                alignItems: 'center',
              }}
            >
              <ThemedText variant="body" style={{ color: '#FFFFFF' }}>
                Delete
              </ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>
      </View>
    </Modal>
  );
};