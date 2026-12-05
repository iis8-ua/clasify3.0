# Feature Specification: Aplicación nativa y cámara

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 012-capacitor descrita en docs/00-contexto-specs.md. Lee también docs/22-capacitor.md. No modifiques el backend salvo los orígenes CORS necesarios."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Capturar una foto para un anuncio (Priority: P1)

Como usuario de la aplicación nativa, quiero hacer una foto con la cámara del móvil al crear o
editar un anuncio, para publicar una imagen real del artículo de forma cómoda.

**Why this priority**: Es el uso principal del apartado y conecta una capacidad del dispositivo con
el dominio de anuncios.

**Independent Test**: Abrir la creación de un anuncio en la app nativa, capturar una foto, comprobar
la previsualización, guardar y verificar que la imagen aparece en el anuncio.

**Acceptance Scenarios**:

1. **Given** la creación o edición de un anuncio, **When** el usuario elige usar la cámara, **Then**
   se explica el uso y se solicita el permiso correspondiente.
2. **Given** el permiso concedido, **When** el usuario captura una foto, **Then** la imagen se
   previsualiza y se incluye en el anuncio.
3. **Given** una imagen capturada, **When** el usuario guarda el anuncio, **Then** la imagen se
   conserva y se muestra en el detalle.

---

### User Story 2 - Gestionar el permiso denegado (Priority: P1)

Como usuario, quiero que la aplicación me explique qué ocurre si deniego el permiso de cámara, para
poder seguir publicando con otra imagen.

**Why this priority**: La denegación de permisos es un caso habitual y no debe bloquear la creación
del anuncio.

**Independent Test**: Denegar el permiso de cámara, comprobar el mensaje y usar la galería o el
selector de archivo para completar el anuncio.

**Acceptance Scenarios**:

1. **Given** que el usuario deniega el permiso de cámara, **When** intenta usar la cámara, **Then**
   ve un mensaje comprensible y una alternativa para elegir una imagen.
2. **Given** el permiso denegado, **When** el usuario elige una imagen de la galería o del
   dispositivo, **Then** puede continuar con el anuncio.
3. **Given** un dispositivo sin cámara, **When** el usuario intenta capturar una foto, **Then** se
   ofrece el selector de archivo.

---

### User Story 3 - Usar la aplicación en el navegador (Priority: P1)

Como usuario, quiero que la aplicación siga funcionando en el navegador cuando no use la app nativa,
para no perder la funcionalidad básica.

**Why this priority**: La aplicación también se usa como web y no debe romperse por la integración
nativa.

**Independent Test**: Abrir la creación de un anuncio en el navegador y comprobar que se puede
seleccionar una imagen sin cámara nativa.

**Acceptance Scenarios**:

1. **Given** la aplicación abierta en el navegador, **When** el usuario crea o edita un anuncio,
   **Then** puede seleccionar una imagen mediante el selector de archivo.
2. **Given** la aplicación en el navegador, **When** el usuario intenta usar la cámara nativa,
   **Then** se usa la alternativa disponible sin romper el formulario.
3. **Given** la aplicación en el navegador, **When** el usuario usa el resto de la app, **Then** las
   funciones no relacionadas con la cámara siguen funcionando.

---

### User Story 4 - Reproducir y regenerar el proyecto nativo (Priority: P2)

Como evaluador, quiero que el proyecto nativo se pueda regenerar y que la comprobación esté
documentada, para poder repetir la prueba.

**Why this priority**: Es necesario para la entrega y la reproducibilidad, pero no forma parte del
uso diario del usuario final.

**Independent Test**: Seguir las instrucciones de regeneración, ejecutar la app en un emulador o
dispositivo y comprobar que la cámara funciona.

**Acceptance Scenarios**:

1. **Given** el código fuente, **When** se siguen las instrucciones de regeneración, **Then** se
   puede reconstruir el proyecto nativo.
2. **Given** el proyecto nativo regenerado, **When** se ejecuta en un emulador o dispositivo,
   **Then** la cámara y el resto de la app funcionan.
3. **Given** la entrega, **When** se revisa el archivo comprimido, **Then** no se incluyen proyectos
   nativos generados que puedan reconstruirse.

---

### Edge Cases

- El usuario deniega el permiso de cámara.
- El usuario revoca el permiso después de concederlo.
- El dispositivo no tiene cámara.
- La cámara no está disponible temporalmente.
- La captura se cancela.
- La imagen capturada tiene un formato o tamaño no admitido.
- La aplicación se ejecuta en el navegador.
- El usuario abre la app nativa sin conexión.
- La app nativa se ejecuta en un emulador o dispositivo real.
- El usuario usa teclado o lector de pantalla.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST ofrecer una aplicación nativa para Android o iOS que pueda ejecutarse
  en un emulador o dispositivo.
- **FR-002**: La creación y la edición de anuncios MUST ofrecer la opción de capturar una foto con
  la cámara del dispositivo.
- **FR-003**: Antes de acceder a la cámara, el sistema MUST explicar para qué se usa.
- **FR-004**: Si el usuario deniega el permiso, el sistema MUST mostrar un mensaje comprensible y
  MUST ofrecer una alternativa para elegir una imagen.
- **FR-005**: Si el dispositivo no tiene cámara o no está disponible, el sistema MUST ofrecer el
  selector de archivo.
- **FR-006**: En el navegador, el sistema MUST usar el selector de archivo como alternativa.
- **FR-007**: La imagen capturada MUST poder previsualizarse y MUST respetar los formatos y el
  tamaño admitidos por el anuncio.
- **FR-008**: La imagen capturada MUST incluirse en el anuncio creado o editado.
- **FR-009**: La funcionalidad de cámara MUST probarse en un emulador o dispositivo.
- **FR-010**: El sistema MUST documentar cómo regenerar el proyecto nativo.
- **FR-011**: La entrega MUST NOT incluir proyectos nativos generados que puedan reconstruirse.
- **FR-012**: El resto de la aplicación MUST seguir funcionando en el navegador.
- **FR-013**: Los permisos y la cámara MUST gestionarse con mensajes comprensibles y accesibles.
- **FR-014**: El sistema MUST permitir el acceso desde la app nativa a los servicios existentes,
  sin ampliar sus contratos salvo la configuración de acceso necesaria.
- **FR-015**: La app nativa MUST conservar el comportamiento de sesión, navegación y estados de la
  aplicación web.

### Scope Boundaries

- La PWA instalable se especifica en `010-pwa`.
- La creación y edición de anuncios se especifican en `004-gestion-anuncios`.
- La validación en dispositivo o emulador y los vídeos se especifican en `013-validacion-movil`.
- No se añaden otros plugins ni funciones nativas distintas de la cámara.
- No se publica en tiendas de aplicaciones.

### Key Entities *(include if feature involves data)*

- **Imagen del anuncio**: Foto capturada o seleccionada para un anuncio.
- **Permiso de cámara**: Estado concedido, denegado o no solicitado.
- **Proyecto nativo**: Proyecto Android o iOS generado y regenerable.
- **Ejecución nativa**: App ejecutada en emulador o dispositivo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las capturas de cámara revisadas en emulador o dispositivo permiten
  previsualizar y adjuntar la imagen al anuncio.
- **SC-002**: El 100 % de las denegaciones de permiso revisadas muestran un mensaje comprensible y
  ofrecen una alternativa.
- **SC-003**: El 100 % de los dispositivos sin cámara revisados ofrecen el selector de archivo.
- **SC-004**: El 100 % de las pruebas en navegador revisadas permiten seleccionar una imagen sin
  romper el formulario.
- **SC-005**: El 100 % de las regeneraciones revisadas permiten reconstruir y ejecutar el proyecto
  nativo.
- **SC-006**: El 100 % de las entregas revisadas no incluyen proyectos nativos generados que puedan
  reconstruirse.
- **SC-007**: El 100 % de los controles de cámara y permisos revisados son accesibles.
- **SC-008**: El 100 % de las comprobaciones se documentan con dispositivo o emulador y vídeo.

## Dependencies

- `001-app-shell-movil` para la navegación, los estados y el tema.
- `002-autenticacion-sesion` para la sesión.
- `004-gestion-anuncios` para la creación y edición de anuncios.
- `010-pwa` para la base de la aplicación instalable.
- Datos y servicios existentes, sin cambios salvo la configuración de acceso necesaria.

## Assumptions

- La app nativa se genera para Android o iOS y se ejecuta en un emulador o dispositivo.
- La cámara es el único plugin nativo necesario para este apartado.
- El selector de archivo es la alternativa en navegador y cuando la cámara no está disponible.
- La imagen respeta los formatos y el tamaño admitidos por el anuncio.
- El proyecto nativo se puede regenerar desde el código fuente.
- Los proyectos nativos generados no se incluyen en la entrega.
- El sistema existente no se modifica salvo la configuración de acceso necesaria.

## Out of Scope

- Publicación en App Store o Google Play.
- Plugins distintos de la cámara.
- Geolocalización, notificaciones nativas y almacenamiento nativo.
- Proyectos nativos versionados en el repositorio.
- Cambios en los servicios existentes distintos de la configuración de acceso necesaria.
