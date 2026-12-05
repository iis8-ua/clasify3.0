import { afterEach } from 'vitest'

afterEach(() => {
  localStorage.clear()
  document.documentElement.classList.remove('ion-palette-dark')
})
