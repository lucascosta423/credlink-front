<template>
  <form class="bg-base-300 rounded-box" @submit.prevent="handleLogin">
    <div>
      <img src="/logo.svg" alt="Logo" />
    </div>

    <div>
      <input
        v-model="username"
        type="text"
        class="input validator"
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
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'
import { AuthService } from '@/api/services/auth.service'

const router = useRouter()
const authStore = useAuthStore()

const username = ref('')
const password = ref('')

const handleLogin = async () => {
  try {
    const response = await AuthService.login({
      login: username.value,
      password: password.value,
    })

    authStore.setToken(response.token)
    authStore.setUser(response.user)

    router.push({ name: 'user' }) // Redireciona para a página de usuários
  } catch (error: any) {
    alert(error.response?.data?.message || 'Login falhou')
  }
}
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
}

form div button {
  color: #323233;
}
</style>
