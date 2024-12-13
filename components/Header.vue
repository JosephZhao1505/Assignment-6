<script setup>
import { RouterLink } from "vue-router";
import { useStore } from "../src/store";

const store = useStore();
</script>

<template>
  <div class="topbar">
    <template v-if="store.firstName !== null">
      <h1>Hello {{ store.firstName, store.lastName }}</h1>
      <RouterLink to="/cart" class="button">Cart</RouterLink>
      <RouterLink to="/" class="button">Logout</RouterLink>
      <RouterLink to="/settings" class="button">Settings</RouterLink>
      <RouterLink to="/" class="logo"><img src="/sitelogo.png" alt="BrokeFlix Logo"></RouterLink>
    </template>
    <template v-else>
      <RouterLink to="/login" class="button">Log In</RouterLink>
      <RouterLink to="/" class="logo"><img src="/sitelogo.png" alt="BrokeFlix Logo"></RouterLink>
    </template>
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
</style>