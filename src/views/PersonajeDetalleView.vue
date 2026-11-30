<script setup>
import { ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { obtenerPersonaje, urlImagen } from '@/services/simpsonsApi'

const props = defineProps({
  id: { type: String, required: true },
})

const personaje = ref(null)
const cargando = ref(false)
const error = ref('')

async function cargar() {
  cargando.value = true
  error.value = ''
  try {
    personaje.value = await obtenerPersonaje(props.id)
  } catch (err) {
    error.value = err.message
  } finally {
    cargando.value = false
  }
}

watch(() => props.id, cargar, { immediate: true })
</script>

<template>
  <section>
    <RouterLink :to="{ name: 'personajes' }">← Volver a la lista</RouterLink>

    <p v-if="cargando" role="status">Cargando…</p>

    <div v-else-if="error" role="alert">
      <p>{{ error }}</p>
      <button type="button" @click="cargar">Reintentar</button>
    </div>

    <article v-else-if="personaje" class="detalle">
      <img :src="urlImagen(personaje.portrait_path, 500)" :alt="`Retrato de ${personaje.name}`" />
      <div>
        <h2>{{ personaje.name }}</h2>
        <p><strong>Ocupación:</strong> {{ personaje.occupation || 'Desconocida' }}</p>
        <p><strong>Edad:</strong> {{ personaje.age ?? 'Desconocida' }}</p>
        <p><strong>Estado:</strong> {{ personaje.status === 'Alive' ? 'Vivo' : 'Fallecido' }}</p>
        <p v-if="personaje.description">{{ personaje.description }}</p>

        <template v-if="personaje.phrases?.length">
          <h3>Frases</h3>
          <ul>
            <li v-for="(frase, indice) in personaje.phrases" :key="indice">{{ frase }}</li>
          </ul>
        </template>
      </div>
    </article>
  </section>
</template>

<style scoped>
.detalle {
  display: grid;
  grid-template-columns: minmax(200px, 320px) 1fr;
  gap: 24px;
  margin-top: 16px;
}

.detalle img {
  width: 100%;
  object-fit: contain;
}

@media (max-width: 700px) {
  .detalle {
    grid-template-columns: 1fr;
  }
}
</style>