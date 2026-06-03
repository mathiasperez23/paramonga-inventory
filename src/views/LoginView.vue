<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()
const router = useRouter()

const creds = reactive({ nombre: '', rol: 'operador' })

// Functions
function iniciarSesion() {
    if (!creds.nombre.trim()) return
    authStore.iniciarSesion(creds.nombre, creds.rol)
    router.push('/inventario')   // navegación programática post-login
}
</script>

<template>
    <div class="login-wrap">
        <div class="login-card">
            <h2>🔐 Iniciar Sesión</h2>
            <form @submit.prevent="iniciarSesion">
                <input v-model="creds.nombre" placeholder="Tu nombre" required />
                <select v-model="creds.rol">
                    <option value="operador">Operador</option>
                    <option value="admin">Administrador</option>
                </select>
                <button type="submit">Ingresar →</button>
            </form>
        </div>
    </div>
</template>

<style scoped>
.login-wrap {
    min-height: calc(100vh - 60px);
    display: flex;
    align-items: center;
    justify-content: center;
    background: #f8fafc;
}

.login-card {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 32px;
    width: 100%;
    max-width: 380px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.login-card h2 {
    margin: 0 0 20px;
    font-size: 20px;
    color: #1e293b;
}

form {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

input,
select {
    padding: 10px 14px;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    font-size: 14px;
}

button[type='submit'] {
    padding: 10px;
    background: #1e293b;
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
}

button[type='submit']:hover {
    background: #334155;
}
</style>