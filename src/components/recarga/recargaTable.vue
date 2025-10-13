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
          <th v-if="auth.isAdmin">Username</th>
          <th>Vencimento</th>
          <th>Pagamento</th>
          <th>QrCode</th>
          <th>Conta</th>
          <th>Valor</th>
          <th>Status</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="recarga in recargas" :key="recarga.id">
          <td>{{ recarga.id }}</td>
          <td hidden>{{ recarga.txid }}</td>
          <td v-if="auth.isAdmin">{{ recarga.username }}</td>
          <td hidden>{{ recarga.criacao }}</td>
          <td>{{ recarga.vencimento }}</td>
          <td>{{ recarga.pagamento }}</td>
          <td>{{ recarga.pixCopiaECola }}</td>
          <td>{{ recarga.accountCode }}</td>
          <td>{{ recarga.value }}</td>
          <td><StatusBadge :status="recarga.status" /></td>
          <td class="btn-custom" v-if="recarga.status === 'AT'">
            <button class="delete" @click="handleDelete(recarga.txid)" aria-label="Deletar usuário">
              CANCELAR
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import StatusBadge from '../UI/StatusBadgeComponent.vue'
import { UserService } from '@/api/services/user.service.ts'
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/auth.store.ts'
import type { Recarga } from '@/api/models/recarga/interface.ts'
import { RecargaService } from '@/api/services/recarga.service.ts'

const recargas = ref<Recarga[]>([])
const loading = ref(true)
const formupdate = ref(false)
const error = ref<unknown>(null)
const auth = useAuthStore()

async function fetchUsers() {
  loading.value = true
  error.value = null

  try {
    const data = await RecargaService.list()
    recargas.value = data.content
  } catch (e) {
    error.value = e
    recargas.value = []
  } finally {
    loading.value = false
  }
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
.table{
  height: 70vh;
}
.table tr {
  padding: 0;
  text-align: center;
  font-size: 1em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.table td {
  padding: 3px 0;
  text-align: center;
  font-size: 1em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.btn-custom {
  display: flex;
  justify-content: space-around;
}

.delete {
  border: 1px solid #dc3545;
  color: white;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}
</style>
