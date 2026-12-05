# Quickstart: Validación móvil y evidencias

**Feature**: `specs/013-validacion-movil/spec.md`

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

### Recorrido completo
1. Iniciar sesión con `ana@example.com` / `Clasify123!`.
2. Crear un anuncio.
3. Localizarlo en el listado.
4. Abrir su detalle, editarlo y eliminarlo.
5. Cerrar sesión.

**Resultado esperado**: todos los pasos funcionan contra el backend real y se graba el vídeo.

### PWA
1. Instalar la app.
2. Desactivar la red y abrir una pantalla.

**Resultado esperado**: se muestra el mensaje sin conexión.

### Push
1. Activar notificaciones.
2. Provocar favorito, mensaje y valoración.

**Resultado esperado**: llegan los avisos y se graba el vídeo.

### Capacitor
1. Ejecutar la app nativa.
2. Usar la cámara y denegar el permiso.

**Resultado esperado**: la cámara y el fallback funcionan y se graba el vídeo.

### Documentación
1. Completar `docs/validacion-p5.md`.
2. Revisar limitaciones en el README.

**Resultado esperado**: la validación se puede repetir y no contiene resultados hipotéticos.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
