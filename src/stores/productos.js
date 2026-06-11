import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useProductosStore = defineStore('productos', () => {
  // STATES
  const lista = ref([])
  const cargando = ref(false)
  const error = ref(null)

  // GETTERS
  const activos = computed(() => lista.value.filter((p) => p.activo !== false))

  // ACTIONS
  async function cargar() {
    cargando.value = true
    error.value = null
    try {
      const { data } = await api.get('/productos')
      lista.value = data
    } catch (error) {
      error.value = 'No se pudieron cargar los productos'
    } finally {
      cargando.value = false
    }
  }

  async function crear(producto) {
    cargando.value = true
    error.value = null
    try {
      const { data } = await api.post('/productos', { ...producto, activo: true })
      lista.value.push(data)
      return data
    } catch (error) {
      error.value = 'No se pudo crear el producto'
    } finally {
      cargando.value = false
    }
  }

  async function actualizar(id, cambios) {
    const original = lista.value.find((p) => p.id === id)
    const { data } = await api.put(`/productos/${id}`, { ...original, ...cambios })
    const idx = lista.value.findIndex((p) => p.id === id)
    if (idx !== -1) lista.value[idx] = data
  }

  async function eliminar(id) {
    await api.delete(`/productos/${id}`)
    lista.value = lista.value.filter((p) => p.id !== id)
  }

  // Soft delete, el registro no se borra de la BD
  async function anular(id) {
    await actualizar(id, { activo: false })
  }

  return { lista, activos, cargando, error, cargar, crear, actualizar, eliminar, anular }
})
