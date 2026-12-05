# Quickstart: Perfil público

**Feature**: `specs/008-perfil-publico/spec.md`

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

### Abrir perfil público
1. Abrir el detalle de un anuncio ajeno.
2. Pulsar el autor.

**Resultado esperado**: se muestran datos públicos, anuncios y valoraciones.

### Anuncios
1. Abrir un anuncio del perfil y volver.

**Resultado esperado**: se conserva la posición.

### Valoraciones
1. Consultar las valoraciones recibidas.

**Resultado esperado**: se muestran en modo lectura y con paginación.

### Acciones
1. Pulsar contactar.
2. Pulsar valorar.

**Resultado esperado**: se abre la conversación o el formulario de valoración.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
