// api/apiClient.ts
import axios from 'axios'

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api/v1', // URL do backend
  headers: {
    'Content-Type': 'application/json',
  },
})

// Interceptor para adicionar token automaticamente
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token') // ou usar store
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`
  }
  return config
})

export default apiClient
