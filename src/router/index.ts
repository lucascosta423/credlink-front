// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

import LoginView from '@/views/LoginView.vue'
import UserView from '@/views/usuarios.vue'
import RecargaView from '@/views/recargas.vue'
import IntegracoesView from '@/views/integracoes.vue'


const routes = [
  { path: '/', name: 'auth', component: LoginView },
  { path: '/usuarios', name: 'usuarios', component: UserView, meta: { requiresAuth: true, adminOnly: true  } },
  { path: '/recargas', name: 'recargas', component: RecargaView, meta: { requiresAuth: true } },
  { path: '/integracoes', name: 'integracoes', component: IntegracoesView, meta: { requiresAuth: true, adminOnly: true } },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()

  if (to.meta.requiresAuth && !auth.isAuthenticated && !auth.loadingUser) {
    await auth.init().catch(() => {})
  }

  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return next({ name: 'auth', query: { redirect: to.fullPath } })
  }

  if (to.meta.adminOnly && !auth.isAdmin) {
    // usuário comum tentando acessar rota só de admin
    return next({ name: 'recargas' })
  }

  if (to.name === 'auth' && auth.isAuthenticated) {
    return next(auth.isAdmin ? { name: 'usuarios' } : { name: 'recargas' })
  }

  next()
})

export default router
