import './assets/main.css'

import '@fontsource/poppins/300.css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import '@fontsource/poppins/700.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')

AOS.init({
  duration: 1000,      // duración de animación
  once: false,         // ⭐ IMPORTANTE: false para que anime cada vez que haces scroll
  mirror: true,        // ⭐ anima al hacer scroll hacia arriba también
  offset: 120,         // cuándo empieza (px antes de ser visible)
  easing: 'ease-in-out'
})
