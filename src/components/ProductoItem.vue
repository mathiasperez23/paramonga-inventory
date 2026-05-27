<script setup>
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

    <div class="card" :class="{ 'sin-stock': props.producto.stock === 0 }">
        <!-- <img :src="props.producto.imagen" :alt="props.producto.nombre" /> -->
        <h3>{{ props.producto.nombre }}</h3>
        <p>S/ {{ props.producto.precio.toFixed(2) }}</p>

        <span v-if="props.producto.stock > 0" class="badge-verde">
            Stock: {{ props.producto.stock }}
        </span>
        <span v-else class="badge-rojo">Agotado</span>


        <button :disabled="props.producto.stock === 0" @click="emit('agregar-al-carrito', props.producto)">
            Agregar al carrito
        </button>
    </div>
</template>

<style scoped>
.card {
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 16px;
    margin-bottom: 16px;
}

.card.sin-stock {
    background-color: #964a3b;
    opacity: 0.7;
    border-color: #ddd;
}

.card.sin-stock button {
    background-color: #ccc;
    border-color: #ccc;
    cursor: not-allowed;
}
</style>