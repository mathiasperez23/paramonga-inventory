<script setup>
import { onMounted, ref, watch } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
import {
    HomeIcon, ArchiveBoxIcon, Cog6ToothIcon, UsersIcon, ChartBarIcon,
    ChevronDownIcon,
} from '@heroicons/vue/24/outline'

const authStore = useAuthStore()

const menuItems = ref([])
const subMenuAbierto = ref(null)

const iconosMap = {
    HomeIcon, ArchiveBoxIcon, Cog6ToothIcon, UsersIcon, ChartBarIcon
}

async function cargarMenu() {
    if (!authStore.estaAutenticado) {
        menuItems.value = []
        return
    }
    const { data } = await api.get('/menu')
    menuItems.value = data.filter((item) => item.roles.includes(authStore.usuario.rol))
}

function toggleSubmenu(id) {
    subMenuAbierto.value = subMenuAbierto.value === id ? null : id
}


watch(() => authStore.estaAutenticado, cargarMenu)

onMounted(cargarMenu)
</script>


<template>
    <nav class="flex items-center gap-1">
        <template v-for="item in menuItems" :key="item.id">
            <!-- Item con submenú -->
            <div v-if="item.hijos && item.hijos.length" class="relative">
                <button @click="toggleSubmenu(item.id)"
                    class="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-700 transition-colors">
                    <component :is="iconosMap[item.icono]" class="w-4 h-4" />
                    {{ item.label }}
                    <ChevronDownIcon class="w-3.5 h-3.5" />
                </button>
                <div v-show="subMenuAbierto === item.id"
                    class="absolute left-0 top-full mt-1 bg-slate-800 border border-slate-700 rounded-lg shadow-lg py-1 min-w-[160px] z-10">
                    <RouterLink v-for="hijo in item.hijos" :key="hijo.id" :to="hijo.ruta" @click="subMenuAbierto = null"
                        class="flex items-center gap-2 px-3 py-2 text-sm text-slate-300 hover:text-white hover:bg-slate-700 transition-colors">
                        <component :is="iconosMap[hijo.icono]" class="w-4 h-4" />
                        {{ hijo.label }}
                    </RouterLink>
                </div>
            </div>

            <!-- Item directo -->
            <RouterLink v-else :to="item.ruta"
                class="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-slate-700 transition-colors">
                <component :is="iconosMap[item.icono]" class="w-4 h-4" />
                {{ item.label }}
            </RouterLink>
        </template>
    </nav>
</template>