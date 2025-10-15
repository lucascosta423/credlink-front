// src/stores/auth.store.ts
import { defineStore } from 'pinia'
import { AuthService } from '@/api/services/auth.service'
import type { User } from '@/api/models/auth/RequestAuth.model'
import Cookies from 'js-cookie'

function getRemainingSeconds(): number {
  const v = Cookies.get('SESSION_EXPIRES_AT')
  if (!v) return 0
  const expSec = Number(v)
  if (Number.isNaN(expSec)) return 0
  const nowSec = Math.floor(Date.now() / 1000)
  return Math.max(0, expSec - nowSec)
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    authenticated: false as boolean,
    user: null as User | null,
    loadingUser: false as boolean,
    _sessionTimerId: null as number | null,
    remainingSeconds: 0 as number,
  }),
  getters: {
    isAuthenticated: (s) => s.authenticated,
    isAdmin: (s) => !!s.user?.admin,
    username: (s) => s.user?.username ?? '',
  },
  actions: {

    startAutoLogoutTimer() {
      if (this._sessionTimerId) {
        clearInterval(this._sessionTimerId)
        this._sessionTimerId = null
      }

      this.remainingSeconds = getRemainingSeconds()
      if (this.remainingSeconds === 0) {
        this.logout()
        return
      }

      this._sessionTimerId = window.setInterval(() => {
        this.remainingSeconds = getRemainingSeconds()
        if (this.remainingSeconds === 0) {
         this.logout()
        }
      }, 1000)
    },

    stopAutoLogoutTimer() {
      if (this._sessionTimerId) {
        clearInterval(this._sessionTimerId)
        this._sessionTimerId = null
      }
    },

    async init() {
      this.loadingUser = true;
      try {

        this.startAutoLogoutTimer();
        if (this.remainingSeconds === 0) {
          this.user = null;
          this.authenticated = false;
          return;
        }

        const u = await AuthService.fetchUser();
        this.user = u;
        this.authenticated = true;

      } catch (e) {
        this.user = null;
        this.authenticated = false;
        this.stopAutoLogoutTimer();
      } finally {
        this.loadingUser = false;
      }
    },

    async login(login: string, password: string) {
      await AuthService.login({ login, password })
      const u = await AuthService.fetchUser()
      this.user = u
      this.authenticated = true
      this.startAutoLogoutTimer()
      return u
    },

    async logout() {
      try { await AuthService.logout() } catch {}
      this.stopAutoLogoutTimer()
      this.user = null
      this.authenticated = false
    },
  },
})
