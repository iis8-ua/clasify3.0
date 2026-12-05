import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useTemaStore } from '../../src/stores/tema'

describe('tema store', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('ion-palette-dark')
    setActivePinia(createPinia())
  })

  it('aplica y persiste el tema oscuro', () => {
    const tema = useTemaStore()
    tema.establecer('oscuro')
    expect(tema.esOscuro).toBe(true)
    expect(localStorage.getItem('clasify.tema')).toBe('oscuro')
    expect(document.documentElement.classList.contains('ion-palette-dark')).toBe(true)
  })

  it('alterna entre claro y oscuro', () => {
    const tema = useTemaStore()
    tema.establecer('claro')
    tema.alternar()
    expect(tema.esOscuro).toBe(true)
    tema.alternar()
    expect(tema.esOscuro).toBe(false)
  })
})
