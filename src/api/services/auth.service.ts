import type { LoginRequest, LoginResponse } from '../models/auth/RequestAuth.model'
import apiClient from './apiClient'

export const AuthService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', data)
    return response.data
  },
}
