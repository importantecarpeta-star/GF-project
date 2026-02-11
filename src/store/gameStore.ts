import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { GameState } from '@/types/game';
import { deriveStrengths, mergeScores } from '@/utils/scoring';

interface GameActions {
  setTraineeName: (name: string) => void;
  setPage: (page: string) => void;
  completeModule: (module: string) => void;
  updateScores: (delta: Partial<GameState['scores']>) => void;
  toggleTheme: () => void;
  toggleSound: () => void;
  grantAchievement: (achievement: string) => void;
  addLeaderboardEntry: () => void;
  resetProgress: () => void;
}

const initialState: GameState = {
  traineeName: '',
  level: 1,
  currentPage: 'landing',
  darkMode: false,
  soundEnabled: true,
  scores: { cost: 50, efficiency: 50, risk: 50, satisfaction: 50, xp: 0 },
  strengths: { modeAccuracy: 0, costDecisions: 0, riskManagement: 0, customerAlignment: 0 },
  achievements: [],
  leaderboard: [],
  completedModules: []
};

export const useGameStore = create<GameState & GameActions>()(
  persist(
    (set, get) => ({
      ...initialState,
      setTraineeName: (name) => set({ traineeName: name }),
      setPage: (page) => set({ currentPage: page }),
      completeModule: (module) =>
        set((state) => {
          const modules = state.completedModules.includes(module)
            ? state.completedModules
            : [...state.completedModules, module];
          return { completedModules: modules, level: Math.min(7, modules.length + 1) };
        }),
      updateScores: (delta) =>
        set((state) => {
          const nextScores = mergeScores(state.scores, delta);
          return {
            scores: nextScores,
            strengths: deriveStrengths(nextScores)
          };
        }),
      toggleTheme: () => set((state) => ({ darkMode: !state.darkMode })),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      grantAchievement: (achievement) =>
        set((state) => ({
          achievements: state.achievements.includes(achievement)
            ? state.achievements
            : [...state.achievements, achievement]
        })),
      addLeaderboardEntry: () =>
        set((state) => {
          if (!state.traineeName) return state;
          const next = [...state.leaderboard, { name: state.traineeName, xp: state.scores.xp }]
            .sort((a, b) => b.xp - a.xp)
            .slice(0, 10);
          return { leaderboard: next };
        }),
      resetProgress: () => set({ ...initialState })
    }),
    { name: 'gf-training-game' }
  )
);
