import { defineStore } from 'pinia'
import { notificacionesService } from '../services/notificacionesService'

function clavePublica() {
  const valor = import.meta.env.VITE_VAPID_PUBLIC_KEY ?? ''
  if (!valor) return null
  const padding = '='.repeat((4 - (valor.length % 4)) % 4)
  const base64 = (valor + padding).replace(/-/g, '+').replace(/_/g, '/')
  const raw = window.atob(base64)
  return Uint8Array.from([...raw].map((caracter) => caracter.charCodeAt(0)))
}

export const useNotificacionesStore = defineStore('notificaciones', {
  state: () => ({
    soportado: false,
    permiso: 'default',
    suscrito: false,
    cargando: false,
    error: null
  }),
  actions: {
    async comprobar() {
      this.soportado = 'Notification' in window && 'serviceWorker' in navigator && 'PushManager' in window
      if (!this.soportado) return
      this.permiso = Notification.permission
      const registro = await navigator.serviceWorker.getRegistration()
      const suscripcion = registro ? await registro.pushManager.getSubscription() : null
      this.suscrito = Boolean(suscripcion)
    },
    async activar() {
      this.cargando = true
      this.error = null
      try {
        if (!this.soportado) {
          throw new Error('Este dispositivo no admite notificaciones push.')
        }
        const permiso = await Notification.requestPermission()
        this.permiso = permiso
        if (permiso !== 'granted') {
          throw new Error('No se ha concedido el permiso de notificaciones.')
        }
        const registro = await navigator.serviceWorker.ready
        const existente = await registro.pushManager.getSubscription()
        const suscripcion = existente ?? await registro.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: clavePublica()
        })
        await notificacionesService.suscribir(suscripcion.toJSON())
        this.suscrito = true
      } catch (error) {
        this.error = error?.message ?? 'No se han podido activar las notificaciones.'
        throw error
      } finally {
        this.cargando = false
      }
    },
    async desactivar() {
      this.cargando = true
      this.error = null
      try {
        const registro = await navigator.serviceWorker.getRegistration()
        const suscripcion = registro ? await registro.pushManager.getSubscription() : null
        if (suscripcion) {
          await notificacionesService.darDeBaja()
          await suscripcion.unsubscribe()
        }
        this.suscrito = false
      } catch (error) {
        this.error = error?.message ?? 'No se han podido desactivar las notificaciones.'
        throw error
      } finally {
        this.cargando = false
      }
    },
    async limpiar() {
      this.suscrito = false
      this.error = null
    }
  }
})
