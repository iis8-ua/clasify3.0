# Quickstart: Valoraciones

**Feature**: `specs/009-valoraciones/spec.md`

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
1. Abrir el perfil público de otro usuario.
2. Valorar con puntuación y comentario.

**Resultado esperado**: la valoración aparece en recibidas.

### Actualizar
1. Volver a valorar al mismo usuario.

**Resultado esperado**: se actualiza la existente sin duplicar.

### Eliminar
1. Pulsar eliminar y cancelar; repetir confirmando.

**Resultado esperado**: cancelar la conserva; confirmar la elimina.

### Validación
1. Probar puntuación fuera de rango y comentario largo.

**Resultado esperado**: se muestran los errores por campo.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
