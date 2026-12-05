# Feature Specification: Gestión de anuncios

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 004-gestion-anuncios descrita en docs/00-contexto-specs.md. Lee también docs/06-crear.md, docs/07-editar.md, docs/08-cancelar-edicion.md, docs/09-eliminar.md y docs/14-estado-anuncio.md. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Crear un anuncio (Priority: P1)

Como usuario autenticado, quiero publicar un anuncio con título, descripción, precio, categoría e
imagen opcional, para poner un artículo a la venta desde el móvil.

**Why this priority**: Publicar anuncios es la acción que alimenta el catálogo y justifica la
aplicación.

**Independent Test**: Abrir la creación desde la sección de anuncios, rellenar datos válidos, enviar
y comprobar que el anuncio aparece en su detalle y en el listado. Repetir con datos inválidos y con
una imagen no válida.

**Acceptance Scenarios**:

1. **Given** que el usuario tiene sesión, **When** abre la creación desde el catálogo, **Then** ve
   un formulario con título, descripción, precio, categoría e imagen opcional.
2. **Given** datos válidos, **When** el usuario envía el formulario, **Then** el anuncio se crea, se
   muestra una confirmación y se abre su detalle.
3. **Given** datos inválidos, **When** el usuario intenta enviar, **Then** ve los errores junto a los
   campos correspondientes y no se crea el anuncio.
4. **Given** una imagen opcional válida, **When** el usuario la selecciona o la captura, **Then** se
   muestra una previsualización y se incluye en el anuncio.

---

### User Story 2 - Editar un anuncio (Priority: P1)

Como autor de un anuncio, quiero editar sus datos y su imagen, para corregir o actualizar la
información publicada.

**Why this priority**: Los anuncios cambian de precio, descripción o imagen, y el autor necesita
mantenerlos actualizados.

**Independent Test**: Abrir la edición de un anuncio propio, modificar un campo, guardar y comprobar
que el detalle y el listado muestran el cambio. Intentar editar un anuncio ajeno.

**Acceptance Scenarios**:

1. **Given** que el usuario es el autor, **When** abre la edición, **Then** el formulario muestra
   los valores actuales del anuncio.
2. **Given** que el usuario modifica un campo, **When** guarda, **Then** solo se aplican los cambios
   y se actualizan el detalle y el listado.
3. **Given** que el usuario no es el autor, **When** intenta editar, **Then** no ve la acción o
   recibe un error de permisos.
4. **Given** que el anuncio ya no existe, **When** el usuario intenta editarlo, **Then** ve un
   estado de no encontrado.

---

### User Story 3 - Cancelar una edición (Priority: P1)

Como autor de un anuncio, quiero cancelar la edición sin guardar los cambios, para dejar el anuncio
exactamente como estaba.

**Why this priority**: Evita cambios accidentales y da control al usuario sobre el formulario.

**Independent Test**: Abrir la edición, modificar un campo, cancelar y comprobar que no se envía
ninguna operación y que el anuncio conserva sus valores originales.

**Acceptance Scenarios**:

1. **Given** una edición con cambios, **When** el usuario cancela, **Then** se le pide confirmación
   antes de descartar.
2. **Given** una edición sin cambios, **When** el usuario cancela, **Then** vuelve a la pantalla
   anterior sin confirmación adicional.
3. **Given** que el usuario cancela, **When** vuelve al detalle, **Then** ve los valores originales y
   no aparece una confirmación de edición correcta.

---

### User Story 4 - Eliminar un anuncio (Priority: P1)

Como autor de un anuncio, quiero eliminarlo con una confirmación previa, para retirarlo
definitivamente de la aplicación.

**Why this priority**: La eliminación es una acción destructiva que debe ser segura y explícita.

**Independent Test**: Abrir un anuncio propio, pulsar eliminar, cancelar la confirmación y comprobar
que sigue existiendo; repetir confirmando y comprobar que desaparece del listado.

**Acceptance Scenarios**:

1. **Given** que el usuario es el autor, **When** pulsa eliminar, **Then** ve una confirmación que
   identifica el anuncio y permite cancelar.
2. **Given** la confirmación, **When** el usuario cancela, **Then** no se elimina nada y el anuncio
   sigue visible.
3. **Given** la confirmación, **When** el usuario confirma, **Then** el anuncio desaparece del
   detalle y del listado, se muestra una confirmación y se vuelve al listado.
4. **Given** que el usuario no es el autor, **When** intenta eliminar, **Then** no ve la acción o
   recibe un error de permisos.

---

### User Story 5 - Cambiar el estado del anuncio (Priority: P2)

Como autor de un anuncio, quiero marcarlo como vendido o volver a ponerlo disponible, para reflejar
su situación real sin eliminarlo.

**Why this priority**: Mejora la gestión del inventario, pero el recorrido principal de crear,
editar y eliminar ya funciona sin esta acción.

**Independent Test**: Marcar un anuncio propio como vendido, comprobar que desaparece del listado
por defecto y que sigue accesible por su detalle; volver a ponerlo disponible.

**Acceptance Scenarios**:

1. **Given** un anuncio disponible del autor, **When** lo marca como vendido, **Then** se pide
   confirmación y, al confirmar, se actualiza el detalle y el listado.
2. **Given** un anuncio vendido del autor, **When** lo marca como disponible, **Then** reaparece en
   el listado por defecto.
3. **Given** que el usuario no es el autor, **When** intenta cambiar el estado, **Then** no ve la
   acción o recibe un error de permisos.

---

### Edge Cases

- El usuario intenta crear un anuncio sin sesión o con la sesión caducada.
- El usuario envía dos veces el mismo formulario.
- El usuario selecciona una imagen con formato no admitido o de más de 5 MB.
- El usuario intenta guardar una edición sin cambios.
- El usuario intenta eliminar la imagen sin subir otra.
- El usuario abandona un formulario con cambios sin guardar.
- El usuario cancela una edición o una eliminación.
- El anuncio se elimina mientras el detalle está abierto.
- El usuario cambia el estado de un anuncio y vuelve al listado.
- La conexión falla durante una operación.
- El usuario usa el teclado virtual o un lector de pantalla en los formularios.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST permitir crear un anuncio solo a usuarios autenticados.
- **FR-002**: El formulario de creación MUST incluir título, descripción, precio, categoría e imagen
  opcional.
- **FR-003**: El título MUST ser obligatorio y MUST NOT superar los 150 caracteres.
- **FR-004**: La descripción MUST ser obligatoria y MUST NOT superar los 5000 caracteres.
- **FR-005**: El precio MUST ser obligatorio, no negativo, MUST NOT superar 99999999.99 y MUST tener
  como máximo dos decimales.
- **FR-006**: La categoría MUST ser obligatoria y MUST seleccionarse del catálogo real.
- **FR-007**: La imagen MUST ser opcional y MUST admitir JPEG, PNG o WebP de hasta 5 MB.
- **FR-008**: El usuario MUST poder seleccionar una imagen o capturarla con la cámara cuando el
  dispositivo lo permita.
- **FR-009**: El sistema MUST NOT solicitar ni permitir editar el autor del anuncio; el autor MUST
  obtenerse de la sesión.
- **FR-010**: Durante la creación MUST mostrarse un estado de envío y MUST impedirse el doble envío.
- **FR-011**: Una creación correcta MUST mostrar una confirmación, abrir el detalle del anuncio y
  actualizar el listado sin recarga manual.
- **FR-012**: Los errores de validación MUST mostrarse junto al campo correspondiente.
- **FR-013**: La edición MUST estar disponible solo para el autor del anuncio.
- **FR-014**: El formulario de edición MUST cargar los valores actuales del anuncio.
- **FR-015**: La edición MUST enviar solo los campos modificados.
- **FR-016**: Si no hay cambios ni imagen nueva, el sistema MUST NOT enviar la operación.
- **FR-017**: La imagen actual MUST mostrarse y MUST poder sustituirse por otra; MUST NOT permitirse
  dejarla vacía sin subir una nueva.
- **FR-018**: Una edición correcta MUST actualizar el detalle y el listado y MUST mostrar una
  confirmación perceptible.
- **FR-019**: La cancelación de una edición MUST ser local, MUST NOT enviar operaciones y MUST
  restaurar los valores originales.
- **FR-020**: Si hay cambios sin guardar, cancelar MUST pedir confirmación; si no los hay, MUST
  salir sin confirmación adicional.
- **FR-021**: Cancelar MUST descartar la imagen nueva, eliminar errores pendientes y no mostrar una
  confirmación de edición correcta.
- **FR-022**: La eliminación MUST estar disponible solo para el autor y MUST pedir confirmación
  explícita identificando el anuncio.
- **FR-023**: Cancelar la eliminación MUST NOT modificar el anuncio ni el listado.
- **FR-024**: Al confirmar la eliminación, el sistema MUST mostrar un estado de envío y MUST impedir
  el doble envío.
- **FR-025**: Una eliminación correcta MUST retirar el anuncio del detalle y del listado, MUST
  mostrar una confirmación y MUST volver al listado.
- **FR-026**: El cambio de estado MUST estar disponible solo para el autor y MUST permitir alternar
  entre disponible y vendido.
- **FR-027**: Antes de marcar un anuncio como vendido MUST pedirse confirmación.
- **FR-028**: Un cambio de estado correcto MUST actualizar el detalle y el listado; un anuncio
  vendido MUST desaparecer del listado por defecto y MUST seguir accesible por su detalle.
- **FR-029**: Los errores de permisos, recurso no encontrado, sesión inválida y conexión MUST
  mostrarse con mensajes comprensibles.
- **FR-030**: Los formularios MUST adaptarse al teclado virtual, usar el tipo de campo adecuado y
  mostrar los errores junto al campo.
- **FR-031**: Los formularios y acciones MUST ser operables con teclado y lector de pantalla.
- **FR-032**: El sistema MUST usar los servicios y datos existentes de anuncios y categorías, sin
  ampliar los servicios ni los contratos actuales.

### Scope Boundaries

- Añadir o quitar favoritos se especifica en `005-favoritos-tabs`.
- La mensajería se especifica en `007-mensajeria`.
- El perfil y el perfil público se especifican en `006-perfil` y `008-perfil-publico`.
- Las valoraciones se especifican en `009-valoraciones`.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Anuncio**: Artículo con título, descripción, precio, categoría, imagen, estado y autor.
- **Imagen del anuncio**: Recurso opcional que puede sustituirse, pero no eliminarse sin una nueva.
- **Categoría**: Clasificación obligatoria obtenida del catálogo real.
- **Estado del anuncio**: Disponible o vendido.
- **Autor**: Usuario autenticado que crea y gestiona el anuncio.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las creaciones válidas revisadas crean el anuncio, muestran confirmación y
  abren su detalle.
- **SC-002**: El 100 % de las creaciones inválidas revisadas muestran errores junto a los campos y no
  crean el anuncio.
- **SC-003**: El 100 % de las ediciones válidas revisadas actualizan el detalle y el listado sin
  recarga manual.
- **SC-004**: El 100 % de las cancelaciones de edición revisadas no envían operaciones y restauran
  los valores originales.
- **SC-005**: El 100 % de las eliminaciones confirmadas revisadas retiran el anuncio del detalle y
  del listado.
- **SC-006**: El 100 % de las cancelaciones de eliminación revisadas conservan el anuncio.
- **SC-007**: El 100 % de los cambios de estado revisados actualizan el detalle y el listado.
- **SC-008**: El 100 % de los intentos de gestión sobre anuncios ajenos revisados se bloquean o
  muestran error de permisos.
- **SC-009**: El 100 % de los formularios revisados muestran estado de envío y bloquean el doble
  envío.
- **SC-010**: El 100 % de los formularios revisados son operables con teclado y lector de pantalla.
- **SC-011**: El 100 % de los errores de validación revisados se muestran junto al campo
  correspondiente.

## Dependencies

- `001-app-shell-movil` para navegación, estados y estructura de pantallas.
- `002-autenticacion-sesion` para el acceso privado y la identidad del autor.
- `003-catalogo-movil` para el listado y el detalle donde se muestran los cambios.
- Datos existentes de anuncios y categorías.
- Contratos y datos del sistema existente, sin cambios.

## Assumptions

- La imagen es opcional; si no se selecciona, el anuncio se crea sin imagen.
- La cámara se ofrece cuando el dispositivo la soporta; en su defecto, se usa el selector de
  archivo.
- El autor se obtiene de la sesión y no se muestra como campo editable.
- La edición envía solo los campos modificados.
- No se puede eliminar la imagen sin sustituirla.
- El cambio de estado se realiza desde el detalle.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Favoritos, mensajería, perfil, perfil público y valoraciones.
- Subida de varias imágenes.
- Eliminación de la imagen sin sustituirla.
- Historial de cambios de estado, programación de venta, papelera y restauración.
- Edición colaborativa o edición de anuncios ajenos.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
