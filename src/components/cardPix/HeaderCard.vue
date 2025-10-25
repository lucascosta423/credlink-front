<template>
  <div class="pix-header">

    <img v-if="logoUrl" :src="logoUrl" alt="Logo" />

    <button @click="close" aria-label="Fechar">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="25" height="25">
        <line x1="4" y1="4" x2="20" y2="20" stroke="#ffcb00" stroke-width="3" stroke-linecap="round" />
        <line x1="20" y1="4" x2="4" y2="20" stroke="#ffcb00" stroke-width="3" stroke-linecap="round" />
      </svg>
    </button>

  </div>
</template>


<script setup lang="ts">


import { defineEmits } from 'vue'

defineProps<{
  logoUrl?: string
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

function close() {
  emit('close')
}
</script>


<style scoped>

.pix-header {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  padding: 0 10px 0 0;
}

.pix-header button {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.pix-header button:hover {
  opacity: 0.7;
}

.pix-header img {
  max-width: 225px;
}

</style>
