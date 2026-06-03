<script setup>
import { useAuthStore } from '@/stores/auth'
import { ref, computed, watch, provide, reactive } from 'vue'
import ProductoItem from '@/components/ProductoItem.vue'
import WatcherDemo from '@/components/WatcherDemo.vue'
import BaseModal from '@/components/BaseModal.vue'

provide('empresa', 'Agroindustrial Paramonga S.A.')

// USO DEL AUTH STORE
const authStore = useAuthStore()
// authStore.estaAutenticado
// authStore.esAdmin
// authStore.iniciarSesion('Mathias', 'admin')
// authStore.cerrarSesion()


const productos = ref([
  {
    id: 1, nombre: 'Aceite de Palma 1L', precio: 12.5, stock: 20,
    imagen: 'https://via.placeholder.com/100'
  },
  {
    id: 2, nombre: 'Azúcar Rubia 1kg', precio: 4.8, stock: 0,
    imagen: 'https://via.placeholder.com/100',
  },
  {
    id: 3, nombre: 'Harina de Trigo 1kg', precio: 3.2, stock: 15,
    imagen: 'https://via.placeholder.com/100',
  },
  {
    id: 4, nombre: 'Arroz Integral 1kg', precio: 5.0, stock: 10,
    imagen: 'https://via.placeholder.com/100',
  }
])
const carrito = ref([])
const textoBusqueda = ref('')
const nuevoProducto = reactive({
  nombre: '',
  precio: 0,
  stock: 0,
})
const modalVisible = ref(false)
let nextId = 5


const productosFiltrados = computed(() => productos.value.filter(p =>
  p.nombre.toLowerCase().includes(textoBusqueda.value.toLowerCase())
))

const totalCarrito = computed(() => carrito.value.reduce((total, item) => total + item.precio, 0))

watch(carrito, (nuevoValor) => {
  localStorage.setItem('carrito-paramonga', JSON.stringify(nuevoValor))
}, { deep: true })



// Functions
function guardarNuevoProducto() {
  productos.value.push({
    id: nextId++,
    ...nuevoProducto,
    imagen: 'https://via.placeholder.com/100',
  })
  nuevoProducto.nombre = ''
  nuevoProducto.precio = 0
  nuevoProducto.stock = 0
  modalVisible.value = false
}
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1>PARAMONGA <span>Inventory</span></h1>
    </header>

    <main class="app-main">
      <WatcherDemo />
      <div class="toolbar">
        <input v-model="textoBusqueda" placeholder="Buscar producto..." class="buscador" />
        <button class="btn-agregar" @click="modalVisible = true">
          + Agregar Producto
        </button>
      </div>

      <div class="carrito-resumen">
        <template v-if="carrito.length > 0">
          <p>Total en carrito: S/ {{ totalCarrito.toFixed(2) }}</p>
        </template>
        <template v-else>
          <p>El carrito está vacío</p>
        </template>
      </div>

      <div class="productos-grid">
        <ProductoItem v-for="p in productosFiltrados" :key="p.id" :producto="p"
          @agregar-al-carrito="carrito.push($event)" />
      </div>


      <BaseModal v-if="modalVisible" @cerrar="modalVisible = false">
        <template #cabecera>
          <h2>Nuevo Producto</h2>
        </template>

        <form @submit.prevent="guardarNuevoProducto" style="display:flex; flex-direction:column; gap:10px">
          <input v-model="nuevoProducto.nombre" placeholder="Nombre" required />
          <input v-model.number="nuevoProducto.precio" type="number" placeholder="Precio (S/)" min="0" />
          <input v-model.number="nuevoProducto.stock" type="number" placeholder="Stock" min="0" />
        </form>

        <template #pie>
          <button @click="modalVisible = false">Cancelar</button>
          <button
            style="background:#16a34a; color:white; padding:8px 16px; border-radius:8px; border:none; font-weight:600; cursor:pointer"
            @click="guardarNuevoProducto">
            Guardar
          </button>
        </template>
      </BaseModal>


    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: #f8fafc;
}

.app-header {
  background: #1e293b;
  color: white;
  padding: 16px 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.app-header h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.app-header span {
  color: #3ecf8e;
}

.app-main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 28px 16px;
}

.toolbar {
  margin-bottom: 16px;
}

.buscador {
  width: 100%;
  padding: 10px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  background: white;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.buscador:focus {
  border-color: #3ecf8e;
  box-shadow: 0 0 0 3px rgba(62, 207, 142, 0.15);
}

.carrito-resumen {
  margin-bottom: 24px;
  padding: 12px 16px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #475569;
}

.productos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.btn-agregar {
  padding: 10px 18px;
  background: #1e293b;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
}

.btn-agregar:hover {
  background: #334155;
}
</style>