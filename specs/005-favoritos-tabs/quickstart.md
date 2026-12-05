# Quickstart: Favoritos y recurso secundario

**Feature**: `specs/005-favoritos-tabs/spec.md`

## Prerrequisitos

- Backend arrancado en `http://localhost:3000/clasify_api`.
- Base de datos preparada y seed cargado.
- Usuarios de prueba: `ana@example.com` y `carlos@example.com`, contraseña `Clasify123!`.
- `frontend-ionic/` con dependencias instaladas y `VITE_API_URL` configurada.

## Puesta en marcha

```bash
cd backend
npm start

cd ../frontend-ionic
cp .env.example .env
npm install
npm run dev
```

## Escenarios de validación

### Añadir y quitar
1. Abrir un anuncio ajeno.
2. Añadir a favoritos y quitarlo.

**Resultado esperado**: el botón refleja el estado y la tab se actualiza.

### Lista de favoritos
1. Abrir la tab Favoritos.
2. Abrir un anuncio y volver.

**Resultado esperado**: se conserva la posición y se muestran los datos básicos.

### Quitar desde la lista
1. Pulsar quitar en un favorito.
2. Cancelar y repetir confirmando.

**Resultado esperado**: cancelar lo conserva; confirmar lo elimina.

### Logout
1. Cerrar sesión con favoritos cargados.

**Resultado esperado**: la lista queda vacía y no se muestran datos privados.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
