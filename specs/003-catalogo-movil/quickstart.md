# Quickstart: Catálogo móvil de anuncios

**Feature**: `specs/003-catalogo-movil/spec.md`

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

### Listado y detalle
1. Abrir la tab Anuncios.
2. Abrir un anuncio.

**Resultado esperado**: se muestran los datos básicos y el detalle completo.

### Búsqueda y filtros
1. Buscar un texto.
2. Filtrar por categoría, estado y orden.
3. Limpiar filtros.

**Resultado esperado**: se aplican los filtros y se vuelve a la página 1.

### Paginación móvil
1. Desplazarse hasta el final.
2. Simular un fallo de página adicional.

**Resultado esperado**: se cargan más elementos; si falla, se conservan los ya cargados y se ofrece reintento.

### Pull-to-refresh
1. Hacer el gesto de refresco.

**Resultado esperado**: se recarga la primera página sin recargar la app.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
