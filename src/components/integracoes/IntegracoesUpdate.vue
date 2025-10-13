<template>
  <form class="form-user" @submit.prevent="onSave">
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
        <input v-model="form.password" type="text" required placeholder="Digite a senha" />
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
        <input :value="form.type?.toUpperCase()" readonly />
      </div>
    </div>

    <div class="actions">
      <button type="button" class="btn btn-outline" @click="$emit('cancelled')">Voltar</button>
      <button type="submit" class="btn btn-primary" :disabled="loading">
        <span v-if="loading">Salvando...</span>
        <span v-else>Salvar alterações</span>
      </button>
    </div>

    <p v-if="errorMsg" style="color: #ff7070">{{ errorMsg }}</p>
  </form>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { UserService } from '@/api/services/user.service.ts'
import type { Integracao } from '@/api/models/integracoes/interfaces.ts'

const props = defineProps<{
  integracao: Integracao
}>()

defineEmits<{
  (e: 'updated'): void
  (e: 'cancelled'): void
}>()

const loading = ref(false)
const errorMsg = ref<string | null>(null)

const form = ref({
  name: '',
  tokenApi: '',
  urlApi: '',
  username: '',
  password: '',
  idContaBanco: '',
  idContaContabil: '',
  idProduto: '',
  type: ''
})

watch(
  () => props.integracao,
  (u) => {
    console.log(u.username)
    if (!u) return
    form.value = {
      name: u.name,
      tokenApi: u.tokenApi,
      urlApi: u.urlApi,
      username: u.username,
      idContaBanco: u.idContaBanco,
      idContaContabil: u.idContaContabil,
      idProduto: u.idProduto,
      type: u.type.toLowerCase()
    }
    errorMsg.value = null
  },
  { immediate: true },
)

async function onSave() {
  loading.value = true
  errorMsg.value = null
  try {
    const payload = {
      name: form.value.name,
      email: form.value.email,
      username: form.value.username,
      password: form.value.password,
      cpfCnpj: form.value.cpfCnpj,
      phone: form.value.phone,
      idCrm: form.value.idCrm,
      idContrato: form.value.idContrato,
    }
    const res = await UserService.update(props.user.identifier, payload)

    if (res.type === 'succes') {
      loading.value = false
    }
  } catch (e: any) {
    console.log(e)
  }
}
</script>

<style scoped>
/* seus estilos originais */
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
