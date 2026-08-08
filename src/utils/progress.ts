import { Goal } from '../types/goal';
import { Habit } from '../types/habit';

export interface GoalProgress {
  goalId: string;
  goalTitle: string;
  totalHabits: number;
  completedToday: number;
  completionRate: number;
  averageStreak: number;
  habits: HabitProgress[];
}

export interface HabitProgress {
  habitId: string;
  habitTitle: string;
  streak: number;
  completedToday: boolean;
  weeklyCompletions: number;
}

export interface WeeklyStats {
  startDate: string;
  endDate: string;
  totalCompletions: number;
  bestDay: string;
  bestDayCount: number;
  perfectDays: number;
  habitStats: {
    habitId: string;
    habitTitle: string;
    completions: number;
    streak: number;
  }[];
}

export function calculateGoalProgress(goal: Goal, habits: Habit[]): GoalProgress {
  const goalHabits = habits.filter(h => h.goalId === goal.id);
  const today = new Date().toISOString().split('T')[0];

  const habitsProgress: HabitProgress[] = goalHabits.map(habit => ({
    habitId: habit.id,
    habitTitle: habit.title,
    streak: calculateStreak(habit.completions),
    completedToday: habit.completions.includes(today),
    weeklyCompletions: getWeeklyCompletions(habit.completions),
  }));

  const completedToday = habitsProgress.filter(h => h.completedToday).length;
  const totalHabits = goalHabits.length;
  const averageStreak = totalHabits > 0
    ? Math.round(habitsProgress.reduce((sum, h) => sum + h.streak, 0) / totalHabits)
    : 0;

  return {
    goalId: goal.id,
    goalTitle: goal.title,
    totalHabits,
    completedToday,
    completionRate: totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0,
    averageStreak,
    habits: habitsProgress,
  };
}

export function calculateStreak(completions: string[]): number {
  if (completions.length === 0) return 0;
  
  const sortedDates = [...completions]
    .map(d => new Date(d))
    .sort((a, b) => b.getTime() - a.getTime());

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const mostRecent = new Date(sortedDates[0]);
  mostRecent.setHours(0, 0, 0, 0);
  
  const diffDays = Math.floor((today.getTime() - mostRecent.getTime()) / (1000 * 60 * 60 * 24));
  
  if (diffDays > 1) return 0;

  let streak = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const current = new Date(sortedDates[i - 1]);
    const previous = new Date(sortedDates[i]);
    current.setHours(0, 0, 0, 0);
    previous.setHours(0, 0, 0, 0);
    
    const dayDiff = Math.floor((current.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24));
    
    if (dayDiff === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

function getWeeklyCompletions(completions: string[]): number {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  weekStart.setHours(0, 0, 0, 0);

  return completions.filter(date => {
    const completionDate = new Date(date);
    return completionDate >= weekStart && completionDate <= today;
  }).length;
}

export function calculateWeeklyStats(habits: Habit[]): WeeklyStats {
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay());
  weekStart.setHours(0, 0, 0, 0);

  const days: { date: string; count: number }[] = [];
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(weekStart);
    date.setDate(weekStart.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    const completions = habits.reduce((count, habit) => {
      return count + (habit.completions.includes(dateStr) ? 1 : 0);
    }, 0);
    
    days.push({ date: dateStr, count: completions });
  }

  const bestDay = days.reduce((best, day) => day.count > best.count ? day : best, days[0]);
  const perfectDays = days.filter(d => d.count === habits.length && habits.length > 0).length;
  const totalCompletions = days.reduce((sum, d) => sum + d.count, 0);

  return {
    startDate: weekStart.toISOString().split('T')[0],
    endDate: today.toISOString().split('T')[0],
    totalCompletions,
    bestDay: bestDay.date,
    bestDayCount: bestDay.count,
    perfectDays,
    habitStats: habits.map(habit => ({
      habitId: habit.id,
      habitTitle: habit.title,
      completions: getWeeklyCompletions(habit.completions),
      streak: calculateStreak(habit.completions),
    })),
  };
}

export function getDateRange(startDate: string, endDate: string): string[] {
  const dates: string[] = [];
  const current = new Date(startDate);
  const end = new Date(endDate);

  while (current <= end) {
    dates.push(current.toISOString().split('T')[0]);
    current.setDate(current.getDate() + 1);
  }

  return dates;
}

export const WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const WEEKDAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];