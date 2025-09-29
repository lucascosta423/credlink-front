<template>
  <form class="bg-base-300 rounded-box">
    <div>
      <img src="/logo.svg" alt="Logo" />
    </div>

    <div>
      <input
        type="text"
        class="input validator"
        required
        placeholder="Username"
        pattern="[A-Za-z][A-Za-z0-9\-]*"
        minlength="3"
        maxlength="30"
        title="Only letters, numbers or dash"
      />

      <input
        type="password"
        class="input validator"
        required
        placeholder="Password"
        minlength="8"
        pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
        title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
      />
    </div>

    <div>
      <button class="btn btn-wide bg-warning">Login</button>
    </div>
  </form>
</template>

<script lang="ts"></script>

<style scoped>
form {
  width: 400px;
  height: 400px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
  background-color: #323233;
}

form div {
  text-align: center;
  width: 80%;
}

form div:nth-of-type(2) {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 120px;
  align-items: center;
}

form div button {
  color: #323233;
}
</style>
