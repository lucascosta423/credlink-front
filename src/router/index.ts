// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

import LoginView from '@/views/LoginView.vue'
import UserView from '@/views/usuarios.vue'
import RecargaView from '@/views/recargas.vue'
import IntegracoesView from '@/views/integracoes.vue'
const routes = [
  { path: '/', name: 'auth', component: LoginView },
  { path: '/usuarios', name: 'usuarios', component: UserView, meta: { requiresAuth: true } },
  { path: '/recargas', name: 'recargas', component: RecargaView, meta: { requiresAuth: true } },
  {
    path: '/integracoes',
    name: 'integracoes',
    component: IntegracoesView,
    meta: { requiresAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next({ name: 'auth' })
  } else if (to.name === 'auth' && authStore.isAuthenticated) {
    next({ name: 'user' })
  } else {
    next()
  }
})

export default router
