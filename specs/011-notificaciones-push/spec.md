# Feature Specification: Notificaciones push

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 011-notificaciones-push descrita en docs/00-contexto-specs.md. Lee también docs/21-notificaciones-push.md. Puedes modificar el backend según lo previsto en la historia, documentando y probando los cambios."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Activar las notificaciones (Priority: P1)

Como usuario autenticado, quiero decidir si activo las notificaciones, para recibir avisos sin que
la aplicación me los imponga al abrirla.

**Why this priority**: El permiso es la puerta de entrada a todo el apartado y debe pedirse con
contexto.

**Independent Test**: Abrir la configuración de notificaciones desde el perfil, leer la explicación,
conceder el permiso y comprobar que la suscripción queda activa.

**Acceptance Scenarios**:

1. **Given** la sección de notificaciones, **When** el usuario la abre, **Then** ve una explicación
   de para qué se usan antes de que se solicite el permiso.
2. **Given** la explicación, **When** el usuario concede el permiso, **Then** la suscripción queda
   activa y el usuario ve un estado de éxito.
3. **Given** el permiso, **When** el usuario lo deniega, **Then** ve un mensaje comprensible y no se
   le vuelve a pedir de forma insistente.
4. **Given** que el dispositivo no admite notificaciones, **When** el usuario abre la sección,
   **Then** ve un mensaje explicativo.

---

### User Story 2 - Recibir un aviso de nuevo favorito (Priority: P1)

Como autor de un anuncio, quiero recibir una notificación cuando alguien guarda mi anuncio, para
saber que interesa.

**Why this priority**: Es un evento directo del dominio y encaja con la sección de favoritos.

**Independent Test**: Con dos usuarios y notificaciones activas, guardar un anuncio desde una cuenta
y comprobar que la otra recibe el aviso.

**Acceptance Scenarios**:

1. **Given** un anuncio de otro usuario, **When** un usuario lo guarda en favoritos, **Then** el
   autor recibe una notificación de nuevo favorito.
2. **Given** que el actor guarda su propio anuncio, **When** la operación termina, **Then** no
   recibe una notificación de su propia acción.
3. **Given** que el destinatario no tiene notificaciones activas, **When** ocurre el evento, **Then**
   no se le envía una notificación.

---

### User Story 3 - Recibir un aviso de nuevo mensaje (Priority: P1)

Como participante en una conversación, quiero recibir una notificación cuando alguien me escribe,
para responder aunque no tenga la aplicación abierta.

**Why this priority**: La mensajería es uno de los eventos más relevantes para la comunicación.

**Independent Test**: Con dos usuarios y notificaciones activas, enviar un mensaje desde una cuenta y
comprobar que la otra recibe el aviso.

**Acceptance Scenarios**:

1. **Given** una conversación entre dos usuarios, **When** uno envía un mensaje, **Then** el
   destinatario recibe una notificación de nuevo mensaje.
2. **Given** que el actor envía el mensaje, **When** la operación termina, **Then** no recibe una
   notificación de su propio mensaje.
3. **Given** que el destinatario no tiene notificaciones activas, **When** llega el mensaje, **Then**
   no se le envía una notificación.

---

### User Story 4 - Recibir un aviso de nueva valoración (Priority: P2)

Como usuario valorado, quiero recibir una notificación cuando alguien me valora, para conocer mi
reputación.

**Why this priority**: Completa los eventos relevantes, pero no bloquea el uso principal de la
mensajería y los favoritos.

**Independent Test**: Con dos usuarios y notificaciones activas, valorar a uno desde el perfil
público del otro y comprobar que recibe el aviso.

**Acceptance Scenarios**:

1. **Given** el perfil público de otro usuario, **When** un usuario lo valora, **Then** el usuario
   valorado recibe una notificación de nueva valoración.
2. **Given** que el actor se valora a sí mismo, **When** la operación termina, **Then** no recibe una
   notificación.
3. **Given** que el destinatario no tiene notificaciones activas, **When** ocurre la valoración,
   **Then** no se le envía una notificación.

---

### User Story 5 - Gestionar la denegación y el cierre de sesión (Priority: P1)

Como usuario, quiero que la denegación del permiso y el cierre de sesión dejen la suscripción en un
estado coherente, para controlar mi privacidad.

**Why this priority**: Una suscripción que sobrevive al logout puede enviar avisos a una persona que
ya no usa la cuenta.

**Independent Test**: Denegar el permiso, comprobar el mensaje; activar notificaciones, cerrar sesión
y comprobar que la suscripción se elimina o desactiva.

**Acceptance Scenarios**:

1. **Given** que el usuario deniega el permiso, **When** vuelve a la sección, **Then** ve el estado
   denegado y puede revisar la configuración del sistema.
2. **Given** una suscripción activa, **When** el usuario cierra sesión, **Then** la suscripción se
   elimina o se desactiva.
3. **Given** que el usuario vuelve a iniciar sesión y concede permiso, **When** activa las
   notificaciones, **Then** puede volver a suscribirse.

---

### Edge Cases

- El dispositivo o navegador no admite notificaciones.
- El usuario deniega el permiso.
- El usuario concede el permiso y luego lo revoca en el sistema.
- El usuario cierra sesión con una suscripción activa.
- El usuario vuelve a iniciar sesión y quiere reactivar las notificaciones.
- El destinatario no tiene la aplicación abierta.
- El actor intenta notificarse a sí mismo.
- El evento se produce varias veces seguidas.
- La notificación no se puede entregar.
- El usuario usa iOS con la aplicación instalada en la pantalla de inicio.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La configuración de notificaciones MUST estar accesible desde el perfil.
- **FR-002**: Antes de solicitar el permiso, el sistema MUST explicar para qué se usarán las
  notificaciones.
- **FR-003**: El permiso MUST solicitarse desde la configuración de notificaciones y MUST NOT
  solicitarse al abrir la aplicación sin contexto.
- **FR-004**: El sistema MUST representar los estados no solicitado, concedido, denegado y no
  soportado.
- **FR-005**: Si el usuario deniega el permiso, el sistema MUST mostrar un mensaje comprensible y
  MUST NOT insistir de forma repetitiva.
- **FR-006**: Una suscripción activa MUST asociarse al usuario autenticado.
- **FR-007**: El sistema MUST enviar una notificación al autor cuando otro usuario guarda uno de sus
  anuncios en favoritos.
- **FR-008**: El sistema MUST enviar una notificación al destinatario cuando recibe un mensaje.
- **FR-009**: El sistema MUST enviar una notificación al usuario valorado cuando recibe una
  valoración.
- **FR-010**: El sistema MUST NOT enviar una notificación al actor de la propia acción.
- **FR-011**: El sistema MUST NOT enviar notificaciones a usuarios que no tengan una suscripción
  activa.
- **FR-012**: Las notificaciones MUST llegar aunque la aplicación no esté abierta, cuando el
  dispositivo lo permita.
- **FR-013**: El contenido de la notificación MUST ser comprensible y MUST NOT incluir información
  privada innecesaria.
- **FR-014**: Al cerrar sesión, el sistema MUST eliminar o desactivar la suscripción del usuario.
- **FR-015**: Al volver a iniciar sesión con permiso, el usuario MUST poder reactivar la suscripción.
- **FR-016**: El sistema MUST documentar y probar los cambios necesarios para almacenar
  suscripciones y enviar notificaciones desde el sistema que gestiona los eventos.
- **FR-017**: En iOS, las notificaciones MUST funcionar cuando la aplicación esté instalada en la
  pantalla de inicio.
- **FR-018**: La configuración de notificaciones MUST ser operable con teclado y lector de pantalla.
- **FR-019**: El sistema MUST usar los datos y servicios existentes de favoritos, mensajes y
  valoraciones, ampliando solo lo necesario para las suscripciones y el envío.

### Scope Boundaries

- La PWA instalable y el mensaje sin conexión se especifican en `010-pwa`.
- Los eventos de favoritos, mensajes y valoraciones se especifican en `005-favoritos-tabs`,
  `007-mensajeria` y `009-valoraciones`.
- Los cambios de sistema necesarios para suscripciones y envío MUST documentarse y probarse.
- No se añaden notificaciones por email ni SMS.

### Key Entities *(include if feature involves data)*

- **Suscripción de notificaciones**: Relación entre un usuario, un dispositivo y el permiso para
  recibir avisos.
- **Notificación**: Aviso enviado a un usuario por un evento relevante.
- **Evento**: Nuevo favorito, nuevo mensaje o nueva valoración.
- **Destinatario**: Usuario que debe recibir la notificación.
- **Actor**: Usuario que provoca el evento y que no debe notificarse a sí mismo.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las activaciones revisadas explican el uso antes de pedir permiso.
- **SC-002**: El 100 % de las denegaciones revisadas muestran un mensaje comprensible y no generan
  insistencia repetitiva.
- **SC-003**: El 100 % de los eventos de nuevo favorito revisados notifican al autor del anuncio.
- **SC-004**: El 100 % de los eventos de nuevo mensaje revisados notifican al destinatario.
- **SC-005**: El 100 % de los eventos de nueva valoración revisados notifican al usuario valorado.
- **SC-006**: El 0 % de las acciones revisadas notifican al propio actor.
- **SC-007**: El 100 % de los cierres de sesión revisados eliminan o desactivan la suscripción.
- **SC-008**: El 100 % de los avisos revisados llegan con la aplicación cerrada cuando el
  dispositivo lo permite.
- **SC-009**: El 100 % de las comprobaciones se realizan en móvil o emulador y quedan documentadas
  con vídeo.
- **SC-010**: El 100 % de la configuración revisada es operable con teclado y lector de pantalla.

## Dependencies

- `002-autenticacion-sesion` para la sesión y el cierre de sesión.
- `005-favoritos-tabs` para el evento de nuevo favorito.
- `007-mensajeria` para el evento de nuevo mensaje.
- `009-valoraciones` para el evento de nueva valoración.
- `010-pwa` para la instalación, el modo sin conexión y la base necesaria para recibir avisos.
- Datos y servicios existentes, ampliados solo para suscripciones y envío.

## Assumptions

- La PWA está instalada y disponible con conexión segura.
- El dispositivo y el navegador admiten notificaciones, salvo en los casos que se documenten.
- El permiso se solicita desde la configuración del perfil, no al abrir la aplicación.
- Las notificaciones se generan desde el sistema que gestiona el evento, no desde el dispositivo
  del destinatario.
- El usuario puede revocar el permiso desde el sistema operativo.
- Los cambios de sistema se documentan y se prueban.
- En iOS se requiere la aplicación instalada en la pantalla de inicio.
- No se envían notificaciones de marketing.

## Out of Scope

- Notificaciones por email o SMS.
- Notificaciones de marketing.
- Centro de notificaciones dentro de la aplicación.
- Preferencias granularizadas por tipo de evento.
- Notificaciones nativas con Capacitor.
- Publicación en tiendas de aplicaciones.
- Cambios de sistema distintos de los necesarios para suscripciones y envío.
