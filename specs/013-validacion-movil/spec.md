# Feature Specification: Validación móvil y evidencias

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 013-validacion-movil descrita en docs/00-contexto-specs.md. Lee también docs/23-validacion-movil.md. No implementes funcionalidad nueva; documenta y ejecuta las comprobaciones."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Repetir las comprobaciones (Priority: P1)

Como evaluador, quiero disponer de pasos, datos y resultados documentados, para poder repetir las
comprobaciones de la aplicación móvil sin depender de explicaciones verbales.

**Why this priority**: La validación es un requisito de la práctica y demuestra que la aplicación
funciona más allá de una demostración puntual.

**Independent Test**: Seguir la documentación de validación desde un entorno limpio, ejecutar las
comprobaciones descritas y obtener los resultados esperados.

**Acceptance Scenarios**:

1. **Given** la documentación de validación, **When** el evaluador la consulta, **Then** encuentra
   pasos, datos, resultados esperados y resultados obtenidos.
2. **Given** el entorno preparado, **When** el evaluador ejecuta una comprobación, **Then** puede
   reproducirla siguiendo las instrucciones.
3. **Given** una comprobación fallida, **When** el evaluador la revisa, **Then** encuentra el error
   documentado y su causa o limitación.

---

### User Story 2 - Ejecutar el recorrido completo en un dispositivo o emulador (Priority: P1)

Como usuario, quiero que el recorrido completo funcione en un dispositivo móvil real o en un
emulador, para comprobar que la experiencia móvil es real y no solo una vista de escritorio.

**Why this priority**: La práctica exige comprobar la app en un entorno móvil, no únicamente en el
navegador de escritorio.

**Independent Test**: Ejecutar el recorrido completo en un dispositivo o emulador y grabar un vídeo
con los pasos.

**Acceptance Scenarios**:

1. **Given** un dispositivo o emulador, **When** el evaluador inicia sesión, **Then** accede a la
   aplicación y puede navegar por sus secciones.
2. **Given** el recorrido completo, **When** el evaluador crea, localiza, consulta, edita y elimina
   un anuncio, **Then** cada paso se completa contra el sistema real.
3. **Given** el final del recorrido, **When** el evaluador cierra sesión, **Then** no puede volver a
   pantallas privadas.
4. **Given** el recorrido, **When** se revisa la evidencia, **Then** existe un vídeo y se documenta
   el dispositivo o emulador utilizado.

---

### User Story 3 - Validar las ampliaciones (Priority: P2)

Como evaluador, quiero comprobar la instalación, las notificaciones y la cámara en un entorno móvil,
para verificar las ampliaciones implementadas.

**Why this priority**: Las ampliaciones aportan puntuación adicional y necesitan evidencias propias.

**Independent Test**: Instalar la aplicación, comprobar el mensaje sin conexión, recibir las
notificaciones y usar la cámara en un emulador o dispositivo.

**Acceptance Scenarios**:

1. **Given** la aplicación instalable, **When** el evaluador la instala, **Then** se abre en modo
   independiente y muestra el mensaje sin conexión cuando corresponde.
2. **Given** las notificaciones activas, **When** ocurre un evento de favorito, mensaje o
   valoración, **Then** el destinatario recibe el aviso y se documenta el resultado.
3. **Given** la app nativa, **When** el evaluador usa la cámara, **Then** la imagen se adjunta al
   anuncio y se documenta el permiso concedido o denegado.
4. **Given** una ampliación no implementada, **When** se revisa la documentación, **Then** aparece
   como no aplicable o fuera de alcance, sin presentar resultados ficticios.

---

### User Story 4 - Registrar resultados y limitaciones (Priority: P1)

Como evaluador, quiero consultar los resultados reales y las limitaciones conocidas, para valorar el
estado de la entrega con transparencia.

**Why this priority**: La entrega debe distinguir lo que funciona de lo que no y no ocultar errores.

**Independent Test**: Revisar el documento de validación y el README y comprobar que los resultados y
las limitaciones coinciden con lo observado.

**Acceptance Scenarios**:

1. **Given** una comprobación ejecutada, **When** se registra, **Then** queda constancia del
   comando, el entorno, el dispositivo o emulador y el resultado.
2. **Given** un error conocido, **When** se revisa el README, **Then** aparece en la sección de
   limitaciones.
3. **Given** la entrega, **When** se revisan las evidencias, **Then** no se presentan resultados
   hipotéticos.

---

### Edge Cases

- La base de datos de pruebas no está preparada.
- El sistema real no está arrancado.
- El dispositivo o emulador no está disponible.
- Una comprobación falla por un error conocido.
- Una ampliación no se ha implementado.
- La conexión se pierde durante una comprobación.
- El vídeo o las capturas no se han generado.
- El evaluador repite el recorrido en otro entorno.
- El usuario usa teclado o lector de pantalla durante la comprobación.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La validación MUST documentarse en un registro específico con fecha, entorno,
  dispositivo o emulador y resultados.
- **FR-002**: Cada comprobación MUST indicar los pasos, los datos utilizados, el resultado esperado y
  el resultado obtenido.
- **FR-003**: Las comprobaciones automatizadas MUST indicar cómo ejecutarlas y sus resultados.
- **FR-004**: La validación MUST cubrir login correcto e incorrecto, redirección al login sin sesión
  y cierre de sesión.
- **FR-005**: La validación MUST cubrir el botón atrás en la navegación y después del cierre de
  sesión.
- **FR-006**: La validación MUST cubrir listado con datos, listado vacío y error de carga.
- **FR-007**: La validación MUST cubrir la carga de páginas sucesivas, el fin del listado y el fallo
  de una página adicional.
- **FR-008**: La validación MUST cubrir el refresco de listados.
- **FR-009**: La validación MUST cubrir creación, edición, cancelación de edición, eliminación y
  cancelación de eliminación.
- **FR-010**: La validación MUST cubrir la actualización del listado y del detalle después de crear,
  editar o eliminar.
- **FR-011**: La validación MUST cubrir los permisos de autor.
- **FR-012**: La validación MUST cubrir formularios con datos válidos e inválidos y el tipo de
  teclado.
- **FR-013**: La validación MUST cubrir la persistencia y recuperación de la sesión y el tratamiento
  de una sesión inválida.
- **FR-014**: La validación MUST ejecutar el recorrido completo contra el sistema real en un
  dispositivo o emulador.
- **FR-015**: El recorrido completo MUST incluir inicio de sesión, creación, localización en el
  listado, detalle, edición, eliminación y cierre de sesión.
- **FR-016**: MUST grabarse un vídeo del recorrido completo y vídeos específicos de las ampliaciones
  implementadas.
- **FR-017**: La documentación MUST indicar el dispositivo o emulador, cómo se accedió a la
  aplicación, los datos o usuario necesarios y los resultados obtenidos.
- **FR-018**: Si se modifica el sistema existente, MUST ejecutarse su suite de pruebas y registrarse
  el resultado.
- **FR-019**: Los errores conocidos MUST documentarse en la sección de limitaciones del README.
- **FR-020**: No se admiten resultados hipotéticos ni tablas de validación sin evidencia.
- **FR-021**: La validación MUST comprobar la accesibilidad básica de la navegación y los
  formularios.
- **FR-022**: Si una ampliación no se implementa, MUST documentarse como no aplicable o fuera de
  alcance.

### Scope Boundaries

- La validación no implementa funcionalidad nueva.
- Las comprobaciones se ejecutan contra el sistema real, no contra datos simulados.
- La validación de las ampliaciones se limita a las que se hayan implementado.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Evidencia**: Registro de una comprobación con pasos, datos, resultado esperado y resultado
  obtenido.
- **Recorrido completo**: Secuencia de inicio de sesión, creación, localización, detalle, edición,
  eliminación y cierre de sesión.
- **Dispositivo o emulador**: Entorno móvil utilizado para la comprobación.
- **Vídeo**: Grabación del recorrido o de una ampliación.
- **Limitación conocida**: Error o restricción documentada en el README.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los casos mínimos revisados tienen pasos, datos, resultado esperado y
  resultado obtenido documentados.
- **SC-002**: El 100 % de las comprobaciones automatizadas revisadas indican cómo ejecutarlas y su
  resultado.
- **SC-003**: El recorrido completo se ejecuta en un dispositivo o emulador contra el sistema real y
  queda documentado.
- **SC-004**: Existe un vídeo del recorrido completo y vídeos de las ampliaciones implementadas.
- **SC-005**: El 100 % de los fallos conocidos revisados aparecen en las limitaciones del README.
- **SC-006**: El 100 % de las comprobaciones revisadas pueden repetirse siguiendo la documentación.
- **SC-007**: El 100 % de las comprobaciones revisadas se realizan en entorno móvil, no solo en el
  navegador de escritorio.
- **SC-008**: El 100 % de las comprobaciones de accesibilidad revisadas confirman el uso con teclado
  y lector de pantalla.
- **SC-009**: El 0 % de los resultados presentados son hipotéticos o sin evidencia.

## Dependencies

- Todas las specs `001` a `012`.
- Sistema real y base de datos de pruebas preparados.
- Usuarios de prueba del seed.
- Dispositivo móvil real o emulador.
- Herramientas de prueba y grabación disponibles.
- Documentación `README.md` y `docs/validacion-p5.md`.

## Assumptions

- El sistema real puede arrancarse y la base de datos de pruebas puede prepararse.
- Los usuarios de prueba del seed están disponibles.
- Se dispone de un dispositivo móvil o emulador para el recorrido.
- Se pueden grabar vídeos o capturas de pantalla.
- Las ampliaciones que no se implementen se documentan como no aplicables.
- Las pruebas automatizadas pueden ser parciales; la comprobación en dispositivo o emulador es
  obligatoria.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Integración continua o despliegue automatizado.
- Pruebas de carga o estrés.
- Auditoría de seguridad.
- Pruebas en varios modelos de dispositivo.
- Publicación en tiendas de aplicaciones.
- Implementación de funcionalidad nueva.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
