<template>
  <section class="layout">
    <MenuComponent />

    <main class="content">
      <div class="header">
        <h2>integracoes</h2>

        <div>
          <!-- Botão troca entre lista e formulário -->
          <IconButton
            v-if="!showForm"
            label="Adicionar Integração"
            type="button"
            variant="btn-outline btn-warning"
            @click="showForm = true"
          >
            <template #icon>
              <img src="/icons-adição.png" alt="Adicionar" />
            </template>
          </IconButton>

          <IconButton
            v-else
            label="Voltar para Lista"
            type="button"
            variant="btn-outline btn-secondary"
            @click="showForm = false"
          >
            <template #icon>
              <img src="/icons-adição.png" alt="Voltar" />
            </template>
          </IconButton>
        </div>
      </div>

      <div>
        <IntegracaoTable v-if="!showForm" :users="users" @edit="editUser" @delete="deleteUser" />

        <IntegracaoForm v-else @submit="createUser" />
      </div>
    </main>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MenuComponent from '@/components/menu/MenuComponent.vue'
import IconButton from '@/components/UI/IconButton.vue'
import type { ResponseUserDTO } from '@/api/models/users/interfaces'
import IntegracaoTable from '@/components/integracoes/integracaoTable.vue'
import IntegracaoForm from '@/components/integracoes/integracaoForm.vue'

const users = ref<ResponseUserDTO[]>([])
const showForm = ref(false) // controla o que mostrar

function editUser(user: ResponseUserDTO) {
  console.log('Editar:', user)
}

function deleteUser(id: number) {
  console.log('Excluir:', id)
}

function createUser(data: any) {
  console.log('Criar usuário:', data)
  users.value.push({
    id: users.value.length + 1,
    ...data,
    status: 'A',
    role: data.role.toUpperCase(),
  })
  showForm.value = false
}
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: 200px auto;
  width: 100%;
  height: 100vh;
}
.content {
  padding: 0 20px;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 5px;
  margin-bottom: 10px;
  box-shadow: 0 4px 6px -2px rgba(0, 0, 0, 0.5);
}

.header h2 {
  font-size: 1.3em;
  font-weight: 600;
  text-transform: uppercase;
}
.content > div:nth-child(2) {
  display: flex;
  flex-direction: column;
  width: 100%;
}
</style>
