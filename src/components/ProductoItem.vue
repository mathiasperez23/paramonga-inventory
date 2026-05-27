<script setup>
import CustomCard from '@/components/CustomCard.vue'


const props = defineProps({
    producto: { type: Object, required: true }
})

// const emit = defineEmits(['agregar-al-carrito', 'ver-detalle'])

const emit = defineEmits({
    // Sin validación
    'ver-detalle': null,

    // Con validación: retorna true si el payload es válido ✅
    'agregar-al-carrito': (producto) => {
        if (!producto.id) {
            //   console.warn('El producto debe tener un id')
            return false
        }
        return true
    }
})
</script>

<template>
    <!-- <div :class="props.producto.stock === 0 ? 'sin-stock' : 'con-stock'"> -->
    <!-- </div> -->

    <CustomCard>

        <template #buttons>
            <button :disabled="props.producto.stock === 0" @click="emit('agregar-al-carrito', props.producto)">
                Agregar al carrito
            </button>
            <button @click="emit('ver-detalle', props.producto)">
                Ver detalle
            </button>
        </template>

        <div style="display:flex; flex-direction:column;gap:10px">
            <p>S/ {{ props.producto.precio.toFixed(2) }}</p>

            <span v-if="props.producto.stock > 0" class="badge-verde">
                Stock: {{ props.producto.stock }}
            </span>
            <span v-else class="badge-rojo">Agotado</span>
        </div>

        <template #mediosPago="{ nombre, abr }">
            <button v-if="props.producto.mediosPago && !props.producto.mediosPago.includes(abr)">
                {{ nombre }}
            </button>
        </template>


    </CustomCard>

    <div class="card" :class="{ 'sin-stock': props.producto.stock === 0 }">
        <!-- <img :src="props.producto.imagen" :alt="props.producto.nombre" /> -->

    </div>
</template>

<style scoped>
/* .card {
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 16px;
    margin-bottom: 16px;
} */

/* .card */
.sin-stock {
    background-color: #964a3b;
    opacity: 0.7;
    border-color: #ddd;
}

/* .card */
.sin-stock button {
    background-color: #ccc;
    border-color: #ccc;
    cursor: not-allowed;
}
</style>