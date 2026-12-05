# Historia 12 - Favoritos y recurso secundario

> **Prioridad:** Obligatoria por decisión del equipo; además cubre el apartado adicional de recurso
> secundario con tabs o menú lateral.
> **Spec:** `005-favoritos-tabs`
> **Depende de:** Historias 02 y 05
> **Endpoints principales:** `POST /anuncios/:id/favorito`, `DELETE /anuncios/:id/favorito`, `GET /usuarios/me/favoritos`

#### Historia de usuario: Como usuario autenticado, quiero guardar anuncios en favoritos y consultarlos desde una pestaña propia, para no perder los que me interesan.

#### Especificación (spec)

La aplicación privada incluye una pestaña **Favoritos** en la barra inferior. Desde el detalle de un
anuncio ajeno, el usuario puede añadirlo o quitarlo de favoritos. El botón refleja el estado
`es_favorito` que devuelve el detalle. El backend no permite añadir a favoritos un anuncio propio;
en ese caso se muestra un error comprensible y el botón no se muestra como disponible para el autor.

La pestaña de favoritos obtiene `GET /usuarios/me/favoritos`, que devuelve los anuncios guardados
paginados. Cada elemento muestra los datos básicos del listado y permite abrir el detalle. Si el
anuncio guardado ya está vendido, sigue apareciendo con su estado. El listado usa paginación móvil,
pull-to-refresh y estados de carga, vacío y error. Desde la propia lista se puede quitar un
favorito con confirmación.

Añadir un favorito devuelve `201` si es nuevo y `200` si ya existía; ambos son correctos. Quitar un
favorito devuelve `204`. Después de añadir o quitar, el botón y la lista se actualizan sin recargar
manualmente. Al cerrar sesión se limpian los favoritos del usuario anterior.

La pestaña debe integrarse en la navegación por tabs, conservar su pila y permitir volver al
listado de anuncios con el botón atrás. La navegación y el botón atrás dentro de la sección deben
ser coherentes.

#### Criterios de aceptación

- La app muestra una pestaña Favoritos en la barra inferior.
- La pestaña Favoritos solo es accesible con sesión.
- El botón de favorito aparece en el detalle de anuncios ajenos.
- El botón refleja el valor `es_favorito` del backend.
- El autor de un anuncio no puede añadirlo a favoritos y recibe un mensaje comprensible.
- Añadir un favorito envía `POST /clasify_api/anuncios/:id/favorito`.
- Un `201` y un `200` se tratan como éxito.
- Quitar un favorito envía `DELETE /clasify_api/anuncios/:id/favorito` y acepta `204`.
- La pestaña Favoritos solicita `GET /clasify_api/usuarios/me/favoritos`.
- La pestaña muestra los anuncios guardados y permite abrir su detalle.
- Los anuncios vendidos siguen apareciendo en favoritos con su estado.
- La lista tiene estados de carga, vacío, error y paginación móvil.
- La lista permite pull-to-refresh.
- La lista permite quitar un favorito con confirmación.
- Añadir o quitar un favorito actualiza el botón y la lista sin recarga manual.
- La navegación por tabs y el botón atrás son coherentes.
- Al cerrar sesión se limpian los favoritos del usuario anterior.
- Un `401` limpia la sesión y solicita login.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Añadir | `POST /clasify_api/anuncios/:id/favorito` con JWT |
| Resultado añadir | `201` si es nuevo; `200` si ya estaba; `{ "datos": { "favorito": { ... } } }` |
| Quitar | `DELETE /clasify_api/anuncios/:id/favorito` con JWT |
| Resultado quitar | `204 No Content` |
| Listar | `GET /clasify_api/usuarios/me/favoritos?pagina=1&limite=20` con JWT |
| Listado | `200 { "datos": [ { "id", "titulo", "precio", "estado", "imagen", "fecha_creacion", "id_categoria", "id_autor" } ], "paginacion": { ... } }` |
| Anuncio propio | `400 { "error": { "codigo": "VALIDACION", "mensaje": "..." } }` |
| Sin token | `401 { "error": { "codigo": "SIN_TOKEN", "mensaje": "..." } }` |

#### Estados de interfaz

- Anuncio no guardado.
- Anuncio guardado.
- Añadiendo o quitando favorito.
- Favorito actualizado.
- Confirmación de quitar favorito.
- Lista de favoritos con resultados.
- Lista de favoritos vacía.
- Cargando una página adicional.
- Error al cargar una página adicional.
- Fin del listado.
- Error de permisos o validación.
- Sesión caducada.

#### Fuera de alcance

- Mostrar el estado de favorito en el listado general, que no lo devuelve.
- Favoritos compartidos entre usuarios.
- Notificaciones cuando cambia un favorito; se documentan en la historia 21.
- Sincronización entre dispositivos más allá de la sesión.
- Búsqueda dentro de favoritos.
