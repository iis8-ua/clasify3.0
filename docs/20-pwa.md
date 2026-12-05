# Historia 20 - PWA instalable y desplegada

> **Prioridad:** Adicional de la Práctica 5 (hasta 1 punto)
> **Spec:** `010-pwa`
> **Depende de:** Historias 01 y 02
> **Endpoints principales:** Ninguno nuevo

#### Historia de usuario: Como usuario, quiero instalar la aplicación en mi móvil y recibir un mensaje comprensible cuando no tenga conexión, para usarla como una app y no como una página web.

#### Especificación (spec)

La aplicación se configura como PWA instalable. Debe incluir un manifest con nombre, nombre corto,
iconos, color de tema, color de fondo, `display: standalone`, `start_url` y orientación si se decide
en el plan. Debe incluir iconos de al menos 192 y 512 píxeles, con variante maskable si se decide.

Se registra un service worker que precarga el shell de la aplicación y los recursos estáticos
necesarios. El service worker **no debe cachear respuestas privadas** ni tokens. Si no hay conexión,
la app muestra un mensaje comprensible en lugar del error del navegador. La estrategia de caché y la
pantalla offline se documentan en el plan y en la spec.

La PWA se despliega con HTTPS en un hosting como Firebase Hosting, Netlify o Vercel. Debe poder
instalarse desde el móvil y abrirse en modo standalone. Se comprueba en un dispositivo real o
emulado, no solo en el navegador de escritorio.

La app debe indicar cuándo hay una actualización disponible y permitir recargar. En iOS se añaden
las etiquetas y recursos necesarios para la instalación. La interfaz respeta las áreas seguras.

#### Criterios de aceptación

- La app incluye un manifest válido.
- El manifest tiene nombre, nombre corto, iconos, colores, `display: standalone` y `start_url`.
- Existen iconos de al menos 192 y 512 píxeles.
- El service worker se registra correctamente.
- El shell de la aplicación se precarga.
- El service worker no cachea respuestas privadas ni tokens.
- Sin conexión se muestra un mensaje comprensible.
- La app se puede instalar en un móvil o emulador.
- La app se abre en modo standalone.
- La PWA está desplegada con HTTPS.
- La documentación incluye la URL de despliegue.
- Se indica cuándo hay una actualización y se permite recargar.
- La comprobación se realiza en dispositivo o emulador, no solo en escritorio.
- La interfaz respeta las áreas seguras.
- Se documentan las limitaciones del modo offline.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Endpoints | Ninguno nuevo |
| Autenticación | La existente |
| Caché | Solo recursos estáticos y shell; nunca respuestas privadas |
| Despliegue | HTTPS en un hosting estático o plataforma equivalente |

#### Estados de interfaz

- PWA no instalada.
- Instalación disponible.
- PWA instalada.
- En línea.
- Sin conexión.
- Actualización disponible.
- Error al registrar el service worker.
- Error al cargar un recurso offline.

#### Fuera de alcance

- Sincronización en segundo plano.
- Escrituras offline.
- Funcionamiento offline completo de todos los datos.
- Notificaciones push; se documentan en la historia 21.
- Publicación en App Store o Google Play.
