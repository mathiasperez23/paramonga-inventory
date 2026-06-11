<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
    productoEditar: { type: Object, default: null },
})
const emit = defineEmits(['guardar', 'cancelar'])

const form = reactive({ nombre: '', precio: 0, stock: 0, categoria: '' })

watch(() => props.productoEditar, (p) => {
    if (p) {
        form.nombre = p.nombre
        form.precio = p.precio
        form.stock = p.stock
        form.categoria = p.categoria || ''
    } else {
        form.nombre = ''
        form.precio = 0
        form.stock = 0
        form.categoria = ''
    }
}, { immediate: true })

function guardar() {
    if (!form.nombre.trim()) return
    emit('guardar', { ...form })
}
</script>




<template>
    <form @submit.prevent="guardar" class="flex flex-col gap-3">
        <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Nombre *</label>
            <input v-model="form.nombre" required
                class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                placeholder="Nombre del producto" />
        </div>
        <div class="grid grid-cols-2 gap-3">
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Precio (S/)</label>
                <input v-model.number="form.precio" type="number" min="0" step="0.01"
                    class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
            </div>
            <div>
                <label class="block text-sm font-medium text-slate-700 mb-1">Stock</label>
                <input v-model.number="form.stock" type="number" min="0"
                    class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500" />
            </div>
        </div>
        <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">Categoría</label>
            <select v-model="form.categoria"
                class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500">
                <option value="">Sin categoría</option>
                <option value="aceites">Aceites</option>
                <option value="azucares">Azúcares</option>
                <option value="grasas">Grasas</option>
            </select>
        </div>
        <div class="flex gap-2 justify-end pt-2">
            <button type="button" @click="emit('cancelar')"
                class="px-4 py-2 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                Cancelar
            </button>
            <button type="submit"
                class="px-4 py-2 text-sm bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
                {{ props.productoEditar ? 'Actualizar' : '✅ Guardar' }}
            </button>
        </div>
    </form>
</template>