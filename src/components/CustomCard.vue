<script setup>
import { ref } from 'vue'

const props = defineProps({
    title: { type: String, default: 'Título por defecto' }
})

const mediosPago = ref([
    { id: 1, nombre: 'Tarjeta de Crédito', abr: 'TC' },
    { id: 2, nombre: 'Transferencia Bancaria', abr: 'TB' },
    { id: 3, nombre: 'Efectivo', abr: 'EF' }
])
</script>

<template>
    <div class="card">
        <div class="card__header">
            <h1>{{ props.title }}</h1>

            <div class="card__header-right">
                <slot name="buttons">
                    <button>Boton por defecto</button>
                </slot>
            </div>
        </div>

        <hr style="margin-top: 20px; margin-bottom: 20px;" />
        <hr style="margin-top: 20px; margin-bottom: 20px;" />
        <hr style="margin-top: 20px; margin-bottom: 20px;" />

        <div class="card__body">
            <slot></slot>
            <ul>
                <li v-for="item in mediosPago" :key="item.id">
                    <slot :nombre="item.nombre" :abr="item.abr" name="mediosPago">
                        <!-- {{ item.nombre }}  -->
                    </slot>
                </li>
            </ul>
        </div>
    </div>
</template>

<style scoped>
.card {
    border: 3px solid blue;
    border-radius: 5px;
    padding: 16px;
    margin-bottom: 16px;
    width: 900px;
}

.card__header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.card__header h1 {
    font-size: 24px;
    color: blue !important;
    font-weight: 700;
}

.card__header-right {
    display: flex;
    gap: 100px;
}

.card__body {
    margin-top: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
}
</style>
