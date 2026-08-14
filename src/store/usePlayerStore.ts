import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Rank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';

interface PlayerStats {
  strength: number;
  endurance: number;
  focus: number;
  consistency: number;
}

interface PlayerState {
  rank: Rank;
  gold: number;
  skillPoints: number;
  stats: PlayerStats;
  skills: string[];
  addGold: (amount: number) => void;
  spendGold: (amount: number) => boolean;
  levelUpStat: (stat: keyof PlayerStats) => void;
  getRankProgress: () => { current: number; next: number; percent: number };
  checkRankUp: (totalXP: number) => void;
  addSkillPoint: () => void;
  autoLevelStat: (stat: keyof PlayerStats) => void;
}

const RANK_XP: Record<Rank, number> = { E: 0, D: 500, C: 2000, B: 5000, A: 15000, S: 50000 };

const RANKS: Rank[] = ['E', 'D', 'C', 'B', 'A', 'S'];

export const usePlayerStore = create<PlayerState>()(
  persist(
    (set, get) => ({
      rank: 'E',
      gold: 0,
      skillPoints: 0,
      stats: { strength: 1, endurance: 1, focus: 1, consistency: 1 },
      skills: [],

      addGold: (amount) => set((state) => ({ gold: state.gold + amount })),
      addSkillPoint: () => set((state) => ({ skillPoints: state.skillPoints + 1 })),

      spendGold: (amount) => {
        const { gold } = get();
        if (gold >= amount) {
          set({ gold: gold - amount });
          return true;
        }
        return false;
      },

      levelUpStat: (stat) => {
        const { skillPoints } = get();
        if (skillPoints > 0) {
          set((state) => ({
            skillPoints: state.skillPoints - 1,
            stats: { ...state.stats, [stat]: state.stats[stat] + 1 },
          }));
        }
      },

      autoLevelStat: (stat) => {
        set((state) => ({
          stats: { ...state.stats, [stat]: state.stats[stat] + 1 },
        }));
      },

      getRankProgress: () => {
        const { rank } = get();
        const currentIndex = RANKS.indexOf(rank);
        const nextRank = currentIndex < RANKS.length - 1 ? RANKS[currentIndex + 1] : null;
        return { 
          current: RANK_XP[rank], 
          next: nextRank ? RANK_XP[nextRank] : RANK_XP[rank],
          percent: nextRank ? Math.round((RANK_XP[rank] / RANK_XP[nextRank]) * 100) : 100 
        };
      },

      checkRankUp: (totalXP: number) => {
        const { rank } = get();
        
        const RANK_XP: Record<Rank, number> = { 
          E: 0, D: 500, C: 2000, B: 5000, A: 15000, S: 50000 
        };
        
        const RANKS: Rank[] = ['E', 'D', 'C', 'B', 'A', 'S'];
        const currentIndex = RANKS.indexOf(rank);
        
        if (currentIndex < RANKS.length - 1) {
          const nextRank = RANKS[currentIndex + 1];
          if (totalXP >= RANK_XP[nextRank]) {
            set({ rank: nextRank }); // Removed skillPoints increment
          }
        }
      },
    }),
    {
      name: 'player-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);