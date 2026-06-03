<script setup>
import CustomCard from '@/components/CustomCard.vue'


const props = defineProps({
    producto: { type: Object, required: true }
})

// const emit = defineEmits(['agregar-al-carrito', 'ver-detalle'])

const emit = defineEmits({
    'agregar-al-carrito': (producto) => Boolean(producto.id),
})

// const emit = defineEmits({
//     // Sin validación
//     'ver-detalle': null,

//     // Con validación: retorna true si el payload es válido ✅
//     'agregar-al-carrito': (producto) => {
//         if (!producto.id) {
//             //   console.warn('El producto debe tener un id')
//             return false
//         }
//         return true
//     }
// })
</script>

<template>
    <CustomCard>
        <template #header>
            <h3>{{ props.producto.nombre }}</h3>
            <span :class="['badge', props.producto.stock > 0 ? 'badge--verde' : 'badge--rojo']">

                {{ props.producto.stock > 0 ? `Stock: ${props.producto.stock}` : 'Agotado' }}
            </span>
        </template>

        <!-- Slot por defecto -->
        <img :src="props.producto.imagen" :alt="props.producto.nombre" class="producto-imagen" />
        <p class="producto-precio">S/ {{ props.producto.precio.toFixed(2) }}</p>

        <template #footer>
            <button @click="emit('agregar-al-carrito', props.producto)" :disabled="props.producto.stock === 0"
                class="btn btn--primary">
                Agregar al carrito
            </button>
        </template>
    </CustomCard>
</template>

<style scoped>
.badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 10px;
    border-radius: 9999px;
    white-space: nowrap;
}

.badge--verde {
    background: #dcfce7;
    color: #16a34a;
}

.badge--rojo {
    background: #fee2e2;
    color: #dc2626;
}

.producto-imagen {
    width: 100%;
    height: 120px;
    object-fit: cover;
    border-radius: 8px;
    background: #f1f5f9;
    margin-bottom: 12px;
    display: block;
}

.producto-precio {
    font-size: 22px;
    font-weight: 700;
    color: #16a34a;
    margin: 0;
}

.btn {
    padding: 8px 18px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 13px;
    cursor: pointer;
    border: none;
    transition: background 0.15s;
}

.btn--primary {
    background: #16a34a;
    color: white;
}

.btn--primary:hover:not(:disabled) {
    background: #15803d;
}

.btn--primary:disabled {
    background: #e2e8f0;
    color: #94a3b8;
    cursor: not-allowed;
}
</style>