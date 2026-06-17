<script setup>
import { ref, computed, watch, reactive, provide, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useProductosStore } from '@/stores/productos'
import ProductoItem from '@/components/ProductoItem.vue'
import WatcherDemo from '@/components/WatcherDemo.vue'
import BaseModal from '@/components/BaseModal.vue'
import FormProducto from '@/components/FormProducto.vue'

provide('empresa', 'Agroindustrial Paramonga S.A.')

const authStore = useAuthStore()
const productosStore = useProductosStore()

const textoBusqueda = ref('')
const modalVisible = ref(false)
const productoEditar = ref(null)


const productosFiltrados = computed(() =>
    productosStore.activos.filter((p) =>
        p.nombre.toLowerCase().includes(textoBusqueda.value.toLowerCase()),
    ),
)

onMounted(() => productosStore.cargar())


function abrirCrear() {
    productoEditar.value = null
    modalVisible.value = true
}

function abrirEditar(producto) {
    productoEditar.value = { ...producto }
    modalVisible.value = true
}

async function confirmarEliminar(id) {
    if (confirm('¿Eliminar este producto permanentemente?')) {
        await productosStore.eliminar(id)
    }
}

async function confirmarAnular(id) {
    if (confirm('¿Anular este producto? Quedará marcado como inactivo, pero no se borra.')) {
        await productosStore.anular(id)
    }
}

async function guardarProducto(datos) {
    if (productoEditar.value) {
        await productosStore.actualizar(productoEditar.value.id, datos)
    } else {
        await productosStore.crear(datos)
    }
    modalVisible.value = false
}
</script>

<template>
    <div class="max-w-5xl mx-auto px-4 py-7">
        <div class="mb-5">
            <h1 class="text-2xl font-bold text-slate-800 m-0">📦 Inventario</h1>
            <p class="text-sm text-slate-500 mt-1">
                {{ authStore.usuario?.nombre }} · {{ authStore.usuario?.rol }}
            </p>
        </div>

        <WatcherDemo />

        <div class="flex gap-3 mb-4">
            <input v-model="textoBusqueda" placeholder="Buscar producto..."
                class="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
            <button @click="abrirCrear"
                class="px-4 py-2.5 bg-slate-800 text-white rounded-lg font-semibold text-sm hover:bg-slate-700 transition-colors whitespace-nowrap">
                + Agregar
            </button>
        </div>

        <!-- Estado de carga -->
        <div v-if="productosStore.cargando" class="text-center py-12 text-slate-400 text-sm">
            Cargando productos...
        </div>

        <!-- Estado de error -->
        <div v-else-if="productosStore.error"
            class="p-4 bg-red-50 border border-red-200 text-red-600 rounded-lg text-sm flex items-center justify-between">
            {{ productosStore.error }}
            <button @click="productosStore.cargar()" class="ml-3 underline hover:no-underline">Reintentar</button>
        </div>

        <!-- Grid de productos -->
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <ProductoItem v-for="p in productosFiltrados" :key="p.id" :producto="p" @editar="abrirEditar"
                @eliminar="confirmarEliminar" @agregar-al-carrito="(prod) => console.log('Al carrito:', prod.nombre)"
                @anular="confirmarAnular" />
        </div>


        <BaseModal v-if="modalVisible" @cerrar="modalVisible = false">
            <template #cabecera>
                <h2>{{ productoEditar ? '✏️ Editar Producto' : '🆕 Nuevo Producto' }}</h2>
            </template>

            <FormProducto :producto-editar="productoEditar" @guardar="guardarProducto"
                @cancelar="modalVisible = false" />
        </BaseModal>
    </div>
</template>