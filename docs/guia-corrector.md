# Guía para el corrector

Esta guía explica cómo ejecutar y probar Clasify a partir del zip de entrega.

El zip **no incluye**:

- `node_modules`
- `dist`
- `backend/.env`
- `frontend-ionic/.env`
- los proyectos nativos `android/` e `ios/`

Sí incluye los ficheros `.env.example`, el código fuente, la documentación y `.git`.

Hay dos formas de corregir la práctica:

1. Ejecutarla en local, sin túnel ni Vercel.
2. Usar el despliegue de Vercel con un túnel temporal hacia el backend local.

La opción local es la más sencilla y no depende de que el autor mantenga nada encendido.

## Usuarios de prueba

El seed crea dos usuarios:

| Email | Contraseña |
|---|---|
| `ana@example.com` | `Clasify123!` |
| `carlos@example.com` | `Clasify123!` |

## Opción A: ejecución local, sin túnel

### Requisitos

- Node.js `>=20.6.0` para el backend.
- Node.js `^20.19.0 || >=22.12.0` para el frontend.
- npm.
- MySQL 8.

### 1. Preparar el backend

```bash
cd backend
cp .env.example .env
npm install
```

Editar `backend/.env` con los datos de MySQL y un secreto JWT:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=clasify_app
DB_PASSWORD=una_contrasena
DB_NAME=clasify
JWT_SECRET=un_secreto_largo
```

Para generar el secreto:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Para probar push, generar claves VAPID:

```bash
npx web-push generate-vapid-keys
```

Y rellenar:

```env
VAPID_PUBLIC_KEY=...
VAPID_PRIVATE_KEY=...
VAPID_SUBJECT=mailto:clasify@example.com
```

### 2. Crear la base de datos y cargar datos

Si el usuario de MySQL tiene permisos de creación:

```bash
npm run db:create-databases
npm run db:schema
npm run db:seed
```

Si no tiene permisos de creación, crear antes la base de datos `clasify`:

```sql
CREATE DATABASE clasify CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'clasify_app'@'localhost' IDENTIFIED BY 'una_contrasena';
GRANT ALL PRIVILEGES ON clasify.* TO 'clasify_app'@'localhost';
FLUSH PRIVILEGES;
```

Y ejecutar solo:

```bash
npm run db:schema
npm run db:seed
```

Arrancar el backend:

```bash
npm start
```

Comprobar:

```bash
curl http://localhost:3000/clasify_api/salud
```

Debe responder:

```json
{"datos":{"estado":"ok"}}
```

### 3. Preparar el frontend

En otra terminal:

```bash
cd frontend-ionic
cp .env.example .env
npm install
```

Editar `frontend-ionic/.env`:

```env
VITE_API_URL=http://localhost:3000/clasify_api
VITE_API_URL_NATIVE=http://localhost:3000/clasify_api
VITE_VAPID_PUBLIC_KEY=la_misma_clave_publica_del_backend
```

Arrancar:

```bash
npm run dev
```

Abrir:

```text
http://localhost:5173
```

Y entrar con `ana@example.com` / `Clasify123!`.

### 4. Ejecutar las pruebas

Backend:

```bash
cd backend
npm test
```

Las pruebas usan la base de datos `clasify_test`. Se puede crear con
`npm run db:create-databases` o creándola manualmente con el mismo usuario de MySQL.

Frontend:

```bash
cd frontend-ionic
npx playwright install chromium
npm test
```

También se puede ejecutar por separado:

```bash
npm run test:unit
npm run test:e2e
npm run build
```

### 5. Probar la PWA en local

```bash
cd frontend-ionic
npm run build
npm run preview
```

Abrir:

```text
http://localhost:4173
```

En Chrome se puede instalar como aplicación. Para probar el modo offline, desactivar la red en DevTools o desconectar el equipo.

Para probar push en local, el backend debe estar arrancado, las claves VAPID configuradas y el permiso de notificaciones concedido desde **Perfil → Notificaciones**.

## Opción B: PWA desplegada con túnel

Usar esta opción solo si se quiere probar la PWA de Vercel con el backend del autor o con un backend local expuesto.

### 1. Arrancar backend y túnel

Terminal 1:

```bash
cd backend
npm start
```

Terminal 2:

```bash
cloudflared tunnel --url http://localhost:3000
```

Si no está instalado, la guía completa está en:

```text
docs/despliegue-temporal.md
```

Cloudflare dará una URL parecida a:

```text
https://algo.trycloudflare.com
```

Comprobar:

```bash
curl https://algo.trycloudflare.com/clasify_api/salud
```

### 2. Configurar el frontend desplegado

Si se tiene acceso al proyecto de Vercel:

```bash
cd frontend-ionic
npx vercel env add VITE_API_URL production
# Pegar: https://algo.trycloudflare.com/clasify_api

npx vercel env add VITE_VAPID_PUBLIC_KEY production
# Pegar la clave pública VAPID

npx vercel --prod --yes
```

También se puede hacer desde el panel de Vercel, en **Settings → Environment Variables**, y después hacer **Redeploy**.

Si no se tiene acceso al Vercel original, se puede:

- ejecutar el frontend en local con `npm run build && npm run preview`, apuntando `VITE_API_URL` al túnel, o
- desplegar el frontend en una cuenta propia de Vercel.

### 3. Revisar CORS

El backend debe permitir el origen desde el que se abre el frontend. En `backend/.env`:

```env
FRONTEND_ORIGIN=http://localhost:5173,http://localhost:4173,https://TU-FRONTEND.vercel.app
```

Si se cambia este valor, reiniciar el backend.

### 4. Limitaciones del túnel

- La URL cambia cada vez que se reinicia `cloudflared`.
- Si cambia la URL, hay que actualizar `VITE_API_URL` y volver a desplegar.
- El túnel deja de funcionar si se apagan MySQL, el backend o `cloudflared`.
- Para una corrección local no hace falta túnel.

## Opción C: app Android

El proyecto `android/` no se incluye porque es regenerable.

```bash
cd frontend-ionic
npm install
npm run build
npx cap add android
npx cap sync android
```

Arrancar un emulador Android y ejecutar:

```bash
adb reverse tcp:3000 tcp:3000
npx cap run android --target emulator-5554
```

La app nativa usa:

```env
VITE_API_URL_NATIVE=http://localhost:3000/clasify_api
```

Con `adb reverse`, el emulador accede al backend local como `localhost`.

En Android se puede probar:

- Login y navegación.
- Cámara al crear o editar un anuncio.
- Permiso de cámara denegado y selector de archivo como alternativa.
- PWA instalada y offline desde Chrome.
- Push con la PWA instalada y las notificaciones activadas.

## Comprobaciones recomendadas

1. Login con Ana.
2. Listado y detalle de un anuncio.
3. Crear un anuncio.
4. Localizarlo en el listado.
5. Editarlo.
6. Eliminarlo con confirmación.
7. Cambiar de tabs y comprobar Favoritos.
8. Abrir Perfil → Notificaciones y activar push.
9. Desde Carlos, dar favorito o enviar mensaje a Ana.
10. Cerrar sesión y comprobar que vuelve al login sin recargar.
11. Instalar la PWA y abrirla sin conexión.
12. Generar Android y probar la cámara.

## Evidencias incluidas

- `docs/validacion.md`: resultados y comandos.
- `docs/evidencias/recorrido.mp4`: recorrido completo en emulador.
- `docs/evidencias/camara.mp4`: cámara y permisos.
- `docs/evidencias/pwa-android.mp4`: PWA instalada y offline.
- `docs/evidencias/push-android.mp4`: activación y recepción de push.
- Capturas de login, listado, detalle, PWA, push y cámara.

## Problemas frecuentes

### El login falla desde Vercel

Comprobar que:

- El túnel está encendido.
- `VITE_API_URL` apunta a la URL actual del túnel.
- Se ha hecho redeploy después de cambiar la variable.
- El origen de Vercel está en `FRONTEND_ORIGIN`.

### La PWA sigue usando la versión anterior

Cerrar las pestañas, borrar los datos del sitio o aceptar el aviso de actualización para que el service worker cargue el nuevo bundle.

### El push no llega

Comprobar que:

- El permiso de notificaciones está concedido.
- La suscripción aparece en `suscripciones_push`.
- Las claves VAPID del backend y `VITE_VAPID_PUBLIC_KEY` son la misma.
- El backend y el túnel siguen encendidos.

### Android no encuentra el backend

Ejecutar:

```bash
adb reverse tcp:3000 tcp:3000
```

y comprobar que el backend responde en el puerto 3000.
