<template>
  <button :type="type" :class="['btn', props.variant]" @click="$emit('click', $event)">
    <span class="btn-icon">
      <slot name="icon" />
    </span>
    <span class="btn-label">{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps<{
  label: string
  type?: 'button' | 'submit' | 'reset'
  variant?: string
}>()
</script>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5em;
  padding: 0.5rem 2rem;
  border-radius: 5px;
  font-weight: 600;
  font-size: 0.9rem; /* tamanho base do botão */
  cursor: pointer;
  transition: 0.2s;
  width: 100%;
}

.btn:hover {
  opacity: 0.9;
}

.btn-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 1.2em;
  height: 1.2em;
  font-size: 1em;
}

.btn-icon img,
.btn-icon svg {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
