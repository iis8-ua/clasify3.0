# Historia 21 - Notificaciones push

> **Prioridad:** Adicional de la Práctica 5 (hasta 1 punto)
> **Spec:** `011-notificaciones-push`
> **Depende de:** Historias 12, 17, 19 y 20
> **Endpoints principales:** Los existentes de favoritos, mensajes y valoraciones; endpoints nuevos de suscripción a definir en la spec

#### Historia de usuario: Como usuario autenticado, quiero recibir notificaciones cuando alguien guarda mi anuncio, me envía un mensaje o me valora, para enterarme aunque no tenga la app abierta.

#### Especificación (spec)

La aplicación solicita permiso para notificaciones push desde una sección **Notificaciones** dentro
del perfil, con una explicación previa de para qué se usan. No se solicita el permiso nada más abrir
la app sin contexto. Si el usuario deniega, se muestra un mensaje comprensible y no se insiste de
forma repetitiva; se ofrece revisar la configuración del sistema.

Las notificaciones se envían para tres eventos del dominio:

- **Nuevo favorito:** un usuario guarda un anuncio del destinatario. Se notifica al autor del
  anuncio.
- **Nuevo mensaje:** un usuario envía un mensaje al destinatario. Se notifica al destinatario.
- **Nueva valoración:** un usuario valora al destinatario. Se notifica al usuario valorado.

Nunca se notifica al propio actor de la acción. La spec debe definir el texto, el momento y los
datos de cada notificación.

La suscripción se crea con Web Push y claves VAPID, o con un servicio externo aprobado. Se guarda
en el backend asociada al usuario. Al cerrar sesión se elimina o desactiva la suscripción y se limpia
el estado local. Si el usuario vuelve a iniciar sesión y concede permiso, puede volver a suscribirse.

El backend necesita cambios: una tabla de suscripciones, endpoints de alta y baja, claves VAPID en
variables de entorno y envío de notificaciones desde los servicios de favoritos, mensajes y
valoraciones. Los endpoints definitivos se fijan en la spec y el plan; como propuesta:

| Recurso | Endpoint propuesto | Autenticación |
|---|---|---|
| Suscribir | `POST /clasify_api/usuarios/me/push-suscripciones` | JWT |
| Dar de baja | `DELETE /clasify_api/usuarios/me/push-suscripciones` | JWT |

Los cambios de backend deben documentarse y probarse con Jest y Supertest. El cambio de backend no
añade una puntuación independiente: el punto corresponde al apartado de notificaciones push. La PWA
y el service worker son requisitos previos. En iOS solo funciona con la PWA instalada en la
pantalla de inicio. Se graba un vídeo del funcionamiento en un móvil o emulador.

#### Criterios de aceptación

- La app explica para qué se usan las notificaciones antes de pedir permiso.
- El permiso se solicita desde Perfil → Notificaciones, no al abrir la app sin contexto.
- Si el usuario deniega, se muestra un mensaje comprensible.
- La suscripción se registra en el backend asociada al usuario.
- Se notifica un nuevo favorito al autor del anuncio.
- Se notifica un nuevo mensaje al destinatario.
- Se notifica una nueva valoración al usuario valorado.
- El actor de la acción no recibe su propia notificación.
- Al cerrar sesión se elimina o desactiva la suscripción.
- Al volver a iniciar sesión se puede volver a suscribir si hay permiso.
- La app funciona con la PWA instalada en iOS.
- Se graba un vídeo en móvil o emulador mostrando la recepción.
- Los cambios de backend están documentados.
- Las pruebas del backend pasan.
- Se documenta qué ocurre si se deniega el permiso y qué ocurre al cerrar sesión.
- No se envían notificaciones de marketing ni por email.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Evento favorito | `POST /clasify_api/anuncios/:id/favorito` existente |
| Evento mensaje | `POST /clasify_api/conversaciones/:id/mensajes` existente |
| Evento valoración | `PUT /clasify_api/usuarios/:id/valoracion` existente |
| Suscripción | Endpoints nuevos a definir en la spec |
| Claves | VAPID pública en frontend, privada en backend |
| Persistencia | Tabla de suscripciones por usuario y dispositivo |
| Seguridad | La clave privada VAPID nunca se expone en el cliente |
| Autenticación | JWT en los endpoints de suscripción |

#### Estados de interfaz

- Notificaciones no soportadas por el navegador.
- Permiso no solicitado.
- Permiso concedido.
- Permiso denegado.
- Suscripción en curso.
- Suscrito.
- Error al suscribir.
- Notificación recibida.
- Suscripción eliminada al cerrar sesión.
- Error al eliminar la suscripción.

#### Fuera de alcance

- Notificaciones por email o SMS.
- Notificaciones de marketing.
- Centro de notificaciones dentro de la app.
- Preferencias granularizadas por tipo de evento.
- Notificaciones en segundo plano nativas con Capacitor.
- Publicación en tiendas de aplicaciones.
