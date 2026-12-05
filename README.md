# Clasify

Aplicación de anuncios clasificados para comprar y vender artículos. Este repositorio contiene el
backend de la Práctica 1 y la aplicación móvil de la Práctica 5, construida con Ionic Vue, Pinia y
Capacitor sobre el backend REST existente.

- **Backend**: Node.js, Express 5, MySQL, `mysql2`, JWT, bcrypt, multer y CORS.
- **Frontend móvil**: Ionic 9 + Vue 3 + Vite 8 + Pinia 4 + Ionic Router + Capacitor 9.
- **PWA desplegada**: https://frontend-ionic-chi.vercel.app
- **App nativa**: proyecto Android generado con Capacitor; se ejecuta en emulador o dispositivo.

> **Para el corrector:** la guía paso a paso para ejecutar la práctica desde el zip, sin túnel o
> con túnel, está en [`docs/guia-corrector.md`](docs/guia-corrector.md).

## Estructura

```text
.
├── backend/                 # API REST de la Práctica 1
│   ├── src/
│   ├── tests/               # Jest + Supertest
│   └── uploads/             # Imágenes subidas (no se versionan)
├── frontend-ionic/          # App móvil de la Práctica 5
│   ├── src/
│   │   ├── components/
│   │   ├── composables/
│   │   ├── pages/
│   │   ├── router/
│   │   ├── services/
│   │   ├── shared/api/      # Copia autocontenida de la capa HTTP
│   │   ├── stores/
│   │   ├── theme/
│   │   └── sw.js
│   ├── public/icons/        # Iconos de la PWA
│   ├── tests/
│   ├── capacitor.config.ts
│   └── vercel.json
├── frontend-vue/            # Frontend de la Práctica 4, conservado como referencia
├── frontend-react/          # Frontend alternativo de la Práctica 4
├── shared/api/              # Servicios HTTP compartidos de la Práctica 4
├── docs/                    # Historias, contexto y validación
├── specs/                   # Especificaciones, planes y tareas SDD
├── Diseno.md                # Diseño del backend
└── README.md
```

## Requisitos

- Node.js `>=20.6.0` para el backend.
- Node.js `^20.19.0 || >=22.12.0` para el frontend Ionic.
- npm.
- MySQL 8.
- Para Android: Android Studio, SDK de Android y un emulador o dispositivo.

## Backend

```bash
cd backend
cp .env.example .env
npm install
```

Ajusta `backend/.env` con tus credenciales de MySQL y un `JWT_SECRET` seguro:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Prepara la base de datos y los datos de ejemplo:

```bash
npm run db:create-databases
npm run db:schema
npm run db:seed
```

Arranca el servidor:

```bash
npm start
# o, para desarrollo:
npm run dev
```

La API queda en `http://localhost:3000/clasify_api`. Comprobación rápida:

```bash
curl http://localhost:3000/clasify_api/salud
# {"datos":{"estado":"ok"}}
```

## Frontend Ionic

```bash
cd frontend-ionic
cp .env.example .env
npm install
npm run dev
```

Variables principales:

```env
VITE_API_URL=http://localhost:3000/clasify_api
VITE_API_URL_NATIVE=http://localhost:3000/clasify_api
VITE_VAPID_PUBLIC_KEY=...
```

- `VITE_API_URL` se usa en navegador y PWA.
- `VITE_API_URL_NATIVE` se usa en la app nativa. Para el emulador Android se puede usar
  `http://10.0.2.2:3000/clasify_api` o `http://localhost:3000/clasify_api` con `adb reverse`.
- La clave pública VAPID se genera con `npx web-push generate-vapid-keys`.

Pruebas y build:

```bash
npm run test:unit
npm run build
npm run preview
```

La PWA de producción está en https://frontend-ionic-chi.vercel.app. Para que el login funcione desde
Internet, el backend debe estar accesible por HTTPS y su origen debe añadirse a `FRONTEND_ORIGIN`.
En Vercel deben configurarse `VITE_API_URL` con la URL pública del backend y
`VITE_VAPID_PUBLIC_KEY` con la clave pública VAPID en Project Settings → Environment Variables.

Para pruebas rápidas sin desplegar el backend se puede usar un túnel temporal de Cloudflare. La guía
completa está en [`docs/despliegue-temporal.md`](docs/despliegue-temporal.md). La URL del túnel cambia
al reiniciar y depende de que el equipo local, MySQL, el backend y `cloudflared` estén encendidos; no
sustituye a un backend público permanente.

## App Android

```bash
cd frontend-ionic
npm run build
npx cap sync android
npx cap open android
```

Para ejecutarla directamente en un emulador:

```bash
adb reverse tcp:3000 tcp:3000
npx cap run android --target emulator-5554
```

El proyecto `android/` se regenera con `npx cap add android` y no se versiona. La cámara se integra
en la creación y edición de anuncios, con selector de archivo como alternativa en navegador.

## Usuarios y datos de prueba

El seed crea dos usuarios con la contraseña **`Clasify123!`**:

| Email | Nombre |
|---|---|
| `ana@example.com` | Ana Ruiz |
| `carlos@example.com` | Carlos Díaz |

También crea 8 categorías y 24 anuncios. Con el límite por defecto de 20, el listado tiene dos
páginas. Dos anuncios están vendidos.

## Funcionalidades implementadas

- Registro, login, recuperación de sesión, logout y manejo de `401`.
- Listado, detalle, búsqueda, filtros, ordenación, paginación móvil y pull-to-refresh.
- Creación, edición, cancelación, eliminación y cambio de estado de anuncios.
- Subida de imagen y cámara en la app nativa.
- Favoritos con tab propia, alta/baja y confirmación.
- Perfil propio, edición, cambio de contraseña y “Mis anuncios”.
- Mensajería: bandeja, hilo y envío de mensajes. El contacto se inicia desde el detalle del anuncio.
- Perfil público, anuncios y valoraciones.
- Tema claro/oscuro.
- PWA instalable, service worker, aviso de actualización y mensaje sin conexión.
- Notificaciones push para nuevo favorito, nuevo mensaje y nueva valoración.
- App Android con Capacitor y cámara.

## Pruebas realizadas

| Comprobación | Resultado |
|---|---|
| Backend `npm test` | 7 suites, 311 pruebas correctas |
| Frontend `npm run test:unit` | 3 archivos, 7 pruebas correctas |
| Frontend `npm run test:e2e` | 2 pruebas correctas en Chrome móvil |
| Frontend `npm run build` | Correcto; PWA con 15 recursos precacheados |
| Android `npx cap run android` | Build e instalación correctos en emulador |
| Registro y recarga de sesión | Registro correcto, sin formulario superpuesto; la recarga mantiene la sesión |
| Refresco y paginación | Refresco de perfil y anuncios correcto; valoraciones paginadas 20 + 3 |
| Recorrido completo en emulador | Login, creación, localización, detalle, edición, eliminación y logout correctos; el login aparece sin recargar |
| Cámara en emulador | Permiso denegado con aviso y fallback; captura y subida de foto correctas |
| PWA desplegada con túnel | Login, listado y PWA operativos contra el backend temporal; peticiones al túnel y no a `localhost` |
| PWA instalada | Instalada en Chrome de escritorio y en Chrome del emulador Android |
| PWA offline | Aviso de sin conexión y recarga offline en escritorio y en el emulador Android |
| Push real | Suscripción desde Chrome de escritorio y desde la PWA del emulador Android; notificación “Nuevo favorito” recibida y baja al cerrar sesión |
| Vercel | Despliegue correcto en https://frontend-ionic-chi.vercel.app |

El registro detallado está en [`docs/validacion.md`](docs/validacion.md). Incluye capturas, los
vídeos `docs/evidencias/recorrido.mp4`, `docs/evidencias/camara.mp4`,
`docs/evidencias/pwa-android.mp4` y `docs/evidencias/push-android.mp4`, y las capturas de la PWA en
`docs/evidencias/pwa-*.png`.

## Funcionalidades adicionales de la Práctica 5

- [x] Recurso secundario con tabs: Favoritos.
- [x] PWA instalable y desplegada.
- [x] Notificaciones push con VAPID y backend.
- [x] App nativa con Capacitor y cámara.

## Limitaciones conocidas

- El logout es del lado del cliente: el JWT es stateless y no hay lista negra de tokens.
- No se puede quitar solo la imagen de un anuncio: se puede sustituir, pero no dejar vacía.
- La mensajería es de texto y sin tiempo real; no incluye adjuntos ni notificaciones por email.
- La PWA desplegada usa el backend local a través de un túnel temporal de Cloudflare. La URL cambia
  al reiniciar el túnel y requiere que el equipo local esté encendido; para una entrega permanente
  hay que desplegar el backend en una VM o servicio público. El procedimiento está en
  [`docs/despliegue-temporal.md`](docs/despliegue-temporal.md).
- La entrega se limita a Android; no se incluye proyecto iOS.
- La PWA se ha instalado y probado offline en Chrome de escritorio y en Chrome del emulador Android;
  no se ha probado en un dispositivo físico.
- El push se ha validado en Chrome de escritorio y en la PWA del emulador Android; no se ha probado
  en un dispositivo físico.
- La cámara se ha validado en el emulador; no se ha probado en un dispositivo físico.
- El frontend de la Práctica 4 y el frontend React se conservan como referencia, pero no forman
  parte de la app móvil de la Práctica 5.

## Documentación SDD

- Constitución: [`.specify/memory/constitution.md`](.specify/memory/constitution.md)
- Contexto: [`docs/00-contexto-specs.md`](docs/00-contexto-specs.md)
- Historias: [`docs/`](docs/)
- Mapa de specs: [`specs/README.md`](specs/README.md)
- Especificaciones, planes y tareas: [`specs/`](specs/)

## Preparación de la entrega

Incluir el código fuente, `README.md`, `docs/`, `specs/`, `.specify/` y `.git/`. Excluir
`node_modules/`, `dist/`, `coverage/`, `.env` reales y los proyectos nativos generados que puedan
reconstruirse.
