<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { provide } from 'vue'
import { ArrowRightStartOnRectangleIcon } from '@heroicons/vue/24/outline'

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
  <div class="app">

    <nav class="app-nav">
      <span class="nav-logo">PARAMONGA <em>Inventory</em></span>
      <div class="nav-links">
        <router-link to="/">Inicio</router-link>
        <router-link to="/inventario">Inventario</router-link>
      </div>

      <div class="nav-user">
        <template v-if="authStore.estaAutenticado">
          <span> {{ authStore.usuario.nombre }}</span>
          <button @click="salir"
            class="flex items-center gap-1.5 px-3 py-1.5 border border-slate-600 rounded-lg text-slate-400 hover:border-slate-400 hover:text-white transition-colors text-sm">
            <ArrowRightStartOnRectangleIcon class="w-4 h-4" />
            Salir
          </button>
        </template>
        <router-link v-else to="/login" class="btn-ingresar">
          Ingresar
        </router-link>
      </div>
    </nav>

    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.app {
  min-height: 100vh;
  background: #f8fafc;
}

.app-header {
  background: #1e293b;
  color: white;
  padding: 16px 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.app-header h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
  letter-spacing: 0.04em;
}

.app-header span {
  color: #3ecf8e;
}

.app-main {
  max-width: 1000px;
  margin: 0 auto;
  padding: 28px 16px;
}

.toolbar {
  margin-bottom: 16px;
}

.buscador {
  width: 100%;
  padding: 10px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  background: white;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.buscador:focus {
  border-color: #3ecf8e;
  box-shadow: 0 0 0 3px rgba(62, 207, 142, 0.15);
}

.carrito-resumen {
  margin-bottom: 24px;
  padding: 12px 16px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  color: #475569;
}

.productos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.toolbar {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.btn-agregar {
  padding: 10px 18px;
  background: #1e293b;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  white-space: nowrap;
}

.btn-agregar:hover {
  background: #334155;
}


.app-nav {
  background: #1e293b;
  display: flex;
  align-items: center;
  padding: 12px 32px;
  gap: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.nav-logo {
  font-size: 18px;
  font-weight: 800;
  color: white;
  letter-spacing: 0.04em;
}

.nav-logo em {
  color: #3ecf8e;
  font-style: normal;
}

.nav-links {
  display: flex;
  gap: 20px;
}

.nav-links a {
  color: #94a3b8;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.15s;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: white;
}

.nav-user {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #94a3b8;
  font-size: 14px;
}

.btn-salir {
  padding: 6px 14px;
  background: transparent;
  border: 1px solid #475569;
  color: #94a3b8;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
}

.btn-salir:hover {
  border-color: #94a3b8;
  color: white;
}

.btn-ingresar {
  padding: 6px 14px;
  background: #3ecf8e;
  color: #1e293b;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
}
</style>