<script setup>
// import { inject } from 'vue'

defineProps({
    title: { type: String, default: '' }
})

// const empresaCard = inject('empresa', '')
</script>

<template>
    <div class="card">
        <header v-if="$slots.header || title" class="card__header">
            <slot name="header">
                <h3>{{ title }}</h3>
            </slot>
        </header>
        <div class="card__body">
            <slot />
        </div>
        <footer v-if="$slots.footer" class="card__footer">
            <slot name="footer" />
            <!-- {{ empresaCard }} -->
        </footer>
    </div>
</template>

<style scoped>
.card {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    overflow: hidden;
    background: white;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
    transition: box-shadow 0.2s;
}

.card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.card__header {
    padding: 12px 16px;
    border-bottom: 1px solid #f1f5f9;
    background: #f8fafc;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.card__header h3 {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
    color: #1e293b;
}

.card__body {
    padding: 16px;
}

.card__footer {
    padding: 12px 16px;
    border-top: 1px solid #f1f5f9;
    background: #f8fafc;
    display: flex;
    gap: 8px;
    justify-content: flex-end;
}
</style>
