<script setup>
import { ref, computed, watch, reactive, provide } from 'vue'
import { useAuthStore } from '@/stores/auth'

import ProductoItem from '@/components/ProductoItem.vue'
import WatcherDemo from '@/components/WatcherDemo.vue'
import BaseModal from '@/components/BaseModal.vue'

provide('empresa', 'Agroindustrial Paramonga S.A.')

const authStore = useAuthStore()

const productos = ref([
    {
        id: 1, nombre: 'Aceite de Palma 1L', precio: 12.5, stock: 20, imagen:
            'https://via.placeholder.com/200x120'
    },
    {
        id: 2, nombre: 'Azúcar Rubia 1kg', precio: 4.8, stock: 0, imagen:
            'https://via.placeholder.com/200x120'
    },
    {
        id: 3, nombre: 'Manteca 500g', precio: 7.9, stock: 5, imagen:
            'https://via.placeholder.com/200x120'
    },
])
const carrito = ref([])
const textoBusqueda = ref('')
const modalVisible = ref(false)
const nuevoProducto = reactive({ nombre: '', precio: 0, stock: 0 })
let nextId = 4

const productosFiltrados = computed(() =>
    productos.value.filter((p) =>
        p.nombre.toLowerCase().includes(textoBusqueda.value.toLowerCase()),
    ),
)
const totalCarrito = computed(() =>
    carrito.value.reduce((total, p) => total + p.precio, 0),
)


watch(carrito, (nuevo) => {
    localStorage.setItem('carrito-paramonga', JSON.stringify(nuevo))
}, { deep: true })


// FUNCTIONS
function manejarAgregarAlCarrito(producto) {
    carrito.value.push(producto)
}
function removerDelCarrito(productoId) {
    carrito.value = carrito.value.filter(p => p.id !== productoId)
}
function vaciarCarrito() {
    carrito.value = []
}

function guardarNuevoProducto() {
    if (!nuevoProducto.nombre.trim()) return
    productos.value.push({
        id: nextId++, ...nuevoProducto, imagen:
            'https://via.placeholder.com/200x120'
    })
    nuevoProducto.nombre = ''
    nuevoProducto.precio = 0
    nuevoProducto.stock = 0
    modalVisible.value = false
}
</script>

<template>
    <div class="max-w-5xl mx-auto px-4 py-7">
        <div class="mb-5">
            <h1 class="text-2xl font-bold text-slate-800 m-0">📦 Inventario</h1>
            <p class="text-sm text-slate-500 mt-1">
                Operador: <strong>{{ authStore.usuario?.nombre }}</strong> · {{ authStore.usuario?.rol }}
            </p>
        </div>

        <WatcherDemo />

        <div class="flex gap-3 mb-4">
            <input v-model="textoBusqueda" placeholder="Buscar producto..."
                class="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            <button @click="modalVisible = true"
                class="px-4 py-2.5 bg-slate-800 text-white rounded-lg font-semibold text-sm hover:bg-slate-700 transition-colors whitespace-nowrap">
                + Agregar
            </button>
        </div>

        <div class="p-3 px-4 bg-white border border-gray-200 rounded-lg text-sm text-slate-600 mb-5">
            <template v-if="carrito.length > 0">
                <div class="flex items-center mb-2">
                    🛒 <strong class="mx-1">{{ carrito.length }}</strong> ítem(s) —
                    Total: <strong class="ml-1">S/ {{ totalCarrito.toFixed(2) }}</strong>
                    <button @click="vaciarCarrito"
                        class="ml-auto text-xs px-2.5 py-1 border border-gray-200 rounded-md bg-white hover:bg-gray-50 transition-colors">
                        Vaciar carrito
                    </button>
                </div>
                <div v-for="item in carrito" :key="item.id"
                    class="flex justify-between items-center py-1 text-xs border-t border-gray-100">
                    {{ item.nombre }} — S/ {{ item.precio.toFixed(2) }}
                    <button @click="removerDelCarrito(item.id)"
                        class="text-red-600 hover:text-red-700 transition-colors">✕</button>
                </div>
            </template>
            <template v-else>Carrito vacío</template>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <ProductoItem v-for="p in productosFiltrados" :key="p.id" :producto="p"
                @agregar-al-carrito="manejarAgregarAlCarrito" />
        </div>

        <BaseModal v-if="modalVisible" @cerrar="modalVisible = false">
            <template #cabecera>
                <h2 class="text-base font-semibold text-slate-800 m-0">🆕 Nuevo Producto</h2>
            </template>
            <form @submit.prevent="guardarNuevoProducto" class="flex flex-col gap-3">
                <input v-model="nuevoProducto.nombre" placeholder="Nombre" required
                    class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                <input v-model.number="nuevoProducto.precio" type="number" placeholder="Precio (S/)" min="0"
                    class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                <input v-model.number="nuevoProducto.stock" type="number" placeholder="Stock" min="0"
                    class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            </form>
            <template #pie>
                <button @click="modalVisible = false"
                    class="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    Cancelar
                </button>
                <button @click="guardarNuevoProducto"
                    class="px-4 py-2 text-sm bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
                    ✅ Guardar
                </button>
            </template>
        </BaseModal>
    </div>
</template>