import { defineStore } from 'pinia'

interface AppState {
  isLoading: boolean
  theme: 'light' | 'dark'
  sidebarOpen: boolean
  notifications: Notification[]
  user: User | null
}

interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message: string
  duration?: number
}

export const useAppStore = defineStore('app', {
  state: (): AppState => ({
    isLoading: false,
    theme: 'light',
    sidebarOpen: false,
    notifications: [],
    user: null
  }),

  getters: {
    /**
     * Check if user is authenticated
     */
    isAuthenticated: (state: AppState) => !!state.user,

    /**
     * Get user display name
     */
    userDisplayName: (state: AppState) => state.user?.name || 'Guest',

    /**
     * Get active notifications
     */
    activeNotifications: (state: AppState) => state.notifications.filter((n: Notification) => n.duration === undefined || n.duration > 0),

    /**
     * Check if dark theme is active
     */
    isDarkTheme: (state: AppState) => state.theme === 'dark'
  },

  actions: {
    /**
     * Set loading state
     */
    setLoading(loading: boolean) {
      this.isLoading = loading
    },

    /**
     * Toggle theme
     */
    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      this.saveTheme()
    },

    /**
     * Set theme
     */
    setTheme(theme: 'light' | 'dark') {
      this.theme = theme
      this.saveTheme()
    },

    /**
     * Save theme to localStorage
     */
    saveTheme() {
      if (typeof window !== 'undefined') {
        localStorage.setItem('theme', this.theme)
        document.documentElement.classList.toggle('dark', this.theme === 'dark')
      }
    },

    /**
     * Load theme from localStorage
     */
    loadTheme() {
      if (typeof window !== 'undefined') {
        const savedTheme = localStorage.getItem('theme') as 'light' | 'dark'
        if (savedTheme) {
          this.theme = savedTheme
        } else {
          // Auto-detect theme preference
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
          this.theme = prefersDark ? 'dark' : 'light'
        }
        this.saveTheme()
      }
    },

    /**
     * Toggle sidebar
     */
    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen
    },

    /**
     * Close sidebar
     */
    closeSidebar() {
      this.sidebarOpen = false
    },

    /**
     * Add notification
     */
    addNotification(notification: Omit<Notification, 'id'>) {
      const id = Date.now().toString()
      const newNotification: Notification = {
        id,
        ...notification
      }

      this.notifications.push(newNotification)

      // Auto-remove notification after duration
      if (notification.duration !== undefined && notification.duration > 0) {
        setTimeout(() => {
          this.removeNotification(id)
        }, notification.duration)
      }

      return id
    },

    /**
     * Remove notification
     */
    removeNotification(id: string) {
      const index = this.notifications.findIndex(n => n.id === id)
      if (index > -1) {
        this.notifications.splice(index, 1)
      }
    },

    /**
     * Clear all notifications
     */
    clearNotifications() {
      this.notifications = []
    },

    /**
     * Set user
     */
    setUser(user: User | null) {
      this.user = user
    },

    /**
     * Logout user
     */
    logout() {
      this.user = null
      this.clearNotifications()
    },

    /**
     * Show success notification
     */
    showSuccess(title: string, message: string, duration = 5000) {
      return this.addNotification({
        type: 'success',
        title,
        message,
        duration
      })
    },

    /**
     * Show error notification
     */
    showError(title: string, message: string, duration = 5000) {
      return this.addNotification({
        type: 'error',
        title,
        message,
        duration
      })
    },

    /**
     * Show warning notification
     */
    showWarning(title: string, message: string, duration = 5000) {
      return this.addNotification({
        type: 'warning',
        title,
        message,
        duration
      })
    },

    /**
     * Show info notification
     */
    showInfo(title: string, message: string, duration = 5000) {
      return this.addNotification({
        type: 'info',
        title,
        message,
        duration
      })
    }
  }
})
