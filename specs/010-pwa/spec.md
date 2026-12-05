# Feature Specification: Aplicación instalable y uso sin conexión

**Feature Branch**: `main`

**Created**: 2026-12-05

**Status**: Ready for planning

**Input**: User description: "Implementa la spec 010-pwa descrita en docs/00-contexto-specs.md. Lee también docs/20-pwa.md. No modifiques el backend."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Instalar la aplicación en el móvil (Priority: P1)

Como usuario, quiero instalar la aplicación en mi móvil, para abrirla como una app y no tener que
buscar la dirección web cada vez.

**Why this priority**: La instalación es el valor principal del apartado y permite comprobar la
experiencia de app móvil.

**Independent Test**: Acceder a la aplicación desde un móvil o emulador, instalarla y comprobar que
se abre en modo independiente con su icono y nombre.

**Acceptance Scenarios**:

1. **Given** una aplicación desplegada con conexión segura, **When** el usuario abre la opción de
   instalación, **Then** puede instalarla en el dispositivo.
2. **Given** la aplicación instalada, **When** el usuario la abre desde el icono, **Then** se abre
   sin la interfaz del navegador y mantiene la sesión y la navegación.
3. **Given** un dispositivo que no permite instalar, **When** el usuario la abre en el navegador,
   **Then** la aplicación sigue funcionando con normalidad.

---

### User Story 2 - Usar la aplicación sin conexión (Priority: P1)

Como usuario, quiero recibir un mensaje comprensible cuando no tengo conexión, para saber que el
problema es de red y no un fallo de la aplicación.

**Why this priority**: Sin un mensaje claro, el usuario puede interpretar la falta de conexión como
una pantalla vacía o un error interno.

**Independent Test**: Instalar la aplicación, desactivar la conexión, abrir una pantalla y comprobar
que se muestra un mensaje de sin conexión en lugar de un error técnico.

**Acceptance Scenarios**:

1. **Given** la aplicación instalada y sin conexión, **When** el usuario abre una pantalla que
   necesita datos, **Then** ve un mensaje comprensible de falta de conexión.
2. **Given** la aplicación sin conexión, **When** el usuario recupera la conexión, **Then** puede
   volver a cargar la información.
3. **Given** la aplicación sin conexión, **When** el usuario revisa la interfaz, **Then** no ve
   datos privados cacheados de otra sesión.

---

### User Story 3 - Recibir actualizaciones de la aplicación (Priority: P2)

Como usuario, quiero saber cuándo hay una nueva versión y poder actualizarla, para usar la última
versión sin quedar atrapado en una copia antigua.

**Why this priority**: Mejora la continuidad, pero la instalación y el mensaje sin conexión ya
aportan el valor principal.

**Independent Test**: Publicar una nueva versión, abrir la aplicación y comprobar que se avisa de la
actualización y que se puede recargar.

**Acceptance Scenarios**:

1. **Given** una nueva versión disponible, **When** el usuario abre la aplicación, **Then** ve un
   aviso de actualización.
2. **Given** el aviso de actualización, **When** el usuario acepta, **Then** la aplicación se
   actualiza y se mantiene la sesión cuando sea posible.
3. **Given** el aviso de actualización, **When** el usuario lo pospone, **Then** puede seguir usando
   la versión actual.

---

### Edge Cases

- El dispositivo no permite instalar la aplicación.
- La aplicación se abre desde el navegador en lugar de instalada.
- El usuario pierde la conexión mientras usa la aplicación.
- La aplicación se abre sin conexión por primera vez.
- Hay una actualización disponible mientras el usuario está en una pantalla con datos.
- El usuario cierra sesión con la aplicación instalada.
- El usuario cambia de red o vuelve a estar en línea.
- El usuario usa teclado o lector de pantalla.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La aplicación MUST poder instalarse en un dispositivo móvil compatible.
- **FR-002**: La aplicación instalada MUST mostrar un nombre y un icono reconocibles.
- **FR-003**: La aplicación instalada MUST abrirse en modo independiente, sin la interfaz del
  navegador.
- **FR-004**: La aplicación MUST estar disponible en una dirección con conexión segura.
- **FR-005**: La aplicación MUST seguir funcionando en el navegador cuando no se instale.
- **FR-006**: Sin conexión, la aplicación MUST mostrar un mensaje comprensible en lugar de un error
  técnico o una pantalla vacía.
- **FR-007**: La aplicación MUST NOT cachear datos privados de una sesión que puedan quedar visibles
  después de cerrar sesión.
- **FR-008**: Al recuperar la conexión, el usuario MUST poder volver a cargar la información.
- **FR-009**: La aplicación MUST avisar cuando haya una actualización disponible y MUST permitir
  recargarla.
- **FR-010**: La actualización MUST conservar la sesión cuando sea posible.
- **FR-011**: La aplicación MUST respetar las áreas seguras y el tamaño de pantalla móvil.
- **FR-012**: La experiencia de instalación, uso sin conexión y actualización MUST ser operable con
  teclado y lector de pantalla.
- **FR-013**: El sistema MUST usar los datos y servicios existentes, sin ampliar los servicios ni
  los contratos actuales.

### Scope Boundaries

- Las notificaciones push se especifican en `011-notificaciones-push`.
- La aplicación nativa con cámara se especifica en `012-capacitor`.
- El funcionamiento sin conexión se limita a un mensaje comprensible y a los recursos estáticos
  necesarios; no se promete un modo offline completo.
- No se modifican los servicios existentes ni se amplían sus contratos.

### Key Entities *(include if feature involves data)*

- **Instalación**: Estado que indica si la aplicación está instalada en el dispositivo.
- **Versión de la aplicación**: Copia de la aplicación disponible y actualización pendiente.
- **Estado de conexión**: Situación de red que determina si se pueden cargar datos.
- **Datos privados cacheados**: Información de sesión que no debe quedar visible tras el logout.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las instalaciones revisadas en dispositivo o emulador abren la aplicación
  en modo independiente.
- **SC-002**: El 100 % de las instalaciones revisadas muestran nombre e icono reconocibles.
- **SC-003**: El 100 % de las aperturas sin conexión revisadas muestran un mensaje comprensible.
- **SC-004**: El 100 % de las recuperaciones de conexión revisadas permiten volver a cargar datos.
- **SC-005**: El 100 % de las revisiones de caché privada confirman que no quedan datos privados
  visibles tras el logout.
- **SC-006**: El 100 % de las actualizaciones revisadas avisan al usuario y permiten recargar.
- **SC-007**: El 100 % de las comprobaciones se realizan en dispositivo o emulador, no solo en el
  navegador de escritorio.
- **SC-008**: El 100 % de las pantallas revisadas respetan las áreas seguras y el tamaño móvil.
- **SC-009**: El 100 % de los controles críticos revisados son operables con teclado y lector de
  pantalla.

## Dependencies

- `001-app-shell-movil` para la estructura, la navegación y el tema.
- `002-autenticacion-sesion` para la sesión y el cierre de sesión.
- Una dirección de despliegue con conexión segura.
- Datos y servicios existentes, sin cambios en sus contratos.

## Assumptions

- La aplicación se despliega en un servicio que ofrece conexión segura.
- La instalación se comprueba en un dispositivo o emulador, no solo en escritorio.
- El modo sin conexión mínimo es un mensaje comprensible; no se promete navegación completa offline.
- La actualización puede requerir que el usuario recargue la aplicación.
- El sistema existente no se modifica en esta spec.

## Out of Scope

- Sincronización en segundo plano y escrituras sin conexión.
- Funcionamiento offline completo de todos los datos.
- Notificaciones push.
- Publicación en tiendas de aplicaciones.
- Cambios en los servicios existentes, en su almacenamiento o en sus contratos.
