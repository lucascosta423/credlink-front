// api/user.service.ts
import apiClient from './apiClient'
import type {
  Integracao,
  IntegracoesResponse,
  RequestIntegracao,
} from '@/api/models/integracoes/interfaces.ts'

export const IntegracoesService = {
  list: async (): Promise<IntegracoesResponse> => {
    const response = await apiClient.get('/integrations')
    return response.data
  },

  get: async (id: string): Promise<Integracao> => {
    const response = await apiClient.get(`/integrations/${id}`)
    return response.data
  },

  create: async (integracao: RequestIntegracao): Promise<string> => {
    const response = await apiClient.post('/integrations/create', integracao)
    return response.data
  },

  update: async (id: string, integracao: RequestIntegracao): Promise<string> => {
    const response = await apiClient.put(`/users/update/${id}`, integracao)
    return response.data
  },

  delete: async (id: string): Promise<void> => {
    await apiClient.post(`/integrations/delete/${id}`)
  },
}
