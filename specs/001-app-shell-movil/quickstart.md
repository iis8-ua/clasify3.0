# Quickstart: App shell móvil de Clasify

**Feature**: `specs/001-app-shell-movil/spec.md`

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

### Arranque sin sesión
1. Abrir la aplicación sin sesión.
2. Intentar abrir `/tabs/anuncios`.

**Resultado esperado**: se muestra el login y se conserva el destino solicitado.

### Navegación por tabs con sesión
1. Iniciar sesión con un usuario de prueba.
2. Recorrer las cuatro tabs.
3. Abrir una pantalla hija y volver atrás.

**Resultado esperado**: cada tab conserva su pila y el atrás vuelve a la pantalla correcta.

### Tema
1. Cambiar el tema.
2. Recargar la aplicación.

**Resultado esperado**: la preferencia se conserva.

### Ruta inexistente
1. Abrir una ruta que no existe.

**Resultado esperado**: se muestra la pantalla de no encontrado sin romper la navegación.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
