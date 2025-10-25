<template>
  <div v-if="visible" class="pix-backdrop" @click.self="close"></div>

  <transition name="fade">
    <div v-if="toastVisible" class="toast toast-top toast-middle z-[1000]">
      <div class="alert alert-success">
        <span>{{ responseCancel }}</span>
      </div>
    </div>
  </transition>

  <div v-if="visible" class="pix-modal" role="dialog" aria-modal="true">
    <div class="pix-card">
      <HeaderCard :logoUrl="logoUrl" @close="close" />

      <div class="pix-body" v-if="!expiredVisible">
        <InfoCard
          :value="current?.value"
          :status="current?.status"
          :vencimento="current?.vencimento"
          :txid="current?.txid"
          :conta="current?.username"
          @expired="checkExpired"
          @received="onReceived"
        />

        <div class="qr">
          <QrCode :pix-copia-e-cola="current?.pixCopiaECola" />

          <div class="actions">
            <button @click="copiar">
              {{ copiado ? 'Copiado!' : 'Copiar' }}
            </button>

            <button @click="cancelar">Cancelar</button>
          </div>
        </div>
      </div>

      <div class="expirado-card" v-if="expiredVisible">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100" height="100">
          <line
            x1="4"
            y1="4"
            x2="20"
            y2="20"
            stroke="#ff0000"
            stroke-width="3"
            stroke-linecap="round"
          />
          <line
            x1="20"
            y1="4"
            x2="4"
            y2="20"
            stroke="#ff0000"
            stroke-width="3"
            stroke-linecap="round"
          />
        </svg>
        <div class="expirado-info">Pix Expirado</div>
      </div>
    </div>
  </div>

  <CardPixReceived :amount="amount" :visible="pixReceived" />
</template>

<script setup lang="ts">
import { defineEmits, defineExpose, ref } from 'vue'
import { RecargaService } from '@/api/services/recarga.service.ts'
import QrCode from '@/components/cardPix/QrCode.vue'
import HeaderCard from '@/components/cardPix/HeaderCard.vue'
import InfoCard from '@/components/cardPix/InfoCard.vue'
import type { Pix, ResponseReceivedPix } from '@/api/models/recarga/interface.ts'
import CardPixReceived from '@/components/cardPix/CardPixReceived.vue'

defineProps<{
  logoUrl?: string
}>()

const emit = defineEmits<{
  (e: 'open', payload: Pix): void
  (e: 'close'): void
  (e: 'copied'): void
  (e: 'cancel'): void
  (e: 'expired'): void
  (e: 'received'): void
}>()

defineExpose({ open, close })

const visible = ref(false)
const current = ref<Pix | null>(null)
const copiado = ref(false)
const responseCancel = ref('')
const toastVisible = ref(false)
const expiredVisible = ref(false)
let toastTimer: number | null = null

const pixReceived = ref(false)
const amount = ref('')

function open(pix: Pix) {
  current.value = pix
  visible.value = true
  copiado.value = false
  emit('open', pix)
}

function close() {
  visible.value = false
  current.value = null
}

async function copiar() {
  try {
    await navigator.clipboard.writeText(current.value?.pixCopiaECola || '')
    copiado.value = true
    setTimeout(() => (copiado.value = false), 1200)
  } catch {
    alert('Não foi possível copiar. Selecione e copie manualmente.')
  }
}

async function cancelar() {
  const txid = current.value?.txid
  if (!txid) return

  emit('cancel')
  visible.value = false

  try {
    const response = await RecargaService.cancel(txid)
    showToast(response.message ?? 'Cancelado com sucesso', 3000)
  } catch {
    showToast('Não foi possível cancelar.', 3000)
  }
}

function checkExpired() {
  emit('expired')

  expiredVisible.value = true

  setTimeout(() => {
    visible.value = false
  },500)
}

function onReceived(payload: ResponseReceivedPix ) {
  visible.value = false
  emit('received')

  pixReceived.value = true
  amount.value = payload.amount

  setTimeout(() => {
    pixReceived.value = false
    amount.value = ''
  },3000)

}

function showToast(message: string, duration = 3000) {
  responseCancel.value = message

  toastVisible.value = true
  if (toastTimer) {
    clearTimeout(toastTimer)
    toastTimer = null
  }
  toastTimer = window.setTimeout(() => {
    toastVisible.value = false
    toastTimer = null
  }, duration)
}
</script>

<style scoped>
.pix-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.56);
  backdrop-filter: blur(1px);
  z-index: 50;
}
.pix-modal {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  z-index: 51;
  margin: 0 auto;
  width: 400px;
}
.pix-card {
  width: 450px;
  max-width: 640px;
  background: #23201f;
  border-radius: 16px;
  box-shadow: 0 20px 70px rgba(0, 0, 0, 0.45);
  overflow: hidden;
}

.pix-body {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  padding: 5px 10px;
}

.qr {
  display: grid;
  gap: 10px;
  align-content: start;
}
.actions {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
}
.actions button:nth-child(1) {
  width: 80px;
  border-radius: 8px;
  color: #1f1f1f;
  border: 1px solid #e5e7eb;
  background: #ffcb00;
  padding: 8px 16px;
  font-size: 0.8em;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}
.actions button:nth-child(1):hover,
.actions button:nth-child(2):hover {
  opacity: 0.8;
}

.actions button:nth-child(2) {
  border-radius: 8px;
  color: #ffffff;
  border: 1px solid #e5e7eb;
  background: #ff0000;
  padding: 8px 16px;
  font-size: 0.8em;
  font-weight: 500;
  cursor: pointer;
}

.expirado-card {
  height: 120px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: 1.5em;
  font-weight: 700;
}
</style>
