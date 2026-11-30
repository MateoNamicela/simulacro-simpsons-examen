<script setup>
import { urlImagen } from '@/services/simpsonsApi'
import { RouterLink } from 'vue-router'

defineProps({
  personaje: { type: Object, required: true },
})
</script>

<template>
  <article class="tarjeta">
    <img :src="urlImagen(personaje.portrait_path)" :alt="`Retrato de ${personaje.name}`" loading="lazy" />
        <h3>
      <RouterLink :to="{ name: 'personaje', params: { id: personaje.id } }">{{ personaje.name }}</RouterLink>
    </h3>
    <p>{{ personaje.occupation || 'Ocupación desconocida' }}</p>
  </article>
</template>

<style scoped>
.tarjeta {
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  text-align: center;
}

.tarjeta img {
  width: 100%;
  height: 180px;
  object-fit: contain;
}
</style>