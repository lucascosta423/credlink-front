<template>
  <div class="perfil">
    <div class="avatar">
      <div class="ring-primary ring-offset-base-100 w-24 rounded-full ring-2 ring-offset-2">
        <img :src="avatarUrl" :alt="name" />
      </div>
    </div>

    <div class="user-name">
      <span>{{ name }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

defineProps<{
  name: string
  avatarUrl: string
}>()
</script>

<style scoped>
.perfil {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
  padding: 5px 3px;
  color: #fff;
}

.avatar div {
  width: 50px;
  height: 50px;
}

.user-name span {
  font-weight: 600;
  font-size: 1em;
}
</style>
