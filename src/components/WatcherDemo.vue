<script setup>
import { ref, reactive, computed, watch } from 'vue'

// Watch basico
const texto = ref('')
const logsBasico = ref([])

watch(texto, (nuevo, viejo) => {
    logsBasico.value.push(`Texto cambió de "${viejo}" a "${nuevo}"`)
})

// Watch con deep
const filtros = reactive({ categoria: 'todos', soloConStock: false })
const logsDeep = ref([])

watch(filtros, (nuevo) => {
    logsDeep.value.push(`categoria: "${nuevo.categoria}" | stock: ${nuevo.soloConStock}`)
}, { deep: true })

// Watch con inmediate
const categoriaActiva = ref('todos')
const logsImmediate = ref([])

watch(categoriaActiva, (nuevo) => {
    logsImmediate.value.push(nuevo)
}, { immediate: true })

</script>

<template>

    <div class="watcher-demo">
        <div class="demo-header">
            <h2> Tres tipos de Watch</h2>
            <button> Limpiar logs </button>
        </div>

        <div class="demo-grid">
            <!-- Watch  basico -->

            <div class="demo-card">
                <h3>Watch Básico</h3>
                <p class="desc">Solo dispara cuando el valor cambia. No al montar.</p>
                <input v-model="texto" placeholder="Escribe algo..." />
                <div class="log-box">
                    <div v-for="(log, i) in logsBasico" :key="i" class="log">
                        {{ log }}
                    </div>
                    <em v-if="logsBasico.length === 0">Escribe para ver logs.</em>
                </div>
            </div>


            <!-- Watch con deep  -->
            <div class="demo-card">
                <h3>Watch + deep: true</h3>
                <p class="desc">Detecta cambios DENTRO del objeto.</p>
                <select v-model="filtros.categoria">
                    <option value="todos">Todos</option>
                    <option value="aceites">Aceites</option>
                    <option value="azucares">Azúcares</option>
                </select>
                <label>
                    <input type="checkbox" v-model="filtros.soloConStock" />
                    Solo con stock
                </label>
                <div class="log-box">
                    <div v-for="(log, i) in logsDeep" :key="i" class="log">{{ log }}</div>
                    <em v-if="logsDeep.length === 0">Cambia los filtros</em>
                </div>
            </div>

            <!-- Watch con inmediate -->
            <div class="demo-card">
                <h3>Watch + immediate: true</h3>
                <p class="desc">Se dispara al montar Y en cada cambio.</p>
                <select v-model="categoriaActiva">
                    <option value="todos">Todos</option>
                    <option value="aceites">Aceites</option>
                    <option value="azucares">Azúcares</option>
                </select>
                <p class="immediate-nota">↑ El primer log apareció sin que hagas nada</p>
                <div class="log-box">
                    <div v-for="(log, i) in logsImmediate" :key="i" class="log">
                        <!-- {{ i === 0 ? 'Al montar:' : `Cambio #${i}:` }}  -->
                        {{ log }}
                    </div>
                </div>
            </div>

        </div>



    </div>

</template>


<style>
.watcher-demo {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 20px;
    margin-bottom: 24px;
}

.demo-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
}

.demo-header h2 {
    margin: 0;
    font-size: 17px;
    color: #1e293b;
}

.demo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
}

.demo-card {
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.demo-card h3 {
    margin: 0;
    font-size: 13px;
    font-weight: 700;
    color: #1e293b;
}

.desc {
    font-size: 11px;
    color: #64748b;
    margin: 0;
}

.demo-card input[type='text'],
.demo-card select {
    padding: 6px 10px;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 13px;
    background: white;
}

.demo-card label {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    cursor: pointer;
}

.immediate-nota {
    font-size: 11px;
    color: #f97316;
    margin: 0;
    font-style: italic;
}

.log-box {
    flex: 1;
    background: #0f172a;
    border-radius: 6px;
    padding: 8px;
    min-height: 60px;
    overflow-y: auto;
    max-height: 100px;
}

.log {
    font-size: 11px;
    font-family: monospace;
    color: #86efac !important;
    margin: 2px 0;
}

.log-box em {
    font-size: 11px;
    color: #475569;
}

.btn-limpiar {
    padding: 6px 14px;
    background: #e2e8f0;
    color: #475569;
    border: none;
    border-radius: 6px;
    font-size: 12px;
    cursor: pointer;
}

.btn-limpiar:hover {
    background: #cbd5e1;
}
</style>