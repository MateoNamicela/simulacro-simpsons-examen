<script setup>
import { urlImagen } from '@/services/simpsonsApi'

defineProps({
  personaje: { type: Object, required: true },
})
</script>

<template>
  <article class="tarjeta">
    <img :src="urlImagen(personaje.portrait_path)" :alt="`Retrato de ${personaje.name}`" loading="lazy" />
    <h3>{{ personaje.name }}</h3>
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