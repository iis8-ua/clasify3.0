# Historia 17 - Mensajería

> **Prioridad:** Obligatoria por decisión del equipo; arrastre de la Práctica 4.
> **Spec:** `007-mensajeria`
> **Depende de:** Historias 02 y 05
> **Endpoints principales:** `GET /usuarios/me/conversaciones`, `GET /conversaciones/:id/mensajes`, `POST /conversaciones/:id/mensajes`, `POST /anuncios/:id/mensajes`, `GET /anuncios/:id/mensajes`

#### Historia de usuario: Como usuario autenticado, quiero contactar con el vendedor de un anuncio y conversar con él, para resolver dudas o acordar una compra desde el móvil.

#### Especificación (spec)

La aplicación privada incluye una pestaña **Mensajes** con la bandeja de conversaciones. La bandeja
se obtiene de `GET /usuarios/me/conversaciones` y muestra, como mínimo, el anuncio, la contraparte,
el último mensaje y el número de mensajes no leídos. Cada conversación abre una pantalla de hilo.

El hilo solicita `GET /conversaciones/:id/mensajes`, pagina los mensajes con el patrón móvil y
permite enviar mensajes de texto de hasta 1000 caracteres con `POST /conversaciones/:id/mensajes`.
Al enviar se actualiza el hilo sin recargar manualmente. La pantalla se abre encima de la pila de la
pestaña activa y el botón atrás vuelve a la bandeja.

Desde el detalle de un anuncio ajeno, la acción de contactar inicia o recupera la conversación
mediante `POST /anuncios/:id/mensajes`. Si ya existe una conversación, se abre la existente. El
usuario puede consultar la conversación del comprador con `GET /anuncios/:id/mensajes` cuando el
backend lo permita. Para los participantes, el detalle del anuncio puede mostrar los últimos
mensajes de la conversación.

La mensajería es de texto y sin tiempo real. La bandeja y el hilo tienen estados de carga, vacío y
error. Los enlaces a la contraparte abren su perfil público. Al cerrar sesión se limpian las
conversaciones y los mensajes del usuario anterior.

#### Criterios de aceptación

- La app muestra una pestaña Mensajes en la barra inferior.
- La pestaña Mensajes solo es accesible con sesión.
- La bandeja solicita `GET /clasify_api/usuarios/me/conversaciones`.
- La bandeja muestra anuncio, contraparte, último mensaje y no leídos.
- Cada conversación abre su hilo.
- El hilo solicita `GET /clasify_api/conversaciones/:id/mensajes`.
- El hilo permite enviar mensajes de texto de hasta 1000 caracteres.
- Enviar un mensaje actualiza el hilo sin recargar manualmente.
- La bandeja se actualiza después de enviar un mensaje.
- Contactar desde el detalle de un anuncio ajeno inicia o recupera la conversación.
- La conversación del comprador se consulta cuando el backend lo permita.
- El detalle muestra los últimos mensajes para los participantes cuando el backend lo devuelva.
- La bandeja y el hilo tienen estados de carga, vacío y error.
- Los listados usan paginación móvil.
- El botón atrás vuelve a la bandeja.
- Los enlaces a la contraparte abren su perfil público.
- Al cerrar sesión se limpian las conversaciones y los mensajes.
- Un `401` limpia la sesión y solicita login.
- Un `403` muestra un error de permisos.
- Un `404` muestra conversación o anuncio no encontrado.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Bandeja | `GET /clasify_api/usuarios/me/conversaciones` con JWT |
| Hilo | `GET /clasify_api/conversaciones/:id/mensajes` con JWT del participante |
| Enviar | `POST /clasify_api/conversaciones/:id/mensajes` con JWT del participante |
| Iniciar | `POST /clasify_api/anuncios/:id/mensajes` con JWT |
| Conversación del comprador | `GET /clasify_api/anuncios/:id/mensajes` con JWT |
| Mensaje | Texto de hasta 1000 caracteres |
| Respuesta | `{ "datos": ... }` con la conversación o el mensaje |
| Sin token | `401 { "error": { "codigo": "SIN_TOKEN", "mensaje": "..." } }` |
| Sin permisos | `403 { "error": { "codigo": "SIN_PERMISOS", "mensaje": "..." } }` |
| No encontrado | `404 { "error": { "codigo": "NO_ENCONTRADO", "mensaje": "..." } }` |

#### Estados de interfaz

- Bandeja con conversaciones.
- Bandeja vacía.
- Error al cargar la bandeja.
- Hilo con mensajes.
- Hilo vacío.
- Cargando mensajes anteriores.
- Error al cargar mensajes.
- Envío en curso.
- Mensaje enviado.
- Error de validación del mensaje.
- Error de permisos.
- Sesión caducada.

#### Fuera de alcance

- Mensajería en tiempo real.
- Adjuntos, imágenes o audio en mensajes.
- Conversaciones grupales.
- Notificaciones push; se documentan en la historia 21.
- Notificaciones por email.
- Búsqueda dentro de conversaciones.
