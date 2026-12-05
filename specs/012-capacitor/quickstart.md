# Quickstart: Aplicación nativa y cámara

**Feature**: `specs/012-capacitor/spec.md`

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

### Preparar Capacitor
1. Instalar dependencias.
2. Ejecutar `npx cap add android` o `npx cap add ios`.
3. Ejecutar `npx cap sync`.

**Resultado esperado**: el proyecto nativo se genera y compila.

### Cámara
1. Abrir crear anuncio en la app nativa.
2. Capturar una foto y guardar.

**Resultado esperado**: la imagen se previsualiza y se adjunta al anuncio.

### Permiso denegado
1. Denegar el permiso de cámara.
2. Elegir una imagen de la galería.

**Resultado esperado**: se muestra el mensaje y se puede continuar.

### Navegador
1. Abrir crear anuncio en el navegador.

**Resultado esperado**: se usa el selector de archivo sin romper el formulario.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
