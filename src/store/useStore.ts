import { create } from 'zustand'

interface AppState {
  theme: 'light' | 'dark'
  sidebarCollapsed: boolean
  currentUser: string | null
  setTheme: (theme: 'light' | 'dark') => void
  toggleTheme: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  toggleSidebar: () => void
  setCurrentUser: (userId: string | null) => void
}

const getStoredTheme = (): 'light' | 'dark' => {
  if (typeof window === 'undefined') return 'dark'
  try {
    return (localStorage.getItem('theme') as 'light' | 'dark') || 'dark'
  } catch {
    return 'dark'
  }
}

const getStoredSidebarCollapsed = (): boolean => {
  if (typeof window === 'undefined') return false
  try {
    return localStorage.getItem('sidebarCollapsed') === 'true'
  } catch {
    return false
  }
}

export const useStore = create<AppState>((set) => ({
  theme: getStoredTheme(),
  sidebarCollapsed: getStoredSidebarCollapsed(),
  currentUser: 'user1',
  setTheme: (theme) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('theme', theme)
      }
    } catch {
      // Ignore localStorage errors
    }
    set({ theme })
  },
  toggleTheme: () => {
    set((state) => {
      const newTheme = state.theme === 'light' ? 'dark' : 'light'
      try {
        if (typeof window !== 'undefined') {
          localStorage.setItem('theme', newTheme)
        }
      } catch {
        // Ignore localStorage errors
      }
      return { theme: newTheme }
    })
  },
  setSidebarCollapsed: (collapsed) => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('sidebarCollapsed', String(collapsed))
      }
    } catch {
      // Ignore localStorage errors
    }
    set({ sidebarCollapsed: collapsed })
  },
  toggleSidebar: () => {
    set((state) => {
      const newCollapsed = !state.sidebarCollapsed
      try {
        if (typeof window !== 'undefined') {
          localStorage.setItem('sidebarCollapsed', String(newCollapsed))
        }
      } catch {
        // Ignore localStorage errors
      }
      return { sidebarCollapsed: newCollapsed }
    })
  },
  setCurrentUser: (userId) => set({ currentUser: userId }),
}))

