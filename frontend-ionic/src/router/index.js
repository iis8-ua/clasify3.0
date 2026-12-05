import { createRouter, createWebHistory } from '@ionic/vue-router'
import { useSessionStore } from '../stores/session'

import TabsPage from '../pages/TabsPage.vue'
import LoginPage from '../pages/LoginPage.vue'
import RegistroPage from '../pages/RegistroPage.vue'
import AnunciosListadoPage from '../pages/AnunciosListadoPage.vue'
import AnuncioDetallePage from '../pages/AnuncioDetallePage.vue'
import AnuncioCrearPage from '../pages/AnuncioCrearPage.vue'
import AnuncioEditarPage from '../pages/AnuncioEditarPage.vue'
import FavoritosPage from '../pages/FavoritosPage.vue'
import MensajesPage from '../pages/MensajesPage.vue'
import ConversacionPage from '../pages/ConversacionPage.vue'
import PerfilPage from '../pages/PerfilPage.vue'
import PerfilPublicoPage from '../pages/PerfilPublicoPage.vue'
import PerfilNotificacionesPage from '../pages/PerfilNotificacionesPage.vue'
import NotFoundPage from '../pages/NotFoundPage.vue'

const routes = [
  { path: '/', redirect: '/tabs/anuncios' },
  { path: '/login', name: 'login', component: LoginPage, meta: { publica: true } },
  { path: '/registro', name: 'registro', component: RegistroPage, meta: { publica: true } },
  {
    path: '/tabs/',
    component: TabsPage,
    children: [
      { path: '', redirect: '/tabs/anuncios' },
      { path: 'anuncios', name: 'anuncios', component: AnunciosListadoPage },
      { path: 'anuncios/nuevo', name: 'anuncio-crear', component: AnuncioCrearPage, meta: { tabs: false } },
      { path: 'anuncios/:id', name: 'anuncio-detalle', component: AnuncioDetallePage, meta: { tabs: false } },
      { path: 'anuncios/:id/editar', name: 'anuncio-editar', component: AnuncioEditarPage, meta: { tabs: false } },
      { path: 'favoritos', name: 'favoritos', component: FavoritosPage },
      { path: 'mensajes', name: 'mensajes', component: MensajesPage },
      { path: 'mensajes/:id', name: 'conversacion', component: ConversacionPage, meta: { tabs: false } },
      { path: 'perfil', name: 'perfil', component: PerfilPage },
      { path: 'perfil/notificaciones', name: 'notificaciones', component: PerfilNotificacionesPage, meta: { tabs: false } },
      { path: 'usuarios/:id', name: 'perfil-publico', component: PerfilPublicoPage, meta: { tabs: false } }
    ]
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage, meta: { publica: true } }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach((to) => {
  const session = useSessionStore()

  if (!to.meta.publica && !session.estaAutenticado) {
    return { path: '/login', query: { redirect: to.fullPath } }
  }

  if (to.meta.publica && session.estaAutenticado && (to.path === '/login' || to.path === '/registro')) {
    return '/tabs/anuncios'
  }

  return true
})

export default router
