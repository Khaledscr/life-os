import { ErrorHandler, AppError } from '../utils/errorHandler';

export async function analyzeHabits(habits: Array<{ title: string; streak: number; completions: string[] }>): Promise<string> {
  if (habits.length === 0) {
    return "Create your first habit to get an analysis!";
  }

  const sortedByStreak = [...habits].sort((a, b) => b.streak - a.streak);
  const sortedByCompletions = [...habits].sort((a, b) => b.completions.length - a.completions.length);
  
  const bestHabit = sortedByStreak[0];
  const weakestHabit = sortedByStreak[habits.length - 1];
  const mostCompleted = sortedByCompletions[habits.length - 1];
  const totalCompletions = habits.reduce((sum, h) => sum + h.completions.length, 0);
  
  const today = new Date().toISOString().split('T')[0];
  const completedToday = habits.filter(h => h.completions.includes(today)).length;
  const totalHabits = habits.length;
  const todayPercent = Math.round((completedToday / totalHabits) * 100);
  
  let analysis = '';

  // Today's progress
  if (completedToday === totalHabits && totalHabits > 0) {
    analysis += `🎉 Perfect day! You completed all ${totalHabits} habits today. `;
  } else if (completedToday > totalHabits / 2) {
    analysis += `📊 Good progress: ${completedToday}/${totalHabits} habits done today (${todayPercent}%). `;
  } else if (completedToday > 0) {
    analysis += `📊 Today: ${completedToday}/${totalHabits} habits done (${todayPercent}%). `;
  } else {
    analysis += `🌅 Today is a fresh start - complete your first habit! `;
  }

  // Best streak analysis
  if (bestHabit.streak >= 30) {
    analysis += `🏆 "${bestHabit.title}" has a ${bestHabit.streak}-day streak! You're unstoppable! `;
  } else if (bestHabit.streak >= 14) {
    analysis += `🔥 "${bestHabit.title}" is at ${bestHabit.streak} days - two weeks strong! `;
  } else if (bestHabit.streak >= 7) {
    analysis += `💪 "${bestHabit.title}" hit a ${bestHabit.streak}-day streak! One week milestone! `;
  } else if (bestHabit.streak >= 3) {
    analysis += `👍 "${bestHabit.title}" has a solid ${bestHabit.streak}-day streak building. `;
  } else if (bestHabit.streak >= 1) {
    analysis += `🌱 "${bestHabit.title}" at ${bestHabit.streak} day. Keep the momentum! `;
  } else {
    analysis += `⏳ "${bestHabit.title}" needs a kickstart. Do it now! `;
  }

  // Most completed habit
  if (mostCompleted.completions.length > 0 && mostCompleted !== bestHabit) {
    analysis += `"${mostCompleted.title}" is your most consistent habit with ${mostCompleted.completions.length} completions. `;
  }

  // Weakest habit suggestion
  if (habits.length > 1) {
    if (weakestHabit.streak === 0 && weakestHabit !== bestHabit) {
      if (weakestHabit.completions.length === 0) {
        analysis += `⚠️ "${weakestHabit.title}" has never been completed. Give it a try! `;
      } else {
        const daysSinceLast = Math.floor((Date.now() - new Date(weakestHabit.completions[weakestHabit.completions.length - 1]).getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysSinceLast > 7) {
          analysis += `⚠️ "${weakestHabit.title}" hasn't been done in ${daysSinceLast} days. `;
        } else {
          analysis += `💡 "${weakestHabit.title}" was last done ${daysSinceLast} days ago. `;
        }
      }
    } else if (weakestHabit.streak < 3 && weakestHabit !== bestHabit) {
      analysis += `"${weakestHabit.title}" (${weakestHabit.streak} day streak) could use more consistency. `;
    }
  }

  // Overall statistics
  if (totalCompletions > 100) {
    analysis += `🏅 ${totalCompletions} total completions across all habits. Legendary consistency!`;
  } else if (totalCompletions > 50) {
    analysis += `⭐ ${totalCompletions} total completions. You're building serious discipline!`;
  } else if (totalCompletions > 20) {
    analysis += `📈 ${totalCompletions} completions and counting. Real progress!`;
  } else if (totalCompletions > 5) {
    analysis += `🌿 ${totalCompletions} completions. Your habits are taking root!`;
  } else if (totalCompletions > 0) {
    analysis += `🌱 ${totalCompletions} completions. Every journey starts small!`;
  } else {
    analysis += `🚀 Ready to begin? Complete your first habit today!`;
  }

  return analysis;
}

const QUOTES = [
  "Small steps every day lead to big results! 🌟",
  "Consistency beats intensity. Keep showing up! 💪",
  "Your future self will thank you for the habits you build today. 🙏",
  "Success is the sum of small efforts repeated day in and day out. ✨",
  "Don't count the days, make the days count. 📅",
  "The secret of getting ahead is getting started. 🚀",
  "Habits are the compound interest of self-improvement. 📈",
  "You are what you repeatedly do. Excellence is a habit. 🎯",
  "First we make our habits, then our habits make us. 🔄",
  "The only bad workout is the one that didn't happen. 🏃",
  "Motivation gets you started. Habit keeps you going. 🔥",
  "Discipline is choosing what you want most over what you want now. 💎",
  "The chains of habit are too weak to be felt until they are too strong to be broken. ⛓️",
  "We are what we repeatedly do. Excellence, then, is not an act, but a habit. 🏛️",
  "It's not about being perfect. It's about being consistent. 🎯",
];

export async function getMotivationalQuote(): Promise<string> {
  const randomIndex = Math.floor(Math.random() * QUOTES.length);
  return QUOTES[randomIndex];
}

const HABIT_SUGGESTIONS = [
  "Drink 8 glasses of water daily",
  "Read for 20 minutes before bed",
  "Meditate for 10 minutes each morning",
  "Walk 10,000 steps every day",
  "Write in a gratitude journal",
  "Stretch for 15 minutes",
  "No phone for first hour after waking",
  "Plan tomorrow's tasks tonight",
  "Exercise for 30 minutes",
  "Track all expenses for the day",
  "Call a friend or family member",
  "Tidy up for 10 minutes",
  "Practice deep breathing for 5 minutes",
  "Learn one new thing every day",
  "Eat one healthy meal",
  "Wake up at the same time",
  "Floss before bed",
  "Take vitamins daily",
  "Spend 10 minutes in nature",
  "Do one act of kindness",
  "Save $5 every day",
  "Listen to an educational podcast",
  "Practice a hobby for 30 minutes",
  "Review your goals daily",
  "Smile at yourself in the mirror",
  "Take a short walk after meals",
  "Drink tea instead of coffee",
  "Read one page of a book",
  "Do 10 push-ups",
  "Write down 3 things you're grateful for",
];

export async function suggestHabit(goals: string[], existingHabits: string[]): Promise<string> {
  const availableSuggestions = HABIT_SUGGESTIONS.filter(
    s => !existingHabits.some(h => h.toLowerCase().includes(s.toLowerCase().split(' ').slice(0, 3).join(' ')))
  );
  
  if (availableSuggestions.length === 0) {
    return "You already have great habits! Try combining two into a new routine.";
  }
  
  const randomSuggestion = availableSuggestions[Math.floor(Math.random() * availableSuggestions.length)];
  return randomSuggestion;
}