# Historia 22 - App nativa con Capacitor y cámara

> **Prioridad:** Adicional de la Práctica 5 (hasta 1 punto)
> **Spec:** `012-capacitor`
> **Depende de:** Historias 06 y 07
> **Endpoints principales:** `POST /anuncios`, `PATCH /anuncios/:id` y la subida de imagen existente

#### Historia de usuario: Como usuario de la app nativa, quiero hacer una foto con la cámara del móvil al crear o editar un anuncio, para publicar una imagen real del artículo de forma cómoda.

#### Especificación (spec)

Se genera un proyecto Android o iOS con Capacitor y se ejecuta en un emulador o dispositivo. La app
nativa usa el mismo frontend Ionic y el mismo backend.

Se integra el plugin de **Cámara** de Capacitor en la creación y edición de anuncios. El usuario
puede tomar una foto o elegir una imagen de la galería. La imagen se usa como campo `imagen` de la
petición `multipart/form-data` existente. No se crean endpoints nuevos.

Antes de acceder a la cámara se explica el uso. Si el usuario deniega el permiso, se muestra un
mensaje comprensible y se ofrece la galería o el selector de archivo. Si el dispositivo no tiene
cámara o la app se ejecuta en el navegador, se usa el selector de archivo como fallback.

La funcionalidad debe probarse en un emulador o dispositivo. Se documenta cómo regenerar el
proyecto nativo y se excluyen del `.zip` los proyectos nativos generados que puedan reconstruirse.
Se graba un vídeo del uso de la cámara y se documenta el comportamiento al denegar el permiso.

Si la PWA o Capacitor usan orígenes distintos, se añaden a `FRONTEND_ORIGIN` del backend.

#### Criterios de aceptación

- Existe un proyecto Android o iOS generado con Capacitor.
- La app se ejecuta en un emulador o dispositivo.
- La creación de anuncio ofrece usar la cámara.
- La edición de anuncio ofrece usar la cámara.
- La imagen obtenida se envía como `multipart/form-data` en el campo `imagen`.
- Se explica el uso de la cámara antes de solicitarla.
- Si se deniega el permiso, se muestra un mensaje comprensible.
- Si se deniega el permiso, se ofrece la galería o el selector de archivo.
- En navegador se usa el selector de archivo como fallback.
- La funcionalidad se prueba en emulador o dispositivo.
- Se graba un vídeo del uso de la cámara.
- Se documenta cómo regenerar el proyecto nativo.
- Los proyectos nativos generados no se incluyen en el `.zip` si son reconstruibles.
- Los orígenes necesarios se añaden a `FRONTEND_ORIGIN`.
- El resto de la app sigue funcionando en navegador.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Crear | `POST /clasify_api/anuncios` existente |
| Editar | `PATCH /clasify_api/anuncios/:id` existente |
| Imagen | `multipart/form-data`, campo `imagen`, JPEG/PNG/WebP, máximo 5 MB |
| CORS | Añadir orígenes de Capacitor si es necesario |
| Endpoints nuevos | Ninguno |

#### Estados de interfaz

- App en navegador.
- App nativa.
- Cámara disponible.
- Permiso de cámara no solicitado.
- Permiso concedido.
- Permiso denegado.
- Cámara no disponible.
- Imagen seleccionada.
- Subida en curso.
- Error al subir la imagen.

#### Fuera de alcance

- Publicación en App Store o Google Play.
- Plugins distintos de la cámara.
- Geolocalización o ubicación del anuncio.
- Notificaciones push nativas; se usa Web Push.
- Almacenamiento nativo de la sesión si no se decide en el plan.
- Proyectos nativos versionados en el repositorio.
