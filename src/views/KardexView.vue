<script setup>
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx'

import { ref, computed } from 'vue'
import { useProductosStore } from '@/stores/productos'
import { EyeIcon, DocumentArrowDownIcon, TableCellsIcon, PrinterIcon } from '@heroicons/vue/24/outline';
import BaseModal from '@/components/BaseModal.vue';


const productosStore = useProductosStore()

const productoId = ref(null)
const modalVisible = ref(false)
const movimientosEjemplo = {
    1: [
        { fecha: '2026-06-01', documento: 'NI-001', tipo: 'entrada', cantidad: 30, costoUnitario: 11.0 },
        { fecha: '2026-06-03', documento: 'VS-001', tipo: 'salida', cantidad: 10, costoUnitario: 0 },
        { fecha: '2026-06-05', documento: 'NI-002', tipo: 'entrada', cantidad: 20, costoUnitario: 12.5 },
        { fecha: '2026-06-08', documento: 'VS-002', tipo: 'salida', cantidad: 15, costoUnitario: 0 },
    ],
    2: [
        { fecha: '2026-06-02', documento: 'NI-003', tipo: 'entrada', cantidad: 100, costoUnitario: 4.2 },
        { fecha: '2026-06-04', documento: 'VS-003', tipo: 'salida', cantidad: 40, costoUnitario: 0 },
        { fecha: '2026-06-07', documento: 'NI-004', tipo: 'entrada', cantidad: 50, costoUnitario: 4.6 },
    ],
    3: [
        { fecha: '2026-06-01', documento: 'NI-005', tipo: 'entrada', cantidad: 10, costoUnitario: 7.5 },
        { fecha: '2026-06-06', documento: 'VS-004', tipo: 'salida', cantidad: 4, costoUnitario: 0 },
    ],
}


const movimientos = computed(() => movimientosEjemplo[productoId.value] || [])

const kardex = computed(() => {
    let saldoCantidad = 0
    let saldoValor = 0

    return movimientos.value.map((m) => {
        if (m.tipo === 'entrada') {
            saldoValor += m.cantidad * m.costoUnitario
            saldoCantidad += m.cantidad
        } else {
            const costoPromedioAntes = saldoCantidad > 0 ? saldoValor / saldoCantidad : 0
            saldoValor -= m.cantidad * costoPromedioAntes
            saldoCantidad -= m.cantidad
        }
        const costoPromedio = saldoCantidad > 0 ? saldoValor / saldoCantidad : 0
        return { ...m, costoPromedio, saldoCantidad, saldoValor }
    })
})

const productoSeleccionado = computed(() => productosStore.lista.find((p) => p.id === productoId.value))

function filasParaExportar() {
    return kardex.value.map((m) => ({
        Fecha: m.fecha,
        Documento: m.documento,
        Tipo: m.tipo === 'entrada' ? 'Entrada' : 'Salida',
        Cantidad: m.cantidad,
        'Costo Unit.': m.tipo === 'entrada' ? m.costoUnitario.toFixed(2) : '',
        'Saldo Cant.': m.saldoCantidad,
        'Costo Prom.': m.costoPromedio.toFixed(2),
        'Saldo Valor': m.saldoValor.toFixed(2)
    }))
}

function exportarPDF() {
    const doc = new jsPDF()
    doc.text(`Kardex Promedio Ponderado - ${productoSeleccionado?.value.nombre}`, 14, 15)

    autoTable(doc, {
        startY: 22,
        head: [['Fecha', 'Doc.', 'Tipo', 'Cant.', 'Costo Unit.', 'Saldo Cant.', 'Costo Prom.', 'Saldo Valor']],
        body: kardex.value.map((m) => [
            m.fecha,
            m.documento,
            m.tipo === 'entrada' ? 'Entrada' : 'Salida',
            m.cantidad,
            m.tipo === 'entrada' ? `S/.${m.costoUnitario.toFixed(2)}` : "-",
            m.saldoCantidad,
            `S/.${m.costoPromedio.toFixed(2)}`,
            `S/.${m.saldoValor.toFixed(2)}`,
        ])
    })
    doc.save(`kardex-${productoSeleccionado.value?.nombre}.pdf`)
}

function exportarExcel() {
    const ws = XLSX.utils.json_to_sheet(filasParaExportar())
    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'kardex')
    XLSX.writeFile(wb, `kardex-${productoSeleccionado.value?.nombre}.xlsx`)
}

function imprimir() {
    window.print()
}
</script>

<template>
    <div class="max-w-5xl mx-auto px-4 py-7">
        <div class="mb-5 print:hidden">
            <h1 class="text-2xl font-bold text-slate-800 m-0">📊 Kardex Promedio Ponderado</h1>
            <p class="text-sm text-slate-500 mt-1">Selecciona un producto para calcular su Kardex</p>
        </div>

        <div class="flex gap-3 mb-5 print:hidden">
            <select v-model="productoId"
                class="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500">
                <option :value="null" disabled>Selecciona un producto...</option>
                <option v-for="p in productosStore.activos" :key="p.id" :value="p.id">{{ p.nombre }}</option>
            </select>
            <button :disabled="!productoId" @click="modalVisible = true"
                class="flex items-center gap-1.5 px-4 py-2.5 bg-slate-800 text-white rounded-lg font-semibold text-sm hover:bg-slate-700 disabled:opacity-40 transition-colors whitespace-nowrap">
                <EyeIcon class="w-4 h-4" /> Vista previa
            </button>
        </div>

        <div v-if="!productoId" class="text-center py-12 text-slate-400 text-sm print:hidden">
            Elige un producto para ver su Kardex.
        </div>

        <div v-else class="kardex-imprimible">
            <h2 class="text-lg font-bold text-slate-800 mb-3">{{ productoSeleccionado?.nombre }}</h2>
            <div class="overflow-x-auto rounded-lg border border-gray-200">
                <table class="w-full text-sm">
                    <thead class="bg-gray-50">
                        <tr>
                            <th class="px-3 py-2 text-left">Fecha</th>
                            <th class="px-3 py-2 text-left">Doc.</th>
                            <th class="px-3 py-2 text-left">Tipo</th>
                            <th class="px-3 py-2 text-right">Cant.</th>
                            <th class="px-3 py-2 text-right">Costo Unit.</th>
                            <th class="px-3 py-2 text-right">Saldo Cant.</th>
                            <th class="px-3 py-2 text-right">Costo Prom.</th>
                            <th class="px-3 py-2 text-right">Saldo Valor</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="(m, i) in kardex" :key="i" class="border-t border-gray-100">
                            <td class="px-3 py-2">{{ m.fecha }}</td>
                            <td class="px-3 py-2">{{ m.documento }}</td>
                            <td class="px-3 py-2">
                                <span :class="[
                                    'text-xs font-semibold px-2 py-0.5 rounded-full',
                                    m.tipo === 'entrada' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700',
                                ]">
                                    {{ m.tipo === 'entrada' ? 'Entrada' : 'Salida' }}
                                </span>
                            </td>
                            <td class="px-3 py-2 text-right">{{ m.cantidad }}</td>
                            <td class="px-3 py-2 text-right">{{ m.tipo === 'entrada' ? `S/
                                ${m.costoUnitario.toFixed(2)}` : '—' }}</td>
                            <td class="px-3 py-2 text-right">{{ m.saldoCantidad }}</td>
                            <td class="px-3 py-2 text-right">S/ {{ m.costoPromedio.toFixed(2) }}</td>
                            <td class="px-3 py-2 text-right font-semibold">S/ {{ m.saldoValor.toFixed(2) }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>

    <BaseModal v-if="modalVisible" @cerrar="modalVisible = false">
        <template #cabecera>
            <h2> Vista Previa - Kardex {{ productoSeleccionado?.nombre }}</h2>
        </template>

        <div class="overflow-x-auto max-h-80">
            <table>
                <thead>
                    <tr>
                        <th class="text-left pb-1">Fecha</th>
                        <th class="text-left pb-1">Tipo</th>
                        <th class="text-right pb-1">Cant.</th>
                        <th class="text-right pb-1">Saldo Valor</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(m, i) in kardex" :key="i">
                        <td class="py-0.5">{{ m.fecha }}</td>
                        <td class="py-0.5">{{ m.tipo === 'entrada' ? 'Entrada' : 'Salida' }}</td>
                        <td class="py-0.5 text-right">{{ m.cantidad }}</td>
                        <td class="py-0.5 text-right">S/ {{ m.saldoValor.toFixed(2) }}</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <template #pie>
            <button @click="exportarPDF"
                class="flex items-center gap-1.5 px-3 py-1.5 text.sm  border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors hover:cursor-pointer">
                <DocumentArrowDownIcon class="w-4 h-4" /> PDF
            </button>

            <button @click="exportarExcel"
                class="flex items-center gap-1.5 px-3 py-1.5 text.sm  border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors hover:cursor-pointer">
                <TableCellsIcon class="w-4 h-4" /> Excel
            </button>

            <button @click="imprimir"
                class="flex items-center gap-1.5 px-3 py-1.5 text.sm  border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors hover:cursor-pointer">
                <PrinterIcon class="w-4 h-4" /> Imprimir
            </button>
        </template>
    </BaseModal>
</template>