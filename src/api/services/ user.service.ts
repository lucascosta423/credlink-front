// api/user.service.ts
import apiClient from './apiClient'
import type { RequestUserDTO, ResponseUserDTO } from '../models/users/interfaces'

export const UserService = {
  list: async (): Promise<ResponseUserDTO[]> => {
    const response = await apiClient.get('/users')
    return response.data
  },

  get: async (id: string): Promise<ResponseUserDTO> => {
    const response = await apiClient.get(`/users/${id}`)
    return response.data
  },

  create: async (user: RequestUserDTO): Promise<String> => {
    const response = await apiClient.post('/users', user)
    return response.data
  },

  update: async (id: string, user: RequestUserDTO): Promise<ResponseUserDTO> => {
    const response = await apiClient.put(`/users/${id}`, user)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.delete(`/users/${id}`)
  },
}
