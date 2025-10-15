// api/user.service.ts
import apiClient from './apiClient'
import type {
  CreateRecargaResponse,
  Recarga,
  RecargaResponse,
  RequestRecarga,
} from '@/api/models/recarga/interface.ts'
import { UserService } from '@/api/services/user.service.ts'
import type { Response, ResponseAccountCodes } from '@/api/models/users/interfaces.ts'

export const RecargaService = {
  list: async (page = 0, size = 20): Promise<RecargaResponse> => {
    const response = await apiClient.get('/pix',{params: {page, size}})
    return response.data
  },

  get: async (id: string): Promise<Recarga> => {
    const response = await apiClient.get(`/pix/${id}`)
    return response.data
  },

  create: async (recarga: RequestRecarga): Promise<CreateRecargaResponse> => {
    const response = await apiClient.post('/pix/create', recarga)
    return response.data
  },

  accounts: async (): Promise<ResponseAccountCodes> => {
    return await UserService.getAccountCodes()
  },

  expired: async (txid: string): Promise<void> => {
    const response = await apiClient.post(`/pix/expired/${txid}`)
    return response.data
  },

  cancel: async (txid: string): Promise<Response> => {
    const response = await apiClient.post(`/pix/cancel/${txid}`)
    return response.data
  },
}
