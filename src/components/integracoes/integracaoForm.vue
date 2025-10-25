<template>
  <form class="form-user" @submit.prevent="createUser">
    <div class="grid-fields">
      <div class="form-control">
        <label>Nome</label>
        <input v-model="form.name" type="text" required placeholder="Digite o nome" />
      </div>

      <div class="form-control" v-if="form.type === 'ixc'">
        <label>Token Api</label>
        <input v-model="form.tokenApi" type="text" required placeholder="Infome o Token" />
      </div>

      <div class="form-control" v-if="form.type === 'sippulse'">
        <label>Url Api</label>
        <input
          v-model="form.urlApi"
          type="text"
          required
          placeholder="Digite a url da api"
        />
      </div>

      <div class="form-control" v-if="form.type === 'sippulse'">
        <label>Username</label>
        <input
          v-model="form.username"
          type="text"
          required
          placeholder="Digite o username"
        />
      </div>

      <div class="form-control" v-if="form.type === 'sippulse'">
        <label>Senha</label>
        <input v-model="form.password" type="text" required placeholder="Somente números" />
      </div>

      <div class="form-control" v-if="form.type === 'ixc'">
        <label>ID Conta Banco</label>
        <input
          v-model="form.idContaBanco"
          type="tel"
          required
          placeholder="Digite o ID Conta Banco"
        />
      </div>

      <div class="form-control" v-if="form.type === 'ixc'">
        <label>ID Conta Contabil</label>
        <input
          v-model="form.idContaContabil"
          type="text"
          required
          placeholder="Digite o ID Conta Contabil"
        />
      </div>

      <div class="form-control" v-if="form.type === 'ixc'">
        <label>ID Produto</label>
        <input v-model="form.idProduto" type="text" required placeholder="Digite o ID do Produto" />
      </div>

      <div class="form-control full-width">
        <label>Tipo</label>
        <select v-model="form.type" required>
          <option value="ixc">Ixc Provedor</option>
          <option value="sippulse">SipPulse</option>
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
import { ref } from 'vue'
import { IntegracoesService } from '@/api/services/integracoes.service.ts'
import type { RequestIntegracao } from '@/api/models/integracoes/interfaces.ts'

const form = ref({
  name: '',
  tokenApi: '',
  urlApi: '',
  username: '',
  password: '',
  idContaBanco: '',
  idContaContabil: '',
  idProduto: '',
  type: 'ixc' as 'ixc' | 'sippulse',
})
const loading = ref(false)
const errorMsg = ref<string | null>(null)
const successMsg = ref<string | null>(null)

async function createUser() {
  loading.value = true
  errorMsg.value = null
  successMsg.value = null

  try {
    let result: string

    const payload: RequestIntegracao = {
      name: form.value.name,
      tokenApi: form.value.tokenApi,
      urlApi: form.value.urlApi,
      username: form.value.username,
      password: form.value.password,
      idContaBanco: form.value.idContaBanco,
      idContaContabil: form.value.idContaContabil,
      idProduto: form.value.idProduto,
      type: form.value.type,
    }

    result = await IntegracoesService.create(payload)

    successMsg.value = result || 'Usuário criado com sucesso.'

    console.log(successMsg)

    resetForm()
  } catch (e: any) {
    errorMsg.value = e?.response?.data?.message || e?.message || 'Falha ao criar usuário.'
    console.error(e)
  } finally {
    loading.value = false
  }
}

function resetForm() {
  form.value = {
    name: '',
    tokenApi: '',
    urlApi: '',
    username: '',
    password: '',
    idContaBanco: '',
    idContaContabil: '',
    idProduto: '',
    type: 'ixc',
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
