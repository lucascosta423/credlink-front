// src/api/services/auth.service.ts
import type { LoginRequest, User } from '../models/auth/RequestAuth.model'
import apiClient from './apiClient'
import router from '@/router'

export const AuthService = {
  login: async (data: LoginRequest): Promise<void> => {

    await apiClient.post('/auth/login', data)
  },
  fetchUser: async (): Promise<User> => {
    const { data } = await apiClient.get<User>('/auth/me')
    return data
  },
  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout')
    router.push('/login')
  },
}
