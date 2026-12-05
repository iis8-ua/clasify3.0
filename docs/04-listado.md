# Historia 04 - Listado de anuncios

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `003-catalogo-movil`
> **Depende de:** Historias 02 y 03
> **Endpoint principal:** `GET /clasify_api/anuncios`

#### Historia de usuario: Como usuario autenticado, quiero ver el listado de anuncios en una pantalla móvil, para descubrir qué se ofrece y abrir el que me interese.

#### Especificación (spec)

El listado es la pestaña principal de la aplicación privada. Si no hay sesión, se redirige al login.
La pantalla usa `<ion-list>` y muestra los anuncios obtenidos de `GET /anuncios`. Por defecto, el
backend devuelve solo anuncios con estado `disponible`, ordenados por fecha descendente y paginados
con un límite de veinte elementos.

Cada elemento muestra, como mínimo, el título, el precio, la imagen o un marcador visual, el estado
y la fecha de creación. El listado devuelve `id_categoria` e `id_autor`, no los nombres; si se
muestra el nombre de la categoría, se obtiene del catálogo real de categorías. No se inventa el
nombre del autor ni se hace una petición por cada anuncio para obtenerlo.

La pantalla incluye búsqueda y filtros, paginación móvil y pull-to-refresh. El acceso al detalle se
hace pulsando el elemento. Desde el listado se puede crear un anuncio y cerrar sesión. El listado
conserva filtros, orden y posición al volver desde el detalle. Después de crear, editar o eliminar,
el listado se actualiza sin recargar manualmente la página.

La pantalla debe mostrar estados diferenciados de carga, resultados, vacío y error. Si falla una
página adicional, se conserva lo ya cargado y se ofrece reintentar.

#### Criterios de aceptación

- Sin sesión, el listado redirige al login.
- La pantalla solicita `GET /clasify_api/anuncios` al entrar.
- El listado se presenta con `<ion-list>` y elementos táctiles.
- Cada elemento muestra título, precio, imagen o marcador, estado y fecha.
- El precio se presenta respetando que el backend lo devuelve como cadena decimal.
- La categoría se muestra usando el catálogo real, sin nombres inventados.
- No se muestra el nombre del autor si no se ha obtenido de una fuente real.
- Cada anuncio permite abrir su detalle.
- El listado muestra un estado de carga inicial.
- El listado muestra un estado vacío cuando `datos` está vacío.
- El listado muestra un estado de error comprensible cuando la petición falla.
- El error ofrece una acción para reintentar.
- El listado permite actualizarse con pull-to-refresh.
- El listado permite cargar páginas adicionales sin recargar la pantalla.
- El listado conserva filtros, orden y posición al volver desde el detalle.
- La acción de crear anuncio está disponible para el usuario autenticado.
- El logout está disponible desde la cabecera o la pantalla de perfil.
- Después de crear, editar o eliminar, el listado refleja el cambio sin recarga manual.
- La imagen se muestra usando `VITE_API_URL` y el nombre de fichero.
- Si no hay imagen, se muestra un marcador accesible.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `GET /clasify_api/anuncios` |
| Autenticación | La app exige sesión, aunque el endpoint admita acceso público |
| Parámetros | `texto`, `categoria`, `orden`, `estado`, `pagina`, `limite` |
| Valores de `orden` | `fecha_desc`, `fecha_asc`, `precio_desc`, `precio_asc` |
| Valores de `estado` | `disponible`, `vendido`, `todos`; por defecto `disponible` |
| Respuesta correcta | `200 { "datos": [ { "id", "titulo", "precio", "estado", "imagen", "fecha_creacion", "id_categoria", "id_autor" } ], "paginacion": { "pagina", "limite", "total", "paginas" } }` |
| Error de validación | `400 { "error": { "codigo": "VALIDACION", "mensaje": "...", "campo": "..." } }` |

#### Estados de interfaz

- Comprobando sesión.
- Cargando el listado.
- Listado con resultados.
- Listado vacío.
- Error al cargar el listado.
- Cargando una página adicional.
- Error al cargar una página adicional.
- Fin del listado.
- Actualizando con pull-to-refresh.

#### Fuera de alcance

- Mostrar el autor del anuncio en el listado.
- Búsqueda y filtros detallados, que se documentan en la historia 11.
- Paginación detallada, que se documenta en la historia 10.
- Detalle, creación, edición y eliminación, que se documentan en sus historias.
