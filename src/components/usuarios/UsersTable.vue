<template>

  <div class="border border-base-content/10 bg-base-300 p-4 rounded-lg" v-if="!formupdate">
    <label class="input mb-4 w-full">
      <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          stroke-linejoin="round"
          stroke-linecap="round"
          stroke-width="2.5"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </g>
      </svg>
      <input type="search" placeholder="Search" />
    </label>

    <table class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th hidden>Email</th>
          <th>Username</th>
          <th hidden>Documento</th>
          <th hidden>Telefone</th>
          <th>Crm</th>
          <th>Contrato</th>
          <th>Status</th>
          <th>Função</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td hidden>{{ user.identifier }}</td>
          <td>{{ user.name }}</td>
          <td hidden>{{ user.email }}</td>
          <td>{{ user.username }}</td>
          <td hidden>{{ user.cpfCnpj }}</td>
          <td hidden>{{ user.phone }}</td>
          <td>{{ user.idCrm }}</td>
          <td>{{ user.idContrato ?? '-' }}</td>
          <td><StatusBadge :status="user.status" /></td>
          <td>{{ user.role }}</td>
          <td class="btn-custom">
            <button class="edit" @click="updateUser(user)" aria-label="Editar usuário">✏️</button>

            <button class="delete" @click="handleDelete(user.identifier)" aria-label="Deletar usuário">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <UserUpdate
    v-else
    :user="selectedUser!"
    @cancelled="closeUpdate"
  />
</template>

<script setup lang="ts">
import StatusBadge from '../UI/StatusBadgeComponent.vue'
import UserUpdate from '@/components/usuarios/UserUpdate.vue'
import type { User } from '@/api/models/users/interfaces.ts'
import { UserService } from '@/api/services/user.service.ts'
import { onMounted, ref } from 'vue'

const users = ref<User[]>([])
const selectedUser = ref<User | null>(null)
const loading = ref(true)
const formupdate = ref(false)
const error = ref<unknown>(null)

async function fetchUsers() {
  loading.value = true
  error.value = null
  try {
    const data = await UserService.list()
    users.value = data.content
  } catch (e) {
    error.value = e
    users.value = []
  } finally {
    loading.value = false
  }
}

function updateUser(user: User) {
  selectedUser.value = user
  formupdate.value = true
}

function closeUpdate() {
  formupdate.value = false
  selectedUser.value = null
}

async function handleDelete(id: string) {
  try {
    await UserService.delete(id)
    await fetchUsers()
  } catch (e) {
    error.value = e
  }
}


onMounted(fetchUsers)
</script>

<style scoped>

.table tr{
  padding: 0;
  text-align: center;
  font-size: 1em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.table td {
  padding: 2px 0;
  text-align: center;
  font-size: 0.9em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.btn-custom{
  display: flex;
  justify-content: space-around;

}
.edit{
  color: white;
  border: 1px solid #007bff;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 5px;
}
.delete{
  border: 1px solid #dc3545;
  color: white;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}
</style>
