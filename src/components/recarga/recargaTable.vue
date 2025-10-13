<template>
  <div class="border border-base-content/10 bg-base-300 p-4 rounded-lg" v-if="!formupdate">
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
          <td>
            <button v-if="recarga.pixCopiaECola" class="btn btn-sm" @click="openPix(recarga)">
              Ver PIX
            </button>
            <span v-else class="opacity-50">—</span>
          </td>
          <td>{{ recarga.accountCode }}</td>
          <td>{{ recarga.value }}</td>
          <td><StatusBadge :status="recarga.status" /></td>
          <td class="btn-custom" v-if="recarga.status === 'AT'">
            <button class="delete" @click="handleDelete(recarga.txid)" aria-label="Deletar usuário">
              CANCELAR
            </button>
          </td>
        </tr>
        <tr v-if="!loading && recargas.length === 0">
          <td :colspan="auth.isAdmin ? 9 : 8">Nenhum registro encontrado.</td>
        </tr>
      </tbody>
    </table>

    <div class="pagination-bar">
      <div class="pagination-controls">
        <button class="pg-btn" :disabled="currentPage === 0 || loading" @click="goToPrev">
          Anterior
        </button>

        <div>
          <input
            type="number"
            min="1"
            :max="pageInfo.totalPages || 1"
            v-model.number="jumpPage"
            @keyup.enter="goToPage(jumpPage - 1)"
            class="pg-input"
          />
          <span class="pg-total">/ {{ pageInfo.totalPages || 1 }}</span>
        </div>

        <button
          class="pg-btn"
          :disabled="currentPage >= pageInfo.totalPages - 1 || loading"
          @click="goToNext"
        >
          Próxima
        </button>
      </div>
    </div>
  </div>

  <PixModalCard logoUrl="/logo.svg" ref="pixRef" @close="onPixClose" @copied="onPixCopied"/>


</template>

<script setup lang="ts">
import StatusBadge from '../UI/StatusBadgeComponent.vue'
import { RecargaService } from '@/api/services/recarga.service.ts'
import { onMounted, ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth.store.ts'
import type { Page, Recarga } from '@/api/models/recarga/interface.ts'
import PixModalCard from '@/components/UI/PixModalCard.vue'

const recargas = ref<Recarga[]>([])
const loading = ref(true)
const formupdate = ref(false)
const error = ref<unknown>(null)
const auth = useAuthStore()

const currentPage = ref(0)
const pageSize = ref(9)
const pageInfo = ref<Page>({
  number: 0,
  size: 10,
  totalElements: 0,
  totalPages: 0,
})
const jumpPage = ref(1)


type PixModalCardExposed = InstanceType<typeof PixModalCard>

const pixRef = ref<PixModalCardExposed | null>(null)

function openPix(recarga: Recarga) {
  if (!pixRef.value) {
    console.warn('PixModalCard ainda não montado')
    return
  }
  pixRef.value.open({
    vencimento: recarga.vencimento,
    pixCopiaECola: recarga.pixCopiaECola,
    txid: recarga.txid,
    status: recarga.status,
    value: recarga.value,
  })
}

// Handlers opcionais
function onPixClose() {
  // ex.: toast('Modal fechado')
}
function onPixCopied() {
  // ex.: toast('Código copiado')
}


async function fetchRecargas() {
  loading.value = true
  error.value = null

  try {
    const data = await RecargaService.list(currentPage.value, pageSize.value)
    recargas.value = data.content
    pageInfo.value = data.page
    jumpPage.value = (data.page?.number ?? 0) + 1
  } catch (e) {
    error.value = e
    recargas.value = []
    pageInfo.value = {
      number: 0,
      size: pageSize.value,
      totalElements: 0,
      totalPages: 0,
    }
  } finally {
    loading.value = false
  }
}

function goToPrev() {
  if (currentPage.value > 0) {
    currentPage.value -= 1
    fetchRecargas()
  }
}
function goToNext() {
  if (currentPage.value < pageInfo.value.totalPages - 1) {
    currentPage.value += 1
    fetchRecargas()
  }
}

function goToPage(pageZeroBased: number) {
  if (Number.isNaN(pageZeroBased)) return
  const clamped = Math.min(Math.max(0, pageZeroBased), Math.max(0, pageInfo.value.totalPages - 1))
  if (clamped !== currentPage.value) {
    currentPage.value = clamped
    fetchRecargas()
  }
}

function handleSearch() {
  currentPage.value = 0
  // Se o backend suportar filtro, adapte o service para enviar 'q: search.value'
  fetchRecargas()
}

async function handleDelete(txid: string) {
  try {
    // Se o cancelamento correto for via RecargaService.cancel:
    await RecargaService.cancel(txid)
    // Se realmente precisar deletar usuário: await UserService.delete(id)
    await fetchRecargas()
  } catch (e) {
    error.value = e
  }
}

onMounted(fetchRecargas)

// Atualizar quando mudar page/size via watch (se preferir automático):
watch([currentPage, pageSize], () => {
  // já chamamos fetch dentro dos handlers; se quiser automático, descomente:
  // fetchRecargas()
})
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
  padding: 10px 0;
  text-align: center;
  font-size: 1em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.btn-custom {
  display: flex;
  justify-content: space-around;
  align-items: center;
}
.delete {
  border: 1px solid #dc3545;
  color: white;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
  font-size: 0.8em;
}

.pagination-bar {
  width: 100%;
  display: flex;
  justify-content: center;
}

.pagination-controls {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
}

.pg-btn {
  background: linear-gradient(180deg, #2b2b31 0%, #232329 100%);
  color: #e5e7eb;
  border: 1px solid rgba(255, 255, 255, 0.08);
  padding: 6px 14px;
  border-radius: 8px;
  font-size: 0.8rem;
  letter-spacing: 0.2px;
  cursor: pointer;
  transition: all 0.15s ease-in-out;
}

.pg-btn:hover {
  background: #2f2f36;
  border-color: rgba(255, 255, 255, 0.14);
  transform: translateY(-1px);
}

.pg-btn:active {
  transform: translateY(0);
}

.pg-btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
  transform: none;
}

.pg-input {
  width: 40px;
  height: 25px;
  text-align: center;
  background: transparent;
  color: #f3f4f6;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 6px;
  outline: none;
  font-size: 0.8rem;
  transition: border-color 0.15s ease;
  -moz-appearance: textfield;
}

.pg-input::-webkit-outer-spin-button,
.pg-input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.pg-input:focus {
  border-color: #6366f1;
  box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
}

.pg-total {
  color: #9ca3af;
  font-size: 0.9rem;
}
</style>
