<!-- components/users/StatusBadge.vue -->
<template>
  <div v-html="badge.svg" :class="badge.class"></div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { defineProps } from 'vue'

interface Props {
  status: string | undefined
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
  AT:{
    class: 'badge badge-warning',
    svg: `<svg class="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g fill="currentColor">
            <path d="M12 23C5.935 23 1 18.065 1 12S5.935 1 12 1s11 4.935 11 11-4.935 11-11 11Zm0-20C7.038 3 3 7.037 3 12s4.038 9 9 9 9-4.037 9-9S16.962 3 12 3Z"></path>
            <path d="M12 6a1 1 0 0 1 1 1v4.2l2.6 1.5a1 1 0 1 1-1 1.732l-3.2-1.846A1 1 0 0 1 11 11V7a1 1 0 0 1 1-1Z"></path>
          </g>
        </svg> Pendente`,
  },
  CA: {
    class: 'badge badge-error',
    svg: `<svg class="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g fill="currentColor">
            <path d="M12 23C5.935 23 1 18.065 1 12S5.935 1 12 1s11 4.935 11 11-4.935 11-11 11Zm0-20C7.038 3 3 7.037 3 12s4.038 9 9 9 9-4.037 9-9S16.962 3 12 3Z"></path>
            <path d="M8.464 8.464a1 1 0 0 1 1.414 0L12 10.586l2.121-2.122a1 1 0 1 1 1.414 1.414L13.414 12l2.121 2.121a1 1 0 0 1-1.414 1.414L12 13.414l-2.122 2.121a1 1 0 0 1-1.414-1.414L10.586 12 8.464 9.878a1 1 0 0 1 0-1.414Z"></path>
          </g>
        </svg> Cancelado`,
  },
  CO: {
    class: 'badge badge-success',
    svg: `<svg class="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g fill="currentColor">
            <path d="M12 23C5.935 23 1 18.065 1 12S5.935 1 12 1s11 4.935 11 11-4.935 11-11 11Zm0-20C7.038 3 3 7.037 3 12s4.038 9 9 9 9-4.037 9-9S16.962 3 12 3Z"></path>
            <path d="M10.2 14.6 7.8 12.2a1 1 0 1 1 1.4-1.4l1.7 1.7 3.9-3.9a1 1 0 1 1 1.4 1.4l-4.6 4.6a1 1 0 0 1-1.4 0Z"></path>
          </g>
        </svg> Concluído`,
  },
  EX: {
    class: 'badge badge-neutral',
    svg: `<svg class="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g fill="currentColor">
            <path d="M12 23C5.935 23 1 18.065 1 12S5.935 1 12 1s11 4.935 11 11-4.935 11-11 11Zm0-20C7.038 3 3 7.037 3 12s4.038 9 9 9 9-4.037 9-9S16.962 3 12 3Z"></path>
            <path d="M12 6a1 1 0 0 1 1 1v3.586l2.121 2.121a1 1 0 1 1-1.414 1.415l-2.414-2.415A1 1 0 0 1 11 11V7a1 1 0 0 1 1-1Z"></path>
            <path d="M6.5 17.5a1 1 0 0 1 0-1.414l11-11a1 1 0 0 1 1.414 1.414l-11 11a1 1 0 0 1-1.414 0Z"></path>
          </g>
        </svg> Expirado`,
  },
  ER:{
    class: 'badge badge-error',
    svg: `<svg class="size-[1em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
          <g fill="currentColor">
            <path d="M12 23C5.935 23 1 18.065 1 12S5.935 1 12 1s11 4.935 11 11-4.935 11-11 11Zm0-20C7.038 3 3 7.037 3 12s4.038 9 9 9 9-4.037 9-9S16.962 3 12 3Z"></path>
            <path d="M12 7a1 1 0 0 1 1 1v6a1 1 0 1 1-2 0V8a1 1 0 0 1 1-1Zm0 9.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"></path>
          </g>
        </svg> Erro`,
  }
}

const badge = computed(() => badges[props.status] || { class: 'badge', svg: '' })
</script>

<style scoped>
div{
  font-size: 0.9em;;
}
</style>
