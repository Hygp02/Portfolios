<script setup>
import Header from "@/views/projeto/Header.vue";
</script>

<template>
  <v-app class="app">
    <v-main>
      <router-view />
    </v-main>
  </v-app></template>

<style scoped>

.app{
  width: 100%;
  background: linear-gradient(135deg, #364b93, #ceb2f5);
  min-height: 100vh;
}
</style>
