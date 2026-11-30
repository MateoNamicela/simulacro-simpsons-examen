<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <header class="cabecera">
    <h1>Los Simpson</h1>
  </header>
  <main class="contenido">
    <RouterView />
  </main>
</template>

<style scoped>
.cabecera {
  padding: 16px 24px;
  background-color: #fde047;
}

.contenido {
  max-width: 1100px;
  margin: 0 auto;
  padding: 16px;
}
</style>