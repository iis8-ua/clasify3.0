import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

vi.mock('../../src/services/anunciosService', () => ({
  anunciosService: {
    listar: vi.fn(),
    detalle: vi.fn()
  }
}))

import { anunciosService } from '../../src/services/anunciosService'
import { useAnunciosStore } from '../../src/stores/anuncios'

describe('anuncios store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
  })

  it('carga el listado y actualiza la paginación', async () => {
    anunciosService.listar.mockResolvedValue({
      datos: [{ id: 1, titulo: 'Bicicleta' }],
      paginacion: { pagina: 1, limite: 20, total: 1, paginas: 1 }
    })
    const store = useAnunciosStore()
    await store.cargarListado({})
    expect(store.estadoListado).toBe('success')
    expect(store.listado).toHaveLength(1)
    expect(store.paginacion.total).toBe(1)
  })

  it('marca el estado vacío cuando no hay datos', async () => {
    anunciosService.listar.mockResolvedValue({
      datos: [],
      paginacion: { pagina: 1, limite: 20, total: 0, paginas: 0 }
    })
    const store = useAnunciosStore()
    await store.cargarListado({})
    expect(store.estadoListado).toBe('empty')
  })
})
