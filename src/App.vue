<script setup>
import { ref, computed, watch } from 'vue'
import ProductoItem from '@/components/ProductoItem.vue'
import WatcherDemo from '@/components/WatcherDemo.vue'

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


const productosFiltrados = computed(() => productos.value.filter(p =>
  p.nombre.toLowerCase().includes(textoBusqueda.value.toLowerCase())
))

const totalCarrito = computed(() => carrito.value.reduce((total, item) => total + item.precio, 0))

watch(carrito, (nuevoValor) => {
  localStorage.setItem('carrito-paramonga', JSON.stringify(nuevoValor))
}, { deep: true })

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
</style>