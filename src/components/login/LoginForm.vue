<template>
  <form class="bg-base-300 rounded-box" @submit.prevent="handleLogin">
    <div>
      <img src="/logo.svg" alt="Logo" />
    </div>

    <!-- Mensagem de erro SEM desaparecer no foco -->
    <span v-if="erroLogin" class="noti-warning">{{ erroLogin }}</span>

    <div>
      <input
        v-model="username"
        type="text"
        class="input validator"
        :class="{ 'input-error': !!erroLogin }"
        required
        placeholder="Username"
        pattern="[A-Za-z][A-Za-z0-9\-]*"
        minlength="3"
        maxlength="30"
        title="Only letters, numbers or dash"
      />

      <input
        v-model="password"
        type="password"
        class="input validator"
        :class="{ 'input-error': !!erroLogin }"
        required
        placeholder="Password"
      />
    </div>

    <div>
      <button class="btn btn-wide bg-warning">Login</button>
    </div>
  </form>
</template>

<script lang="ts" setup>
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { ref } from 'vue'

const router = useRouter()
const route = useRoute()
const auth = useAuthStore()

const username = ref('')
const password = ref('')
const erroLogin = ref('')

const handleLogin = async () => {
  try {
    await auth.login(username.value, password.value);
    erroLogin.value = '';

    const redirectStr = typeof route.query.redirect === 'string' ? route.query.redirect : undefined;
    if (redirectStr && redirectStr.startsWith('/')) {
      return router.push(redirectStr);
    }

    // Sem redirect → default por perfil
    return router.push(auth.isAdmin ? { name: 'usuarios' } : { name: 'recargas' });

  } catch (e:any) {
    if (e?.response?.status === 403) {
      erroLogin.value = 'Usuario ou Senha Incorreto';
    } else {
      erroLogin.value = 'Falha, Verifique Com Suporte';
    }
  }
};
</script>

<style scoped>
form {
  width: 400px;
  height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  background-color: #323233;
  position: relative;
}

form div {
  text-align: center;
  width: 80%;
}

form div:nth-of-type(2) {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 120px;
  align-items: center;
  font-size: 1.2rem;
}

form div button {
  color: #323233;
}

.noti-warning {
  display: flex;
  position: absolute;
  top: 120px;
  color: #ff0000;
}

/* Classe aplicada quando existe erro */
.input-error {
  border: 1px solid #ff0000 !important;
  box-shadow: 0 0 0 1px #ff0000 inset;
}

/* Opcional: cor de placeholder e foco quando erro */
.input-error::placeholder {
  color: #ff9a9a;
}
</style>
