<template>
  <div class="border border-base-content/10 bg-base-300 p-4 rounded-lg">
    <label class="input mb-4 w-full">
      <svg class="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
        <g
          stroke-linejoin="round"
          stroke-linecap="round"
          stroke-width="2.5"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.3-4.3"></path>
        </g>
      </svg>
      <input type="search" placeholder="Search" />
    </label>

    <table class="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th hidden>Email</th>
          <th>Username</th>
          <th hidden>Documento</th>
          <th hidden>Telefone</th>
          <th>Crm</th>
          <th>Contrato</th>
          <th>Status</th>
          <th>Função</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td hidden>{{ user.email }}</td>
          <td>{{ user.username }}</td>
          <td hidden>{{ user.cpfCnpj }}</td>
          <td hidden>{{ user.phone }}</td>
          <td>{{ user.idCrm }}</td>
          <td>{{ user.idContrato ?? '-' }}</td>
          <td><StatusBadge :status="user.status" /></td>
          <td>{{ user.role }}</td>
          <td>
            <button @click="$emit('edit', user)">✏️</button>
            <button @click="$emit('delete', user.id)">🗑️</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import StatusBadge from './UI/StatusBadgeComponent.vue'
import { defineProps } from 'vue'

defineProps<{ users: any[] }>()
</script>
