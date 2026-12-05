# Feature Specification: Perfil público

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 008-perfil-publico descrita en docs/00-contexto-specs.md. Lee también docs/18-perfil-publico.md. Usa los endpoints existentes de perfil público, anuncios y valoraciones. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Consultar el perfil público de otro usuario (Priority: P1)

Como usuario autenticado, quiero consultar el perfil público de otro usuario, para conocer su
biografía y su reputación antes de contactar o comprar.

**Why this priority**: El perfil público aporta confianza y contexto sobre la persona que publica
los anuncios.

**Independent Test**: Abrir el perfil público desde el autor de un anuncio y comprobar que se
muestran los datos públicos y el resumen de valoraciones, sin email.

**Acceptance Scenarios**:

1. **Given** un usuario existente, **When** el usuario autenticado abre su perfil público, **Then**
   ve nombre, biografía, fecha de alta y resumen de valoraciones.
2. **Given** el perfil público, **When** el usuario lo consulta, **Then** no ve el email ni datos
   privados.
3. **Given** un usuario inexistente, **When** el usuario intenta abrir su perfil, **Then** ve un
   estado de no encontrado.
4. **Given** que la carga falla, **When** el usuario espera, **Then** ve un error comprensible con
   reintento.

---

### User Story 2 - Ver los anuncios publicados (Priority: P1)

Como usuario autenticado, quiero ver los anuncios publicados por otra persona, para descubrir qué
vende.

**Why this priority**: Los anuncios son la parte principal de la actividad pública del usuario.

**Independent Test**: Abrir un perfil público con anuncios, comprobar que aparecen los disponibles y
los vendidos, abrir uno y volver conservando la posición.

**Acceptance Scenarios**:

1. **Given** que el usuario tiene anuncios publicados, **When** se abre su perfil público, **Then**
   aparecen sus anuncios, incluidos los vendidos.
2. **Given** un anuncio del perfil público, **When** el usuario lo pulsa, **Then** se abre su
   detalle.
3. **Given** que el usuario no tiene anuncios, **When** se abre su perfil público, **Then** se
   muestra un estado vacío.
4. **Given** que hay más anuncios que el tamaño de página, **When** el usuario llega al final,
   **Then** puede cargar más.

---

### User Story 3 - Consultar las valoraciones recibidas (Priority: P2)

Como usuario autenticado, quiero consultar las valoraciones recibidas por otra persona, para valorar
su reputación.

**Why this priority**: La reputación complementa la información del perfil y ayuda a decidir si
interactuar.

**Independent Test**: Abrir un perfil público con valoraciones y comprobar que se muestran en modo
lectura, con paginación si hay varias.

**Acceptance Scenarios**:

1. **Given** un usuario con valoraciones, **When** se abre su perfil público, **Then** se muestran
   las valoraciones recibidas de solo lectura.
2. **Given** que hay más valoraciones que el tamaño de página, **When** el usuario llega al final,
   **Then** puede cargar más.
3. **Given** que no hay valoraciones, **When** se abre el perfil público, **Then** se muestra un
   estado vacío comprensible.

---

### User Story 4 - Contactar o valorar desde el perfil público (Priority: P2)

Como usuario autenticado, quiero contactar con la persona o valorarla desde su perfil público, para
interactuar sin tener que buscar el anuncio.

**Why this priority**: Mejora la continuidad, pero las acciones principales ya existen en el detalle
y en la sección de valoraciones.

**Independent Test**: Abrir un perfil público ajeno y comprobar que se ofrecen las acciones de
contactar y valorar cuando corresponda.

**Acceptance Scenarios**:

1. **Given** un perfil público ajeno, **When** el usuario pulsa contactar, **Then** se inicia o
   recupera una conversación.
2. **Given** un perfil público ajeno, **When** el usuario pulsa valorar, **Then** accede al
   formulario de valoración.
3. **Given** el perfil público propio, **When** el usuario lo consulta, **Then** no se muestran las
   acciones de contactar o valorar como si fuera otro usuario.

---

### Edge Cases

- El perfil público se abre sin sesión.
- El usuario no existe.
- El perfil no tiene anuncios.
- El perfil no tiene valoraciones.
- La lista de anuncios o valoraciones falla.
- Falla la carga de una página adicional.
- El usuario abre el perfil público de sí mismo.
- El usuario vuelve desde un anuncio o una valoración al perfil.
- El usuario usa teclado o lector de pantalla.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El perfil público MUST exigir una sesión válida y MUST redirigir al login si no
  existe.
- **FR-002**: El perfil público MUST mostrar nombre, biografía, fecha de alta y resumen de
  valoraciones del usuario consultado.
- **FR-003**: El perfil público MUST NOT mostrar el email ni otros datos privados.
- **FR-004**: El perfil público MUST mostrar los anuncios publicados por el usuario, incluidos los
  vendidos.
- **FR-005**: Cada anuncio del perfil público MUST permitir abrir su detalle.
- **FR-006**: El perfil público MUST mostrar las valoraciones recibidas de solo lectura.
- **FR-007**: La lista de anuncios y la de valoraciones MUST usar paginación móvil, MUST mostrar un
  mensaje de fin y MUST conservar los elementos ya cargados si falla una página adicional.
- **FR-008**: Las listas MUST distinguir carga, resultados, vacío y error, y MUST ofrecer reintento
  cuando sea posible.
- **FR-009**: El perfil público MUST conservar la posición de las listas al abrir un detalle y
  volver.
- **FR-010**: El perfil público MUST ofrecer una acción para contactar con el usuario cuando
  corresponda.
- **FR-011**: El perfil público MUST ofrecer una acción para valorar al usuario cuando corresponda.
- **FR-012**: El perfil público propio MUST NOT mostrar las acciones de contactar o valorar como si
  fuera otro usuario.
- **FR-013**: Un usuario inexistente MUST mostrar un estado de no encontrado sin romper la
  navegación.
- **FR-014**: El botón atrás MUST volver a la pantalla de origen.
- **FR-015**: El perfil público MUST ser operable con teclado y lector de pantalla.
- **FR-016**: El sistema MUST usar los datos y servicios existentes de perfil público, anuncios y
  valoraciones, sin ampliar los servicios ni los contratos actuales.

### Scope Boundaries

- La edición del perfil propio se especifica en `006-perfil`.
- La gestión de anuncios se especifica en `004-gestion-anuncios`.
- La mensajería se especifica en `007-mensajeria`.
- La creación y edición de valoraciones se especifica en `009-valoraciones`.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Perfil público**: Datos visibles de otro usuario, sin email ni información privada.
- **Anuncio publicado**: Anuncio del usuario consultado, incluido si está vendido.
- **Valoración recibida**: Puntuación y comentario recibidos por el usuario, en modo lectura.
- **Resumen de valoraciones**: Puntuación media y número de valoraciones.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las aperturas de perfiles públicos sin sesión terminan en el login.
- **SC-002**: El 100 % de los perfiles públicos revisados muestran nombre, biografía, fecha de alta y
  resumen de valoraciones.
- **SC-003**: El 100 % de los perfiles públicos revisados no muestran el email ni datos privados.
- **SC-004**: El 100 % de los perfiles públicos revisados muestran los anuncios, incluidos los
  vendidos, y permiten abrir su detalle.
- **SC-005**: El 100 % de los perfiles públicos revisados muestran las valoraciones recibidas de
  solo lectura.
- **SC-006**: El 100 % de las listas revisadas distinguen carga, resultados, vacío y error.
- **SC-007**: El 100 % de los fallos de página adicional revisados conservan los elementos ya
  cargados y ofrecen reintento.
- **SC-008**: El 100 % de los usuarios inexistentes revisados muestran un estado de no encontrado.
- **SC-009**: El 100 % de los perfiles públicos revisados son operables con teclado y lector de
  pantalla.

## Dependencies

- `001-app-shell-movil` para la navegación y los estados base.
- `002-autenticacion-sesion` para el acceso privado y la identidad del usuario.
- `003-catalogo-movil` para el detalle de los anuncios.
- `007-mensajeria` para la acción de contactar.
- `009-valoraciones` para la acción de valorar.
- Datos y servicios existentes de perfil público, anuncios y valoraciones.
- Contratos y datos del sistema existente, sin cambios.

## Assumptions

- El perfil público es una pantalla privada de la aplicación, accesible para usuarios autenticados.
- Se abre desde el autor del detalle, desde una conversación o desde una valoración.
- Los anuncios vendidos siguen visibles en el perfil público.
- El perfil público propio se consulta desde la sección Perfil.
- El tamaño de página de anuncios y valoraciones es 20.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Edición del perfil público.
- Avatar, cambio de email, seguimiento de usuarios y datos privados.
- Acciones de gestión de anuncios desde el perfil público.
- Moderación o edición de valoraciones desde el perfil público.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
