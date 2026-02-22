import { create } from 'zustand'
import { devtools, persist, createJSONStorage } from 'zustand/middleware'
import type { AuthState } from '@/types/auth'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

// Wrap your cookie utils into the storage interface for Zustand
const cookieStorage = {
  getItem: (name: string): string | null => {
    const value = getCookie(name)
    return value ?? null
  },
  setItem: (name: string, value: string): void => {
    setCookie(name, value)
  },
  removeItem: (name: string): void => {
    removeCookie(name)
  },
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        accessToken: null,
        isAuthenticated: false,
        isLoading: false,

        setUser: (user) =>
          set(
            {
              user,
              isAuthenticated: !!user,
              isLoading: false,
            },
            false,
            'setUser',
          ),

        setAccessToken: (accessToken) =>
          set({ accessToken }, false, 'setAccessToken'),

        getAccessToken: () => get().accessToken,

        getUser: () => get().user,

        setLoading: (isLoading) => set({ isLoading }, false, 'setLoading'),

        reset: () =>
          set(
            {
              user: null,
              accessToken: null,
              isAuthenticated: false,
              isLoading: false,
            },
            false,
            'reset',
          ),
      }),
      {
        name: 'auth-store',
        storage: createJSONStorage(() => cookieStorage),
        partialize: (state: AuthState) => ({
          user: state.user,
          accessToken: state.accessToken,
          isAuthenticated: state.isAuthenticated,
          // isLoading excluded
        }),
      },
    ),
    { name: 'auth-store' },
  ),
)
