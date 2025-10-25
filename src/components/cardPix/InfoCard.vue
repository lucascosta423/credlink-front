<template>
  <div class="body">
    <div class="row">
      <span class="label">Valor</span>
      <span class="value">{{ valorFmt }}</span>
    </div>

    <div class="row">
      <span class="label">Conta</span>
      <span class="value">{{ conta }}</span>
    </div>

    <div class="row">
      <span class="label">Status</span>
      <StatusBadgeComponent :status="status" />
    </div>

    <div class="row">
      <span class="label">Expira em</span>
      <span class="value">{{ remainingText }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RecargaService } from '@/api/services/recarga.service'
import StatusBadgeComponent from '@/components/UI/StatusBadgeComponent.vue'
import type { ResponseReceivedPix } from '@/api/models/recarga/interface.ts'

const props = defineProps<{
  value: string | undefined
  status: string | undefined
  conta: string | undefined
  txid: string | undefined
  vencimento: string | undefined
}>()

const emit = defineEmits<{
  (e: 'expired'): void
  (e: 'received', payload: ResponseReceivedPix): void
}>()

const remainingMs = ref(0)
let timerId: number | null = null

const valorFmt = computed(() => {
  const v = props.value
  if (!v) return '—'
  const n = Number(v)
  if (Number.isNaN(n)) return String(v)
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
})

function calcRemaining() {
  if (!props.vencimento) {
    remainingMs.value = 0
    return
  }
  const now = Date.now()
  const end = new Date(props.vencimento).getTime()
  remainingMs.value = Math.max(0, end - now)
}

function startTimer() {
  stopTimer()
  calcRemaining()

  timerId = window.setInterval(() => {
    if (props.status === 'AT') {
      confirmRecarga()
    }

    calcRemaining()
    if (remainingMs.value === 0) {
      emit('expired')
      stopTimer()
    }
  }, 100)
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId)
    timerId = null
  }
}

async function confirmRecarga() {
  RecargaService.get(props.txid)
    .then((response) => {
      if (response.status === 'CO') {
        emit('received', response)
        stopTimer()
      }
    })
    .catch((error) => {
      console.error('Erro ao confirmar recarga:', error)
    })
}

const remainingText = computed(() => {
  const ms = remainingMs.value
  if (ms <= 0) return '00:00:00'
  const totalSeconds = Math.floor(ms / 1000)
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(h)}:${pad(m)}:${pad(s)}`
})

onMounted(() => {
  startTimer()
})

onUnmounted(() => {
  stopTimer()
})
</script>

<style scoped>
.body {
  width: 100%;
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin: 1em 0;
}

.row span:nth-child(2) {
  text-align: right;
  vertical-align: middle;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  width: 150px;
}

.label,
.value {
  color: #fff;
  font-size: 1em;
}
</style>
