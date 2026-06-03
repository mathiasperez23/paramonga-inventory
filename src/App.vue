<script setup>
import { ref, computed, watch } from 'vue'
import ProductoItem from '@/components/ProductoItem.vue'

const productos = ref([
  {
    id: 1, nombre: 'Aceite de Palma 1L', precio: 12.5, stock: 20,
    imagen: 'https://via.placeholder.com/100',
    mediosPago: ['TC', 'TB']
  },
  {
    id: 2, nombre: 'Azúcar Rubia 1kg', precio: 4.8, stock: 0,
    imagen: 'https://via.placeholder.com/100',
    mediosPago: ['EF']
  },
])
const carrito = ref([])
const textoBusqueda = ref('')


// Al no ser computed, se ejecuta cada vez que se renderiza el componente, incluso si no cambia el texto de búsqueda
// function productosFiltradosMetodo() {
//   return productos.value.filter(p =>
//     p.nombre.toLowerCase().includes(textoBusqueda.value.toLowerCase())
//   )
// }


// Al ser computed, se ejecuta solo cuando cambia el texto de búsqueda, optimizando el rendimiento
const productosFiltrados = computed(() => productos.value.filter(p =>
  p.nombre.toLowerCase().includes(textoBusqueda.value.toLowerCase())
))

const totalPrecioCarrito = computed(() => carrito.value.reduce((total, item) => total + item.precio, 0))

// console.log("Productos en total", productos.value)
// const veinte = productos.value.filter(p => p.stock === 20)
// console.log("Productos con stock de 20: ", veinte)

function manejarAgregarAlCarrito(producto) {
  carrito.value.push(producto)
}

// function removerDelCarrito(id) {
//   carrito.value = carrito.value.filter(p => p.id !== id)
// }

// function vaciarCarrito() {
//   carrito.value = []
// }

watch(carrito, (nuevoValor) => {
  localStorage.setItem('carrito-paramonga', JSON.stringify(nuevoValor))
}, { deep: true })


watch(textoBusqueda, (nuevoValor, anteriorValor) => {
  // console.log('WATCH: El texto de búsqueda ha cambiado a: ' + textoBusqueda.value)

  console.log("WATCH: Texto de busqueda se cambio de '" + anteriorValor + "' a '" + nuevoValor + "'")
})



</script>

<template>
  <div class="lista-productos">
    <ProductoItem v-for="p in productos" :key="p.id" :producto="p" @agregar-al-carrito="manejarAgregarAlCarrito" />


    <!-- Demostrar propiedad computed con textoBusqueda -->
    <!-- <h2>Buscar Producto: </h2>
    <input type="text" v-model="textoBusqueda" placeholder="Escribe el nombre del producto..." />

    <h2>Productos Filtrados: </h2>
    <ul>
      <li v-for="p in productosFiltrados" :key="p.id">
        {{ p.nombre }} - S/ {{ p.precio.toFixed(2) }}
      </li>
    </ul> -->



    <h2>Carrito de Compras: {{ totalPrecioCarrito }}</h2>
    <ul>
      <li v-for="(item, index) in carrito" :key="item.id">
        {{ index + ') ' }} {{ item.nombre }} - S/ {{ item.precio.toFixed(2) }}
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