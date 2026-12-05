# Historia 18 - Perfil público

> **Prioridad:** Obligatoria por decisión del equipo; arrastre de la Práctica 4.
> **Spec:** `008-perfil-publico`
> **Depende de:** Historias 02 y 05
> **Endpoints principales:** `GET /usuarios/:id`, `GET /usuarios/:id/anuncios`, `GET /usuarios/:id/valoraciones`

#### Historia de usuario: Como usuario autenticado, quiero consultar el perfil público de otro usuario, para conocer sus anuncios y su reputación antes de contactar o comprar.

#### Especificación (spec)

El perfil público es una pantalla privada de la app. Se abre desde el autor del detalle, desde una
conversación o desde una valoración. Solicita `GET /usuarios/:id` y muestra los datos públicos del
usuario: nombre, biografía, fecha de alta y resumen de valoraciones. No muestra el email.

La pantalla incluye los anuncios publicados por el usuario mediante `GET /usuarios/:id/anuncios`,
incluidos los vendidos, con paginación móvil y pull-to-refresh. Cada anuncio permite abrir su
detalle. También muestra las valoraciones recibidas de solo lectura mediante
`GET /usuarios/:id/valoraciones`, con paginación móvil.

Desde el perfil público se puede valorar al usuario si se cumplen las reglas de la historia 19 y
contactar con él si se cumple la historia 17. La pantalla se abre encima de la pila de la pestaña
activa y el botón atrás vuelve a la pantalla de origen.

Si el usuario no existe, se muestra un estado de no encontrado. Si falla la conexión, se muestra un
error con reintento. No se muestran acciones de edición, avatar, seguimiento ni datos privados.

#### Criterios de aceptación

- El perfil público solo es accesible con sesión.
- La pantalla solicita `GET /clasify_api/usuarios/:id`.
- Muestra nombre, biografía, fecha de alta y resumen de valoraciones.
- No muestra el email ni datos privados del usuario.
- Muestra los anuncios publicados, incluidos los vendidos.
- El listado de anuncios usa paginación móvil y pull-to-refresh.
- Cada anuncio permite abrir su detalle.
- Muestra las valoraciones recibidas de solo lectura.
- El listado de valoraciones usa paginación móvil.
- Permite valorar al usuario según la historia 19.
- Permite contactar con el usuario según la historia 17.
- El botón atrás vuelve a la pantalla de origen.
- Un usuario inexistente muestra un estado de no encontrado.
- Un error de conexión muestra un mensaje con reintento.
- No se muestran acciones de edición ni de seguimiento.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Perfil público | `GET /clasify_api/usuarios/:id` |
| Respuesta | `200 { "datos": { "usuario": { "id", "nombre", "biografia", "fecha_alta", "valoracion_media", "num_valoraciones" } } }` |
| Anuncios | `GET /clasify_api/usuarios/:id/anuncios?pagina=1&limite=20` |
| Valoraciones | `GET /clasify_api/usuarios/:id/valoraciones?pagina=1&limite=20` |
| No encontrado | `404 { "error": { "codigo": "NO_ENCONTRADO", "mensaje": "..." } }` |
| Sin token | La app exige sesión, aunque el endpoint admita acceso público |

#### Estados de interfaz

- Cargando el perfil público.
- Perfil con datos.
- Perfil sin anuncios.
- Perfil sin valoraciones.
- Error al cargar el perfil.
- Error al cargar anuncios.
- Error al cargar valoraciones.
- Usuario no encontrado.
- Sesión caducada.

#### Fuera de alcance

- Edición del perfil público.
- Avatar o imagen de perfil.
- Seguimiento de usuarios.
- Acciones de gestión de anuncios desde el perfil público.
- Mostrar el email u otros datos privados.
