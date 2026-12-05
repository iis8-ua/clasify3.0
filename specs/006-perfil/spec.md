# Feature Specification: Perfil propio

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 006-perfil descrita en docs/00-contexto-specs.md. Lee también docs/13-perfil.md. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Consultar mi perfil (Priority: P1)

Como usuario autenticado, quiero consultar mis datos y mi reputación, para saber qué información
muestra la aplicación sobre mí.

**Why this priority**: El perfil propio es el punto de referencia del usuario y permite comprobar
que sus datos son correctos.

**Independent Test**: Abrir la sección Perfil con una sesión válida y comprobar nombre, email,
biografía, fecha de alta y resumen de valoraciones.

**Acceptance Scenarios**:

1. **Given** que el usuario tiene sesión, **When** abre la sección Perfil, **Then** ve su nombre,
   email, biografía, fecha de alta y resumen de valoraciones.
2. **Given** que el usuario no tiene sesión, **When** intenta abrir el perfil, **Then** se le
   solicita iniciar sesión.
3. **Given** que el perfil se está cargando, **When** el usuario espera, **Then** ve un estado de
   carga; si falla, ve un error comprensible.

---

### User Story 2 - Editar nombre y biografía (Priority: P1)

Como usuario autenticado, quiero actualizar mi nombre y mi biografía, para mantener mi perfil al
día.

**Why this priority**: Es la edición básica del perfil y afecta a cómo se muestra el usuario en la
aplicación.

**Independent Test**: Abrir la edición, cambiar el nombre y la biografía, guardar y comprobar que el
perfil y la identidad visible se actualizan.

**Acceptance Scenarios**:

1. **Given** el formulario de perfil, **When** el usuario cambia el nombre o la biografía y guarda,
   **Then** el perfil se actualiza y se muestra una confirmación perceptible.
2. **Given** datos inválidos, **When** el usuario intenta guardar, **Then** ve los errores junto a
   los campos correspondientes.
3. **Given** un fallo de conexión, **When** el usuario guarda, **Then** ve un mensaje comprensible y
   no pierde los datos introducidos.
4. **Given** que el usuario intenta modificar el email, **When** usa el formulario, **Then** el
   email no se puede editar.

---

### User Story 3 - Cambiar la contraseña (Priority: P2)

Como usuario autenticado, quiero cambiar mi contraseña, para mantener la seguridad de mi cuenta.

**Why this priority**: Mejora la seguridad, pero no bloquea el uso principal del perfil.

**Independent Test**: Abrir el cambio de contraseña, introducir la contraseña actual y una nueva
válida, guardar y comprobar que se acepta. Repetir con una contraseña actual incorrecta.

**Acceptance Scenarios**:

1. **Given** el formulario de cambio de contraseña, **When** el usuario introduce la contraseña
   actual y una nueva de al menos ocho caracteres, **Then** el cambio se acepta y se muestra una
   confirmación.
2. **Given** una contraseña actual incorrecta, **When** el usuario envía el formulario, **Then** ve
   un error comprensible sin cerrar la sesión.
3. **Given** una nueva contraseña demasiado corta, **When** el usuario envía, **Then** ve un error
   junto al campo correspondiente.

---

### User Story 4 - Consultar mis anuncios (Priority: P1)

Como usuario autenticado, quiero consultar los anuncios que he publicado, para revisar mi actividad
y acceder a su detalle.

**Why this priority**: Es parte del valor del perfil y conecta con la gestión de anuncios.

**Independent Test**: Abrir el perfil, consultar la lista de anuncios propios, abrir un detalle y
volver conservando la posición.

**Acceptance Scenarios**:

1. **Given** que el usuario tiene anuncios, **When** consulta la sección de anuncios propios,
   **Then** ve sus anuncios, incluidos los vendidos, con sus datos básicos.
2. **Given** que el usuario pulsa un anuncio propio, **When** se abre el detalle, **Then** puede
   volver a la lista conservando el contexto.
3. **Given** que el usuario no tiene anuncios, **When** consulta la sección, **Then** ve un estado
   vacío con una acción para crear un anuncio.
4. **Given** que el usuario tiene más anuncios que el tamaño de página, **When** llega al final,
   **Then** puede cargar más.

---

### User Story 5 - Acceder a preferencias y sesión desde el perfil (Priority: P2)

Como usuario autenticado, quiero acceder desde mi perfil a mis preferencias, a las notificaciones, a
mi perfil público y al cierre de sesión, para tener mis opciones en un solo lugar.

**Why this priority**: Mejora la organización, pero las acciones ya existen en otras partes de la
aplicación.

**Independent Test**: Comprobar que desde Perfil se puede cambiar el tema, abrir la configuración de
notificaciones, abrir el perfil público propio y cerrar sesión.

**Acceptance Scenarios**:

1. **Given** la sección Perfil, **When** el usuario cambia el tema, **Then** la preferencia se
   conserva.
2. **Given** la sección Perfil, **When** el usuario abre las notificaciones, **Then** accede a su
   configuración.
3. **Given** la sección Perfil, **When** el usuario abre su perfil público, **Then** accede a la
   vista pública propia.
4. **Given** la sección Perfil, **When** el usuario cierra sesión, **Then** vuelve al login y no
   puede regresar a pantallas privadas.

---

### Edge Cases

- La sesión caduca mientras el usuario está en el perfil.
- El perfil no se puede cargar.
- El usuario intenta guardar el perfil sin cambios.
- La contraseña actual es incorrecta.
- La nueva contraseña no cumple la longitud mínima.
- El usuario no tiene anuncios propios.
- La lista de anuncios propios falla o se queda sin páginas.
- El usuario cierra sesión desde el perfil.
- El usuario usa teclado virtual o lector de pantalla.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La sección Perfil MUST exigir una sesión válida y MUST redirigir al login si no existe.
- **FR-002**: La sección MUST mostrar nombre, email, biografía, fecha de alta y resumen de
  valoraciones del usuario autenticado.
- **FR-003**: El email MUST mostrarse solo al propio usuario y MUST NOT poder editarse.
- **FR-004**: El usuario MUST poder editar su nombre y su biografía.
- **FR-005**: El nombre y la biografía MUST validarse antes de guardar y los errores MUST mostrarse
  junto al campo correspondiente.
- **FR-006**: Un guardado correcto MUST actualizar la identidad visible del usuario y MUST mostrar
  una confirmación perceptible.
- **FR-007**: El formulario de cambio de contraseña MUST solicitar la contraseña actual y una nueva
  de al menos ocho caracteres.
- **FR-008**: Una contraseña actual incorrecta MUST mostrar un error comprensible sin cerrar la
  sesión.
- **FR-009**: La sección MUST mostrar los anuncios publicados por el usuario, incluidos los vendidos.
- **FR-010**: La lista de anuncios propios MUST permitir abrir cada detalle, cargar más elementos,
  actualizarse con un gesto de refresco y conservar la posición al volver.
- **FR-011**: La lista de anuncios propios MUST distinguir carga, resultados, vacío y error, y MUST
  ofrecer una acción para crear un anuncio cuando esté vacía.
- **FR-012**: La sección MUST enlazar al perfil público propio.
- **FR-013**: La sección MUST permitir acceder a la configuración de notificaciones.
- **FR-014**: La sección MUST permitir cambiar el tema y conservar la preferencia.
- **FR-015**: La sección MUST permitir cerrar sesión y, al hacerlo, MUST limpiar los datos privados y
  el historial de pantallas.
- **FR-016**: Un error de sesión inválida MUST limpiar el estado privado y solicitar un nuevo acceso.
- **FR-017**: Los formularios MUST adaptarse al teclado virtual, usar el tipo de campo adecuado y
  ser operables con teclado y lector de pantalla.
- **FR-018**: El sistema MUST usar los datos y servicios existentes de perfil y anuncios propios,
  sin ampliar los servicios ni los contratos actuales.

### Scope Boundaries

- La edición de anuncios se especifica en `004-gestion-anuncios`.
- El perfil público de otros usuarios se especifica en `008-perfil-publico`.
- Las valoraciones se especifican en `009-valoraciones`.
- La mensajería se especifica en `007-mensajeria`.
- La autenticación y el cierre de sesión se especifican en `002-autenticacion-sesion`.
- La configuración de notificaciones se especifica en `011-notificaciones-push`.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Perfil propio**: Datos visibles del usuario autenticado, incluidos nombre, email, biografía y
  fecha de alta.
- **Credenciales de cambio**: Contraseña actual y contraseña nueva.
- **Anuncio propio**: Anuncio publicado por el usuario, incluido si está vendido.
- **Resumen de valoraciones**: Puntuación media y número de valoraciones recibidas.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las aperturas del perfil sin sesión terminan en el login.
- **SC-002**: El 100 % de los perfiles revisados muestran nombre, email, biografía, fecha de alta y
  resumen de valoraciones.
- **SC-003**: El 100 % de las ediciones válidas revisadas actualizan el perfil y muestran
  confirmación.
- **SC-004**: El 100 % de las ediciones inválidas revisadas muestran errores junto a los campos y no
  guardan.
- **SC-005**: El 100 % de los cambios de contraseña válidos revisados se aceptan; el 100 % de las
  contraseñas actuales incorrectas muestran error sin cerrar sesión.
- **SC-006**: El 100 % de las listas de anuncios propios revisadas distinguen carga, resultados,
  vacío y error.
- **SC-007**: El 100 % de los anuncios propios revisados permiten abrir su detalle y volver
  conservando la posición.
- **SC-008**: El 100 % de los accesos a preferencias, notificaciones, perfil público y logout desde
  el perfil revisados funcionan.
- **SC-009**: El 100 % de los formularios revisados son operables con teclado y lector de pantalla.

## Dependencies

- `001-app-shell-movil` para la sección Perfil, la navegación y el tema.
- `002-autenticacion-sesion` para la sesión, la identidad y el cierre de sesión.
- `003-catalogo-movil` para el detalle de los anuncios propios.
- `004-gestion-anuncios` para las acciones de gestión de los anuncios propios.
- Datos y servicios existentes de perfil, anuncios y valoraciones.
- Contratos y datos del sistema existente, sin cambios.

## Assumptions

- El perfil propio es una sección principal de la navegación.
- El email es informativo y no editable.
- La nueva contraseña debe tener al menos ocho caracteres.
- El tamaño de página de los anuncios propios es 20.
- Los anuncios vendidos permanecen visibles en la lista propia.
- La preferencia de tema y la configuración de notificaciones se resuelven en sus specs.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Cambio de email, avatar, eliminación de cuenta y recuperación de contraseña.
- Perfil público de otros usuarios.
- Mensajería, valoraciones detalladas y favoritos.
- Edición de anuncios desde esta sección.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
