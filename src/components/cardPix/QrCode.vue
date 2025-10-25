<template>

    <div class="qr-card">
      <img
        v-if="pixCopiaECola"
        :src="qrDataUrl"
        alt="QR Code do Pix"
      />
      <div v-else class="qr-placeholder">Sem QR</div>
    </div>

</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import QRCode from 'qrcode'

const props = defineProps<{
  pixCopiaECola: string | null | undefined
}>()

const qrDataUrl = ref<string>('')


async function generateQR() {
  const text = props.pixCopiaECola
  if (!text) {
    qrDataUrl.value = ''
    return
  }

  try {
    qrDataUrl.value = await QRCode.toDataURL(text, {
      width: 250,
      margin: 1,
      errorCorrectionLevel: 'M',
    })
  } catch (e) {
    console.error('Erro ao gerar QR:', e)
    qrDataUrl.value = ''
  }
}

watch(() => props.pixCopiaECola, generateQR, { immediate: true })
</script>

<style scoped>
.qr-card {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0.2rem;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
}

.qr-placeholder {
  color: #888;
  font-style: italic;
}
</style>
