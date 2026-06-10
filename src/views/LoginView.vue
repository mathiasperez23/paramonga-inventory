<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import api from '@/services/api'

const authStore = useAuthStore()
const router = useRouter()

const creds = reactive({ email: '', password: '' })
const errorLogin = ref('')
const cargando = ref(false)

async function iniciarSesion() {
    if (!creds.email.trim() || !creds.password.trim()) return
    cargando.value = true
    errorLogin.value = ""

    try {
        const { data } = await api.get(`/usuarios?email=${creds.email}&password=${creds.password}`)

        if (data.length === 0) {
            errorLogin.value = 'Credenciales incorrectas'
            return
        }

        const usuario = data[0]
        // Simular guardar el token, el servidor devuelve un JWT
        localStorage.setItem('token-paramonga', btoa(JSON.stringify(usuario)))
        authStore.iniciarSesion(usuario.nombre, usuario.rol)
        router.push('/inventario')
    } catch (error) {
        errorLogin.value = 'Error al conectar con el servidor'
        console.log('ERROR: ', error)
    } finally {
        cargando.value = false
    }
}
</script>

<template>

    <div class="min-h-screen flex items-center justify-center bg-gray-50 ">
        <div class="bg-white border border-gray-200 rounded-xl p-8 w-full max-w-sm shadow-sm">
            <h2 class="text-xl font-bold text-slate-800 mb-6">🔐 Iniciar Sesión</h2>
            <form @submit.prevent="iniciarSesion" class="flex flex-col gap-4">
                <input v-model="creds.email" type="email" placeholder="Email" required
                    class="px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                <input v-model="creds.password" type="password" placeholder="Contraseña" required
                    class="px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                <p v-if="errorLogin" class="text-sm text-red-600">{{ errorLogin }}</p>
                <button type="submit" :disabled="cargando"
                    class="py-2.5 bg-slate-800 text-white rounded-lg font-semibold text-sm hover:bg-slate-700 disabled:opacity-50 transition-colors">
                    {{ cargando ? 'Ingresando...' : 'Ingresar →' }}
                </button>
            </form>
            <p class="text-xs text-slate-400 mt-4 text-center">
                admin@paramonga.com / admin123
            </p>
        </div>
    </div>
</template>