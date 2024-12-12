<script setup>
  import { RouterLink } from 'vue-router';
</script>

<template>
    <div class="topbar">
      <a href="#" class="logo">
        <RouterLink to="/"><img src="/sitelogo.png" alt="BrokeFlix Logo"></RouterLink>
      </a>
    <RouterLink to="/login" class="button">Log In</RouterLink>
      <div class="accountbuttons">
        <RouterLink to="/cart" class="button">Cart</RouterLink>
        <RouterLink to="/" class="button">Logout</RouterLink>
        <RouterLink to="s" class="button">Settings</RouterLink>
      </div>
  </div>
</template>

<style scoped>
.logo img {
  height: 50px;
  background-color: gray;
  border-radius: 5px;
}

.topbar {
  background-color: black;
  padding: 15px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.accountbuttons {
  visibility: hidden;
}
</style>