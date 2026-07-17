import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type UserState = {
  isAuthenticated: boolean;
  user: any | null;
  preferences: {
    theme: 'light' | 'dark' | 'system';
    fontSize: 'small' | 'medium' | 'large' | 'extra-large';
    voiceNavigation: boolean;
    highContrast: boolean;
  };
  login: (userData: any) => void;
  logout: () => void;
  updatePreferences: (prefs: Partial<UserState['preferences']>) => void;
};

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      preferences: {
        theme: 'system',
        fontSize: 'large', // Defaulting to large for elderly
        voiceNavigation: false,
        highContrast: false,
      },
      login: (userData) => set({ isAuthenticated: true, user: userData }),
      logout: () => set({ isAuthenticated: false, user: null }),
      updatePreferences: (prefs) => 
        set((state) => ({ preferences: { ...state.preferences, ...prefs } })),
    }),
    {
      name: 'aura-user-storage',
    }
  )
);
