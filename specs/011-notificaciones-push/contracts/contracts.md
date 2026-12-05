# Contracts: Notificaciones push

**Feature**: `specs/011-notificaciones-push/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- Eventos existentes: `POST /anuncios/:id/favorito`, `POST /conversaciones/:id/mensajes`, `PUT /usuarios/:id/valoracion`.
- Nuevos endpoints propuestos: `POST /clasify_api/usuarios/me/push-suscripciones` y `DELETE /clasify_api/usuarios/me/push-suscripciones`.
- La spec y el plan deben confirmar los nombres definitivos antes de implementar.
- Se añade `web-push` al backend y variables `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY` y `VAPID_SUBJECT`.

## UI

- Configuración de notificaciones en Perfil → Notificaciones.
- Explicación antes de pedir permiso; nunca al abrir la app sin contexto.
- Estados: no soportado, no solicitado, concedido, denegado, suscrito y error.
- Al cerrar sesión se elimina o desactiva la suscripción.
- En iOS se requiere la app instalada en la pantalla de inicio.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
