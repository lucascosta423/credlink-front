import axios from 'axios'
import type { LoginRequest, LoginResponse } from '../models/auth/RequestAuth.model'

const apiClient = axios.create({
  baseURL: 'https://seu-backend.com/api',
  headers: { 'Content-Type': 'application/json' },
})

export const AuthService = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', data)
    return response.data
  },
}
