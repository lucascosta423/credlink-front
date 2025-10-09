<template>
  <div>
    <ul class="menu">
      <li>
        <i><img src="/icons-usuário.png" alt="" /></i>
        <RouterLink to="/usuarios">Usuarios</RouterLink>
      </li>

      <li>
        <i><img src="/icons-engrenagem.png" alt="" /></i>
        <RouterLink to="/integracoes">Integrações</RouterLink>
        <!-- Se ainda não existe rota /integracoes, crie no router ou ajuste o path desejado -->
      </li>

      <li>
        <i><img src="/icons-pix.png" alt="" /></i>
        <RouterLink to="/recargas">Recargas</RouterLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
// nada necessário aqui para RouterLink
</script>
<script setup lang="ts"></script>
<style scoped>
div,
div ul {
  width: 100%;
  height: 200px;
  padding: 0;
}

div ul li {
  margin-top: 5px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  background-color: #ffbf001a;
  color: rgb(255, 255, 255);
  border-radius: 5px;
}

div ul li a {
  display: flex;
  width: 140px;
  align-items: center;
  height: 40px;

  font-weight: 600;
}

div ul li a:active {
  background: none;
  color: rgb(255, 255, 255);
}

div ul li i {
  width: 50px;
}
div ul li:hover {
  background-color: #ffbf00;
  color: rgb(255, 255, 255);
}
</style>
