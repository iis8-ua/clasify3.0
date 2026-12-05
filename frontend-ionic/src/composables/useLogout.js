import { useSessionStore } from '../stores/session'
import { useAnunciosStore } from '../stores/anuncios'
import { useFavoritosStore } from '../stores/favoritos'
import { usePerfilStore } from '../stores/perfil'
import { usePerfilPublicoStore } from '../stores/perfilPublico'
import { useMensajesStore } from '../stores/mensajes'
import { useValoracionesStore } from '../stores/valoraciones'
import { useNotificacionesStore } from '../stores/notificaciones'

export function useLogout() {
  const session = useSessionStore()
  const anuncios = useAnunciosStore()
  const favoritos = useFavoritosStore()
  const perfil = usePerfilStore()
  const perfilPublico = usePerfilPublicoStore()
  const mensajes = useMensajesStore()
  const valoraciones = useValoracionesStore()
  const notificaciones = useNotificacionesStore()

  return async function cerrarSesion() {
    try {
      await notificaciones.desactivar()
    } catch {}
    session.cerrarSesion()
    const version = session.sessionVersion
    anuncios.sincronizarSesion(version)
    favoritos.sincronizarSesion(version)
    perfil.sincronizarSesion(version)
    perfilPublico.sincronizarSesion(version)
    mensajes.sincronizarSesion(version)
    valoraciones.sincronizarSesion(version)
    window.location.replace('/login')
  }
}
