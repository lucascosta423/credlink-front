// api/apiClient.ts
import axios from 'axios'
import { useAuthStore } from '@/stores/auth.store.ts'
import { AuthService } from '@/api/services/auth.service.ts'

const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})



export default apiClient
