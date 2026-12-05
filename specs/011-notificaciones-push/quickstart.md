# Quickstart: Notificaciones push

**Feature**: `specs/011-notificaciones-push/spec.md`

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

### Configurar VAPID
1. Generar claves y añadirlas a `backend/.env`.
2. Configurar la clave pública en `frontend-ionic/.env`.

**Resultado esperado**: la app puede suscribirse sin exponer la clave privada.

### Suscripción
1. Abrir Perfil → Notificaciones.
2. Leer la explicación y conceder permiso.

**Resultado esperado**: la suscripción queda activa.

### Eventos
1. Con dos usuarios, guardar un favorito, enviar un mensaje y valorar.
2. Comprobar las notificaciones en el destinatario.

**Resultado esperado**: llegan los tres avisos y el actor no recibe el suyo.

### Logout
1. Cerrar sesión.

**Resultado esperado**: la suscripción se elimina o desactiva.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
