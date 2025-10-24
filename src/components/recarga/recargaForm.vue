<template>
  <form class="form-user" @submit.prevent="handleSubmit">
    <div class="grid-fields">
      <div class="form-control">
        <label>Valor</label>
        <input v-model.number="form.value" type="number" required placeholder="Informe o valor" />
      </div>

      <div class="form-control">
        <label>Descrição</label>
        <input v-model="form.obs" type="text" placeholder="Descreva a recarga" />
      </div>

      <div class="form-control full-width">
        <label>Conta</label>
        <input
          style="width: 300px"
          v-model="form.accountCode"
          type="text"
          required
          placeholder="Selecione a conta"
        />
      </div>
    </div>

    <div class="actions">
      <button type="reset" class="btn btn-outline" @click="resetForm">Limpar</button>
      <button type="submit" class="btn btn-primary">Gerar Pix</button>
    </div>

    <div class="table-container" v-if="accounts.length > 0">
      <table class="table">
        <thead>
          <tr>
            <th>Conta</th>
            <th>Credito</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="account in accounts" :key="account.accountCode">
            <td>{{ account.accountCode }}</td>
            <td>{{ account.credito }}</td>
            <td>
              <button type="button" @click="handleAccountCode(account.accountCode)" class="custom">
                Selecionar Conta
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <PixModalCard logoUrl="/logo.svg" ref="pixRef" @cancel="resetForm" @close="resetForm"/>
  </form>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RecargaService } from '@/api/services/recarga.service.ts'
import type { Pix, RequestRecarga } from '@/api/models/recarga/interface.ts'
import type { accountCode } from '@/api/models/users/interfaces.ts'
import PixModalCard from '@/components/cardPix/PixModalCard.vue'

const accounts = ref<accountCode[]>([])
const accountCodeSelect = ref('')

type PixModalCardExposed = InstanceType<typeof PixModalCard>
const pixRef = ref<PixModalCardExposed | null>(null)

const form = ref<RequestRecarga>({
  accountCode: '',
  value: '',
  obs: '',
})

function handleAccountCode(accountCode: string) {
  accountCodeSelect.value = accountCode
  form.value.accountCode = accountCode
}

function openPix(recarga: Pix) {
  if (!pixRef.value) {
    console.warn('PixModalCard ainda não montado')
    return
  }
  pixRef.value.open({
    vencimento: recarga.vencimento,
    pixCopiaECola: recarga.pixCopiaECola,
    txid: recarga.txid,
    username: recarga.username,
    status: recarga.status,
    value: recarga.value,
  })
}


async function handleSubmit() {

    const data = await RecargaService.create(form.value)
    if (data.type === 'success') {
      openPix(data.pix)
    }

}

function resetForm() {
  form.value = {
    accountCode: '',
    value: '',
    obs: '',
  }
}

onMounted(async () => {
  try {
    const data = await RecargaService.accounts()

    accounts.value = data.accounts
  } catch (e) {
    console.error('Erro ao carregar contas', e)
    accounts.value = []
  }
})
</script>

<style scoped>
.form-user {
  display: flex;
  flex-direction: column;
  gap: 25px;

  background: #1f1f1f;
  border-radius: 16px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.35);
  color: #eee;
  width: 100%;
  max-width: 900px;
  margin: auto;
}

.grid-fields {
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 10px;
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
  justify-content: center;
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

.table-container {
  height: 200px;
  overflow-y: auto;
  border-radius: 8px;
}

.table thead th {
  position: sticky;
  top: 0;
  z-index: 2;
  color: #fff;
}

.table thead {
  background: #1f1f1f;
  position: sticky;
  top: 0;
  z-index: 2;
}

.table td,
.table th {
  padding: 10px 12px;
  text-align: center;
  white-space: nowrap;
  font-size: 0.8rem;
}
.custom {
  font-size: 0.8em;
  border: 1px solid #666;
  background-color: #ffcb00;
  border-radius: 5px;
  padding: 5px;
  color: #000000;
  cursor: pointer;
}
.custom:hover {
  background-color: rgba(255, 203, 0, 0.7);
}
</style>
