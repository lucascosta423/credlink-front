// api/user.service.ts
import apiClient from './apiClient'
import type {
  RequestAdminDTO,
  RequestUserDTO,
  Response,
  ResponseAccountCodes,
  ResponseUserDTO,
} from '../models/users/interfaces'

export const UserService = {
  list: async (): Promise<ResponseUserDTO> => {
    const response = await apiClient.get('/users')
    return response.data
  },

  get: async (id: string): Promise<ResponseUserDTO> => {
    const response = await apiClient.get(`/users/${id}`)
    return response.data
  },

  getAccountCodes: async (): Promise<ResponseAccountCodes> => {
    const response = await apiClient.get(`/users/accountcodes`)
    return response.data
  },

  createUser: async (user: RequestUserDTO): Promise<string> => {
    const response = await apiClient.post('/users/save', user)
    return response.data
  },

  createAdmin: async (user: RequestAdminDTO): Promise<string> => {
    const response = await apiClient.post('/admin/save', user)
    return response.data
  },

  update: async (id: string, user: RequestUserDTO): Promise<Response> => {
    const response = await apiClient.put(`/users/update/${id}`, user)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.post(`/users/delete/${id}`)
  },
}
