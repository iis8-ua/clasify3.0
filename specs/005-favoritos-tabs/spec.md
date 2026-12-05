# Feature Specification: Favoritos y recurso secundario

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 005-favoritos-tabs descrita en docs/00-contexto-specs.md. Lee también docs/12-favoritos.md. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Guardar y quitar favoritos desde el detalle (Priority: P1)

Como usuario autenticado, quiero guardar anuncios en favoritos y quitarlos, para no perder los que
me interesan.

**Why this priority**: Es la acción básica del recurso secundario y alimenta la sección de
favoritos.

**Independent Test**: Abrir un anuncio ajeno, añadirlo a favoritos, comprobar que el botón cambia,
quitarlo y comprobar que vuelve al estado inicial.

**Acceptance Scenarios**:

1. **Given** un anuncio ajeno no guardado, **When** el usuario pulsa favorito, **Then** el anuncio
   se guarda y el botón refleja el nuevo estado.
2. **Given** un anuncio guardado, **When** el usuario pulsa quitar favorito, **Then** el anuncio se
   elimina de favoritos y el botón refleja el cambio.
3. **Given** que el usuario es el autor del anuncio, **When** consulta el detalle, **Then** no ve la
   acción de favorito como disponible.
4. **Given** que la operación falla por sesión o permisos, **When** el usuario la realiza, **Then**
   ve un mensaje comprensible y el estado no queda inconsistente.

---

### User Story 2 - Consultar la sección de favoritos (Priority: P1)

Como usuario autenticado, quiero consultar mis anuncios guardados desde una sección propia, para
revisarlos cuando quiera.

**Why this priority**: La sección de favoritos es el recurso secundario que da valor a la acción de
guardar.

**Independent Test**: Añadir varios anuncios, abrir la sección Favoritos, comprobar que aparecen,
abrir uno y volver conservando la posición.

**Acceptance Scenarios**:

1. **Given** que el usuario tiene favoritos, **When** abre la sección Favoritos, **Then** ve los
   anuncios guardados con sus datos básicos.
2. **Given** que un anuncio guardado está vendido, **When** el usuario consulta la lista, **Then**
   el anuncio sigue apareciendo con su estado.
3. **Given** que el usuario pulsa un favorito, **When** se abre el detalle, **Then** puede volver a
   la lista de favoritos conservando el contexto.
4. **Given** que no hay favoritos, **When** el usuario abre la sección, **Then** ve un estado vacío
   comprensible.

---

### User Story 3 - Quitar un favorito desde la lista (Priority: P2)

Como usuario autenticado, quiero quitar un anuncio de favoritos desde la propia lista, para
gestionar mis guardados sin entrar en cada detalle.

**Why this priority**: Mejora la gestión, pero la acción desde el detalle ya cubre el recorrido
básico.

**Independent Test**: Abrir la lista de favoritos, quitar uno con confirmación y comprobar que
desaparece de la lista sin recargar la aplicación.

**Acceptance Scenarios**:

1. **Given** un favorito en la lista, **When** el usuario pulsa quitarlo, **Then** ve una
   confirmación que identifica el anuncio y permite cancelar.
2. **Given** la confirmación, **When** el usuario cancela, **Then** el favorito permanece en la
   lista.
3. **Given** la confirmación, **When** el usuario confirma, **Then** el favorito desaparece de la
   lista y se muestra una confirmación perceptible.

---

### Edge Cases

- La sección de favoritos se abre sin sesión.
- La lista de favoritos está vacía.
- La lista de favoritos tiene más de una página.
- Falla la carga de la lista.
- Falla la carga de más favoritos.
- El anuncio guardado ya está vendido.
- El usuario intenta guardar su propio anuncio.
- El usuario quita un favorito desde la lista y desde el detalle a la vez.
- El usuario cierra sesión con favoritos cargados.
- El usuario usa teclado o lector de pantalla en la lista.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST ofrecer una sección Favoritos accesible desde la navegación principal.
- **FR-002**: La sección Favoritos MUST exigir una sesión válida y MUST redirigir al login si no
  existe.
- **FR-003**: El detalle de un anuncio ajeno MUST ofrecer una acción para añadirlo o quitarlo de
  favoritos.
- **FR-004**: El botón de favorito MUST reflejar el estado actual del anuncio.
- **FR-005**: El autor de un anuncio MUST NOT poder añadirlo a favoritos y MUST recibir un mensaje
  comprensible si lo intenta.
- **FR-006**: Añadir un favorito MUST tratarse como éxito tanto si es nuevo como si ya existía.
- **FR-007**: Quitar un favorito MUST eliminar la relación y MUST actualizar el botón y la lista.
- **FR-008**: La sección Favoritos MUST mostrar los anuncios guardados con título, precio, imagen o
  marcador, estado y fecha.
- **FR-009**: Los anuncios vendidos MUST seguir apareciendo en favoritos con su estado.
- **FR-010**: La sección Favoritos MUST permitir abrir el detalle de cada anuncio.
- **FR-011**: La sección Favoritos MUST ofrecer carga inicial, vacío, error y una acción de
  reintento.
- **FR-012**: La sección Favoritos MUST cargar más elementos al llegar al final, MUST mostrar un
  mensaje de fin de listado y MUST conservar los elementos ya cargados si falla una página
  adicional.
- **FR-013**: La sección Favoritos MUST poder actualizarse mediante un gesto de refresco.
- **FR-014**: La lista MUST permitir quitar un favorito con confirmación, tanto desde la lista como
  desde el detalle.
- **FR-015**: Cancelar la confirmación MUST NOT modificar la lista.
- **FR-016**: La lista MUST conservar su posición al abrir un detalle y volver.
- **FR-017**: La navegación por secciones y el botón atrás MUST ser coherentes con la sección
  Favoritos.
- **FR-018**: Al cerrar sesión, el sistema MUST limpiar los favoritos del usuario anterior.
- **FR-019**: Los errores de sesión, permisos, validación y conexión MUST mostrarse con mensajes
  comprensibles.
- **FR-020**: La lista y las acciones MUST ser operables con teclado y lector de pantalla.
- **FR-021**: El sistema MUST usar los datos y servicios existentes de favoritos, sin ampliar los
  servicios ni los contratos actuales.

### Scope Boundaries

- El detalle completo del anuncio se especifica en `003-catalogo-movil`.
- La creación, edición y eliminación de anuncios se especifican en `004-gestion-anuncios`.
- Las notificaciones por cambios en favoritos se especifican en `011-notificaciones-push`.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Favorito**: Relación entre un usuario y un anuncio guardado.
- **Anuncio guardado**: Anuncio que aparece en la sección Favoritos, con su estado actual.
- **Usuario**: Propietario de la lista de favoritos.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los anuncios ajenos revisados permiten añadirse a favoritos y el botón
  refleja el cambio.
- **SC-002**: El 100 % de los favoritos revisados permiten quitarse y el botón y la lista reflejan
  el cambio.
- **SC-003**: El 100 % de los intentos de guardar un anuncio propio revisados se bloquean con un
  mensaje comprensible.
- **SC-004**: El 100 % de las aperturas de Favoritos sin sesión terminan en el login.
- **SC-005**: El 100 % de las listas de favoritos revisadas distinguen carga, resultados, vacío y
  error.
- **SC-006**: El 100 % de las páginas adicionales revisadas se cargan sin recargar la aplicación y
  conservan los elementos ya visibles.
- **SC-007**: El 100 % de las cancelaciones de quitado revisadas conservan el favorito.
- **SC-008**: El 100 % de los cierres de sesión revisados limpian los favoritos del usuario anterior.
- **SC-009**: El 100 % de las listas y acciones revisadas son operables con teclado y lector de
  pantalla.

## Dependencies

- `001-app-shell-movil` para la sección, la navegación y los estados base.
- `002-autenticacion-sesion` para el acceso privado y la identidad del usuario.
- `003-catalogo-movil` para el detalle y los datos básicos del anuncio.
- Datos y servicios existentes de favoritos.
- Contratos y datos del sistema existente, sin cambios.

## Assumptions

- La sección Favoritos es la segunda sección de la navegación principal.
- El tamaño de página es 20 y el patrón de carga es el mismo que en el catálogo.
- Los anuncios vendidos permanecen visibles en favoritos.
- El autor no puede guardar su propio anuncio.
- La lista se actualiza sin recarga manual tras añadir o quitar.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Favoritos compartidos entre usuarios.
- Notificaciones cuando cambia un favorito.
- Sincronización entre dispositivos más allá de la sesión.
- Búsqueda dentro de favoritos.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
