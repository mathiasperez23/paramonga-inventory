<script setup>
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
</script>

<template>
    <div class="inicio">
        <h1>Bienvenido al Sistema PARAMONGA</h1>
        <p v-if="authStore.estaAutenticado">
            Hola, <strong>{{ authStore.usuario.nombre }}</strong>.
            <router-link to="/inventario">Ir al Inventario →</router-link>
        </p>
        <p v-else>
            <router-link to="/login">Inicia sesión</router-link> para acceder.
        </p>
    </div>
</template>

<style scoped>
.inicio {
    padding: 40px;
    max-width: 600px;
    margin: 0 auto;
}

.inicio h1 {
    font-size: 26px;
    color: #1e293b;
}

.inicio p {
    color: #475569;
}

.inicio a {
    color: #16a34a;
    font-weight: 600;
}
</style>