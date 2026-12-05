import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

vi.mock('../../src/services/authService', () => ({
  authService: {
    registrar: vi.fn(),
    iniciarSesion: vi.fn(),
    obtenerUsuarioActual: vi.fn()
  }
}))

import { authService } from '../../src/services/authService'
import { useSessionStore } from '../../src/stores/session'

describe('session store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('guarda la sesión en localStorage al iniciar sesión', async () => {
    authService.iniciarSesion.mockResolvedValue({
      token: 'token-prueba',
      usuario: { id: 1, email: 'ana@example.com', nombre: 'Ana' }
    })
    const session = useSessionStore()
    await session.iniciarSesion({ email: 'ana@example.com', password: 'Clasify123!' })
    expect(session.estaAutenticado).toBe(true)
    expect(localStorage.getItem('clasify.session.token')).toBe('token-prueba')
  })

  it('limpia la sesión y el token al cerrar sesión', async () => {
    authService.iniciarSesion.mockResolvedValue({
      token: 'token-prueba',
      usuario: { id: 1, email: 'ana@example.com', nombre: 'Ana' }
    })
    const session = useSessionStore()
    await session.iniciarSesion({ email: 'ana@example.com', password: 'Clasify123!' })
    session.cerrarSesion()
    expect(session.estaAutenticado).toBe(false)
    expect(localStorage.getItem('clasify.session.token')).toBeNull()
  })

  it('restaura el usuario con un token válido', async () => {
    localStorage.setItem('clasify.session.token', 'token-prueba')
    authService.obtenerUsuarioActual.mockResolvedValue({ id: 2, nombre: 'Carlos' })
    const session = useSessionStore()
    await session.restaurarSesion()
    expect(session.estaAutenticado).toBe(true)
    expect(session.usuario.nombre).toBe('Carlos')
  })
})
