import { createApp } from 'vue'
import { registerSW } from 'virtual:pwa-register'
import App from './App.vue'
import router from './router'
import { reveal } from './utils/reveal'
import './style.css'
import './motion.css'

registerSW({ immediate: true })

createApp(App).use(router).directive('reveal', reveal).mount('#app')
