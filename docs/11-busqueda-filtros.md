# Historia 11 - Búsqueda y filtros

> **Prioridad:** Obligatoria por decisión del equipo; el enunciado de la Práctica 5 no la exige.
> **Spec:** `003-catalogo-movil`
> **Depende de:** Historias 04 y 10
> **Endpoint principal:** `GET /clasify_api/anuncios`

#### Historia de usuario: Como usuario autenticado, quiero buscar anuncios por texto y filtrarlos por categoría, estado y orden, para encontrar más rápido lo que me interesa desde el móvil.

#### Especificación (spec)

El listado incorpora una barra de búsqueda con `IonSearchbar` y un acceso a filtros mediante un
modal, action sheet o pantalla coherente con la app móvil. Los filtros permiten categoría, estado y
ordenación. La búsqueda y los filtros complementan el listado básico de la historia 04.

La búsqueda por texto se envía en `texto`. El backend busca en el título y en la descripción, sin
distinguir mayúsculas, minúsculas ni acentos. La categoría se envía en `categoria` y se obtiene del
catálogo real de `GET /categorias`. El estado admite `disponible`, `vendido` y `todos`. El orden
admite `fecha_desc`, `fecha_asc`, `precio_desc` y `precio_asc`.

Al aplicar o cambiar un filtro se vuelve a la página uno. Al cargar páginas adicionales se
conservan los filtros y el orden. Debe existir una acción para limpiar todos los filtros y volver al
listado por defecto. La interfaz indica qué filtros están activos. Si no hay resultados, se muestra
un estado vacío específico, diferenciado de un error de carga. Si el backend devuelve un error de
validación, se muestra el mensaje asociado al campo indicado.

La búsqueda no debe ejecutarse con cada pulsación si se decide usar una espera; en ese caso, la
espera debe ser perceptible y no bloquear la interfaz. Los filtros deben poder usarse con teclado y
con controles táctiles accesibles.

#### Criterios de aceptación

- El listado ofrece búsqueda por texto con `IonSearchbar`.
- El texto se envía en `texto` y respeta el máximo de 150 caracteres.
- Los filtros se abren en un modal, action sheet o pantalla móvil coherente.
- El filtro de categoría usa categorías reales obtenidas del backend.
- El filtro de estado solo usa `disponible`, `vendido` o `todos`.
- El filtro de orden solo usa `fecha_desc`, `fecha_asc`, `precio_desc` o `precio_asc`.
- Al aplicar un filtro se vuelve a la página uno.
- Al cargar páginas adicionales se conservan los filtros y el orden.
- La acción de limpiar filtros restaura el listado por defecto.
- La interfaz indica qué filtros están activos.
- Un listado sin coincidencias muestra un estado vacío específico.
- Un error de validación muestra el mensaje del backend en el campo correspondiente.
- La búsqueda no se ejecuta con cada pulsación si se decide usar una espera.
- Los filtros no alteran el backend ni añaden endpoints nuevos.
- La búsqueda y los filtros son accesibles y usables en móvil.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `GET /clasify_api/anuncios` |
| Parámetros | `texto`, `categoria`, `estado`, `orden`, `pagina`, `limite` |
| Texto | Búsqueda en título y descripción; máximo 150 caracteres |
| Categoría | Identificador entero positivo existente |
| Estado | `disponible`, `vendido`, `todos`; por defecto `disponible` |
| Orden | `fecha_desc`, `fecha_asc`, `precio_desc`, `precio_asc` |
| Categorías | `GET /clasify_api/categorias?pagina=1&limite=100` |
| Respuesta | `200 { "datos": [...], "paginacion": { ... } }` |

#### Estados de interfaz

- Filtros sin aplicar.
- Filtros aplicados.
- Búsqueda en curso.
- Resultados con coincidencias.
- Resultados sin coincidencias.
- Error de validación de filtros.
- Error de carga.

#### Fuera de alcance

- Búsqueda en otros recursos.
- Historial de búsquedas.
- Sugerencias automáticas.
- Filtros por precio mínimo o máximo, que el backend no ofrece.
- Búsquedas guardadas.
