# Quickstart: Gestión de anuncios

**Feature**: `specs/004-gestion-anuncios/spec.md`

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

### Crear
1. Abrir la creación.
2. Rellenar datos válidos y guardar.
3. Repetir con datos inválidos.

**Resultado esperado**: el anuncio aparece en el detalle y en el listado; los errores se muestran por campo.

### Editar y cancelar
1. Editar un anuncio propio.
2. Cancelar con cambios y confirmar el descarte.

**Resultado esperado**: no se envía ninguna petición y se conservan los valores originales.

### Eliminar
1. Pulsar eliminar.
2. Cancelar y repetir confirmando.

**Resultado esperado**: cancelar conserva el anuncio; confirmar lo elimina y vuelve al listado.

### Cambiar estado
1. Marcar un anuncio como vendido.
2. Volver a ponerlo disponible.

**Resultado esperado**: el anuncio desaparece y reaparece en el listado por defecto.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
