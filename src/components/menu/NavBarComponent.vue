<template>
  <div>
    <ul class="menu">
      <li>
        <i><img src="/icons-usuário.png" alt="" /></i>
        <a> Usuarios </a>
      </li>
      <li>
        <i><img src="/icons-engrenagem.png" alt="" /></i>
        <a>Integrações</a>
      </li>
      <li>
        <i><img src="/icons-pix.png" alt="" /></i>
        <a>Solicitações Pix</a>
      </li>
    </ul>
  </div>
</template>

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
