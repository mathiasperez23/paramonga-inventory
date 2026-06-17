import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

import InicioView from '@/views/InicioView.vue'
import LoginView from '@/views/LoginView.vue'
import InventarioView from '@/views/InventarioView.vue'
import KardexView from '@/views/KardexView.vue'

const routes = [
  { path: '/', component: InicioView },
  { path: '/login', component: LoginView },
  {
    path: '/inventario',
    component: InventarioView,
    meta: { requiereAuth: true }, // marca la ruta como protegida
  },
  {
    path: '/reportes',
    component: KardexView,
    meta: { requiereAuth: true },
  },
]

const router = createRouter({
  history: createWebHistory(), // URLs limpias (sin #)
  routes,
})

// Corre antes de que navegue
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiereAuth && !authStore.estaAutenticado) {
    // NO esta autenticado
    next('/login')
  } else {
    // Sí esta autenticado
    next()
  }
})

export default router
