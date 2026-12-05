import { registerSW } from 'virtual:pwa-register'

export function registrarActualizacion(alActualizar) {
  return registerSW({
    immediate: true,
    onNeedRefresh() {
      alActualizar?.()
    }
  })
}
