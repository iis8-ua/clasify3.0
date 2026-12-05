# Feature Specification: App shell móvil de Clasify

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 001-app-shell-movil descrita en docs/00-contexto-specs.md. Lee también docs/15-navegacion-movil.md y docs/16-estados.md. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Acceso privado y pantalla inicial (Priority: P1)

Como visitante, quiero que la aplicación me pida iniciar sesión antes de acceder a contenido
privado, para proteger mi cuenta y mis datos.

**Why this priority**: Es la base de seguridad y de navegación de toda la aplicación. Sin esta
puerta de acceso, el resto de pantallas privadas no pueden considerarse seguras desde la
experiencia de usuario.

**Independent Test**: Abrir la aplicación sin sesión, comprobar que aparece el login, intentar
acceder a una pantalla privada y verificar que se solicita el acceso y se conserva el destino.

**Acceptance Scenarios**:

1. **Given** que no hay una sesión válida, **When** la aplicación se abre, **Then** la primera
   pantalla que se muestra es el login.
2. **Given** que no hay una sesión válida, **When** se intenta abrir una pantalla privada, **Then**
   se muestra el login y, tras autenticarse, se abre el destino solicitado.
3. **Given** que existe una sesión válida, **When** la aplicación se abre, **Then** no se muestra el
   login y se recupera el acceso a la pantalla permitida.

---

### User Story 2 - Navegación principal por secciones y retorno coherente (Priority: P1)

Como usuario, quiero moverme entre las secciones principales mediante una barra inferior y usar el
botón atrás de forma coherente, para usar la aplicación como una app móvil.

**Why this priority**: La navegación por secciones y el comportamiento del botón atrás determinan
cómo se percibe la aplicación y evitan que el usuario quede atrapado o vuelva a pantallas privadas
después de cerrar sesión.

**Independent Test**: Con una sesión válida, recorrer las cuatro secciones, abrir una pantalla
secundaria, volver atrás y comprobar que cada sección conserva su contexto.

**Acceptance Scenarios**:

1. **Given** que el usuario tiene sesión, **When** selecciona una sección principal, **Then** se
   abre esa sección y se conserva el estado de navegación de cada sección.
2. **Given** que el usuario está en una pantalla secundaria, **When** usa el botón atrás, **Then**
   vuelve a la pantalla anterior; en la raíz de una sección distinta de Anuncios vuelve a Anuncios;
   en la raíz de Anuncios se aplica el comportamiento de salida de la plataforma.
3. **Given** que el usuario cierra sesión, **When** intenta volver atrás, **Then** no puede acceder
   a ninguna pantalla privada.

---

### User Story 3 - Estados de interfaz comprensibles (Priority: P2)

Como usuario, quiero entender si la aplicación está cargando, no tiene datos, ha fallado o ha
terminado correctamente, para saber qué está pasando y qué puedo hacer.

**Why this priority**: Sin estados diferenciados, un fallo de carga puede confundirse con una lista
vacía y el usuario no sabe si debe esperar, reintentar o cambiar de pantalla.

**Independent Test**: Provocar carga, vacío, error y éxito en varias pantallas y comprobar que cada
estado se presenta de forma distinta y comprensible.

**Acceptance Scenarios**:

1. **Given** una pantalla que obtiene datos, **When** la carga está en curso, **Then** se muestra un
   estado de carga identificable.
2. **Given** una pantalla sin datos, **When** la carga termina correctamente, **Then** se muestra un
   estado vacío distinto de un error.
3. **Given** una carga fallida, **When** el error llega al usuario, **Then** se muestra un mensaje
   comprensible y, cuando sea posible, una acción para reintentar.
4. **Given** una lista que carga más elementos, **When** falla una carga adicional, **Then** el
   error se distingue del fallo inicial y se conservan los elementos ya mostrados.
5. **Given** una operación correcta, **When** termina, **Then** el usuario recibe una confirmación
   perceptible sin recargar la pantalla.

---

### User Story 4 - Tema y accesibilidad de la base (Priority: P3)

Como usuario, quiero elegir un tema claro u oscuro y poder usar la aplicación con teclado o lector
de pantalla, para adaptarla a mis preferencias y necesidades.

**Why this priority**: Mejora la experiencia y la inclusión, pero no bloquea el recorrido principal
de acceso y navegación.

**Independent Test**: Cambiar el tema, recargar la aplicación y comprobar que se conserva; recorrer
la navegación principal con teclado y comprobar etiquetas y foco.

**Acceptance Scenarios**:

1. **Given** que el usuario cambia el tema, **When** vuelve a abrir o recargar la aplicación,
   **Then** se conserva la preferencia elegida.
2. **Given** un usuario que navega con teclado o lector de pantalla, **When** recorre la navegación
   principal y los formularios, **Then** encuentra etiquetas, foco visible y controles operables.
3. **Given** una pantalla con imágenes y mensajes de error, **When** se usa un lector de pantalla,
   **Then** las imágenes tienen texto alternativo y los errores son comprensibles.

---

### Edge Cases

- La sesión caduca o deja de ser válida mientras el usuario está dentro de la aplicación.
- El usuario abre un enlace directo a una pantalla privada sin sesión.
- El usuario abre un enlace directo a una pantalla que no existe.
- El usuario cierra sesión desde una pantalla secundaria.
- El usuario pulsa atrás en la raíz de una sección distinta de Anuncios.
- El usuario pulsa atrás en la raíz de Anuncios.
- El usuario cambia de sección varias veces y vuelve a una sección anterior.
- La conexión falla durante una carga o durante una operación.
- La preferencia de tema no está disponible o contiene un valor no reconocido.
- El usuario usa el teclado virtual o un lector de pantalla en un formulario.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST mostrar el login como primera pantalla cuando no existe una sesión
  válida.
- **FR-002**: El sistema MUST impedir el acceso a pantallas privadas sin sesión y MUST redirigir al
  login conservando el destino solicitado.
- **FR-003**: El sistema MUST restaurar una sesión válida al abrir la aplicación y MUST evitar
  mostrar el login en ese caso.
- **FR-004**: Tras un acceso correcto, el sistema MUST abrir el destino solicitado o la sección
  principal por defecto.
- **FR-005**: El sistema MUST ofrecer cuatro secciones principales accesibles mediante una barra de
  navegación inferior: Anuncios, Favoritos, Mensajes y Perfil.
- **FR-006**: Cada sección principal MUST conservar su propio estado de navegación al cambiar de
  sección y al volver a ella.
- **FR-007**: Las pantallas secundarias MUST abrirse sobre la sección activa y MUST ofrecer una forma
  visible de volver.
- **FR-008**: El botón atrás MUST volver a la pantalla anterior cuando exista; en la raíz de una
  sección distinta de Anuncios MUST volver a Anuncios; en la raíz de Anuncios MUST aplicar el
  comportamiento de salida de la plataforma.
- **FR-009**: El cierre de sesión MUST eliminar la sesión y los datos privados, MUST llevar al login,
  MUST limpiar el historial de pantallas y MUST impedir volver atrás a pantallas privadas.
- **FR-010**: Cuando la sesión caduque o sea inválida, el sistema MUST limpiar el estado privado y
  MUST solicitar un nuevo acceso con un mensaje comprensible.
- **FR-011**: Los enlaces directos a pantallas privadas MUST exigir sesión; los enlaces a pantallas
  inexistentes MUST mostrar un estado de no encontrado.
- **FR-012**: Las pantallas asíncronas MUST distinguir carga, resultados, vacío, error y éxito.
- **FR-013**: Cuando una lista permita cargar más elementos, un fallo de carga adicional MUST
  distinguirse de un fallo de carga inicial, MUST conservar los elementos ya mostrados y MUST
  permitir reintentar.
- **FR-014**: Los errores MUST mostrarse con mensajes comprensibles y MUST NOT exponer detalles
  técnicos ni información privada de otros usuarios.
- **FR-015**: El sistema MUST ofrecer tema claro y oscuro, MUST usar el tema del sistema por defecto
  y MUST conservar la preferencia elegida.
- **FR-016**: La navegación y los formularios MUST ser operables con teclado, MUST tener foco
  visible, etiquetas asociadas, contraste suficiente, áreas táctiles adecuadas y textos alternativos
  en las imágenes.
- **FR-017**: El sistema MUST respetar las áreas seguras y el teclado virtual en pantallas móviles.
- **FR-018**: El sistema MUST usar el servicio de autenticación y los datos existentes, sin ampliar
  los servicios ni los contratos actuales.
- **FR-019**: El sistema MUST evitar mostrar acciones protegidas antes de confirmar que la sesión es
  válida.

### Scope Boundaries

- La implementación real del formulario de login y registro, con validación de credenciales, queda
  fuera de esta spec y pertenece a `002-autenticacion-sesion`.
- El listado, el detalle, la creación, la edición, la eliminación y el cambio de estado quedan
  fuera de esta spec.
- Favoritos, mensajería, perfil, perfil público y valoraciones quedan fuera de esta spec.
- PWA, notificaciones push y Capacitor quedan fuera de esta spec.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Sesión**: Estado que indica si el usuario está autenticado, si la sesión es válida y qué
  identidad tiene. No se detalla el mecanismo de persistencia en esta spec.
- **Contexto de navegación**: Sección activa, historial de pantallas y destino solicitado. Permite
  conservar el estado de cada sección y volver a la pantalla correcta.
- **Preferencia de tema**: Elección entre tema claro, oscuro o preferencia del sistema.
- **Estado de interfaz**: Situación de una pantalla asíncrona: carga, resultados, vacío, error,
  éxito o error de carga adicional.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los intentos de abrir una pantalla privada sin sesión terminan en el
  login, conservando el destino solicitado.
- **SC-002**: El 100 % de los intentos de abrir la aplicación con una sesión válida evitan el login
  y recuperan el acceso.
- **SC-003**: Tras cerrar sesión, el 100 % de los intentos de volver atrás con el botón de la
  aplicación, del navegador o del sistema permanecen fuera de pantallas privadas.
- **SC-004**: Un usuario puede llegar a cualquiera de las cuatro secciones principales con un máximo
  de un toque desde otra sección principal.
- **SC-005**: El 100 % de las pantallas asíncronas revisadas distinguen visualmente carga,
  resultados, vacío, error y éxito.
- **SC-006**: El 100 % de los fallos de carga adicional revisados conservan los elementos ya
  mostrados y ofrecen reintento.
- **SC-007**: La preferencia de tema se conserva en el 100 % de las recargas comprobadas.
- **SC-008**: El 100 % de los controles críticos de navegación y formularios revisados tienen
  etiqueta accesible, foco visible y operación por teclado.
- **SC-009**: Después de cerrar sesión, ninguna pantalla revisada muestra datos privados del usuario
  anterior.

## Dependencies

- Servicio de autenticación y datos de usuario existentes.
- Contratos y datos del sistema existente, sin cambios.
- Especificaciones posteriores `002` a `013`, que implementan el contenido de las secciones y las
  funcionalidades adicionales.

## Assumptions

- La aplicación es una app móvil privada; el contenido principal se consulta después de iniciar
  sesión.
- Las cuatro secciones principales son Anuncios, Favoritos, Mensajes y Perfil.
- El login es la pantalla inicial cuando no hay sesión; el registro y la autenticación real se
  implementan en `002-autenticacion-sesion`.
- Cada sección principal puede mostrar inicialmente una pantalla provisional hasta que su spec
  correspondiente implemente el contenido.
- El mecanismo de persistencia de la sesión se decidirá en el plan y no forma parte del
  comportamiento observable de esta spec.
- El tema por defecto sigue la preferencia del sistema; el usuario puede cambiarlo.
- El backend no se modifica en esta spec.
- Los usuarios de prueba del seed permiten comprobar el acceso y la navegación.

## Out of Scope

- Formularios reales de login y registro, validación de credenciales y recuperación de contraseña.
- Listado, detalle, creación, edición, eliminación y cambio de estado de anuncios.
- Favoritos, mensajería, perfil propio, perfil público y valoraciones.
- PWA, notificaciones push y aplicación nativa con Capacitor.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
- Diseño visual detallado más allá del tema, la accesibilidad y los estados base.
