<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { provide } from 'vue'
import { ArrowRightStartOnRectangleIcon } from '@heroicons/vue/24/outline'
import NavMenu from '@/components/NavMenu.vue'

provide('empresa', 'Agroindustrial Paramonga S.A.')

// USO DEL AUTH STORE y ROUTER
const authStore = useAuthStore()
const router = useRouter()

function salir() {
  authStore.cerrarSesion()
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">

    <nav class="bg-slate-800 px-8 py-3 flex items-center gap-6 shadow-lg print:hidden">
      <span class="text-lg font-extrabold text-white tracking-wide">PARAMONGA <em
          class="text-emerald-400 not-italic">Inventory</em></span>
      <NavMenu />

      <div class="ml-auto flex items-center gap-3 text-sm text-slate-400">
        <template v-if="authStore.estaAutenticado">
          <span class="text-slate-300"> {{ authStore.usuario.nombre }}</span>
          <button @click="salir"
            class="flex items-center gap-1.5 px-3 py-1.5 border border-slate-600 rounded-lg text-slate-400 hover:border-slate-400 hover:text-white transition-colors text-sm">
            <ArrowRightStartOnRectangleIcon class="w-4 h-4" />
            Salir
          </button>
        </template>
        <router-link v-else to="/login"
          class="px-3 py-1.5 bg-emerald-500 text-slate-900 rounded-lg font-semibold hover:bg-emerald-400 transition-colors text-sm">
          Ingresar
        </router-link>
      </div>
    </nav>

    <main>
      <router-view />
    </main>
  </div>
</template>
