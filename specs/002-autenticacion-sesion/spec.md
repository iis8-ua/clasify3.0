# Feature Specification: Autenticación y sesión

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 002-autenticacion-sesion descrita en docs/00-contexto-specs.md. Lee también docs/01-registro.md, docs/02-login.md y docs/03-sesion.md. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Registro de una cuenta (Priority: P1)

Como visitante, quiero crear una cuenta con mi email, mi nombre y una contraseña, para poder entrar
en la aplicación privada y publicar anuncios.

**Why this priority**: Sin registro no se pueden crear nuevas cuentas, y la aplicación necesita un
camino completo para que un visitante pase a ser usuario autenticado.

**Independent Test**: Abrir el registro desde el login, crear una cuenta válida y comprobar que la
sesión queda iniciada y se accede a la sección principal. Repetir con un email ya existente y con
datos inválidos.

**Acceptance Scenarios**:

1. **Given** que no hay sesión, **When** el visitante abre el registro desde el login, **Then** ve
   un formulario con email, nombre y contraseña, y puede volver al login.
2. **Given** un email válido, un nombre válido y una contraseña de al menos ocho caracteres,
   **When** el visitante envía el registro, **Then** la cuenta se crea, la sesión queda iniciada y
   se abre la sección principal.
3. **Given** un email que ya pertenece a una cuenta, **When** el visitante intenta registrarse,
   **Then** ve un conflicto comprensible asociado al campo de email y conserva el resto del
   formulario.
4. **Given** datos incompletos o inválidos, **When** el visitante intenta registrarse, **Then** ve
   los errores junto a los campos correspondientes y no se crea la cuenta.

---

### User Story 2 - Inicio de sesión (Priority: P1)

Como visitante, quiero iniciar sesión con mi email y mi contraseña, para entrar en la aplicación
móvil privada.

**Why this priority**: Es la vía principal de acceso para los usuarios existentes y para los
usuarios de prueba del sistema.

**Independent Test**: Abrir la aplicación sin sesión, comprobar que aparece el login, autenticarse
con credenciales válidas y comprobar que se abre el destino solicitado o la sección principal.
Repetir con credenciales incorrectas.

**Acceptance Scenarios**:

1. **Given** que no hay sesión, **When** la aplicación se abre, **Then** la primera pantalla es el
   login y ofrece un enlace al registro.
2. **Given** un email y una contraseña válidos, **When** el usuario envía el login, **Then** la
   sesión queda iniciada y se abre el destino solicitado o la sección principal por defecto.
3. **Given** un email o una contraseña incorrectos, **When** el usuario envía el login, **Then** ve
   un mensaje general que no revela si el email existe.
4. **Given** un fallo de conexión, **When** el usuario envía el login, **Then** ve un mensaje
   comprensible y conserva el email introducido.

---

### User Story 3 - Recuperación de la sesión (Priority: P1)

Como usuario autenticado, quiero que mi sesión se recupere al volver a abrir la aplicación, para no
tener que iniciar sesión constantemente.

**Why this priority**: La continuidad de la sesión es parte de la experiencia móvil y evita que el
usuario pierda el acceso cada vez que la aplicación se reabre.

**Independent Test**: Iniciar sesión, cerrar y volver a abrir la aplicación, y comprobar que la
sesión se recupera sin volver a introducir credenciales. Repetir con una sesión invalidada.

**Acceptance Scenarios**:

1. **Given** una sesión válida guardada, **When** el usuario vuelve a abrir la aplicación, **Then**
   no se muestra el login y se recupera el acceso a la pantalla permitida.
2. **Given** una sesión caducada o inválida, **When** el usuario vuelve a abrir la aplicación,
   **Then** se elimina la sesión y se muestra el login con un mensaje comprensible.
3. **Given** una sesión válida, **When** el usuario realiza una acción protegida y el sistema indica
   que la sesión ya no es válida, **Then** se limpia el estado privado y se solicita un nuevo
   acceso.

---

### User Story 4 - Cierre de sesión y privacidad (Priority: P1)

Como usuario autenticado, quiero cerrar sesión y dejar de mostrar mis datos, para proteger mi cuenta
cuando uso un dispositivo compartido.

**Why this priority**: El cierre de sesión es una garantía de privacidad. Si los datos privados
permanecen visibles o se puede volver atrás, la aplicación no es segura.

**Independent Test**: Iniciar sesión, navegar a una pantalla privada, cerrar sesión y comprobar que
se vuelve al login, que no quedan datos privados y que el botón atrás no regresa a pantallas
privadas.

**Acceptance Scenarios**:

1. **Given** una sesión iniciada, **When** el usuario cierra sesión, **Then** se eliminan la sesión
   y los datos privados, y se abre el login.
2. **Given** que el usuario acaba de cerrar sesión, **When** usa el botón atrás de la aplicación, del
   navegador o del sistema, **Then** no accede a ninguna pantalla privada.
3. **Given** que el usuario cierra sesión, **When** se revisa la interfaz, **Then** no se muestran
   datos privados del usuario anterior ni se conserva una sesión iniciada.
4. **Given** que el usuario tenía una suscripción de notificaciones activa, **When** cierra sesión,
   **Then** la suscripción asociada se elimina o se desactiva.

---

### Edge Cases

- La sesión caduca mientras el usuario está dentro de la aplicación.
- El usuario abre la aplicación con una sesión guardada que ya no es válida.
- El usuario intenta registrarse con un email duplicado.
- El usuario introduce credenciales incorrectas.
- La conexión falla durante el login o el registro.
- El usuario pulsa dos veces seguidas el botón de envío.
- El usuario cierra sesión desde una pantalla secundaria.
- El usuario intenta volver atrás después del cierre de sesión.
- El usuario usa teclado virtual, teclado físico o lector de pantalla en los formularios.
- La preferencia de tema o el estado de la aplicación cambia entre aperturas.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST mostrar el login como primera pantalla cuando no existe una sesión
  válida.
- **FR-002**: El sistema MUST ofrecer un enlace visible al registro desde el login.
- **FR-003**: El formulario de registro MUST solicitar email, nombre y contraseña, y MUST validar
  que el email tiene formato válido, que el nombre no está vacío y que la contraseña tiene al menos
  ocho caracteres.
- **FR-004**: El nombre MUST NOT superar los 100 caracteres.
- **FR-005**: Durante el registro y el login, el sistema MUST mostrar un estado de envío y MUST
  impedir envíos duplicados.
- **FR-006**: Un registro correcto MUST crear la cuenta, iniciar la sesión y abrir la sección
  principal.
- **FR-007**: Un email duplicado MUST mostrar un conflicto comprensible asociado al campo de email y
  MUST conservar el resto de los datos del formulario.
- **FR-008**: El formulario de login MUST solicitar email y contraseña, y MUST validar el formato
  del email.
- **FR-009**: Un login correcto MUST iniciar la sesión y abrir el destino solicitado o la sección
  principal por defecto.
- **FR-010**: Unas credenciales incorrectas MUST mostrar un mensaje general que no revele si el
  email existe.
- **FR-011**: Un fallo de conexión durante el login o el registro MUST mostrar un mensaje
  comprensible y MUST conservar el email y el nombre ya introducidos, sin exponer la contraseña.
- **FR-012**: El sistema MUST restaurar una sesión válida al abrir la aplicación y MUST evitar
  mostrar el login en ese caso.
- **FR-013**: Si la sesión guardada es inválida o ha caducado, el sistema MUST eliminarla, limpiar el
  estado privado y mostrar el login con un mensaje comprensible.
- **FR-014**: Si una acción protegida indica que la sesión ya no es válida, el sistema MUST limpiar
  el estado privado y solicitar un nuevo acceso.
- **FR-015**: El cierre de sesión MUST eliminar la sesión, los datos privados y cualquier suscripción
  de notificaciones asociada, MUST abrir el login y MUST limpiar el historial de pantallas.
- **FR-016**: Después del cierre de sesión, el sistema MUST impedir volver atrás a pantallas privadas
  y MUST NOT mostrar datos privados del usuario anterior.
- **FR-017**: Después de un login o registro correcto, el sistema MUST NOT permitir volver al
  formulario mediante el botón atrás.
- **FR-018**: La sesión MUST NOT exponerse en direcciones, mensajes de error, registros ni elementos
  visibles de la interfaz.
- **FR-019**: Las contraseñas MUST NOT mostrarse en claro por defecto ni almacenarse en el estado
  visible de la aplicación.
- **FR-020**: Los formularios de login y registro MUST ser operables con teclado y lector de
  pantalla, con etiquetas asociadas, foco visible y errores asociados a los campos.
- **FR-021**: Los formularios MUST adaptarse al teclado virtual y a pantallas móviles.
- **FR-022**: El sistema MUST usar el servicio de autenticación y los datos de usuario existentes,
  sin ampliar los servicios ni los contratos actuales.
- **FR-023**: Mientras se comprueba una sesión guardada, el sistema MUST mostrar un estado de carga
  y MUST NOT habilitar acciones protegidas antes de confirmar que la sesión es válida.

### Scope Boundaries

- La implementación del contenido de las secciones principales queda fuera de esta spec.
- La edición de perfil, el cambio de contraseña autenticado y el perfil público quedan fuera.
- La recuperación de contraseña, la confirmación por email, el inicio de sesión con proveedores
  externos, el doble factor y la eliminación de cuenta quedan fuera.
- La implementación de notificaciones push queda fuera; solo se contempla la limpieza de una
  suscripción existente al cerrar sesión.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Cuenta de usuario**: Identidad creada con email, nombre y contraseña. La contraseña no se
  almacena en claro ni se muestra.
- **Sesión**: Estado que indica si el usuario está autenticado, si la sesión sigue siendo válida y
  qué identidad tiene.
- **Credenciales**: Email y contraseña introducidos para iniciar sesión.
- **Destino solicitado**: Pantalla privada a la que el usuario quería acceder antes de autenticarse.
- **Datos privados**: Información del usuario y del contenido asociado que debe desaparecer al cerrar
  sesión.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los registros válidos revisados crean la cuenta, inician la sesión y
  abren la sección principal.
- **SC-002**: El 100 % de los intentos de registro con email duplicado muestran un conflicto
  asociado al campo de email y conservan el resto del formulario.
- **SC-003**: El 100 % de los intentos de login con credenciales incorrectas muestran un mensaje
  general que no revela si el email existe.
- **SC-004**: El 100 % de las aperturas con una sesión válida revisadas evitan el login y recuperan
  el acceso sin volver a introducir credenciales.
- **SC-005**: El 100 % de las sesiones inválidas o caducadas revisadas se eliminan y llevan al login
  sin mostrar datos privados.
- **SC-006**: El 100 % de los cierres de sesión revisados eliminan los datos privados y impiden
  volver atrás a pantallas privadas.
- **SC-007**: El 100 % de los formularios revisados muestran un estado de envío y bloquean el doble
  envío.
- **SC-008**: El 100 % de los fallos de conexión revisados muestran un mensaje comprensible y
  conservan el email y el nombre introducidos.
- **SC-009**: El 100 % de los controles críticos de login y registro revisados tienen etiqueta
  accesible, foco visible y operación por teclado.
- **SC-010**: En el 100 % de los flujos revisados, la sesión no aparece en direcciones ni en mensajes
  visibles para el usuario.

## Dependencies

- Aplicación base y navegación de `001-app-shell-movil`.
- Servicio de autenticación y datos de usuario existentes.
- Usuarios de prueba del seed para comprobar el acceso.
- Contratos y datos del sistema existente, sin cambios.

## Assumptions

- La aplicación es privada y el login es la pantalla inicial cuando no hay sesión.
- El registro se mantiene como obligatorio por decisión del equipo, aunque el enunciado de la
  Práctica 5 no lo exija.
- El mecanismo de persistencia de la sesión se decidirá en el plan y será transparente para el
  usuario.
- No hay renovación automática de sesión; una sesión caducada exige un nuevo acceso.
- La sesión es por dispositivo y no se sincroniza entre dispositivos ni entre pestañas.
- La recuperación de contraseña, la confirmación por email y los proveedores externos están fuera de
  alcance.
- El sistema existente no se modifica en esta spec.
- Los usuarios de prueba permiten validar el login sin depender del registro.

## Out of Scope

- Recuperación de contraseña, confirmación por email, proveedores externos, doble factor y
  eliminación de cuenta.
- Edición de perfil, cambio de contraseña autenticado y perfil público.
- Contenido de listado, detalle, creación, edición, eliminación y cambio de estado de anuncios.
- Favoritos, mensajería y valoraciones.
- Implementación de notificaciones push, PWA y Capacitor.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
- Sincronización de sesión entre dispositivos o pestañas.
- Diseño visual detallado más allá de la accesibilidad y los estados base.
