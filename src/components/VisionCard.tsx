import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ThemedView } from './ThemedView';
import { ThemedText } from './ThemedText';
import { useTheme } from '../theme/ThemeContext';
import { Vision, VISION_CATEGORIES } from '../types/vision';
import { Ionicons } from '@expo/vector-icons';

interface VisionCardProps {
  vision: Vision;
  onPress: (vision: Vision) => void;
  onDelete: (id: string) => void;
}

export const VisionCard: React.FC<VisionCardProps> = ({ vision, onPress, onDelete }) => {
  const { colors, spacing } = useTheme();
  const category = VISION_CATEGORIES.find(c => c.key === vision.category);

  const getStatusColor = () => {
    switch (vision.status) {
      case 'active': return colors.primary;
      case 'achieved': return colors.success;
      case 'archived': return colors.textSecondary;
    }
  };

  return (
    <ThemedView
      variant="surface"
      style={{
        padding: spacing.md,
        borderRadius: 12,
        marginBottom: spacing.sm,
        borderLeftWidth: 4,
        borderLeftColor: getStatusColor(),
        opacity: vision.status === 'archived' ? 0.6 : 1,
      }}
    >
      <TouchableOpacity onPress={() => onPress(vision)}>
        <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              backgroundColor: getStatusColor() + '20',
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: spacing.md,
            }}
          >
            <Ionicons name={category?.icon || 'ellipsis-horizontal'} size={20} color={getStatusColor()} />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="h3">{vision.title}</ThemedText>
            {vision.description ? (
              <ThemedText variant="body" color="textSecondary" numberOfLines={2} style={{ marginTop: 4 }}>
                {vision.description}
              </ThemedText>
            ) : null}
            <View style={{ flexDirection: 'row', gap: spacing.md, marginTop: spacing.xs }}>
              <ThemedText variant="caption" color="textSecondary">
                {category?.label}
              </ThemedText>
              <ThemedText variant="caption" color="textSecondary" style={{ textTransform: 'capitalize' }}>
                {vision.status}
              </ThemedText>
            </View>
          </View>
        </View>
      </TouchableOpacity>

      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: spacing.sm, gap: spacing.sm }}>
        <TouchableOpacity
          onPress={() => onDelete(vision.id)}
          style={{
            paddingHorizontal: spacing.md,
            paddingVertical: spacing.xs,
            borderRadius: 8,
            backgroundColor: colors.error,
          }}
        >
          <ThemedText variant="label" style={{ color: '#FFFFFF' }}>Delete</ThemedText>
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
};