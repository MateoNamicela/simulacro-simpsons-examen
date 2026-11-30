<script setup>
import { ref, watch } from 'vue'
import { listarPersonajes } from '@/services/simpsonsApi'
import TarjetaPersonaje from '@/components/TarjetaPersonaje.vue'

const personajes = ref([])
const pagina = ref(1)
const totalPaginas = ref(1)
const cargando = ref(false)
const error = ref('')

async function cargar() {
  cargando.value = true
  error.value = ''
  try {
    const datos = await listarPersonajes(pagina.value)
    personajes.value = datos.resultados
    totalPaginas.value = datos.totalPaginas
  } catch (err) {
    error.value = err.message
  } finally {
    cargando.value = false
  }
}

watch(pagina, cargar, { immediate: true })
</script>

<template>
  <section>
    <h2>Personajes</h2>

    <p v-if="cargando" role="status">Cargando…</p>

    <div v-else-if="error" role="alert">
      <p>{{ error }}</p>
      <button type="button" @click="cargar">Reintentar</button>
    </div>

    <ul v-else class="grilla">
      <li v-for="personaje in personajes" :key="personaje.id">
        <TarjetaPersonaje :personaje="personaje" />
      </li>
    </ul>
  </section>
</template>

<style scoped>
.grilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  padding: 0;
  list-style: none;
}
</style>