<!-- components/users/StatusBadge.vue -->
<template>
  <div v-html="badge.svg" :class="badge.class"></div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { defineProps } from 'vue'

interface Props {
  status: string
}
const props = defineProps<Props>()

const badges: Record<string, { class: string; svg: string }> = {
  A: {
    class: 'badge badge-success',
    svg: `<svg class="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g fill="currentColor" stroke-linejoin="miter" stroke-linecap="butt">
              <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-linecap="square" stroke-miterlimit="10" stroke-width="2"></circle>
              <polyline points="7 13 10 16 17 8" fill="none" stroke="currentColor" stroke-linecap="square" stroke-miterlimit="10" stroke-width="2"></polyline>
            </g>
          </svg> Ativo`,
  },
  I: {
    class: 'badge badge-error',
    svg: `<svg class="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
            <g fill="currentColor">
              <rect x="1.972" y="11" width="20.056" height="2" transform="translate(-4.971 12) rotate(-45)"></rect>
              <path d="m12,23c-6.065,0-11-4.935-11-11S5.935,1,12,1s11,4.935,11,11-4.935,11-11,11Zm0-20C7.038,3,3,7.037,3,12s4.038,9,9,9,9-4.037,9-9S16.962,3,12,3Z"></path>
            </g>
          </svg> Inativo`,
  },
}

const badge = computed(() => badges[props.status] || { class: 'badge', svg: '' })
</script>

<style scoped>
div{
  font-size: 0.9em;;
}
</style>
