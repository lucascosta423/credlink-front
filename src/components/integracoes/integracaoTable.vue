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
          <th>Username</th>
          <th>idContaBanco</th>
          <th>idContaContabil</th>
          <th>idProduto</th>
          <th>type</th>
          <th>status</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="integracao in integracoes" :key="integracao.id">
          <td>{{ integracao.id }}</td>
          <td hidden>{{ integracao.identifier }}</td>
          <td>{{ integracao.name }}</td>
          <td>{{ integracao.username }}</td>
          <td hidden>{{ integracao.urlApi }}</td>
          <td>{{ integracao.idContaBanco }}</td>
          <td>{{ integracao.idContaContabil }}</td>
          <td>{{ integracao.idProduto }}</td>
          <td>{{ integracao.type ?? '-' }}</td>
          <td><StatusBadge :status="integracao.status" /></td>
          <td class="btn-custom">
            <button class="edit" @click="updateUser(integracao)" aria-label="Editar Integracão">
              ✏️
            </button>

            <button
              class="delete"
              @click="handleDelete(integracao.identifier)"
              aria-label="Deletar Integracão"
            >
              🗑️
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <IntegracoesUpdate v-else :integracao="selectedUser!" @cancelled="closeUpdate" />
</template>

<script setup lang="ts">
import StatusBadge from '../UI/StatusBadgeComponent.vue'
import { IntegracoesService } from '@/api/services/integracoes.service.ts'
import { onMounted, ref } from 'vue'
import type { Integracao } from '@/api/models/integracoes/interfaces.ts'
import IntegracoesUpdate from '@/components/integracoes/IntegracoesUpdate.vue'

const integracoes = ref<Integracao[]>([])
const selectedUser = ref<Integracao | null>(null)
const loading = ref(true)
const formupdate = ref(false)
const error = ref<unknown>(null)

async function fetchIntegracoes() {
  loading.value = true
  error.value = null
  try {
    const data = await IntegracoesService.list()
    integracoes.value = data.content
  } catch (e) {
    error.value = e
    integracoes.value = []
  } finally {
    loading.value = false
  }
}

function updateUser(integracao: Integracao) {
  selectedUser.value = integracao
  formupdate.value = true
}

function closeUpdate() {
  formupdate.value = false
  selectedUser.value = null
}

async function handleDelete(id: string) {
  try {
    await IntegracoesService.delete(id)
    await fetchIntegracoes()
  } catch (e) {
    error.value = e
  }
}

onMounted(fetchIntegracoes)
</script>

<style scoped>
.table tr {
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
.btn-custom {
  display: flex;
  justify-content: space-around;
}
.edit {
  color: white;
  border: 1px solid #007bff;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 5px;
}
.delete {
  border: 1px solid #dc3545;
  color: white;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}
</style>
