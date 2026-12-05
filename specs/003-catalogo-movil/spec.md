# Feature Specification: Catálogo móvil de anuncios

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 003-catalogo-movil descrita en docs/00-contexto-specs.md. Lee también docs/04-listado.md, docs/05-detalle.md, docs/10-paginacion-movil.md y docs/11-busqueda-filtros.md. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Explorar el listado de anuncios (Priority: P1)

Como usuario autenticado, quiero ver el listado de anuncios en una pantalla móvil, para descubrir
qué se ofrece y abrir el que me interese.

**Why this priority**: Es la pantalla principal de la aplicación y el punto de entrada al contenido
del catálogo.

**Independent Test**: Abrir la sección Anuncios, comprobar que se muestran los datos básicos de cada
anuncio, actualizar con el gesto de refresco y abrir un detalle.

**Acceptance Scenarios**:

1. **Given** que el usuario tiene sesión, **When** abre la sección Anuncios, **Then** ve una lista
   de anuncios con título, precio, imagen o marcador, estado y fecha.
2. **Given** que la lista tiene datos, **When** el usuario pulsa un anuncio, **Then** se abre su
   detalle.
3. **Given** que la lista está cargada, **When** el usuario hace el gesto de refresco, **Then** la
   lista se actualiza sin recargar toda la aplicación.
4. **Given** que el usuario no tiene sesión, **When** intenta abrir la sección Anuncios, **Then** se
   le solicita iniciar sesión.

---

### User Story 2 - Consultar el detalle de un anuncio (Priority: P1)

Como usuario autenticado, quiero consultar toda la información de un anuncio, para decidir si me
interesa y, si soy su autor, poder gestionarlo.

**Why this priority**: El detalle concentra la información necesaria para valorar un anuncio y las
acciones de gestión del autor.

**Independent Test**: Abrir un anuncio desde la lista, comprobar todos sus datos y volver a la lista
conservando filtros y posición.

**Acceptance Scenarios**:

1. **Given** un anuncio existente, **When** el usuario abre su detalle, **Then** ve título,
   descripción, precio, estado, imagen o marcador, fecha, categoría, autor y resumen de valoraciones
   del autor.
2. **Given** que el usuario es el autor, **When** consulta el detalle, **Then** ve las acciones de
   editar, cambiar estado y eliminar.
3. **Given** que el usuario no es el autor, **When** consulta el detalle, **Then** no ve las
   acciones de gestión.
4. **Given** que el anuncio no existe, **When** el usuario abre su detalle, **Then** ve un estado de
   no encontrado sin romper la navegación.
5. **Given** que el usuario vuelve desde el detalle, **When** regresa a la lista, **Then** se
   conservan los filtros y la posición anterior.

---

### User Story 3 - Buscar y filtrar anuncios (Priority: P2)

Como usuario autenticado, quiero buscar por texto y filtrar por categoría, estado y orden, para
encontrar más rápido lo que me interesa.

**Why this priority**: Mejora la exploración cuando el catálogo tiene muchos anuncios, pero el
listado básico ya aporta valor sin filtros.

**Independent Test**: Aplicar un texto, una categoría, un estado y un orden, comprobar que se vuelve
a la primera página y que los filtros se conservan al cargar más resultados.

**Acceptance Scenarios**:

1. **Given** el listado, **When** el usuario introduce un texto de búsqueda, **Then** se muestran
   los anuncios que coinciden en título o descripción.
2. **Given** el listado, **When** el usuario selecciona una categoría, un estado y un orden, **Then**
   se aplican los filtros y se vuelve a la primera página.
3. **Given** filtros activos, **When** el usuario limpia los filtros, **Then** se restaura el
   listado por defecto.
4. **Given** una búsqueda sin coincidencias, **When** termina la carga, **Then** se muestra un estado
   vacío específico, distinto de un error.

---

### User Story 4 - Recorrer todas las páginas del listado (Priority: P2)

Como usuario autenticado, quiero cargar más anuncios al llegar al final de la lista, para no
perderme los que no caben en la primera página.

**Why this priority**: El catálogo puede superar el tamaño de una página y el usuario debe poder
recorrerlo completo.

**Independent Test**: Desplazarse hasta el final, comprobar que se cargan más elementos, llegar al
final real y simular un fallo de carga adicional.

**Acceptance Scenarios**:

1. **Given** una lista con más páginas, **When** el usuario llega al final, **Then** se cargan más
   anuncios y se añaden a los ya visibles.
2. **Given** que ya no quedan páginas, **When** el usuario llega al final, **Then** se muestra un
   mensaje de fin de listado y no se hacen peticiones adicionales.
3. **Given** que falla la carga de más elementos, **When** el usuario llega al final, **Then** se
   conservan los elementos ya cargados, se muestra un error comprensible y se ofrece reintentar.

---

### Edge Cases

- La lista está vacía.
- La primera carga falla.
- Una página adicional falla después de haber cargado varias.
- El usuario cambia de filtro mientras se está cargando una página.
- El usuario aplica un texto de búsqueda de más de 150 caracteres.
- El usuario aplica una categoría que ya no existe.
- El usuario abre un detalle con un identificador inválido.
- El anuncio se elimina mientras el detalle está abierto.
- El usuario vuelve al listado después de editar o cambiar el estado de un anuncio.
- La imagen del anuncio no existe o no se puede cargar.
- El usuario usa teclado o lector de pantalla en la lista o en los filtros.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST exigir sesión para acceder al catálogo y MUST redirigir al login si
  no existe una sesión válida.
- **FR-002**: La pantalla principal MUST mostrar una lista de anuncios con título, precio, imagen o
  marcador de ausencia, estado y fecha de creación.
- **FR-003**: El sistema MUST mostrar el nombre de la categoría usando el catálogo real de
  categorías y MUST NOT inventar nombres.
- **FR-004**: El sistema MUST NOT mostrar el nombre del autor en la lista si no dispone de él.
- **FR-005**: Cada anuncio de la lista MUST permitir abrir su detalle.
- **FR-006**: La lista MUST ofrecer un estado de carga inicial, un estado vacío, un estado de error
  y una acción de reintento.
- **FR-007**: La lista MUST poder actualizarse mediante un gesto de refresco sin recargar toda la
  aplicación.
- **FR-008**: La lista MUST cargar más anuncios al llegar al final, MUST añadirlos a los ya visibles
  y MUST mostrar un mensaje de fin cuando no queden páginas.
- **FR-009**: Si falla la carga de más anuncios, el sistema MUST conservar los elementos ya
  mostrados, MUST mostrar un error comprensible y MUST permitir reintentar.
- **FR-010**: La lista MUST conservar filtros, orden y posición al abrir un detalle y volver.
- **FR-011**: La lista MUST actualizarse sin recarga manual después de crear, editar o eliminar un
  anuncio.
- **FR-012**: La sección MUST ofrecer una acción visible para crear un anuncio y otra para cerrar
  sesión.
- **FR-013**: El detalle MUST mostrar título, descripción, precio, estado, imagen o marcador, fecha,
  categoría, autor y resumen de valoraciones del autor.
- **FR-014**: El detalle MUST mostrar el número de favoritos y el estado de favorito cuando el
  sistema lo proporcione.
- **FR-015**: El detalle MUST NOT mostrar el email ni otros datos privados del autor.
- **FR-016**: El detalle MUST mostrar las acciones de editar, cambiar estado y eliminar solo al
  autor del anuncio.
- **FR-017**: El detalle MUST permitir compartir el anuncio mediante la función nativa del
  dispositivo o copiando un enlace.
- **FR-018**: El detalle MUST mostrar anuncios similares y otros anuncios del mismo vendedor cuando
  el sistema los proporcione.
- **FR-019**: El detalle MUST enlazar al perfil público del autor.
- **FR-020**: El detalle MUST actualizarse al volver desde una edición o un cambio de estado.
- **FR-021**: Si el anuncio se elimina, el detalle MUST salir de la pantalla y MUST NOT quedar un
  estado inconsistente en el historial.
- **FR-022**: El detalle MUST mostrar un estado de no encontrado para anuncios inexistentes y un
  error comprensible para identificadores inválidos.
- **FR-023**: La búsqueda MUST enviar el texto introducido y MUST respetar el máximo de 150
  caracteres.
- **FR-024**: Los filtros MUST usar categorías reales y MUST admitir los estados disponible, vendido
  y todos.
- **FR-025**: La ordenación MUST admitir fecha descendente, fecha ascendente, precio descendente y
  precio ascendente.
- **FR-026**: Al aplicar o cambiar un filtro, el sistema MUST volver a la primera página y MUST
  conservar los filtros al cargar más resultados.
- **FR-027**: El sistema MUST ofrecer una acción para limpiar los filtros y MUST indicar qué filtros
  están activos.
- **FR-028**: Una búsqueda sin coincidencias MUST mostrar un estado vacío específico, distinto de un
  error de carga.
- **FR-029**: Los errores de validación de búsqueda o filtros MUST mostrarse junto al campo
  correspondiente.
- **FR-030**: La lista, los filtros y el detalle MUST ser operables con teclado y lector de pantalla.
- **FR-031**: El sistema MUST usar los datos y servicios existentes del catálogo, sin ampliar los
  servicios ni los contratos actuales.
- **FR-032**: El sistema MUST usar un tamaño de página de 20 elementos y MUST NOT permitir cambiar
  ese tamaño desde la interfaz.

### Scope Boundaries

- La creación, edición, eliminación y cambio de estado se especifican en `004-gestion-anuncios`.
- Añadir o quitar favoritos se especifica en `005-favoritos-tabs`.
- La mensajería se especifica en `007-mensajeria`.
- El contenido completo del perfil público se especifica en `008-perfil-publico`.
- Las valoraciones se especifican en `009-valoraciones`.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Anuncio**: Artículo publicado con título, descripción, precio, estado, imagen, fecha, categoría
  y autor.
- **Categoría**: Clasificación del anuncio; el nombre se obtiene del catálogo real.
- **Filtros de búsqueda**: Texto, categoría, estado y orden aplicados a la lista.
- **Paginación**: Página actual, tamaño de página, total y número de páginas.
- **Autor**: Usuario que publica el anuncio; su perfil público se enlaza desde el detalle.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los anuncios revisados en la lista muestran título, precio, imagen o
  marcador, estado y fecha.
- **SC-002**: El 100 % de los anuncios revisados permiten abrir su detalle.
- **SC-003**: El 100 % de los detalles revisados muestran autor, categoría y resumen de
  valoraciones, sin email del autor.
- **SC-004**: El 100 % de los intentos de abrir el catálogo sin sesión terminan en el login.
- **SC-005**: El 100 % de los estados de lista revisados distinguen carga, resultados, vacío y
  error.
- **SC-006**: El 100 % de las páginas adicionales revisadas se cargan sin recargar la aplicación y
  conservan los filtros activos.
- **SC-007**: El 100 % de los fallos de carga adicional revisados conservan los elementos ya
  mostrados y ofrecen reintento.
- **SC-008**: El 100 % de las búsquedas y filtros revisados vuelven a la primera página y conservan
  sus valores al cargar más resultados.
- **SC-009**: El 100 % de los detalles revisados de anuncios ajenos no muestran acciones de
  gestión.
- **SC-010**: El 100 % de las listas, filtros y detalles revisados son operables con teclado y
  lector de pantalla.
- **SC-011**: El 100 % de los retornos desde un detalle revisados conservan filtros y posición.

## Dependencies

- `001-app-shell-movil` para la navegación, las secciones y los estados base.
- `002-autenticacion-sesion` para el acceso privado y la sesión.
- Datos existentes de anuncios y categorías.
- Especificaciones `004`, `005`, `007`, `008` y `009` para las acciones y contenidos que se
  enlazan desde el catálogo.
- Contratos y datos del sistema existente, sin cambios.

## Assumptions

- El patrón preferido para cargar más elementos es el desplazamiento infinito; si el plan elige un
  botón de cargar más, el comportamiento de usuario debe seguir siendo equivalente.
- El tamaño de página es fijo en 20.
- El precio se presenta como valor decimal con formato local.
- El nombre de la categoría se obtiene del catálogo de categorías.
- El nombre del autor solo se muestra en el detalle, no en la lista.
- Compartir usa la función nativa del dispositivo cuando está disponible y, si no, copia un enlace.
- Los anuncios similares y los del vendedor se muestran cuando el sistema los proporciona; no se
  inventan datos.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Crear, editar, cancelar, eliminar y cambiar el estado de anuncios.
- Añadir o quitar favoritos desde el detalle o desde la lista.
- Mensajería y conversaciones.
- Contenido completo del perfil público y valoraciones.
- Búsqueda en otros recursos, historial de búsquedas, sugerencias automáticas y filtros por rango de
  precio.
- Cambio del tamaño de página y controles manuales de paginación como patrón principal.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
