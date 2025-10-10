// src/stores/auth.store.ts
import { defineStore } from 'pinia'
import { AuthService } from '@/api/services/auth.service'
import type { User } from '@/api/models/auth/RequestAuth.model'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    authenticated: false as boolean,
    user: null as User | null,
    loadingUser: false as boolean,
  }),
  getters: {
    isAuthenticated: (s) => s.authenticated,
    isAdmin: (s) => !!s.user?.admin,
    username: (s) => s.user?.username ?? '',
  },
  actions: {
    async init() {
      try {
        this.loadingUser = true
        const u = await AuthService.fetchUser()
        this.user = u
        this.authenticated = true
      } catch {
        this.user = null
        this.authenticated = false
      } finally {
        this.loadingUser = false
      }
    },
    async login(login: string, password: string) {
      await AuthService.login({ login, password })
      const u = await AuthService.fetchUser()
      this.user = u
      this.authenticated = true
      return u
    },
    async logout() {
      try { await AuthService.logout() } catch {}
      this.user = null
      this.authenticated = false
    },
  },
})
