<template>
  <section>
    <PerfilMenu
      avatar-url="https://img.daisyui.com/images/profile/demo/spiderperson@192.webp"
      name="Lucas Santos"
    />
    <hr />
    <NavBarComponent />

    <div class="btn-sair">
      <IconButton label="Sair" variant="btn-outline" @click="handleLogout">
        <template #icon>
          <img src="/icons-sair.png" alt="" />
        </template>
      </IconButton>
    </div>
  </section>
</template>

<script lang="ts" setup>
import PerfilMenu from '../UI/PerfilMenu.vue'
import IconButton from '../UI/IconButton.vue'
import NavBarComponent from './NavBarComponent.vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  router.push({ name: 'auth' }) // Redireciona para login
}
</script>

<style scoped>
section {
  width: 200px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #323233;
  padding: 5px;
  position: relative;
}
hr {
  border-color: #aaa;
  box-sizing: border-box;
  width: 100%;
  margin-top: 10px;
}
.btn-sair {
  width: 100%;
  position: absolute;
  bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  cursor: pointer;
  font-weight: 600;
  padding: 0 5px;
}
</style>
