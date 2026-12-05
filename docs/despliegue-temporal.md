# Despliegue temporal con Cloudflare Quick Tunnel

Esta guía describe cómo exponer el backend local de Clasify mediante un túnel temporal de
Cloudflare y cómo apuntar la PWA desplegada en Vercel a esa URL.

Es una solución válida para pruebas, demos y corrección de la práctica, pero **no es un backend
permanente**:

- La URL cambia cada vez que se reinicia el túnel.
- El equipo donde se ejecuta el backend debe permanecer encendido.
- MySQL, el backend y `cloudflared` deben seguir en ejecución.
- Cloudflare no garantiza disponibilidad para los túneles rápidos sin cuenta.
- Las imágenes subidas se guardan en el disco local del backend.

Para una entrega permanente hay que desplegar el backend en una máquina o servicio que permanezca
encendido. Al final de la guía se indican alternativas.

## Ejemplo de URL

En la sesión de validación del 2026-12-05 se obtuvo esta URL:

```text
https://melissa-mixer-rough-roy.trycloudflare.com
```

Se usa solo como ejemplo. En una ejecución nueva, Cloudflare generará otra URL. Antes de reutilizarla,
comprobar que sigue activa con `curl`; si no responde, hay que arrancar un túnel nuevo.

## Requisitos

- Backend arrancado en `http://localhost:3000/clasify_api`.
- `cloudflared` instalado.
- Proyecto de Vercel enlazado o acceso al panel del proyecto.
- Claves VAPID configuradas en el backend y la clave pública en el frontend.

Si falta `cloudflared`, se puede instalar el paquete oficial en Ubuntu:

```bash
curl -L -o /tmp/cloudflared.deb \
  https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i /tmp/cloudflared.deb
cloudflared --version
```

## 1. Arrancar el backend

En una terminal:

```bash
cd /home/israelizqdo/Escritorio/4Carrera/ADI/P5/backend
npm start
```

Comprobar que responde en local:

```bash
curl http://localhost:3000/clasify_api/salud
```

Respuesta esperada:

```json
{"datos":{"estado":"ok"}}
```

## 2. Arrancar el túnel

En otra terminal, sin cerrar la del backend:

```bash
cloudflared tunnel --url http://localhost:3000
```

Cloudflare mostrará una URL parecida a:

```text
https://melissa-mixer-rough-roy.trycloudflare.com
```

La terminal del túnel debe permanecer abierta. Si se pulsa `Ctrl+C`, la URL deja de funcionar. Los
avisos de Cloudflare sobre ICMP o el tamaño del buffer son normales y no impiden el túnel.

## 3. Comprobar el backend a través del túnel

Sustituye la URL de ejemplo por la que haya generado Cloudflare:

```bash
curl https://melissa-mixer-rough-roy.trycloudflare.com/clasify_api/salud
```

Debe devolver el mismo JSON de salud. Si devuelve un error 502 o similar, comprobar que el backend
sigue escuchando en el puerto 3000.

## 4. Configurar las variables de Vercel

La PWA se compila con las variables de entorno de Vercel. Hay que indicar la URL pública del túnel
y la clave pública VAPID:

```env
VITE_API_URL=https://melissa-mixer-rough-roy.trycloudflare.com/clasify_api
VITE_VAPID_PUBLIC_KEY=la_clave_publica_vapid
```

Se puede hacer desde el panel de Vercel:

1. Entrar en el proyecto `frontend-ionic`.
2. Abrir **Settings → Environment Variables**.
3. Crear o actualizar `VITE_API_URL` para el entorno **Production**.
4. Crear o actualizar `VITE_VAPID_PUBLIC_KEY` para **Production**.
5. Guardar y hacer **Redeploy**.

También se puede hacer con la CLI:

```bash
cd /home/israelizqdo/Escritorio/4Carrera/ADI/P5/frontend-ionic

npx vercel env add VITE_API_URL production
# Pegar: https://melissa-mixer-rough-roy.trycloudflare.com/clasify_api

npx vercel env add VITE_VAPID_PUBLIC_KEY production
# Pegar la clave pública VAPID

npx vercel --prod --yes
```

Si las variables ya existían, hay que eliminarlas antes de volver a crearlas:

```bash
npx vercel env rm VITE_API_URL production
npx vercel env rm VITE_VAPID_PUBLIC_KEY production
```

## 5. Revisar CORS en el backend

El backend debe permitir el origen de Vercel. En `backend/.env`:

```env
FRONTEND_ORIGIN=https://frontend-ionic-chi.vercel.app
```

Si se añade o modifica este valor, reiniciar el backend. La plantilla
`backend/.env.example` ya incluye el origen de producción de Vercel.

## 6. Probar la PWA desplegada

Abrir:

```text
https://frontend-ionic-chi.vercel.app
```

Comprobar:

1. Login con `ana@example.com` / `Clasify123!`.
2. Listado de anuncios.
3. Creación de un anuncio.
4. Subida de imagen.
5. Instalación de la PWA.
6. Modo offline.
7. Perfil → Notificaciones → Activar notificaciones.
8. Recepción de un push provocado desde otra cuenta.

## 7. Renovar la URL del túnel

La URL de un Quick Tunnel no es estable. Si se reinicia `cloudflared`:

1. Se obtiene una URL nueva.
2. Hay que actualizar `VITE_API_URL` en Vercel.
3. Hay que volver a desplegar con `npx vercel --prod --yes` o con **Redeploy**.
4. La URL anterior dejará de funcionar para la PWA desplegada.

## 8. Detener el túnel

En la terminal de `cloudflared`, pulsar `Ctrl+C`.

Después se puede detener el backend con `Ctrl+C` en su terminal. La PWA desplegada seguirá cargando,
pero las peticiones a la API fallarán hasta que se vuelva a levantar el túnel y se actualice Vercel.

## 9. Limitaciones para la entrega

Este despliegue es aceptable para una demostración o para la corrección mientras el equipo esté
encendido, pero no debe presentarse como una solución permanente. Para la entrega final hay dos
caminos:

- Mantener el túnel activo durante la corrección y documentar que es temporal.
- Desplegar el backend en una VM o servicio permanente, por ejemplo Oracle Cloud Always Free,
  un VPS con crédito de estudiante o un servicio de pago.

Si se elige la segunda opción, basta con sustituir `VITE_API_URL` por la URL permanente y volver a
desplegar la PWA.

## 10. Resultado de la validación

La prueba se realizó el 2026-12-05 con el túnel
`https://melissa-mixer-rough-roy.trycloudflare.com` y la PWA
`https://frontend-ionic-chi.vercel.app`.

| Comprobación | Resultado |
|---|---|
| Variables de Vercel | `VITE_API_URL` y `VITE_VAPID_PUBLIC_KEY` configuradas para Production |
| Bundle desplegado | Apunta al túnel y ya no usa `localhost` para la API del navegador |
| Login desde Vercel | Correcto con `ana@example.com` |
| Peticiones a la API | Login, categorías y anuncios contra el túnel |
| Service worker | Registrado, activo y controlando la página tras la recarga |
| Instalación PWA | Instalada en Chrome de escritorio y en Chrome del emulador Android |
| Modo offline | Aviso de sin conexión y recarga offline en escritorio y en el emulador Android |
| Push | Suscripción desde Chrome de escritorio y desde la PWA del emulador Android, notificación “Nuevo favorito” recibida y suscripción eliminada al cerrar sesión |

Evidencias:

- `docs/evidencias/pwa-vercel-login.png`
- `docs/evidencias/pwa-vercel-listado.png`
- `docs/evidencias/pwa-offline.png`
- `docs/evidencias/pwa-push-activadas.png`
- `docs/evidencias/pwa-instalada.png`
- `docs/evidencias/pwa-android-instalada.png`
- `docs/evidencias/pwa-android-offline.png`
- `docs/evidencias/pwa-android-offline-reload.png`
- `docs/evidencias/pwa-android.mp4`
- `docs/evidencias/push-android.png`
- `docs/evidencias/push-android.mp4`
