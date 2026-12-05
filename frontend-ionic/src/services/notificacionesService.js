import { http } from './http'

export const notificacionesService = {
  async suscribir(suscripcion) {
    return http.post('/usuarios/me/push-suscripciones', { suscripcion }, { auth: true })
  },
  async darDeBaja() {
    return http.delete('/usuarios/me/push-suscripciones', { auth: true })
  }
}
