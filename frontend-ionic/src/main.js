import { IonicVue } from '@ionic/vue'
import { Capacitor } from '@capacitor/core'
import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { configurarHttp } from './services/http'
import { useSessionStore } from './stores/session'
import { useTemaStore } from './stores/tema'

import '@ionic/vue/css/core.css'
import '@ionic/vue/css/normalize.css'
import '@ionic/vue/css/structure.css'
import '@ionic/vue/css/typography.css'
import '@ionic/vue/css/padding.css'
import '@ionic/vue/css/float-elements.css'
import '@ionic/vue/css/text-alignment.css'
import '@ionic/vue/css/text-transformation.css'
import '@ionic/vue/css/flex-utils.css'
import '@ionic/vue/css/display.css'
import '@ionic/vue/css/palettes/dark.class.css'
import './theme/variables.css'

const pinia = createPinia()
const session = useSessionStore(pinia)
useTemaStore(pinia).aplicar()

const apiUrl = Capacitor.isNativePlatform()
  ? (import.meta.env.VITE_API_URL_NATIVE ?? import.meta.env.VITE_API_URL ?? 'http://10.0.2.2:3000/clasify_api')
  : (import.meta.env.VITE_API_URL ?? 'http://localhost:3000/clasify_api')

configurarHttp({
  baseUrl: apiUrl,
  getToken: () => session.token,
  onUnauthorized: (error) => {
    session.manejarNoAutorizado(error)
    if (router.currentRoute.value.path !== '/login') {
      router.replace({ path: '/login', query: { motivo: 'sesion' } })
    }
  }
})

session.restaurarSesion().finally(() => {
  const app = createApp(App).use(IonicVue).use(pinia).use(router)
  router.isReady().then(() => {
    app.mount('#app')
  })
})
