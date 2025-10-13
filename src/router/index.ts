import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth.store';


const LoginView = () => import('@/views/LoginView.vue');
const UserView = () => import('@/views/usuarios.vue');
const RecargaView = () => import('@/views/recargas.vue');
const IntegracoesView = () => import('@/views/integracoes.vue');

function getDefaultRouteForUser(auth: ReturnType<typeof useAuthStore>) {
  return auth.isAdmin ? { name: 'usuarios' } : { name: 'recargas' };
}


function safeRedirect(path: string | null | undefined) {
  if (!path) return undefined;

  if (path.startsWith('/')) return path;
  return undefined;
}

const routes = [
  {path: '/', alias: ['/login'], name: 'auth', component: LoginView, meta: { title: 'Login' },},

  {path: '/usuarios', name: 'usuarios', component: UserView, meta: { requiresAuth: true, adminOnly: true, title: 'Usuários' },},

  {path: '/recargas', name: 'recargas', component: RecargaView, meta: { requiresAuth: true, title: 'Recargas' }, },

  {path: '/integracoes',name: 'integracoes', component: IntegracoesView, meta: { requiresAuth: true, adminOnly: true, title: 'Integrações' }, },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});


let initialized = false;

router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore();

  if (!initialized && !auth.loadingUser) {
    try {
      initialized = true;
      await auth.init();
    } catch {

    }
  }

  if (to.meta.requiresAuth && auth.loadingUser) {
    try {

      await waitWhile(() => auth.loadingUser);
    } catch {

    }
  }


  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    const redirect = safeRedirect(to.fullPath);
    return next({ name: 'auth', query: redirect ? { redirect } : undefined });
  }


  if (to.meta.adminOnly && !auth.isAdmin) {
    return next({ name: 'recargas' });
  }

  if (to.name === 'auth' && auth.isAuthenticated) {

    const redirect = safeRedirect(typeof to.query.redirect === 'string' ? to.query.redirect : undefined);
    if (redirect) return next(redirect);
    return next(getDefaultRouteForUser(auth));
  }

  return next();
});


router.afterEach((to) => {
  const base = 'Ultra Cred';
  document.title = to.meta.title ? `${to.meta.title} · ${base}` : base;
});

// Helper simples para aguardar condição
function waitWhile(predicate: () => boolean, timeoutMs = 5000, intervalMs = 50): Promise<void> {
  return new Promise((resolve, reject) => {
    const start = Date.now();
    const iv = setInterval(() => {
      if (!predicate()) {
        clearInterval(iv);
        resolve();
      } else if (Date.now() - start > timeoutMs) {
        clearInterval(iv);
        reject(new Error('Timeout waiting condition'));
      }
    }, intervalMs);
  });
}

export default router;
