import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaWrapper } from '../../src/components/SafeAreaWrapper';
import { ThemedView } from '../../src/components/ThemedView';
import { ThemedText } from '../../src/components/ThemedText';
import { HabitCard } from '../../src/components/HabitCard';
import { HabitForm } from '../../src/components/HabitForm';
import { ConfirmDialog } from '../../src/components/ConfirmDialog';
import { EmptyState } from '../../src/components/EmptyState';
import { Header } from '../../src/components/Header';
import { XPToast } from '../../src/components/XPToast';
import { AchievementPopup } from '../../src/components/AchievementPopup';
import { useTheme } from '../../src/theme/ThemeContext';
import { useHabitStore } from '../../src/store/useHabitStore';
import { useGoalStore } from '../../src/store/useGoalStore';
import { useGamificationStore, Achievement } from '../../src/store/useGamificationStore';
import { Habit, CreateHabitInput } from '../../src/types/habit';
import { Ionicons } from '@expo/vector-icons';
import { useAIStore } from '../../src/store/useAIStore';

export default function HabitsScreen() {
  const { colors, spacing } = useTheme();
  const habits = useHabitStore((state) => state.habits);
  const addHabit = useHabitStore((state) => state.addHabit);
  const updateHabit = useHabitStore((state) => state.updateHabit);
  const deleteHabit = useHabitStore((state) => state.deleteHabit);
  const toggleCompletion = useHabitStore((state) => state.toggleCompletion);
  const getStreak = useHabitStore((state) => state.getStreak);
  const allGoals = useGoalStore((state) => state.goals);
  const clearAnalysis = useAIStore((state) => state.clearAnalysis);
  const { addXP, checkAchievements, newlyUnlocked, clearNewlyUnlocked, showNextAchievement } = useGamificationStore();

  
  const activeGoals = useMemo(() => allGoals.filter(g => !g.completed), [allGoals]);
  const availableGoals = useMemo(() => activeGoals.map(g => ({ id: g.id, title: g.title })), [activeGoals]);

  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const [showXP, setShowXP] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);
  const [showAchievement, setShowAchievement] = useState<Achievement | null>(null);
  const isShowingRef = useRef(false);

  const today = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter(h => h.completions.includes(today)).length;

  // Watch for new achievements
  useEffect(() => {
    if (newlyUnlocked) {
      // Capture the achievement immediately
      const achievement = { ...newlyUnlocked };
      // Clear store NOW so it doesn't re-trigger
      clearNewlyUnlocked();
      // Show popup
      setShowAchievement(achievement);
    }
  }, [newlyUnlocked]);

  // Separate effect to handle hiding
  useEffect(() => {
    if (showAchievement) {
      const timer = setTimeout(() => {
        setShowAchievement(null);
        // Show next after a short delay
        setTimeout(() => showNextAchievement(), 400);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [showAchievement]);

  // Helper to check achievements
  const runAchievementCheck = () => {
    const totalCompletions = habits.reduce((sum, h) => sum + h.completions.length, 0);
    const allStreaks = habits.map(h => getStreak(h.id));
    const bestStreak = Math.max(...allStreaks, 0);
    const todayCompletions = habits.filter(h => h.completions.includes(today)).length;
    const perfectDays = todayCompletions === habits.length && habits.length > 0 ? 1 : 0;
    
    checkAchievements({
      totalCompletions,
      bestStreak,
      habitsCount: habits.length,
      perfectDays,
    });
  };

  const handleCreateHabit = () => {
    setEditingHabit(null);
    setShowForm(true);
  };

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit);
    setShowForm(true);
  };

  const handleSubmit = (input: CreateHabitInput) => {
    if (editingHabit) {
      updateHabit(editingHabit.id, input);
    } else {
      addHabit(input);
      
      // Check achievements after creating habit
      setTimeout(() => {
        const updatedHabits = useHabitStore.getState().habits;
        const totalCompletions = updatedHabits.reduce((sum, h) => sum + h.completions.length, 0);
        const allStreaks = updatedHabits.map(h => getStreak(h.id));
        const bestStreak = Math.max(...allStreaks, 0);
        
        checkAchievements({
          totalCompletions,
          bestStreak,
          habitsCount: updatedHabits.length,
          perfectDays: 0,
        });
      }, 300);
    }
  };

  const handleDeleteConfirm = (id: string) => {
    setDeleteConfirmId(id);
  };

  const handleDelete = () => {
    if (deleteConfirmId) {
      const remainingAfterDelete = habits.filter(h => h.id !== deleteConfirmId);
      
      deleteHabit(deleteConfirmId);
      setDeleteConfirmId(null);
      
      // Clear analysis if no habits left
      if (remainingAfterDelete.length <= 1) {
        clearAnalysis();
      }
      
      runAchievementCheck();
    }
  };

  const handleToggleToday = (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    const isCompleted = habit?.completions.includes(today);
    
    // Toggle first
    toggleCompletion(habitId, today);
    
    // Award XP based on action
    if (!isCompleted) {
      const currentStreak = getStreak(habitId);
      let xpAmount = 10;
      if (currentStreak >= 30) xpAmount = 50;
      else if (currentStreak >= 7) xpAmount = 25;
      else if (currentStreak >= 3) xpAmount = 15;
      
      setEarnedXP(xpAmount);
      setShowXP(true);
      addXP(xpAmount);
    } else {
      const currentStreak = getStreak(habitId);
      let xpAmount = -10;
      if (currentStreak >= 30) xpAmount = -50;
      else if (currentStreak >= 7) xpAmount = -25;
      else if (currentStreak >= 3) xpAmount = -15;
      
      setEarnedXP(xpAmount);
      setShowXP(true);
      addXP(xpAmount);
    }

    // Check achievements after a delay (wait for state to update)
    setTimeout(() => {
      const updatedHabits = useHabitStore.getState().habits;
      const totalCompletions = updatedHabits.reduce((sum, h) => sum + h.completions.length, 0);
      const allStreaks = updatedHabits.map(h => getStreak(h.id));
      const bestStreak = Math.max(...allStreaks, 0);
      const todayCompletions = updatedHabits.filter(h => h.completions.includes(today)).length;
      const perfectDays = todayCompletions === updatedHabits.length && updatedHabits.length > 0 ? 1 : 0;
      
      checkAchievements({
        totalCompletions,
        bestStreak,
        habitsCount: updatedHabits.length,
        perfectDays,
      });
    }, 300);
  };

  return (
    <SafeAreaWrapper>
      <ScrollView contentContainerStyle={{ padding: spacing.lg, paddingBottom: 100 }}>
        <Header title="Habits" onAdd={handleCreateHabit} />

        {/* Today Card */}
        <ThemedView variant="surface" style={{ padding: spacing.lg, borderRadius: 16, marginBottom: spacing.lg, flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: colors.primary + '15', justifyContent: 'center', alignItems: 'center', marginRight: spacing.md }}>
            <Ionicons name="today" size={28} color={colors.primary} />
          </View>
          <View style={{ flex: 1 }}>
            <ThemedText variant="h3">Today</ThemedText>
            <ThemedText variant="body" color="textSecondary">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            </ThemedText>
            {habits.length > 0 && (
              <ThemedText variant="caption" style={{ marginTop: 4, color: colors.primary, fontWeight: '600' }}>
                {completedToday}/{habits.length} completed
              </ThemedText>
            )}
          </View>
          {habits.length > 0 && (
            <View style={{ backgroundColor: completedToday === habits.length ? colors.success + '20' : colors.warning + '20', paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: 20 }}>
              <ThemedText variant="label" style={{ color: completedToday === habits.length ? colors.success : colors.warning, fontWeight: '700' }}>
                {Math.round((completedToday / habits.length) * 100)}%
              </ThemedText>
            </View>
          )}
        </ThemedView>

        {/* Habits List */}
        {habits.length === 0 ? (
          <EmptyState
            icon="repeat"
            title="No Habits Yet"
            description="Start building better habits. Create your first habit to begin tracking and earn XP!"
            buttonText="Create Your First Habit"
            onPress={handleCreateHabit}
          />
        ) : (
          habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              streak={getStreak(habit.id)}
              isCompletedToday={habit.completions.includes(today)}
              onPress={handleEditHabit}
              onToggleToday={handleToggleToday}
              onDelete={handleDeleteConfirm}
            />
          ))
        )}
      </ScrollView>

      {/* Modals */}
      <HabitForm
        visible={showForm}
        onClose={() => setShowForm(false)}
        onSubmit={handleSubmit}
        initialData={editingHabit || undefined}
        availableGoals={availableGoals}
      />

      <ConfirmDialog
        visible={deleteConfirmId !== null}
        title="Delete Habit"
        message="Are you sure you want to delete this habit?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteConfirmId(null)}
      />

      {/* XP Toast */}
      <XPToast xp={earnedXP} visible={showXP} onHide={() => setShowXP(false)} />

      {/* Achievement Unlocked Popup */}
      <AchievementPopup achievement={showAchievement} onHide={() => setShowAchievement(null)} />
    </SafeAreaWrapper>
  );
};