<script setup>
import { computed, ref, watch } from 'vue' // NUEVO: computed
import { listarPersonajes } from '@/services/simpsonsApi'
import TarjetaPersonaje from '@/components/TarjetaPersonaje.vue'

const personajes = ref([])
const pagina = ref(1)
const totalPaginas = ref(1)
const cargando = ref(false)
const error = ref('')
const busqueda = ref('') // NUEVO

// NUEVO: lista filtrada
const visibles = computed(() => {
  const texto = busqueda.value.trim().toLowerCase()
  return personajes.value.filter((p) => p.name.toLowerCase().includes(texto))
})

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

    <!-- NUEVO: buscador -->
    <form class="buscador" role="search" @submit.prevent>
      <label for="busqueda">Buscar por nombre</label>
      <input id="busqueda" v-model="busqueda" type="search" placeholder="Ej.: Homer" />
    </form>

    <p v-if="cargando" role="status">Cargando…</p>

    <div v-else-if="error" role="alert">
      <p>{{ error }}</p>
      <button type="button" @click="cargar">Reintentar</button>
    </div>

    <!-- NUEVO: mensaje sin resultados -->
    <p v-else-if="!visibles.length">No hay personajes que coincidan con "{{ busqueda }}".</p>

    <ul v-else class="grilla">
      <li v-for="personaje in visibles" :key="personaje.id">
        <TarjetaPersonaje :personaje="personaje" />
      </li>
    </ul>

        <nav v-if="!error" class="paginacion" aria-label="Paginación">
      <button type="button" :disabled="pagina <= 1 || cargando" @click="pagina--">Anterior</button>
      <span aria-live="polite">Página {{ pagina }} de {{ totalPaginas }}</span>
      <button type="button" :disabled="pagina >= totalPaginas || cargando" @click="pagina++">
        Siguiente
      </button>
    </nav>
  </section>
</template>

<style scoped>
.buscador {
  display: flex;
  flex-direction: column;
  gap: 4px;
  max-width: 320px;
  margin-bottom: 16px;
}

.buscador input {
  padding: 8px 12px;
  font: inherit;
}

.grilla {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
  padding: 0;
  list-style: none;
}

.paginacion {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}

.paginacion button {
  padding: 8px 16px;
  font: inherit;
}
</style>