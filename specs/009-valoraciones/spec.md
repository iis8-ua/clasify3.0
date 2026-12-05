# Feature Specification: Valoraciones

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 009-valoraciones descrita en docs/00-contexto-specs.md. Lee también docs/19-valoraciones.md. Usa los endpoints existentes de valoraciones. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Valorar a otro usuario (Priority: P1)

Como usuario autenticado, quiero valorar a otro usuario con una puntuación y un comentario, para
aportar confianza a la comunidad.

**Why this priority**: Es la acción principal de reputación y alimenta el resumen de valoraciones
que se muestra en los perfiles.

**Independent Test**: Abrir el perfil público de otro usuario, crear una valoración con puntuación y
comentario, y comprobar que aparece en las valoraciones recibidas.

**Acceptance Scenarios**:

1. **Given** el perfil público de otro usuario, **When** el usuario abre el formulario de valoración,
   **Then** puede elegir una puntuación de 1 a 5 y escribir un comentario opcional.
2. **Given** una puntuación válida y un comentario de hasta 500 caracteres, **When** el usuario
   guarda, **Then** la valoración se crea y se actualizan el perfil y las listas.
3. **Given** una puntuación fuera de rango o un comentario demasiado largo, **When** el usuario
   intenta guardar, **Then** ve el error correspondiente y no se guarda.
4. **Given** que el usuario no tiene sesión, **When** intenta valorar, **Then** se le solicita
   iniciar sesión.

---

### User Story 2 - Actualizar mi valoración (Priority: P2)

Como usuario autenticado, quiero actualizar una valoración que ya he hecho, para corregir mi opinión.

**Why this priority**: Permite mantener la reputación actualizada, pero la creación ya aporta el
valor principal.

**Independent Test**: Abrir el perfil público de un usuario ya valorado, cambiar la puntuación o el
comentario y comprobar que se actualiza la valoración existente.

**Acceptance Scenarios**:

1. **Given** una valoración existente del usuario, **When** abre el formulario, **Then** ve los
   valores actuales.
2. **Given** una valoración existente, **When** el usuario cambia la puntuación o el comentario y
   guarda, **Then** la valoración se actualiza sin duplicarse.
3. **Given** que la actualización falla por permisos o sesión, **When** el usuario guarda, **Then**
   ve un mensaje comprensible.

---

### User Story 3 - Eliminar mi valoración (Priority: P2)

Como usuario autenticado, quiero eliminar una valoración que he hecho, para retirar mi opinión.

**Why this priority**: Completa la gestión de la propia reputación, aunque no es necesaria para el
recorrido básico.

**Independent Test**: Abrir una valoración propia, pulsar eliminar, cancelar la confirmación y
comprobar que sigue existiendo; repetir confirmando y comprobar que desaparece.

**Acceptance Scenarios**:

1. **Given** una valoración propia, **When** el usuario pulsa eliminar, **Then** ve una confirmación
   que identifica la valoración y permite cancelar.
2. **Given** la confirmación, **When** el usuario cancela, **Then** la valoración permanece.
3. **Given** la confirmación, **When** el usuario confirma, **Then** la valoración desaparece y se
   actualizan el perfil y las listas.

---

### User Story 4 - Consultar valoraciones recibidas y escritas (Priority: P1)

Como usuario autenticado, quiero consultar las valoraciones que he recibido y las que he escrito,
para conocer mi reputación y gestionar mis opiniones.

**Why this priority**: La consulta de valoraciones es el valor visible del sistema de reputación.

**Independent Test**: Abrir el perfil propio, comprobar las valoraciones recibidas y escritas,
abrir el perfil público de un autor y volver conservando la posición.

**Acceptance Scenarios**:

1. **Given** el perfil propio, **When** el usuario consulta sus valoraciones, **Then** ve las
   recibidas y las escritas.
2. **Given** el perfil público de otro usuario, **When** el usuario lo consulta, **Then** ve las
   valoraciones recibidas de solo lectura.
3. **Given** que hay más valoraciones que el tamaño de página, **When** el usuario llega al final,
   **Then** puede cargar más.
4. **Given** que no hay valoraciones, **When** el usuario consulta la lista, **Then** ve un estado
   vacío comprensible.

---

### Edge Cases

- El usuario intenta valorarse a sí mismo.
- El usuario valora sin sesión.
- La puntuación está fuera de 1 a 5.
- El comentario supera los 500 caracteres.
- La valoración ya existe y se actualiza.
- La valoración se elimina y se recarga la lista.
- La lista de valoraciones falla o no tiene datos.
- Falla la carga de una página adicional.
- El usuario abre el perfil público del autor desde una valoración.
- El usuario usa teclado o lector de pantalla.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST permitir valorar a otro usuario solo con una sesión válida.
- **FR-002**: El formulario de valoración MUST ofrecer una puntuación obligatoria de 1 a 5 y un
  comentario opcional de hasta 500 caracteres.
- **FR-003**: El sistema MUST impedir que un usuario se valore a sí mismo.
- **FR-004**: Una valoración válida MUST crearse y MUST actualizar el perfil y las listas afectadas.
- **FR-005**: Si el usuario ya tiene una valoración para ese usuario, guardar MUST actualizarla sin
  duplicarla.
- **FR-006**: El formulario de actualización MUST cargar los valores actuales de la valoración.
- **FR-007**: El usuario MUST poder eliminar su propia valoración con confirmación explícita.
- **FR-008**: Cancelar la eliminación MUST NOT modificar la valoración.
- **FR-009**: El perfil propio MUST mostrar las valoraciones recibidas y las escritas.
- **FR-010**: El perfil público MUST mostrar las valoraciones recibidas de solo lectura.
- **FR-011**: Las listas de valoraciones MUST usar paginación móvil, MUST mostrar un mensaje de fin
  y MUST conservar los elementos ya cargados si falla una página adicional.
- **FR-012**: Las listas MUST distinguir carga, resultados, vacío y error, y MUST ofrecer reintento
  cuando sea posible.
- **FR-013**: Las valoraciones MUST enlazar al perfil público del autor.
- **FR-014**: Los errores de validación MUST mostrarse junto al campo correspondiente.
- **FR-015**: Los errores de sesión, permisos y recurso no encontrado MUST mostrarse con mensajes
  comprensibles.
- **FR-016**: Al cerrar sesión, el sistema MUST limpiar las valoraciones del usuario anterior.
- **FR-017**: El formulario y las listas MUST ser operables con teclado y lector de pantalla.
- **FR-018**: El sistema MUST usar los datos y servicios existentes de valoraciones, sin ampliar los
  servicios ni los contratos actuales.

### Scope Boundaries

- El perfil propio se especifica en `006-perfil`.
- El perfil público se especifica en `008-perfil-publico`.
- La mensajería se especifica en `007-mensajeria`.
- Las notificaciones push por nuevas valoraciones se especifican en `011-notificaciones-push`.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Valoración**: Puntuación y comentario de un usuario sobre otro.
- **Puntuación**: Valor entero de 1 a 5.
- **Comentario**: Texto opcional de hasta 500 caracteres.
- **Usuario valorado**: Persona que recibe la valoración.
- **Usuario autor**: Persona que escribe la valoración.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las valoraciones válidas revisadas se crean y se reflejan en el perfil y
  en las listas.
- **SC-002**: El 100 % de las valoraciones inválidas revisadas muestran el error correspondiente y
  no se guardan.
- **SC-003**: El 100 % de los intentos de valorarse a sí mismo revisados se bloquean.
- **SC-004**: El 100 % de las actualizaciones de valoración revisadas actualizan la existente sin
  duplicarla.
- **SC-005**: El 100 % de las eliminaciones confirmadas revisadas retiran la valoración; las
  cancelaciones la conservan.
- **SC-006**: El 100 % de los perfiles propios revisados muestran valoraciones recibidas y escritas.
- **SC-007**: El 100 % de los perfiles públicos revisados muestran valoraciones recibidas de solo
  lectura.
- **SC-008**: El 100 % de las listas revisadas distinguen carga, resultados, vacío y error.
- **SC-009**: El 100 % de los formularios y listas revisados son operables con teclado y lector de
  pantalla.

## Dependencies

- `001-app-shell-movil` para la navegación y los estados base.
- `002-autenticacion-sesion` para el acceso privado y la identidad del usuario.
- `006-perfil` para las valoraciones recibidas y escritas en el perfil propio.
- `008-perfil-publico` para el perfil donde se valora y se consultan las valoraciones.
- Datos y servicios existentes de valoraciones.
- Contratos y datos del sistema existente, sin cambios.

## Assumptions

- Cada usuario puede tener una valoración activa por cada usuario valorado.
- La puntuación es un entero de 1 a 5.
- El comentario es opcional y no supera los 500 caracteres.
- El tamaño de página de las listas es 20.
- Las valoraciones son públicas para usuarios autenticados.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Moderación de valoraciones.
- Respuestas a valoraciones.
- Votos de utilidad.
- Valoraciones anónimas.
- Valoraciones de anuncios.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
