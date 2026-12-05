# Registro de validación de la Práctica 5

- **Fecha de validación**: 2026-12-05.
- **Alcance**: frontend Ionic, backend de la Práctica 1, PWA desplegada y app Android.
- **Entorno**: Ubuntu 24.04, Node.js `v26.8.2`, npm `11.19.1`, MySQL `8.0.46`, Java `21.0.13.1`.
- **Backend**: `http://localhost:3000/clasify_api`.
- **Frontend web/PWA**: `https://frontend-ionic-chi.vercel.app`.
- **Dispositivo**: emulador Android `Medium_Phone_API_37.0` (`emulator-5554`).
- **Usuarios de prueba**: `ana@example.com` y `carlos@example.com`, contraseña `Clasify123!`.

## 1. Comprobaciones automatizadas

| Comprobación | Comando | Resultado obtenido |
|---|---|---|
| Pruebas del backend | `cd backend && npm test` | 7 suites, 311 pruebas correctas, 0 fallos, 172,799 s |
| Pruebas del frontend | `cd frontend-ionic && npm run test:unit` | 3 archivos, 7 pruebas correctas, 0 fallos |
| Pruebas E2E del frontend | `cd frontend-ionic && npm run test:e2e` | 2 pruebas correctas en Chrome móvil |
| Build del frontend | `cd frontend-ionic && npm run build` | Build correcto; PWA con 15 entradas precacheadas |
| Build y despliegue Android | `npx cap run android --no-sync --target emulator-5554` | Gradle correcto y APK instalada en el emulador |
| Despliegue PWA | `npx vercel --prod --yes` | Despliegue correcto en Vercel |

## 2. Pruebas manuales

| Comprobación | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| Arranque de la app | Abrir la app en el emulador | Pantalla de login | Correcto |
| Login correcto | Introducir `ana@example.com` / `Clasify123!` | Acceso al listado | Correcto |
| Registro de cuenta | Crear una cuenta nueva | Acceso al listado sin el formulario superpuesto y sesión persistente al recargar | Correcto; la recarga mantiene la sesión |
| Listado | Abrir la tab Anuncios | Anuncios con título, precio, categoría, estado y fecha | Correcto, 20 anuncios en la primera página |
| Detalle | Pulsar un anuncio | Detalle del anuncio | Correcto |
| Contacto desde anuncio | Abrir un anuncio y pulsar Contactar | Conversación asociada al anuncio | Correcto; el perfil público solo permite valorar |
| Anuncios similares | Abrir un detalle | Sección “Anuncios similares” | Correcto |
| Valoraciones del perfil propio | Abrir la tab Perfil | Secciones de recibidas y escritas | Correcto; escritas vacías con los datos actuales |
| Refresco de “Mis anuncios” | Gesto de refresco en Perfil | Perfil y anuncios recargados | Correcto; el evento `ion-refresh` recargó perfil, anuncios y valoraciones |
| Paginación de valoraciones públicas | Perfil con más de 20 valoraciones | Cargar más valoraciones | Correcto; con 23 valoraciones, página 1 con 20 y página 2 con 3 |
| PWA remota | Abrir `/`, `/manifest.webmanifest`, `/sw.js` y el icono 192 | Respuesta `200` | Correcto |
| PWA desplegada con backend temporal | Login desde Vercel con el túnel de Cloudflare | Login y listado operativos | Correcto; las peticiones van al túnel y no a `localhost` |
| App Android | Instalar y abrir el APK | App nativa operativa | Correcto |
| Creación desde la UI | Rellenar y publicar un anuncio | Anuncio creado | Correcto; anuncio visible en listado y detalle |
| Edición desde la UI | Editar un anuncio propio | Cambio visible | Correcto; título actualizado en el detalle |
| Eliminación desde la UI | Eliminar con confirmación | Anuncio eliminado | Correcto; anuncio retirado tras confirmar |
| Cámara de Capacitor | Hacer una foto desde crear/editar | Imagen adjunta | Correcto; permiso denegado con aviso y fallback, y captura real subida con el anuncio |
| Cerrar sesión | Pulsar la acción de logout | Sesión eliminada | Correcto; regreso al login sin recargar |
| Push real | Activar notificaciones y provocar un evento | Aviso recibido | Correcto; suscripción creada desde la PWA del emulador Android, “Nuevo favorito” recibido y baja al cerrar sesión |
| Instalación PWA | Instalar la PWA en Chrome | App instalada | Correcto; instalada en Chrome de escritorio y en Chrome del emulador Android |
| Offline PWA | Abrir y recargar la PWA sin red | App servida por el service worker y aviso de sin conexión | Correcto; aviso y recarga offline en escritorio y en la PWA instalada del emulador Android |

## 3. Recorrido completo

| Paso | Datos utilizados | Resultado esperado | Resultado obtenido | Evidencia |
|---|---|---|---|---|
| Iniciar sesión | `ana@example.com` / `Clasify123!` | Sesión iniciada | Correcto | `docs/evidencias/login.png`, `recorrido.mp4` |
| Crear anuncio | Título, descripción, precio y categoría | Anuncio creado | Correcto | `recorrido.mp4` |
| Localizar en listado | Título o filtro | Anuncio localizado | Correcto para el listado general | `docs/evidencias/listado.png`, `recorrido.mp4` |
| Consultar detalle | Identificador del anuncio | Detalle correcto | Correcto | `docs/evidencias/detalle.png`, `recorrido.mp4` |
| Editar | Campo modificado | Cambio visible | Correcto | `recorrido.mp4` |
| Eliminar | Identificador y confirmación | Anuncio eliminado | Correcto | `recorrido.mp4` |
| Cerrar sesión | Acción de logout | Sesión eliminada | Correcto; regreso al login sin recargar | `recorrido.mp4` |

## 4. PWA

- URL de producción: `https://frontend-ionic-chi.vercel.app`.
- `manifest.webmanifest`, `sw.js` e iconos responden con `200`.
- El build genera service worker en modo `injectManifest` y precachea 15 recursos.
- La PWA se sirve con un service worker activo y controla la página tras la primera recarga.
- La PWA se instaló desde Chrome de escritorio y desde Chrome del emulador Android.
- En el emulador se abrió como aplicación independiente desde el icono de inicio.
- El modo offline se comprobó con Chrome de escritorio y con la PWA instalada en el emulador:
  aparece el aviso “Sin conexión” y la recarga offline se sirve desde el service worker.
- La PWA desplegada usa un backend temporal de Cloudflare Quick Tunnel; las peticiones de login,
  categorías y anuncios van al túnel y no a `localhost`.
- Vercel tiene configuradas `VITE_API_URL` y `VITE_VAPID_PUBLIC_KEY` para Production.
- Se ha documentado el proceso completo en
  [`docs/despliegue-temporal.md`](despliegue-temporal.md). La URL de ejemplo de la sesión es
  `https://melissa-mixer-rough-roy.trycloudflare.com`, pero cambia al reiniciar el túnel y no es
  una solución permanente.

## 5. Notificaciones push

- El backend incluye la tabla `suscripciones_push`, los endpoints
  `POST/DELETE /usuarios/me/push-suscripciones` y el envío desde favoritos, mensajes y valoraciones.
- Las claves VAPID están configuradas en `backend/.env` y la clave pública en
  `frontend-ionic/.env` y en Vercel.
- Las pruebas del backend cubren el alta, la baja y la validación de suscripciones.
- La suscripción se probó desde la PWA desplegada con Chrome y una clave VAPID real.
- También se probó desde la PWA instalada en Chrome del emulador Android, con suscripción FCM.
- Carlos añadió un anuncio de Ana a favoritos y la PWA recibió la notificación “Nuevo favorito”.
- La notificación se mostró en la bandeja del emulador Android.
- Al cerrar sesión, la suscripción se elimina de `suscripciones_push` y del navegador.

## 6. Capacitor

- Proyecto Android generado con Capacitor.
- La app se compila e instala en el emulador `Medium_Phone_API_37.0`.
- La cámara está integrada en crear/editar con fallback a selector de archivo.
- La denegación de permiso se comprobó en el emulador: la app muestra el aviso y mantiene el
  selector de archivo como alternativa.
- La captura real se comprobó concediendo el permiso y tomando una foto con la cámara del emulador;
  la imagen se previsualizó y se subió correctamente con el anuncio.
- Para automatizar la segunda prueba se concedió el permiso con
  `adb shell pm grant com.clasify.app android.permission.CAMERA`.
- Los proyectos `android/` e `ios/` no se versionan; se regeneran con `npx cap add`.

## 7. Evidencias

- `docs/evidencias/login.png`: pantalla de login en el emulador.
- `docs/evidencias/listado.png`: listado de anuncios tras el login.
- `docs/evidencias/detalle.png`: detalle de un anuncio.
- `docs/evidencias/recorrido.mp4`: recorrido completo con login, creación, localización, detalle,
  edición, eliminación y cierre de sesión.
- `docs/evidencias/camara.mp4`: prueba de cámara con denegación de permiso, aviso de fallback,
  concesión de permiso, captura, previsualización, publicación y eliminación del anuncio.
- `docs/evidencias/camara-permiso-denegado.png`: aviso mostrado al denegar el permiso de cámara.
- `docs/evidencias/camara-previsualizacion.png`: previsualización de la foto tomada.
- `docs/evidencias/pwa-vercel-login.png`: login de la PWA desplegada en Vercel.
- `docs/evidencias/pwa-vercel-listado.png`: listado de la PWA usando el backend temporal.
- `docs/evidencias/pwa-offline.png`: aviso de sin conexión en la PWA.
- `docs/evidencias/pwa-push-activadas.png`: notificaciones push activadas desde la PWA.
- `docs/evidencias/pwa-instalada.png`: confirmación de instalación de la PWA en Chrome de escritorio.
- `docs/evidencias/pwa-android-instalada.png`: PWA instalada y abierta en el emulador Android.
- `docs/evidencias/pwa-android-offline.png`: aviso de sin conexión en la PWA del emulador.
- `docs/evidencias/pwa-android-offline-reload.png`: PWA abierta de nuevo sin red desde el icono de inicio.
- `docs/evidencias/pwa-android.mp4`: instalación, apertura y prueba offline en el emulador Android.
- `docs/evidencias/push-android.png`: notificación “Nuevo favorito” en la bandeja de Android.
- `docs/evidencias/push-android.mp4`: activación de notificaciones y recepción del push en la PWA del emulador.

## 8. Limitaciones conocidas

- El logout es del lado del cliente porque el JWT es stateless y no hay lista negra de tokens.
- No se puede quitar solo la imagen de un anuncio: se puede sustituir, pero no dejar vacía.
- La mensajería es de texto y sin tiempo real; no incluye adjuntos ni notificaciones por email.
- La PWA desplegada usa el backend local a través de un túnel temporal de Cloudflare. La URL cambia
  al reiniciar el túnel y requiere que el equipo local esté encendido; para un entorno público
  permanente hay que desplegar el backend. El procedimiento está en
  [`docs/despliegue-temporal.md`](despliegue-temporal.md).
- En iOS, las notificaciones push requieren la PWA instalada en la pantalla de inicio.
- La PWA se ha instalado y probado offline en Chrome de escritorio y en Chrome del emulador Android;
  no se ha probado en un dispositivo físico.
- El push se ha validado en Chrome de escritorio y en la PWA del emulador Android; no se ha probado
  en un dispositivo físico.
- La cámara se ha validado en el emulador; no se ha probado en un dispositivo físico.
