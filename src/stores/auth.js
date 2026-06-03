import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  // STATE - los datos del store
  const usuario = ref(null)

  // GETTERS - valores derivados con caché
  const estaAutenticado = computed(() => usuario.value !== null)
  const esAdmin = computed(() => usuario.value?.rol === 'admin')

  // ACTIONS - modifican el state
  function iniciarSesion(nombre, rol) {
    usuario.value = { nombre, rol }
  }

  function cerrarSesion() {
    usuario.value = null
  }

  return { usuario, estaAutenticado, esAdmin, iniciarSesion, cerrarSesion }
})
