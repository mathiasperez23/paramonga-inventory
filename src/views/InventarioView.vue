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
    <div class="inventario">
        <div class="inventario-header">
            <div>
                <h1>📦 Inventario</h1>
                <p>Operador: <strong>{{ authStore.usuario?.nombre }}</strong> · {{
                    authStore.usuario?.rol }}
                </p>
            </div>
        </div>
        <WatcherDemo />
        <div class="toolbar">
            <input v-model="textoBusqueda" placeholder="Buscar producto..." class="buscador" />
            <button @click="modalVisible = true" class="btn-agregar">+ Agregar</button>
        </div>
        <div class="carrito-resumen">
            <template v-if="carrito.length > 0">
                <div style="display:flex; align-items:center; margin-bottom:8px;">
                    🛒
                    <strong style="margin:0 4px">{{ carrito.length }}</strong> ítem(s) —
                    Total: <strong style="margin-left:4px">S/ {{ totalCarrito.toFixed(2) }}
                    </strong>
                    <button @click="vaciarCarrito" style="margin-left:auto; font-size:12px; padding:4px 10px; border:1px solid #e2e8f0; border-radius:6px; background:white; 
                        cursor:pointer;">
                        Vaciar carrito
                    </button>
                </div>
                <!-- Lista de ítems con botón quitar — muestra removerDelCarrito en acción -->
                <div v-for="item in carrito" :key="item.id"
                    style="display:flex; justify-content:space-between; align-items:center; padding:4px 0; font-size:13px; border-top:1px solid #f1f5f9;">
                    {{ item.nombre }} — S/ {{ item.precio.toFixed(2) }}
                    <button @click="removerDelCarrito(item.id)" style="background:none; 
border:none; color:#dc2626; cursor:pointer; font-size:14px;">✕</button>
                </div>
            </template>
            <template v-else>Carrito vacío</template>
        </div>
        <div class="productos-grid">
            <ProductoItem v-for="p in productosFiltrados" :key="p.id" :producto="p"
                @agregar-al-carrito="manejarAgregarAlCarrito" />
        </div>

        <BaseModal v-if="modalVisible" @cerrar="modalVisible = false">
            <template #cabecera>
                <h2>
                    🆕
                    Nuevo Producto</h2>
            </template>
            <form @submit.prevent="guardarNuevoProducto" style="display:flex;flex-direction:column;gap:10px">
                <input v-model="nuevoProducto.nombre" placeholder="Nombre" required />
                <input v-model.number="nuevoProducto.precio" type="number" placeholder="Precio (S/)" min="0" />
                <input v-model.number="nuevoProducto.stock" type="number" placeholder="Stock" min="0" />
            </form>
            <template #pie>
                <button @click="modalVisible = false">Cancelar</button>
                <button @click="guardarNuevoProducto"
                    style="background:#16a34a;color:white;padding:8px 16px;border-radius:8px;border:none;font-weight:600;cursor:pointer">
                    ✅
                    Guardar</button>
            </template>
        </BaseModal>
    </div>
</template>

<style scoped>
.inventario {
    max-width: 1000px;
    margin: 0 auto;
    padding: 28px 16px;
}

.inventario-header {
    margin-bottom: 20px;
}

.inventario-header h1 {
    margin: 0;
    font-size: 24px;
    color: #1e293b;
}

.inventario-header p {
    margin: 4px 0 0;
    color: #64748b;
    font-size: 14px;
}

.toolbar {
    display: flex;
    gap: 12px;
    margin-bottom: 16px;
}

.buscador {
    flex: 1;
    padding: 10px 16px;
    border: 1px solid #e2e8f0;
    border-radius:
        8px;
    font-size: 14px;
}

.btn-agregar {
    padding: 10px 18px;
    background: #1e293b;
    color: white;
    border:
        none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
}

.carrito-resumen {
    padding: 12px 16px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    font-size: 14px;
    color: #475569;
    margin-bottom: 20px;
}

.productos-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill,
            minmax(200px, 1fr));
    gap: 16px;
}
</style>