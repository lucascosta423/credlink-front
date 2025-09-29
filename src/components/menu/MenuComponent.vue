<template>
  <section>
    <PerfilMenu />
    <hr />
    <NavBarComponent />

    <div class="btn-sair">
      <i><img src="/icons-sair.png" alt="" /></i>
      <span>Sair</span>
    </div>
  </section>
</template>

<script lang="ts" setup>
import PerfilMenu from '../menu/PerfilMenu.vue'
import NavBarComponent from './NavBarComponent.vue'
</script>

<style scoped>
section {
  width: 200px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: #323233;
  padding: 5px;
  position: relative;
}
hr {
  border-color: #aaa;
  box-sizing: border-box;
  width: 100%;
  margin-top: 10px;
}
.btn-sair {
  position: absolute;
  bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  cursor: pointer;
  font-weight: 600;
}
.btn-sair i img {
  width: 24px;
}

.btn-sair span {
  padding: 0 5px;
}
</style>
