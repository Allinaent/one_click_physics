import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: number
  username: string
  email: string
  avatar_url: string | null
}

interface AppState {
  user: User | null
  isAuthenticated: boolean
  sidebarOpen: boolean
  currentGrade: number | null
  currentChapter: string | null
  setUser: (user: User | null) => void
  logout: () => void
  toggleSidebar: () => void
  setSidebarOpen: (open: boolean) => void
  setCurrentGrade: (gradeId: number | null) => void
  setCurrentChapter: (chapterSlug: string | null) => void
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      sidebarOpen: true,
      currentGrade: null,
      currentChapter: null,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setCurrentGrade: (gradeId) => set({ currentGrade: gradeId }),
      setCurrentChapter: (chapterSlug) => set({ currentChapter: chapterSlug }),
    }),
    {
      name: 'physics-app-storage',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
)
