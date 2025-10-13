// src/api/services/auth.service.ts
import type { LoginRequest, User } from '../models/auth/RequestAuth.model'
import apiClient from './apiClient'

export const AuthService = {
  login: async (data: LoginRequest): Promise<void> => {

    await apiClient.post('/auth/login', data) // cookie é setado pelo backend
  },
  fetchUser: async (): Promise<User> => {
    const { data } = await apiClient.get<User>('/auth/me')
    return data
  },
  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout')
  },
}
