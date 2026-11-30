import { createRouter, createWebHistory } from 'vue-router'
import PersonajesView from '@/views/PersonajesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
    { path: '/', name: 'personajes', component: PersonajesView },
    {
      path: '/personajes/:id',
      name: 'personaje',
      component: () => import('@/views/PersonajeDetalleView.vue'),
      props: true,
    },
  ],
})

export default router