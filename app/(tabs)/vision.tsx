import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaWrapper } from '../../src/components/SafeAreaWrapper';
import { ThemedView } from '../../src/components/ThemedView';
import { ThemedText } from '../../src/components/ThemedText';
import { VisionCard } from '../../src/components/VisionCard';
import { VisionForm } from '../../src/components/VisionForm';
import { ConfirmDialog } from '../../src/components/ConfirmDialog';
import { EmptyState } from '../../src/components/EmptyState';
import { Header } from '../../src/components/Header';
import { useTheme } from '../../src/theme/ThemeContext';
import { useVisionStore } from '../../src/store/useVisionStore';
import { Vision, CreateVisionInput } from '../../src/types/vision';

export default function VisionScreen() {
  const { spacing } = useTheme();
  const visions = useVisionStore((state) => state.visions);
  const addVision = useVisionStore((state) => state.addVision);
  const updateVision = useVisionStore((state) => state.updateVision);
  const deleteVision = useVisionStore((state) => state.deleteVision);

  const [showForm, setShowForm] = useState(false);
  const [editingVision, setEditingVision] = useState<Vision | undefined>();
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleCreate = () => {
    setEditingVision(undefined);
    setShowForm(true);
  };

  const handleEdit = (vision: Vision) => {
    setEditingVision(vision);
    setShowForm(true);
  };

  const handleSubmit = (input: CreateVisionInput) => {
    if (editingVision) {
      updateVision(editingVision.id, input);
    } else {
      addVision(input);
    }
  };

  const handleDelete = () => {
    if (deleteConfirmId) {
      deleteVision(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  const activeVisions = visions.filter(v => v.status === 'active');
  const achievedVisions = visions.filter(v => v.status === 'achieved');

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}>
        <Header title="Vision" onAdd={handleCreate} />

        {visions.length === 0 ? (
          <EmptyState
            icon="eye"
            title="No Vision Yet"
            description="Define your long-term vision. What do you want to achieve in life?"
            buttonText="Create Your Vision"
            onPress={handleCreate}
          />
        ) : (
          <>
            {activeVisions.length > 0 && (
              <>
                <ThemedText variant="h2" style={{ marginBottom: spacing.sm }}>
                  Active ({activeVisions.length})
                </ThemedText>
                {activeVisions.map((vision) => (
                  <VisionCard
                    key={vision.id}
                    vision={vision}
                    onPress={handleEdit}
                    onDelete={(id) => setDeleteConfirmId(id)}
                  />
                ))}
              </>
            )}
            {achievedVisions.length > 0 && (
              <>
                <ThemedText variant="h2" style={{ marginTop: spacing.lg, marginBottom: spacing.sm }}>
                  Achieved ({achievedVisions.length})
                </ThemedText>
                {achievedVisions.map((vision) => (
                  <VisionCard
                    key={vision.id}
                    vision={vision}
                    onPress={handleEdit}
                    onDelete={(id) => setDeleteConfirmId(id)}
                  />
                ))}
              </>
            )}
          </>
        )}
      </ScrollView>

      <VisionForm
        visible={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleSubmit}
        initialData={editingVision}
      />

      <ConfirmDialog
        visible={deleteConfirmId !== null}
        title="Delete Vision"
        message="Are you sure you want to delete this vision?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirmId(null)}
      />
    </SafeAreaWrapper>
  );
};