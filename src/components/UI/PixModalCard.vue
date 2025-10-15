<template>

  <div v-if="visible" class="pix-backdrop" @click.self="close"></div>

  <transition name="fade">
    <div v-if="toastVisible" class="toast toast-top toast-middle z-[1000]">
      <div class="alert alert-success">
        <span>{{ responseCancel }}</span>
      </div>
    </div>
  </transition>

  <!-- Modal -->
  <div v-if="visible" class="pix-modal" role="dialog" aria-modal="true">
    <div class="pix-card">
      <!-- Header -->
      <div class="pix-header">
        <div class="pix-title">
          <button @click="close" aria-label="Fechar" class="icon-btn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20">
              <line
                x1="4"
                y1="4"
                x2="20"
                y2="20"
                stroke="#ffcb00"
                stroke-width="3"
                stroke-linecap="round"
              />
              <line
                x1="20"
                y1="4"
                x2="4"
                y2="20"
                stroke="#ffcb00"
                stroke-width="3"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>

        <div class="pix-logo">
          <img v-if="logoUrl" :src="logoUrl" alt="Logo" />
        </div>
      </div>

      <!-- Body -->
      <div class="pix-body">
        <div class="info">
          <div class="row">
            <span class="label">Valor</span>
            <span class="value">{{ valorFmt }}</span>
          </div>
          <div class="row">
            <span class="label">Vencimento</span>
            <span class="value">{{ vencimentoFmt }}</span>
          </div>
          <div class="row" v-if="hasVencimento">
            <span class="label">Expira em</span>
            <span class="value">{{ remainingText }}</span>
          </div>
        </div>

        <div class="qr">
          <div class="qr-card">
            <img
              v-if="current?.pixCopiaECola && qrDataUrl"
              :src="qrDataUrl"
              :alt="`QR Code PIX ${current?.txid || ''}`"
              width="196"
              height="196"
            />
            <div v-else class="qr-placeholder">Sem QR</div>
          </div>

          <div class="actions">
            <button @click="copiar">
              {{ copiado ? 'Copiado!' : 'Copiar' }}
            </button>

            <button @click="cancelar">Cancelar</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, defineEmits, defineExpose, onUnmounted, ref } from 'vue'
import QRCode from 'qrcode'
import { RecargaService } from '@/api/services/recarga.service.ts'

type PixData = {
  vencimento?: string | Date
  pixCopiaECola?: string
  txid?: string
  status?: string
  value?: string | number
}

defineProps<{
  logoUrl?: string
}>()

const emit = defineEmits<{
  (e: 'open', payload: PixData): void
  (e: 'close'): void
  (e: 'copied'): void
  (e: 'expired'): void
  (e: 'cancel'): void
}>()

const visible = ref(false)
const current = ref<PixData | null>(null)
const copiado = ref(false)
const responseCancel = ref('')
const toastVisible = ref(false)
let toastTimer: number | null = null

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

function open(pix: PixData) {
  current.value = pix
  visible.value = true
  copiado.value = false
  startTimer()
  generateQR() // gera o QR localmente
  emit('open', pix)
}
function close() {
  visible.value = false
  current.value = null
  stopTimer()
  qrDataUrl.value = ''
  emit('close')
}
defineExpose({ open, close })

const valorFmt = computed(() => {
  const v = current.value?.value
  if (!v && v !== 0) return '—'
  const n = Number(v)
  if (Number.isNaN(n)) return String(v)
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
})

const vencimentoFmt = computed(() => {
  const v = current.value?.vencimento
  if (!v) return '—'
  try {
    const d = new Date(v)
    return d.toLocaleString('pt-BR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return String(v)
  }
})

const qrDataUrl = ref<string>('')

async function generateQR() {
  const text = current.value?.pixCopiaECola || ''
  if (!text) {
    qrDataUrl.value = ''
    return
  }
  try {
    qrDataUrl.value = await QRCode.toDataURL(text, {
      width: 196,
      margin: 1,
      errorCorrectionLevel: 'M',
    })
  } catch (e) {
    console.error('Erro ao gerar QR:', e)
    qrDataUrl.value = ''
  }
}

const hasVencimento = computed(() => !!current.value?.vencimento)
const remainingMs = ref(0)

let timerId: number | null = null

function calcRemaining() {
  if (!current.value?.vencimento) {
    remainingMs.value = 0
    return
  }
  const now = Date.now()
  const end = new Date(current.value.vencimento).getTime()
  remainingMs.value = Math.max(0, end - now)
}

function startTimer() {
  stopTimer()
  calcRemaining()

  timerId = window.setInterval(() => {
    calcRemaining()

    if (remainingMs.value === 0) {
      RecargaService.expired(current.value?.txid || '')
      visible.value = false
      stopTimer()
      emit('expired')
    }
  }, 1000)
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId)
    timerId = null
  }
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

onUnmounted(() => {
  stopTimer()
  if (toastTimer) clearTimeout(toastTimer)
})

async function copiar() {
  try {
    await navigator.clipboard.writeText(current.value?.pixCopiaECola || '')
    copiado.value = true
    emit('copied')
    setTimeout(() => (copiado.value = false), 1200)
  } catch {
    alert('Não foi possível copiar. Selecione e copie manualmente.')
  }
}

function cancelar() {
  try {
    const response = RecargaService.cancel(current.value?.txid || '')

    response.then(
      (data) => {
        // mostre o toast por 3s
        showToast(data.message ?? 'Cancelado com sucesso', 3000)
      },
      (error) => {
        console.error('Erro ao cancelar:', error)
        showToast('Não foi possível cancelar.', 3000) // opcional: usar estilo de erro
      }
    )

    visible.value = false
    emit('cancel')
    stopTimer()

  } catch {
    showToast('Não foi possível cancelar.', 3000)
  }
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
  width: 400px;
  max-width: 640px;
  background: #23201f;
  border-radius: 16px;
  box-shadow: 0 20px 70px rgba(0, 0, 0, 0.45);
  overflow: hidden;
}
.pix-header {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.pix-title {
  display: flex;
  align-items: center;
  padding: 5px 10px;
  width: 100%;
  justify-content: space-between;
}
.pix-title button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}
.pix-title h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 0.2px;
}
.pix-logo {
  height: 50px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.pix-logo img {
  width: 60%;
}
.pix-body {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 20px;
}
.row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 100px;
}
.label,
.value {
  color: #fff;
  font-size: 1em;
}
.qr {
  display: grid;
  gap: 10px;
  align-content: start;
}
.qr-card {
  width: 220px;
  height: 220px;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #ffffff;
}
.qr-placeholder {
  color: #9ca3af;
  font-size: 12px;
}
.actions {
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
}
.actions button:nth-child(1) {
  border-radius: 8px;
  color: #1f1f1f;
  border: 1px solid #e5e7eb;
  background: #ffcb00;
  padding: 8px 16px;
  font-size: 0.8em;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease-in-out;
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
  transition: background 0.2s ease-in-out;
}
</style>
