<script setup>
import { inject } from 'vue'

const emit = defineEmits(['cerrar'])

const empresa = inject('empresa', 'Empresa no encontrada')
</script>

<template>
    <div class="backdrop" @click="emit('cerrar')">
        <div class="modal" @click.stop>
            <header class="modal__header">
                <slot name="cabecera">
                    <h2>Modal</h2>
                </slot>
                <button class="modal__close" @click="emit('cerrar')">✕</button>
            </header>
            <main class="modal__body">
                <slot>Cargando...</slot>
            </main>
            <footer class="modal__footer">
                <slot name="pie">
                    <button @click="emit('cerrar')">Cerrar</button>
                </slot>
                <small class="modal__empresa">{{ empresa }}</small>
            </footer>
        </div>
    </div>
</template>

<style scoped>
.backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 100;
}

.modal {
    background: white;
    border-radius: 12px;
    width: 90%;
    max-width: 520px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}

.modal__header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid #e2e8f0;
}

.modal__header h2 {
    margin: 0;
    font-size: 17px;
    color: #1e293b;
}

.modal__close {
    background: none;
    border: none;
    font-size: 18px;
    cursor: pointer;
    color: #94a3b8;
    line-height: 1;
    padding: 4px;
    border-radius: 4px;
}

.modal__close:hover {
    background: #f1f5f9;
    color: #1e293b;
}

.modal__body {
    padding: 20px;
}

.modal__footer {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 14px 20px;
    border-top: 1px solid #e2e8f0;
    background: #f8fafc;
    border-radius: 0 0 12px 12px;
}

.modal__empresa {
    margin-left: auto;
    font-size: 11px;
    color: #94a3b8;
}
</style>