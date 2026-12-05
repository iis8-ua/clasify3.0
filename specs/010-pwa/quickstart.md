# Quickstart: Aplicación instalable y uso sin conexión

**Feature**: `specs/010-pwa/spec.md`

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

### Build y preview
1. Ejecutar `npm run build` y `npm run preview`.
2. Abrir en el móvil o emulador.

**Resultado esperado**: la app se carga y ofrece instalación.

### Instalación
1. Instalar la app.
2. Abrirla desde el icono.

**Resultado esperado**: se abre en modo independiente.

### Sin conexión
1. Desactivar la red.
2. Abrir una pantalla.

**Resultado esperado**: se muestra el mensaje de sin conexión.

### Actualización
1. Publicar una nueva versión.
2. Abrir la app.

**Resultado esperado**: se avisa de la actualización y se puede recargar.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
