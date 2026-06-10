<script setup>
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
    <div class="max-w-xl mx-auto px-10 py-10">
        <h1 class="text-2xl font-bold text-slate-800 mb-3">Bienvenido al Sistema PARAMONGA</h1>
        <p v-if="authStore.estaAutenticado" class="text-slate-600">
            Hola, <strong>{{ authStore.usuario.nombre }}</strong>.
            <router-link to="/inventario" class="text-emerald-600 font-semibold">Ir al Inventario →</router-link>
        </p>
        <p v-else class="text-slate-600">
            <router-link to="/login" class="text-emerald-600 font-semibold">Inicia sesión</router-link> para acceder.
        </p>
    </div>
</template>