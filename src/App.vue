<script setup>
import { ref } from 'vue'
import ProductoItem from '@/components/ProductoItem.vue'

const productos = ref([
  {
    nombre: 'Aceite de Palma 1L', precio: 12.5, stock: 20,
    imagen: 'https://via.placeholder.com/100'
  },
  {
    id: 2, nombre: 'Azúcar Rubia 1kg', precio: 4.8, stock: 0,
    imagen: 'https://via.placeholder.com/100'
  },
])
const carrito = ref([])
const textoBusqueda = ref('')

function manejarAgregarAlCarrito(producto) {
  carrito.value.push(producto)
}
</script>

<template>
  <div class="lista-productos">
    <ProductoItem v-for="p in productos" :key="p.id" :producto="p" @agregar-al-carrito="manejarAgregarAlCarrito"/>


      <h2>Carrito de Compras</h2>
      <ul>
        <li v-for="(item, index) in carrito" :key="item.id">

          {{ index + ') '}}  {{ item.nombre }} - S/ {{ item.precio.toFixed(2) }}
        </li>
      </ul>
  </div>
</template>

<style scoped>
.lista-productos {
  margin-top: 100px !important;
  width: 70%;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
</style>