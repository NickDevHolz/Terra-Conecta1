import { create } from 'zustand';
import type { UserSession } from '../services/auth-api';

interface SessionState {
  user: UserSession | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  setSession: (user: UserSession, accessToken: string) => void;
  clearSession: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  setSession: (user, accessToken) =>
    set({ user, accessToken, isAuthenticated: true }),
  clearSession: () => set({ user: null, accessToken: null, isAuthenticated: false })
}));
