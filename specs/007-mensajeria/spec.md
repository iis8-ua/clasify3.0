# Feature Specification: Mensajería

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 007-mensajeria descrita en docs/00-contexto-specs.md. Lee también docs/17-mensajeria.md. Usa los endpoints existentes de conversaciones y mensajes. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Contactar con un vendedor (Priority: P1)

Como usuario autenticado, quiero contactar con el vendedor de un anuncio, para resolver dudas o
acordar una compra.

**Why this priority**: Es el punto de entrada de la mensajería y conecta el catálogo con la
comunicación entre usuarios.

**Independent Test**: Abrir el detalle de un anuncio ajeno, pulsar contactar, escribir un mensaje y
comprobar que se abre la conversación.

**Acceptance Scenarios**:

1. **Given** un anuncio ajeno, **When** el usuario pulsa contactar, **Then** se inicia o recupera
   una conversación con el vendedor.
2. **Given** una conversación existente, **When** el usuario vuelve a contactar, **Then** se abre la
   conversación existente en lugar de crear una duplicada.
3. **Given** que el usuario es el autor del anuncio, **When** consulta el detalle, **Then** no ve la
   acción de contactar como disponible.

---

### User Story 2 - Consultar la bandeja de conversaciones (Priority: P1)

Como usuario autenticado, quiero ver mis conversaciones con el anuncio, la contraparte y el último
mensaje, para saber con quién hablo y qué hay pendiente.

**Why this priority**: La bandeja es la pantalla principal de la mensajería.

**Independent Test**: Abrir la sección Mensajes con varias conversaciones y comprobar que se muestran
el anuncio, la contraparte, el último mensaje y los no leídos.

**Acceptance Scenarios**:

1. **Given** que el usuario tiene conversaciones, **When** abre la sección Mensajes, **Then** ve
   cada conversación con anuncio, contraparte, último mensaje y no leídos.
2. **Given** que no hay conversaciones, **When** abre la sección, **Then** ve un estado vacío
   comprensible.
3. **Given** que la bandeja se está cargando, **When** el usuario espera, **Then** ve un estado de
   carga; si falla, ve un error con reintento.

---

### User Story 3 - Leer y responder un hilo (Priority: P1)

Como usuario autenticado, quiero leer los mensajes de una conversación y responder, para mantener la
comunicación con la otra persona.

**Why this priority**: Sin la lectura y el envío de mensajes, la bandeja no aporta valor.

**Independent Test**: Abrir una conversación, leer los mensajes, enviar uno nuevo y comprobar que
aparece en el hilo y que la bandeja se actualiza.

**Acceptance Scenarios**:

1. **Given** una conversación, **When** el usuario la abre, **Then** ve los mensajes ordenados y
   puede cargar mensajes anteriores.
2. **Given** el hilo abierto, **When** el usuario envía un mensaje de texto válido, **Then** el
   mensaje aparece en el hilo y la bandeja refleja la actualización.
3. **Given** un mensaje vacío o demasiado largo, **When** el usuario intenta enviarlo, **Then** ve
   un error y no se envía.
4. **Given** que el envío falla por conexión, **When** el usuario intenta enviar, **Then** ve un
   mensaje comprensible y puede reintentar.

---

### User Story 4 - Ver últimos mensajes en el detalle (Priority: P2)

Como participante en una conversación, quiero ver los últimos mensajes en el detalle del anuncio,
para retomar la conversación sin buscar la bandeja.

**Why this priority**: Mejora la continuidad, pero la mensajería ya funciona desde la sección
Mensajes.

**Independent Test**: Abrir el detalle de un anuncio con conversación activa y comprobar que se
muestran los últimos mensajes para los participantes.

**Acceptance Scenarios**:

1. **Given** que el usuario participa en una conversación del anuncio, **When** abre el detalle,
   **Then** ve los últimos mensajes de esa conversación.
2. **Given** que el usuario no participa en la conversación, **When** abre el detalle, **Then** no
   ve mensajes privados de otras personas.

---

### Edge Cases

- La sección Mensajes se abre sin sesión.
- La bandeja está vacía.
- La bandeja o el hilo tienen más de una página.
- Falla la carga de la bandeja o de los mensajes.
- Falla el envío de un mensaje.
- El usuario envía dos veces el mismo mensaje.
- El anuncio asociado a la conversación ya no existe.
- El usuario intenta abrir una conversación ajena.
- El usuario cierra sesión con la bandeja abierta.
- El usuario usa teclado virtual o lector de pantalla.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST ofrecer una sección Mensajes accesible desde la navegación principal.
- **FR-002**: La sección Mensajes MUST exigir una sesión válida y MUST redirigir al login si no
  existe.
- **FR-003**: La bandeja MUST mostrar las conversaciones con anuncio, contraparte, último mensaje y
  número de no leídos.
- **FR-004**: La bandeja MUST permitir abrir cada conversación.
- **FR-005**: El hilo MUST mostrar los mensajes de la conversación y MUST permitir cargar mensajes
  anteriores.
- **FR-006**: El usuario MUST poder enviar mensajes de texto de hasta 1000 caracteres.
- **FR-007**: El sistema MUST impedir el envío de mensajes vacíos o demasiado largos y MUST mostrar
  el error correspondiente.
- **FR-008**: El envío MUST mostrar un estado de envío y MUST impedir el doble envío.
- **FR-009**: Un envío correcto MUST actualizar el hilo y la bandeja sin recargar manualmente.
- **FR-010**: Desde el detalle de un anuncio ajeno, el usuario MUST poder iniciar o recuperar una
  conversación con el vendedor.
- **FR-011**: La acción de contactar MUST NOT estar disponible para el autor del anuncio.
- **FR-012**: Para los participantes, el detalle del anuncio SHOULD mostrar los últimos mensajes de
  la conversación.
- **FR-013**: La bandeja y el hilo MUST distinguir carga, resultados, vacío y error, y MUST ofrecer
  reintento cuando sea posible.
- **FR-014**: La bandeja y el hilo MUST permitir cargar más elementos al llegar al final.
- **FR-015**: La bandeja y el hilo MUST conservar su posición al abrir un detalle o volver.
- **FR-016**: Los enlaces a la contraparte MUST abrir su perfil público.
- **FR-017**: Al cerrar sesión, el sistema MUST limpiar las conversaciones y los mensajes del usuario
  anterior.
- **FR-018**: Los errores de sesión, permisos, recurso no encontrado y conexión MUST mostrarse con
  mensajes comprensibles.
- **FR-019**: La bandeja, el hilo y el formulario de envío MUST ser operables con teclado y lector de
  pantalla.
- **FR-020**: El sistema MUST usar los datos y servicios existentes de conversaciones y mensajes,
  sin ampliar los servicios ni los contratos actuales.

### Scope Boundaries

- El detalle del anuncio se especifica en `003-catalogo-movil`.
- El perfil público se especifica en `008-perfil-publico`.
- Las notificaciones push se especifican en `011-notificaciones-push`.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Conversación**: Relación entre un anuncio y dos participantes, con un identificador y un estado
  de lectura.
- **Mensaje**: Texto enviado dentro de una conversación, con autor, fecha y contenido.
- **Participante**: Usuario que interviene en la conversación.
- **Anuncio asociado**: Anuncio sobre el que se inicia la conversación.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las aperturas de Mensajes sin sesión terminan en el login.
- **SC-002**: El 100 % de las bandejas revisadas muestran anuncio, contraparte, último mensaje y no
  leídos.
- **SC-003**: El 100 % de las conversaciones revisadas permiten abrir el hilo y leer sus mensajes.
- **SC-004**: El 100 % de los mensajes válidos revisados se envían y aparecen en el hilo y en la
  bandeja.
- **SC-005**: El 100 % de los mensajes vacíos o demasiado largos revisados se bloquean con error.
- **SC-006**: El 100 % de los contactos desde el detalle revisados abren una conversación nueva o
  existente sin duplicarla.
- **SC-007**: El 100 % de los intentos de abrir conversaciones ajenas revisados se bloquean.
- **SC-008**: El 100 % de los cierres de sesión revisados limpian conversaciones y mensajes.
- **SC-009**: El 100 % de las bandejas, hilos y formularios revisados son operables con teclado y
  lector de pantalla.

## Dependencies

- `001-app-shell-movil` para la sección Mensajes y la navegación.
- `002-autenticacion-sesion` para el acceso privado y la identidad del usuario.
- `003-catalogo-movil` para el detalle desde el que se contacta.
- `008-perfil-publico` para los enlaces a la contraparte.
- Datos y servicios existentes de conversaciones y mensajes.
- Contratos y datos del sistema existente, sin cambios.

## Assumptions

- La mensajería es de texto y sin tiempo real.
- El límite de cada mensaje es de 1000 caracteres.
- La bandeja y el hilo usan paginación móvil con tamaño de página 20.
- Una conversación se identifica por el anuncio y los participantes.
- Los últimos mensajes del detalle solo se muestran a los participantes.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Mensajería en tiempo real.
- Adjuntos, imágenes o audio en mensajes.
- Conversaciones grupales.
- Notificaciones push y por email.
- Búsqueda dentro de conversaciones.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
