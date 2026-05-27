<script setup>
import { ref } from 'vue'

// const clicks = ref(0)
// const info = ref('')
// const resultado = ref('')
// const suma = ref(0)

// const numero1 = ref(0)
// const numero2 = ref(0)

// function incrementarClicks(event) {
//     // console.log('Evento:', event)
//     info.value = `Clickeaste: ${event.target.tagName} · Posición: x=${event.clientX}, y=${event.clientY}`
//     console.log(info.value)
//     clicks.value++
// }

// function eliminar(event, info) {
//     resultado.value = `Eliminaste: ${info} · Con: ${event.target.tagName}`
// }

// function hacerSuma(a,b) {
//     suma.value = a + b
// }

// function cambiarNumero1(event) {
//     // console.log("event:", event)
//     numero1.value = Number(event.target.value) || 0
//     hacerSuma(numero1.value, numero2.value)
// }

// function cambiarNumero2(event) {
//     // console.log("event:", event)
//     numero2.value = Number(event.target.value) || 0
//     hacerSuma(Number(numero1.value), Number(numero2.value))
// }

// const log = ref([])

// function agregar(mensaje) {
//     log.value.unshift(mensaje)
// }

const enviado = ref(false)
const nombre = ref('')
</script>

<template>
    <div>
        <!-- <h3>Ejemplo de click basico</h3>
        <p>Clicks: {{clicks}}</p>
        <button @click="incrementarClicks"> Dar click </button> -->


        <!-- <h3>Ejemplo con argumento propio y con event</h3>
        <p>{{resultado}}</p>
        <button @click="eliminar($event, 'Producto 1')"> Eliminar Producto 1 </button>
        <button @click="eliminar($event, 'Nuevo Producto')"> Eliminar nuevo producto </button> -->


        <!-- <input type="number" v-model="numero1" @input="cambiarNumero1">
        <input type="number" v-model="numero2" @input="cambiarNumero2"> -->

        <!-- <button @click="hacerSuma(2, 2)"> Calcular suma </button> -->
        <!-- <p>Suma: {{suma}}</p> -->


        <!-- <h3>Modificadores de teclado</h3>

        <input @keyup.enter="agregar('Presionaste Enter ↵')" @keyup.esc="agregar('Presionaste Escape ⎋')"
            @keyup.right="agregar('Presionaste Derecha →')" placeholder="Prueba Enter, Esc, Tab..." />

        <ul style="margin-top: 8px; font-size: 0.9rem;">
            <li v-for="(item, i) in log" :key="i">{{ item }}</li>
        </ul> -->


        <!-- SUBMIT sin .prevent -->
        <!-- <div>
            <h3>@submit SIN .prevent ❌</h3>
            <p style="color: red; font-size: 0.9rem;">
                ⚠️ Este form recarga la página al hacer submit
            </p>

            <form @submit="enviado = true">
                <input placeholder="Escribe algo..." />
                <button type="submit">Enviar (recarga la página)</button>
            </form>

            <p v-if="enviado">✅ ¡Enviado! (nunca verás esto sin .prevent)</p>
        </div> -->

        <!-- SUBMIT con .prevent -->
        <h3>@submit.prevent ✅</h3>

        <!-- ✅ Con .prevent: Vue intercepta el submit, no recarga -->
        <!-- <form @submit.prevent="enviado = true">
            <input v-model="nombre" placeholder="Tu nombre..." />
            <button type="submit">Enviar (sin recargar)</button>
        </form>

        <p v-if="enviado" style="color: green;">
            ✅ ¡Enviado correctamente, {{ nombre }}!
        </p> -->
    </div>
</template>