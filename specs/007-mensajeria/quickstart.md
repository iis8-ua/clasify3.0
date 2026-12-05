# Quickstart: Mensajería

**Feature**: `specs/007-mensajeria/spec.md`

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

### Contactar
1. Abrir un anuncio ajeno.
2. Pulsar contactar y enviar un mensaje.

**Resultado esperado**: se abre la conversación y el mensaje aparece en el hilo.

### Bandeja
1. Abrir la tab Mensajes.

**Resultado esperado**: se muestran conversaciones, último mensaje y no leídos.

### Responder
1. Abrir una conversación.
2. Enviar una respuesta.

**Resultado esperado**: el hilo y la bandeja se actualizan.

### Validación
1. Intentar enviar un mensaje vacío o de más de 1000 caracteres.

**Resultado esperado**: se muestra el error y no se envía.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
