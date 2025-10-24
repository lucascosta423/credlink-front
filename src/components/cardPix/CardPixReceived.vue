<template>
  <transition name="pix-fade">
    <div v-if="visible" class="pix-received-overlay" role="status" aria-live="polite">
      <div class="pix-card" @click="close">
        <div class="pix-left">
          <!-- PIX icon (simple SVG) -->
          <svg class="pix-icon" viewBox="0 0 24 24" aria-hidden="true">
            <defs>
              <linearGradient id="g" x1="0" x2="1">
                <stop offset="0" stop-color="#ffcb00"/>
                <stop offset="1" stop-color="#ffcb00"/>
              </linearGradient>
            </defs>
            <rect width="24" height="24" rx="6" fill="url(#g)"/>
            <path d="M7 12h10M12 7v10" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <div class="pix-body">
          <div class="pix-title">Pagamento recebido</div>
          <div class="pix-amount">R$ {{ formattedAmount }}</div>
          <div class="pix-payer" v-if="payer">de {{ payer }}</div>
        </div>

        <div class="pix-check-wrap">
          <!-- animated check -->
          <svg class="pix-check" viewBox="0 0 24 24" aria-hidden="true">
            <circle class="check-circle" cx="12" cy="12" r="10" fill="#0f9d58" />
            <path class="check-path" d="M7 12.5l2.5 2.5L17 8.5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>

        <!-- container for confetti pieces -->
        <div ref="confettiRoot" class="confetti-root" aria-hidden="true"></div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { ref, watch, computed, onUnmounted, defineProps, defineEmits } from 'vue'

const props = defineProps<{
  visible: boolean
  amount?: number | string
  payer?: string
  duration?: number
}>()

const emit = defineEmits<{
  (e: 'update:visible', v: boolean): void
  (e: 'received'): void
}>()

const confettiRoot = ref<HTMLElement | null>(null)
let confettiTimeout: number | null = null
let hideTimeout: number | null = null

const visible = ref<boolean>(props.visible ?? false)

watch(() => props.visible, (v) => {
  visible.value = !!v
  if (v) triggerAnimation()
  else cleanupConfetti()
})

onUnmounted(() => {
  cleanupConfetti()
  clearTimers()
})

const formattedAmount = computed(() => {

  if (props.amount == null || props.amount === '') return '0,00'
  const n = typeof props.amount === 'number' ? props.amount : parseFloat(String(props.amount).replace(',', '.'))
  return n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
})

function triggerAnimation() {

  emit('received')

  createConfetti(28)
  const dur = props.duration ?? 3000
  if (hideTimeout) window.clearTimeout(hideTimeout)
  hideTimeout = window.setTimeout(() => {
    close()
  }, dur)
}

function close() {
  emit('update:visible', false)
}

function createConfetti(count = 25) {
  if (!confettiRoot.value) return
  cleanupConfetti()
  const root = confettiRoot.value
  const colors = ['#FFD700', '#FF6B6B', '#4D96FF', '#9B59B6', '#00E676', '#FF8A65']

  for (let i = 0; i < count; i++) {
    const el = document.createElement('span')
    el.className = 'confetti-piece'
    const size = Math.floor(6 + Math.random() * 10)
    el.style.width = `${size}px`
    el.style.height = `${Math.floor(size * 0.6)}px`
    el.style.background = colors[Math.floor(Math.random() * colors.length)]
    // random initial position across the card
    el.style.left = `${10 + Math.random() * 80}%`
    // random animation delay
    el.style.animationDelay = `${Math.random() * 0.6}s`
    el.style.transform = `rotate(${Math.random() * 360}deg)`
    root.appendChild(el)
  }

  // remove confetti after animation finishes
  if (confettiTimeout) clearTimeout(confettiTimeout)
  confettiTimeout = window.setTimeout(() => {
    cleanupConfetti()
  }, 3500)
}

function cleanupConfetti() {
  if (confettiRoot.value) {
    confettiRoot.value.innerHTML = ''
  }
}

function clearTimers() {
  if (confettiTimeout) { window.clearTimeout(confettiTimeout); confettiTimeout = null }
  if (hideTimeout) { window.clearTimeout(hideTimeout); hideTimeout = null }
}
</script>

<style scoped>
/* overlay */
.pix-received-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1200;
  pointer-events: auto;
  background: rgba(0,0,0,0.45);
}

/* card */
.pix-card {
  width: 520px;
  max-width: calc(100% - 40px);
  height: 160px;
  background: linear-gradient(135deg, #000000 0%, rgba(0, 0, 0, 0) 100%);
  border-radius: 12px;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 16px 20px;
  position: relative;
  overflow: visible;
  box-shadow: 0 10px 30px rgb(0, 0, 0);
  cursor: pointer;
}

/* left icon */
.pix-left { flex: 0 0 64px; display:flex; align-items:center; justify-content:center; }
.pix-icon { width:64px; height:64px; }

/* body */
.pix-body { flex: 1; display:flex; flex-direction:column; gap:6px; }
.pix-title { font-weight:700; font-size:16px; color:#e6f7ff; }
.pix-amount { font-weight:800; font-size:28px; color:#fff; letter-spacing:0.6px; }
.pix-payer { font-size:13px; color:rgba(255,255,255,0.75) }

/* check */
.pix-check-wrap { width:84px; display:flex; align-items:center; justify-content:center; position:relative; }
.pix-check { width:150px; height:150px; transform-origin:center; animation: pop 420ms cubic-bezier(.2,.9,.2,1); }

/* check path animations */
.check-path { stroke-dasharray: 40; stroke-dashoffset: 40; animation: draw 420ms 160ms forwards cubic-bezier(.2,.9,.2,1); }
.check-circle { transform-origin:center; transform: scale(.8); opacity:0; animation: circlePop 420ms forwards; }

/* confetti container */
.confetti-root {
  position: absolute;
  left: 0;
  right: 0;
  top: -10px;
  bottom: -10px;
  pointer-events: none;
  overflow: visible;
}

/* each confetti piece */
.confetti-piece {
  position: absolute;
  top: 10%;
  border-radius: 2px;
  opacity: 0.95;
  animation: confettiFall 1.6s cubic-bezier(.2,.8,.3,1) forwards;
}

/* Animations */
@keyframes pop {
  0% { transform: scale(.9); opacity: 0 }
  60% { transform: scale(1.08); opacity: 1 }
  100% { transform: scale(1); opacity: 1 }
}

@keyframes draw {
  0% { stroke-dashoffset: 40; }
  100% { stroke-dashoffset: 0; }
}

@keyframes circlePop {
  0% { transform: scale(.6); opacity: 0; }
  70% { transform: scale(1.08); opacity: 1; }
  100% { transform: scale(1); opacity: 1; }
}

@keyframes confettiFall {
  0% { transform: translateY(-10px) rotate(0deg) }
  50% { transform: translateY(60px) rotate(120deg) }
  100% { transform: translateY(160px) rotate(360deg); opacity: 0.9; }
}

/* fade transition for overlay/card entrance */
.pix-fade-enter-active, .pix-fade-leave-active {
  transition: opacity .24s ease, transform .28s cubic-bezier(.2,.9,.2,1);
}
.pix-fade-enter-from, .pix-fade-leave-to { opacity: 0; transform: translateY(-8px) scale(.99); }
.pix-fade-enter-to, .pix-fade-leave-from { opacity: 1; transform: translateY(0) scale(1); }

/* small responsive tweaks */
@media (max-width: 560px) {
  .pix-card { height: 140px; gap: 12px; padding: 12px; }
  .pix-icon { width:52px; height:52px; }
  .pix-amount { font-size:20px; }
}
</style>
