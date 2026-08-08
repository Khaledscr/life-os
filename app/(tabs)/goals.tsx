import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { SafeAreaWrapper } from '../../src/components/SafeAreaWrapper';
import { ThemedView } from '../../src/components/ThemedView';
import { ThemedText } from '../../src/components/ThemedText';
import { GoalCard } from '../../src/components/GoalCard';
import { GoalForm } from '../../src/components/GoalForm';
import { ConfirmDialog } from '../../src/components/ConfirmDialog';
import { EmptyState } from '../../src/components/EmptyState';
import { Header } from '../../src/components/Header';
import { useTheme } from '../../src/theme/ThemeContext';
import { useGoalStore } from '../../src/store/useGoalStore';
import { useHabitStore } from '../../src/store/useHabitStore';
import { Goal, CreateGoalInput, UpdateGoalInput } from '../../src/types/goal';

export default function GoalsScreen() {
  const { colors, spacing } = useTheme();
  const goals = useGoalStore((state) => state.goals);
  const addGoal = useGoalStore((state) => state.addGoal);
  const updateGoal = useGoalStore((state) => state.updateGoal);
  const deleteGoal = useGoalStore((state) => state.deleteGoal);
  const toggleComplete = useGoalStore((state) => state.toggleComplete);
  const getHabitsByGoal = useHabitStore((state) => state.getHabitsByGoal);
  
  const [showForm, setShowForm] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | undefined>();
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const handleCreateGoal = () => {
    setEditingGoal(undefined);
    setShowForm(true);
  };

  const handleEditGoal = (goal: Goal) => {
    setEditingGoal(goal);
    setShowForm(true);
  };

  const handleSubmit = (input: CreateGoalInput | UpdateGoalInput) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, input as UpdateGoalInput);
    } else {
      addGoal(input as CreateGoalInput);
    }
  };

  const handleDeleteConfirm = (id: string) => {
    setDeleteConfirmId(id);
  };

  const handleDelete = () => {
    if (deleteConfirmId) {
      deleteGoal(deleteConfirmId);
      setDeleteConfirmId(null);
    }
  };

  const activeGoals = goals.filter((g) => !g.completed);
  const completedGoals = goals.filter((g) => g.completed);

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}>
        <Header title="Goals" onAdd={handleCreateGoal} />

        {goals.length === 0 ? (
          <EmptyState
            icon="flag"
            title="No Goals Yet"
            description="Start by creating your first goal. Goals help you track what you want to achieve."
            buttonText="Create Your First Goal"
            onPress={handleCreateGoal}
          />
        ) : (
          <>
            {activeGoals.length > 0 && (
              <>
                <ThemedText variant="h2" style={{ marginBottom: spacing.sm }}>
                  Active ({activeGoals.length})
                </ThemedText>
                {activeGoals.map((goal) => {
                  const linkedHabits = getHabitsByGoal(goal.id);
                  return (
                    <GoalCard
                      key={goal.id}
                      goal={goal}
                      onPress={handleEditGoal}
                      onToggleComplete={toggleComplete}
                      onDelete={handleDeleteConfirm}
                      linkedHabitsCount={linkedHabits.length}
                    />
                  );
                })}
              </>
            )}

            {completedGoals.length > 0 && (
              <>
                <ThemedText variant="h2" style={{ marginTop: spacing.lg, marginBottom: spacing.sm }}>
                  Completed ({completedGoals.length})
                </ThemedText>
                {completedGoals.map((goal) => {
                  const linkedHabits = getHabitsByGoal(goal.id);
                  return (
                    <GoalCard
                      key={goal.id}
                      goal={goal}
                      onPress={handleEditGoal}
                      onToggleComplete={toggleComplete}
                      onDelete={handleDeleteConfirm}
                      linkedHabitsCount={linkedHabits.length}
                    />
                  );
                })}
              </>
            )}
          </>
        )}
      </ScrollView>

      <GoalForm
        visible={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleSubmit}
        initialData={editingGoal}
      />

      <ConfirmDialog
        visible={deleteConfirmId !== null}
        title="Delete Goal"
        message="Are you sure you want to delete this goal?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirmId(null)}
      />
    </SafeAreaWrapper>
  );
};