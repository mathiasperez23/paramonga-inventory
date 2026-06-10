<script setup>
defineProps({
    title: { type: String, default: '' }
})
</script>

<template>
    <div class="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition-shadow overflow-hidden">
        <header v-if="$slots.header || title"
            class="flex justify-between items-center px-4 py-3 border-b border-gray-100 bg-gray-50">
            <slot name="header">
                <h3 class="text-sm font-semibold text-slate-800 m-0">{{ title }}</h3>
            </slot>
        </header>
        <div class="p-4">
            <slot />
        </div>
        <footer v-if="$slots.footer" class="flex gap-2 justify-end px-4 py-3 border-t border-gray-100 bg-gray-50">
            <slot name="footer" />
        </footer>
    </div>
</template>
