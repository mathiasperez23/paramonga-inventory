<script setup>
import CustomCard from '@/components/CustomCard.vue'
import { PencilIcon, TrashIcon, ArchiveBoxXMarkIcon } from '@heroicons/vue/24/outline'

const props = defineProps({
    producto: { type: Object, required: true }
})

const emit = defineEmits({
    'agregar-al-carrito': (producto) => Boolean(producto.id),
    'editar': (producto) => Boolean(producto.id),
    'eliminar': (id) => typeof id === 'number',
    'anular': (id) => typeof id === 'number'
})
</script>

<template>
    <CustomCard>
        <template #header>
            <h3 class="text-sm font-semibold text-slate-800 m-0">{{ props.producto.nombre }}</h3>
            <span
                :class="['text-xs font-semibold px-2 py-0.5 rounded-full', props.producto.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">

                {{ props.producto.stock > 0 ? `Stock: ${props.producto.stock}` : 'Agotado' }}
            </span>
        </template>

        <!-- Slot por defecto -->
        <img :src="props.producto.imagen" :alt="props.producto.nombre"
            class="w-full h-28 object-cover rounded-lg bg-gray-100 mb-3 block" />
        <p class="text-xl font-bold text-emerald-600 m-0">S/ {{ props.producto.precio.toFixed(2) }}</p>

        <template #footer>
            <button @click="emit('agregar-al-carrito', props.producto)" :disabled="props.producto.stock === 0"
                class="flex-1 py-2 rounded-lg text-sm font-semibold bg-emerald-600 text white hover:bg-emerald-700 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors">
                + Carrito
            </button>

            <button @click="emit('editar', props.producto)"
                class="p-2 rounded-lg border border-gray-200 text-slate-500 hover:bg-gray 50 transition-colors"
                title="Editar">
                <PencilIcon class="w-4 h-4" />
            </button>

            <button @click="emit('eliminar', props.producto.id)"
                class="p-2 rounded-lg border border-red-200 text-red-500 hover:bg-red-50 transition-colors"
                title="Eliminar">
                <TrashIcon class="w-4 h-4" />
            </button>

            <button @click="emit('anular', props.producto.id)"
                class="p-2 rounded-lg border border-amber-200 text-amber-500 hover:bg-amber-50 transition-colors"
                title="Anular">
                <ArchiveBoxXMarkIcon class="w-4 h-4" />
            </button>
        </template>
    </CustomCard>
</template>