<template>
  <form class="form-user" @submit.prevent="handleSubmit">
    <div class="grid-fields">
      <div class="form-control">
        <label>Nome</label>
        <input v-model="form.name" type="text" required placeholder="Digite o nome" />
      </div>

      <div class="form-control">
        <label>Email</label>
        <input v-model="form.email" type="email" required placeholder="Digite o email" />
      </div>

      <div class="form-control">
        <label>Username</label>
        <input v-model="form.username" type="text" required placeholder="Digite o username" />
      </div>

      <div class="form-control">
        <label>Senha</label>
        <input v-model="form.password" type="password" required placeholder="Digite a senha" />
      </div>

      <div class="form-control">
        <label>CPF/CNPJ</label>
        <input v-model="form.cpfCnpj" type="text" required placeholder="Somente números" />
      </div>

      <div class="form-control">
        <label>Telefone</label>
        <input v-model="form.phone" type="tel" required placeholder="11912345678" />
      </div>

      <div class="form-control">
        <label>ID CRM</label>
        <input v-model="form.idCrm" type="text" required placeholder="Digite o ID CRM" />
      </div>

      <div class="form-control">
        <label>ID Contrato</label>
        <input
          v-model="form.idContrato"
          type="text"
          required
          placeholder="Digite o ID do Contrato"
        />
      </div>

      <div class="form-control full-width">
        <label>Função</label>
        <select v-model="form.role" required>
          <option value="user">Usuário</option>
          <option value="admin">Administrador</option>
        </select>
      </div>
    </div>

    <div class="actions">
      <button type="reset" class="btn btn-outline" @click="resetForm">Limpar</button>
      <button type="submit" class="btn btn-primary">Salvar</button>
    </div>
  </form>
</template>

<script setup lang="ts">
import type { RequestUserDTO } from '@/api/models/users/interfaces'
import { ref } from 'vue'

const form = ref<RequestUserDTO>({
  name: '',
  email: '',
  username: '',
  password: '',
  cpfCnpj: '',
  phone: '',
  idCrm: '',
  idContrato: '',
  role: 'user',
})

const emit = defineEmits<{
  (e: 'submit', data: RequestUserDTO): void
}>()

function handleSubmit() {
  emit('submit', form.value)
  resetForm()
}

function resetForm() {
  form.value = {
    name: '',
    email: '',
    username: '',
    password: '',
    cpfCnpj: '',
    phone: '',
    idCrm: '',
    idContrato: '',
    role: 'user',
  }
}
</script>

<style scoped>
.form-user {
  display: flex;
  flex-direction: column;
  gap: 25px;
  padding: 30px;
  background: #1f1f1f;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
  color: #eee;
  width: 100%;
  max-width: 900px;
  margin: auto;
}

.grid-fields {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px 25px;
}

.form-control {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-control label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #aaa;
}

.form-control input,
.form-control select {
  padding: 12px;
  border-radius: 8px;
  border: 1px solid #444;
  background: #2b2b2b;
  color: #fff;
  font-size: 0.95rem;
  transition: all 0.25s ease;
}

.form-control input:focus,
.form-control select:focus {
  border-color: rgb(255, 192, 31);
  box-shadow: 0 0 0 3px rgba(255, 192, 31, 0.3);
  outline: none;
}

.full-width {
  grid-column: span 2;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 15px;
}

.btn {
  padding: 10px 22px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn:hover {
  transform: translateY(-2px);
}

.btn-primary {
  background: rgb(255, 192, 31);
  border: none;
  color: #fff;
  box-shadow: 0 0 0 3px rgba(255, 192, 31, 0.3);
}

.btn-primary:hover {
  background: rgb(255, 192, 31);
}

.btn-outline {
  background: transparent;
  border: 1px solid #666;
  color: #ccc;
}

.btn-outline:hover {
  border-color: #aaa;
  color: #fff;
}
</style>
