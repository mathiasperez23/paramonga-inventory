import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'

const app = createApp(App)
app.use(createPinia()) // Agregar pinia antes de montar la aplicación
app.use(router)
app.mount('#app')
