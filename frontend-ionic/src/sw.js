import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching'
import { NavigationRoute, registerRoute } from 'workbox-routing'

precacheAndRoute(self.__WB_MANIFEST)
cleanupOutdatedCaches()

registerRoute(new NavigationRoute(createHandlerBoundToURL('index.html')))

self.addEventListener('push', (event) => {
  const datos = event.data?.json?.() ?? {}
  const titulo = datos.title ?? 'Clasify'
  const opciones = {
    body: datos.body ?? 'Tienes una novedad en Clasify.',
    icon: '/icons/icon-192.png',
    badge: '/icons/icon-192.png',
    data: { url: datos.url ?? '/tabs/anuncios' }
  }
  event.waitUntil(self.registration.showNotification(titulo, opciones))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url ?? '/tabs/anuncios'
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((ventanas) => {
      const existente = ventanas.find((ventana) => ventana.url.includes(self.location.origin))
      if (existente) {
        existente.focus()
        return existente.navigate(url)
      }
      return clients.openWindow(url)
    })
  )
})
