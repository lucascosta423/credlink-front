<template>
  <div>
    <ul class="menu">
      <!-- Usuários: só admin -->
      <li v-if="auth.isAdmin" :class="{ active: is('/usuarios') }">
        <i><img src="/icons-usuário.png" alt="" /></i>
        <RouterLink to="/usuarios">Usuarios</RouterLink>
      </li>

      <!-- Integrações: só admin -->
      <li v-if="auth.isAdmin" :class="{ active: is('/integracoes') }">
        <i><img src="/icons-engrenagem.png" alt="" /></i>
        <RouterLink to="/integracoes">Integrações</RouterLink>
      </li>

      <!-- Recargas: todos veem -->
      <li :class="{ active: is('/recargas') }">
        <i><img src="/icons-pix.png" alt="" /></i>
        <RouterLink to="/recargas">Recargas</RouterLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store.ts'

const route = useRoute()
const auth = useAuthStore()
// Marca ativo se o path atual começa com o path do item (bom para rotas filhas)
const is = (path: string) => route.path.startsWith(path)

</script>

<style scoped>
div,
div ul {
  width: 100%;
  height: 200px;
  padding: 0;
}

div ul li {
  margin-top: 5px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  background-color: #ffbf001a;
  color: rgb(255, 255, 255);
  border-radius: 5px;
}

div ul li a {
  display: flex;
  width: 140px;
  align-items: center;
  height: 40px;

  font-weight: 600;
}

div ul li a:active {
  background: none;
  color: rgb(255, 255, 255);
}

div ul li i {
  width: 50px;
}
div ul li:hover {
  background-color: #ffbf00;
  color: rgb(255, 255, 255);
}
li.active {
  background-color: #ffbf00; /* amarelo quando ativo */
  color: #fff;
}

/* opcional: ajustar o link quando ativo */
li.active a {
  color: #fff;
}

</style>
