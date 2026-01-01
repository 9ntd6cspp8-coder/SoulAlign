import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface UserProfile {
  gender: string;
  date: string;
  time: string;
  location: string;
  westernSign?: string;
  chineseSign?: string;
  element?: string;
  personalityAnalysis?: {
    traits: string[];
    strengths: string[];
    softWeaknesses: string[];
  };
}

export interface DailyReading {
  date: string;
  energySummary: string;
  actionItem: string;
}

export interface CardReading {
  cardId: number;
  cardName: string;
  fortune: string;
  advice: string;
  luckyColor: string;
  surprise: string;
}

export type Language = 'en' | 'zh';

interface AppState {
  profile: UserProfile | null;
  dailyReading: DailyReading | null;
  cardReading: CardReading | null;
  todayDrawCount: number;
  lastDrawDate: string | null;
  language: Language;
  setProfile: (profile: UserProfile) => void;
  setDailyReading: (reading: DailyReading) => void;
  setCardReading: (reading: CardReading) => void;
  setLanguage: (language: Language) => void;
  incrementDrawCount: () => void;
  resetDailyDraw: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      profile: null,
      dailyReading: null,
      cardReading: null,
      todayDrawCount: 0,
      lastDrawDate: null,
      language: 'en' as Language,
      setProfile: (profile) => set({ profile }),
      setDailyReading: (reading) => set({ dailyReading: reading }),
      setCardReading: (reading) => set({ cardReading: reading }),
      setLanguage: (language) => set({ language }),
      incrementDrawCount: () => {
        const today = new Date().toISOString().split('T')[0];
        set((state) => {
          // Reset count if it's a new day
          if (state.lastDrawDate !== today) {
            return { todayDrawCount: 1, lastDrawDate: today };
          }
          return { todayDrawCount: state.todayDrawCount + 1, lastDrawDate: today };
        });
      },
      resetDailyDraw: () => {
        const today = new Date().toISOString().split('T')[0];
        set({ todayDrawCount: 0, lastDrawDate: today });
      },
    }),
    {
      name: 'soulalign-storage',
    }
  )
);

