<!--
Sync Impact Report
==================
Version change: 1.0.0 (Práctica 4) → 2.0.0 (Práctica 5)
Tipo de cambio: redefinición mayor. La Práctica 5 convierte el frontend en una aplicación móvil
con Ionic Vue, exige el router de Ionic y añade requisitos propios de móvil y ampliaciones
puntuables. Se mantienen el backend de la Práctica 1, el dominio, la seguridad y gran parte de
las reglas de la Práctica 4.

Modified principles:
- I. Simplicidad y mantenibilidad: se adapta al nuevo proyecto Ionic y a la reutilización de los
  servicios y stores de la Práctica 4.
- II. Arquitectura y separación de responsabilidades: se sustituyen las vistas por páginas Ionic y
  se separa la lógica reutilizable de las plantillas específicas de Ionic.
- III. Código limpio y sin comentarios: se mantiene sin cambios de fondo.
- IV. Consistencia y convenciones: se añaden convenciones para páginas, componentes Ionic, rutas y
  stores.
- V. Seguridad y protección de datos: se amplía a la persistencia de sesión en móvil, PWA,
  notificaciones push y Capacitor.
- VI. Experiencia de usuario y accesibilidad: pasa a ser experiencia de usuario móvil, con pila de
  navegación, botón atrás, teclado virtual, confirmaciones y estados propios de Ionic.
- VII. Desarrollo orientado a especificaciones: se refuerza la obligación de documentar cada
  iteración con spec, plan y tasks.
- VIII. Calidad y verificabilidad: se añade la comprobación en dispositivo o emulador real y el
  vídeo del recorrido completo.

Added sections:
- Arquitectura móvil, navegación por pila y ciclo de vida de las páginas Ionic.
- Requisitos adicionales y puntuación de la Práctica 5.
- Reglas específicas para recurso secundario con tabs o menú lateral, PWA instalable,
  notificaciones push y aplicación nativa con Capacitor.
- Entrega, evaluación, vídeo y evidencias en dispositivo o emulador.

Removed sections:
- La estructura exclusiva de `frontend-vue/` como frontend activo y el uso de PrimeVue como
  biblioteca de componentes obligatoria.
- La opción de no usar router: en la Práctica 5 el router de Ionic es obligatorio.

Follow-up TODOs:
- Ninguno pendiente como marcador de plantilla.

Amendment 2.0.1 (2026-12-05):
- Actualiza el estado verificado de la documentación: `docs/` contiene las historias 01–23 y
  `specs/README.md` contiene el mapa de specs. No cambia principios, reglas ni alcance.

Amendment 2.1.0 (2026-12-05):
- El equipo trabaja directamente sobre `main`. Se elimina la obligación de usar ramas `feat/*` y
  una rama de integración `develop`. Las ramas `feat/*`, `fix/*` y `docs/*` quedan como opción
  voluntaria si en el futuro se adoptan.

Deferred verification:
- `frontend-ionic/` está vacío en el momento de redactar esta constitución. No existe todavía un
  `package.json` de Ionic ni versiones verificables de Ionic, Vue, Vite, Pinia, router o
  Capacitor. Las versiones exactas MUST fijarse y documentarse al crear el proyecto con el CLI de
  Ionic, sin inventarlas antes.
- No se ha verificado la instalación del CLI de Ionic ni un entorno Android/iOS. La constitución
  fija requisitos, no supone que el entorno esté preparado.
- No existe todavía una PWA desplegada, una configuración de notificaciones push ni un proyecto
  Capacitor. Su presencia y resultados MUST registrarse cuando se implementen.
- El frontend de la Práctica 4 (`frontend-vue/`) y el alternativo React se conservan como
  referencia; no son la aplicación móvil de la Práctica 5.
- La versión del servidor MySQL se verificó como 8.0.46 en la validación de la Práctica 4; el
  README y el esquema siguen exigiendo MySQL 8.
-->

# Constitución de Clasify

Convención normativa: **MUST** expresa una obligación; **MUST NOT** expresa una prohibición;
**SHOULD** expresa una recomendación que solo puede incumplirse con una justificación técnica
registrada; **MAY** expresa una opción permitida. Las reglas se aplican a todo el código, la
documentación y las decisiones del proyecto Clasify en la Práctica 5.

## Principios fundamentales

### I. Simplicidad y mantenibilidad

**Reglas**

- Toda solución MUST ser la más sencilla que satisfaga los requisitos aprobados de la Práctica 5 y
  respete el contrato del backend existente.
- MUST NOT introducirse complejidad, capas, patrones o abstracciones que no resuelvan una
  necesidad concreta y verificable.
- MUST NOT crearse una abstracción hasta que exista al menos un uso real que la justifique o hasta
  que una especificación aprobada la exija.
- El código MUST ser legible, estar organizado por responsabilidades y poder mantenerse sin
  conocimiento tácito de quien lo escribió.
- Las dependencias nuevas MUST justificarse en la especificación o en el plan y MUST ser
  compatibles con Ionic, Vue y Pinia.
- Un refactor MUST limitarse al alcance de la tarea que lo motiva y MUST NOT alterar
  funcionalidades ajenas.
- La aplicación móvil MUST ser un proyecto nuevo y distinto de la Práctica 4, creado con el CLI de
  Ionic a partir de la plantilla `blank`, en la carpeta `frontend-ionic/`.
- Los servicios y stores de la Práctica 4 SHOULD reutilizarse cuando sigan siendo compatibles con
  el nuevo frontend, en lugar de reescribirlos sin necesidad.
- MUST NOT modificarse el frontend de la Práctica 4 (`frontend-vue/`) ni el frontend React
  alternativo para resolver necesidades de la Práctica 5, salvo que una especificación aprobada lo
  justifique.

**Rationale**

La Práctica 5 valora que las decisiones de organización de la interfaz estén especificadas,
justificadas y comprobadas, más que la cantidad de código. Un proyecto nuevo con Ionic añade
complejidad suficiente; reutilizar servicios y stores estables reduce el riesgo de romper la
integración con el backend y facilita que el resultado pueda explicarse y mantenerse.

### II. Arquitectura y separación de responsabilidades

**Reglas**

- El backend existente MUST conservar su separación actual: rutas, middleware, servicios, helpers
  y acceso a base de datos. Las rutas MUST limitarse a recibir la petición, validar lo que
  corresponda y delegar en los servicios.
- El frontend móvil MUST separar, como mínimo, páginas, componentes, stores, servicios y router.
- Las páginas MUST ser componentes asociados a `<ion-page>` y MUST coordinar stores y componentes.
  Los componentes MUST tener una responsabilidad clara y MUST NOT concentrar la aplicación
  completa.
- La lógica de los componentes MUST ser reutilizable. Las etiquetas específicas de Ionic MAY
  cambiar respecto a la Práctica 4, pero la lógica de presentación no debe quedar acoplada a una
  única pantalla.
- Las páginas y los componentes MUST NOT realizar llamadas HTTP directas. El acceso al backend MUST
  centralizarse en la capa de servicios.
- Los stores MUST NOT contener detalles de presentación, componentes Ionic ni SQL; los servicios
  MUST NOT contener estado de interfaz.
- La lógica de negocio MUST permanecer en el backend. El frontend MUST NOT duplicar reglas de
  negocio, permisos ni validaciones que el backend ya impone.
- MUST NOT duplicarse lógica de negocio, transformaciones de datos o componentes equivalentes sin
  una justificación técnica.
- Los servicios de la capa de API MUST ser independientes del framework y SHOULD poder reutilizarse
  desde Vue, React o Ionic sin cambios de contrato.
- Los principios SOLID y los patrones de diseño MAY aplicarse cuando aporten valor; MUST NOT
  aplicarse de forma ceremonial.

**Rationale**

La separación entre páginas, componentes, stores y servicios permite cambiar la interfaz móvil sin
reescribir el acceso a datos, probar los servicios de forma aislada y localizar defectos con
rapidez. También evita que el frontend asuma responsabilidades que pertenecen al backend,
especialmente las relacionadas con permisos y consistencia de datos.

### III. Código limpio y sin comentarios

**Reglas**

- Todo el código fuente nuevo o modificado MUST estar libre de comentarios.
- MUST NOT añadirse comentarios explicativos dentro del código, incluidos los destinados a
  describir métodos, clases, variables, bloques o decisiones de implementación.
- MUST NOT añadirse comentarios `TODO`, `FIXME`, `XXX`, `HACK` ni marcadores equivalentes.
- MUST NOT usarse comentarios como sustituto de nombres descriptivos, estructuras claras o una
  correcta separación de responsabilidades.
- El código MUST ser autoexplicativo mediante nombres precisos, funciones pequeñas, estructuras
  evidentes y límites de responsabilidad claros.
- La documentación externa al código fuente MAY existir y MUST mantenerse en `README.md`,
  `Diseno.md`, `specs/`, `docs/` o en la documentación técnica que corresponda.
- La regla se aplica tanto al código nuevo como al código que se modifique. No es obligatorio
  limpiar comentarios de archivos ajenos al alcance de una tarea, pero los comentarios del bloque
  que se modifique MUST NOT permanecer.
- La regla no se aplica a los comentarios de la propia constitución ni a los archivos de
  documentación Markdown.

**Rationale**

Los comentarios se desactualizan y acaban describiendo un comportamiento que ya no existe. Un
código con nombres y responsabilidades claras se entiende sin ellos y reduce el riesgo de que la
documentación interna contradiga la implementación. La documentación externa sigue siendo
obligatoria, pero se mantiene separada del código.

### IV. Consistencia y convenciones

**Reglas**

- Las convenciones de nomenclatura existentes en el backend MUST respetarse: funciones y variables
  en `camelCase`, clases en `PascalCase`, constantes en `UPPER_SNAKE_CASE`, términos de dominio en
  español y columnas SQL en `snake_case`.
- Las páginas de Ionic MUST nombrarse en `PascalCase` con el sufijo `Page` y MUST situarse en
  `src/pages/`, por ejemplo `AnunciosListadoPage.vue`, `AnuncioDetallePage.vue` o
  `LoginPage.vue`.
- Los componentes reutilizables MUST nombrarse en `PascalCase` y situarse en `src/components/`.
- Los stores MUST seguir el patrón `useXStore` y situarse en `src/stores/`.
- Los módulos de servicios MUST usar `camelCase` y situarse en `src/services/`.
- Las rutas y los nombres de ruta SHOULD ser coherentes entre pantallas y MUST corresponder a las
  páginas realmente existentes.
- Los identificadores MUST NOT mezclar idiomas innecesariamente. Los términos técnicos aceptados
  pueden mantenerse en inglés.
- Los contratos JSON MUST conservar los nombres de campo del backend, como `id_autor`,
  `fecha_creacion`, `num_favoritos`, `num_valoraciones` o `valoracion_media`. Cualquier mapeo a
  nombres internos MUST ser explícito y estar documentado.
- Las páginas, componentes, estilos, mensajes y patrones de interacción MUST ser coherentes entre
  pantallas.
- MUST reutilizarse un componente o servicio existente cuando resuelva la necesidad, en lugar de
  crear una variante innecesaria.
- MUST NOT mezclarse Ionic con PrimeVue ni con otra biblioteca de componentes en la aplicación
  móvil sin una justificación aprobada. Ionic es la biblioteca de componentes de la Práctica 5.
- MUST NOT resolverse problemas equivalentes con soluciones distintas sin una justificación
  técnica registrada.

**Rationale**

La consistencia reduce el tiempo de lectura y evita que cada pantalla parezca pertenecer a un
proyecto distinto. Respetar los nombres del contrato del backend también evita errores de
integración y traducciones ambiguas entre la base de datos, la API y la interfaz. En una app móvil,
la coherencia de patrones de navegación y confirmación es parte de la propia experiencia de uso.

### V. Seguridad y protección de datos

**Reglas**

- MUST NOT almacenarse credenciales, contraseñas, tokens, secretos ni claves privadas en el
  repositorio.
- La configuración sensible MUST gestionarse mediante variables de entorno. Los ficheros `.env`
  MUST NOT versionarse; MUST existir una plantilla `.env.example` sin valores reales.
- Las claves privadas de notificaciones push, como la clave privada VAPID, MUST permanecer en el
  backend y MUST NOT exponerse en el frontend ni en el repositorio. La clave pública MAY
  configurarse en el frontend mediante una variable de entorno.
- La autorización MUST comprobarse siempre en el backend. El frontend MUST NOT considerarse una
  barrera de seguridad suficiente.
- El frontend MUST ocultar o deshabilitar las acciones no permitidas, pero MUST asumir que el
  backend seguirá comprobando permisos, propiedad y estado de los recursos.
- MUST NOT exponerse información privada de otros usuarios. En particular, el email solo puede
  mostrarse en el perfil propio; el perfil público no lo incluye.
- El frontend MUST tratar el token como información sensible: MUST NOT incluirlo en URLs, logs,
  mensajes de error, analítica ni notificaciones.
- La sesión MUST persistirse y recuperarse mediante el mecanismo que se apruebe en la
  especificación, adecuado al entorno móvil o PWA. Al cerrar sesión MUST eliminarse el token, el
  usuario autenticado y cualquier dato privado cacheado.
- Si se implementan notificaciones push, al cerrar sesión MUST eliminarse o desactivarse la
  suscripción del usuario en el dispositivo y MUST limpiarse cualquier identificador asociado.
- El service worker de la PWA MUST NOT cachear respuestas privadas, tokens ni datos de usuario que
  puedan quedar accesibles tras cerrar sesión. La estrategia de caché MUST documentarse en la
  especificación.
- Ante una respuesta `401`, el frontend MUST limpiar la sesión y solicitar un nuevo inicio de
  sesión. Ante una respuesta `403`, MUST mostrar un error de permisos y MUST NOT reintentar la
  operación como si fuera un fallo transitorio.
- Las contraseñas MUST NOT mostrarse, registrarse ni almacenarse en el frontend.
- Las operaciones destructivas MUST requerir confirmación explícita del usuario.
- En Capacitor, los plugins que accedan a datos o permisos del dispositivo MUST comprobar el
  estado del permiso y MUST explicar al usuario qué ocurre si lo deniega.

**Rationale**

El backend ya implementa autenticación JWT, hash de contraseñas y comprobaciones de propiedad. La
interfaz móvil no puede debilitar esas garantías ni convertirse en la única defensa. Una PWA, un
service worker, una suscripción push o una app Capacitor amplían la superficie de exposición; por
eso el token y los datos privados deben limpiarse al cerrar sesión y las claves sensibles deben
quedar fuera del cliente.

### VI. Experiencia de usuario móvil y accesibilidad

**Reglas**

- La interfaz MUST estar diseñada para un dispositivo móvil, ser clara, coherente e intuitiva, y
  mantener una presentación uniforme en todas las pantallas.
- La navegación MUST utilizar el router de Ionic y una pila de pantallas coherente con el
  comportamiento esperado en iOS y Android.
- El botón atrás de la cabecera y el botón atrás del navegador o del sistema MUST comportarse de
  forma coherente. Tras cerrar sesión MUST NOT poderse volver a pantallas privadas. Una pantalla
  privada a la que se acceda sin sesión MUST redirigir al login.
- Las operaciones asíncronas MUST mostrar un estado de carga identificable y MUST impedir envíos
  duplicados mientras estén en curso.
- Los errores MUST comunicarse mediante mensajes comprensibles para el usuario, no mediante trazas,
  códigos internos ni mensajes técnicos sin contexto.
- La interfaz MUST distinguir de forma visible entre listado con resultados, listado vacío, error
  al obtener la información, operación en curso, operación correcta, error de operación, error de
  validación y error de permisos.
- En listados paginados, el fallo al cargar una página adicional MUST distinguirse del fallo de la
  carga inicial y MUST permitir reintentar sin perder los datos ya mostrados.
- Los formularios MUST indicar los campos obligatorios, validar formatos y rangos, y asociar los
  errores al campo correspondiente cuando el backend devuelva esa información.
- Los formularios MUST adaptarse al teclado virtual: MUST usar los tipos de campo, `inputmode`,
  `autocomplete` y `enterkeyhint` adecuados para email, números, precios, fechas y textos.
- La edición MUST poder cancelarse sin guardar. Si hay cambios sin guardar, MAY solicitarse
  confirmación antes de descartarlos.
- Las acciones destructivas MUST requerir confirmación con un componente adecuado para móvil,
  explicar qué elemento se va a eliminar y ofrecer una opción de cancelar clara.
- Las operaciones correctas MUST proporcionar una confirmación perceptible, como un toast, sin
  obligar a recargar la página.
- Las notificaciones, alertas y mensajes de error MUST usar componentes de Ionic coherentes con el
  resto de la aplicación.
- La interfaz MUST usar HTML semántico, etiquetas asociadas a los campos, navegación por teclado,
  foco visible, áreas táctiles suficientes, contraste adecuado y textos alternativos en las
  imágenes.
- La interfaz MUST respetar las áreas seguras del dispositivo y MUST NOT ocultar campos o acciones
  relevantes bajo el teclado virtual.
- MUST NOT mostrarse información privada de otros usuarios ni detalles internos del backend.

**Rationale**

Una aplicación móvil se evalúa por su usabilidad y por cómo respeta las convenciones del
dispositivo. La pila de navegación, el botón atrás, los gestos, las confirmaciones y el teclado
virtual cambian la forma de construir la interfaz. Distinguir carga, vacío, error y fallo de una
página adicional evita que el usuario interprete un fallo como ausencia de datos. La accesibilidad y
la confirmación de acciones destructivas reducen errores irreversibles y mejoran la calidad
percibida.

### VII. Desarrollo orientado a especificaciones

**Reglas**

- Solo MUST implementarse funcionalidades recogidas en especificaciones aprobadas.
- MUST NOT añadirse funcionalidades por iniciativa propia, aunque parezcan útiles.
- Toda especificación MUST incluir criterios de aceptación verificables.
- Todo plan MUST respetar la arquitectura, las tecnologías y los contratos existentes.
- Las tareas MUST ser concretas, independientes y verificables.
- Cada iteración de la Práctica 5 MUST tener su especificación, plan y lista de tareas antes de
  implementarse, y MUST registrar los resultados obtenidos.
- La especificación MUST describir y justificar las decisiones de interfaz móvil: organización de
  pantallas, navegación, comportamiento del botón atrás, patrón de paginación, confirmaciones,
  mensajes y adaptación de formularios al teclado virtual.
- MUST NOT modificarse funcionalidades ajenas al alcance de una tarea.
- Si durante la implementación aparece una necesidad no prevista, el agente MUST detenerse,
  describirla y proponer una actualización de la especificación antes de implementarla.
- Las especificaciones MUST reflejar el estado real del backend y MUST NOT inventar endpoints,
  campos ni reglas de negocio.
- Si una ampliación requiere cambios en el backend, la especificación MUST documentarlos y el plan
  MUST incluir su verificación.

**Rationale**

El desarrollo guiado por especificaciones evita el crecimiento descontrolado del alcance y permite
revisar qué se va a construir antes de escribir código. En la Práctica 5 las decisiones de
organización móvil son parte central de la evaluación; documentarlas antes de implementarlas
permite justificarlas y comprobarlas. También protege el backend compartido de cambios impulsivos
y facilita la evaluación objetiva contra criterios de aceptación.

### VIII. Calidad y verificabilidad

**Reglas**

- Toda funcionalidad MUST poder comprobarse mediante pruebas manuales, automatizadas o una
  combinación de ambas.
- Las pruebas MUST contemplar los casos correctos, los errores de validación, los errores de
  permisos, los listados vacíos y los fallos de conexión cuando sean relevantes.
- Las pruebas MUST cubrir los aspectos propios del móvil: comportamiento del botón atrás en
  distintos puntos de la aplicación, navegación tras el logout, carga de páginas sucesivas, final
  del listado, fallo al cargar una página adicional, actualización tras crear, editar o borrar,
  cancelación de edición y borrado, y formularios con datos válidos e inválidos.
- Las modificaciones MUST validarse antes de considerarse terminadas. MUST NOT darse una tarea por
  finalizada sin comprobar su funcionamiento.
- Si se modifica el backend o se altera un contrato compartido, MUST ejecutarse la suite existente
  de Jest y Supertest y MUST NOT introducirse regresiones.
- Las comprobaciones MUST registrarse con el comando ejecutado, el entorno utilizado, el
  dispositivo o emulador cuando corresponda y el resultado obtenido.
- La verificación de aceptación y el recorrido completo MUST ejecutarse contra el backend real, no
  contra datos simulados.
- El recorrido completo MUST ejecutarse en un dispositivo móvil real o en un emulador, no basta
  con el modo responsive del navegador de escritorio.
- MUST grabarse un vídeo con al menos un recorrido completo contra el backend real en dispositivo o
  emulador. El vídeo MUST cubrir inicio de sesión, creación, localización en el listado, detalle,
  edición, eliminación y cierre de sesión, y MUST documentar el dispositivo o emulador, el acceso a
  la aplicación, los datos necesarios y los resultados obtenidos.
- Las pruebas unitarias MAY aislar la capa HTTP, pero ese aislamiento MUST NOT sustituir la prueba
  de integración con el backend real ni la comprobación en dispositivo o emulador.
- La ausencia de un examen presencial no exime de la validación: los resultados MUST quedar
  documentados y MUST poder repetirse.

**Rationale**

Una funcionalidad no está terminada porque compile o porque la pantalla se vea correcta. La
verificación demuestra que los permisos, la validación, la navegación móvil y la integración
funcionan en conjunto. El backend ya dispone de una suite automatizada; preservarla es la forma más
directa de evitar regresiones mientras se construye la aplicación Ionic, y la prueba en dispositivo
o emulador demuestra que la experiencia móvil es real.

## Contexto del proyecto y estado verificado

Esta constitución se ratifica sobre el estado del repositorio en la fecha 2026-12-05. El
repositorio tiene remoto `origin` en `https://github.com/iis8-ua/clasify3.0.git` y la rama `main`
no tenía ningún commit en el momento de la revisión; los archivos del proyecto estaban sin
versionar.

| Elemento | Estado verificado |
|---|---|
| Dominio | Anuncios clasificados. El recurso principal es `anuncios`. |
| Backend | Node.js, Express 5, MySQL, `mysql2`, JWT, bcrypt, multer y CORS. Código CommonJS. |
| Prefijo de API | `/clasify_api`. |
| Frontend de la Práctica 5 | `frontend-ionic/` está vacío. Debe crearse un proyecto nuevo con el CLI de Ionic y la plantilla `blank`. |
| Frontend de la Práctica 4 | `frontend-vue/` implementado con Vue 3, Vite, Pinia, Vue Router, PrimeVue y `fetch`. Se conserva como punto de partida y referencia. |
| Frontend React alternativo | `frontend-react/` implementa un alcance parcial sobre el mismo backend. No forma parte de la aplicación móvil. |
| Documentación | `README.md`, `Diseno.md`, `Practica5.html`, `docs/` con las historias 01–23, `specs/README.md` con el mapa de specs y `.specify/memory/constitution.md`. |
| Pruebas del backend | Jest y Supertest en `backend/tests/`, con base de datos `clasify_test`. |
| Pruebas de la Práctica 4 | Vitest en `frontend-vue/tests/` y `frontend-react/tests/`. |
| Entorno local | Node.js `v26.8.2`, npm `11.19.1`, cliente MySQL `8.0.46` y Java `21.0.13.1` verificados. El CLI de Ionic no está instalado en el entorno comprobado. |
| Entorno móvil | No se ha verificado un emulador Android, un emulador iOS ni un dispositivo físico. |
| Git | Remoto `clasify3.0`; `main` es la única rama de trabajo y no tenía commits en la revisión inicial. No se usan ramas `feat/*` ni `develop`. No hay configuración de Pull Requests ni de integración continua. |
| Entrega | Fecha límite 2026-12-21 a las 23:59, mediante Moodle y un archivo `.zip`. |

Decisiones existentes que MUST respetarse:

- El backend es una API REST propia, no Supabase ni un servicio externo de autenticación.
- La autenticación es JWT stateless con algoritmo HS256 y caducidad configurable, una hora por
  defecto.
- El logout es del lado del cliente. No existe endpoint de logout ni lista negra de tokens.
- La autorización se resuelve en los servicios del backend mediante comprobaciones de propiedad,
  participación y existencia.
- Los listados son paginados y usan el sobre `{ datos, paginacion }`.
- Los errores usan el sobre `{ error: { codigo, mensaje, campo } }`, con `campo` opcional.
- Las imágenes se suben como `multipart/form-data` en el campo `imagen` y se sirven desde
  `/clasify_api/uploads/<fichero>`.
- La Práctica 5 parte del frontend de la Práctica 4 y del backend de la Práctica 1.
- La aplicación móvil es un proyecto nuevo y distinto de la Práctica 4, creado con el CLI de Ionic
  y la plantilla `blank`, en `frontend-ionic/`.
- El router de Ionic es obligatorio en la Práctica 5.
- Pinia sigue siendo obligatorio para el estado compartido.
- La capa de servicios de la Práctica 4 SHOULD reutilizarse prácticamente sin cambios.
- La PWA, las notificaciones push y Capacitor son apartados adicionales puntuables, no requisitos
  básicos.

Recomendaciones o elementos declarados que todavía no están adoptados:

- Las versiones exactas de Ionic, Vue, Vite, Pinia, router, Capacitor y herramientas de prueba no
  están fijadas porque el proyecto todavía no existe.
- PrimeVue pertenece a la Práctica 4 y no debe introducirse en la aplicación Ionic salvo enmienda
  justificada.
- La convención de commits Conventional Commits no está consolidada. Esta constitución la adopta
  como recomendación para los commits nuevos.
- No existen Pull Requests, revisiones formales ni integración continua. No se presuponen.
- El backend existente contiene comentarios. La regla de código sin comentarios se aplica al código
  nuevo y al que se modifique, no obliga a limpiar archivos completos fuera de alcance.
- El apartado de notificaciones push requiere service worker y HTTPS; por tanto, en la práctica
  depende también del apartado de PWA.

## Tecnología obligatoria

### Backend de la Práctica 1

El frontend MUST conectarse al backend existente en `backend/`. No se ha encontrado otra
implementación de backend en el repositorio.

| Tecnología | Versión o requisito declarado | Uso |
|---|---|---|
| Node.js | `>=20.6.0` en `backend/package.json` | Entorno de ejecución |
| Express | `^5.2.1` | Framework HTTP y enrutado |
| MySQL | MySQL 8 según README y esquema; cliente 8.0.46 verificado y servidor 8.0.46 registrado en la validación de la Práctica 4 | Base de datos relacional |
| mysql2 | `^3.24.4` | Cliente y pool de conexiones |
| jsonwebtoken | `^9.0.3` | Firma y verificación JWT |
| bcrypt | `^6.0.0` | Hash de contraseñas con coste 12 |
| multer | `^2.4.0` | Subida de imágenes |
| cors | `^2.8.6` | Control de orígenes del frontend |
| dotenv | `^18.0.4` | Carga de variables de entorno |
| Jest | `^30.5.2` | Pruebas del backend |
| Supertest | `^7.3.0` | Pruebas HTTP del backend |

El backend MUST conservar CommonJS y las capas existentes. MUST NOT sustituirse MySQL, Express,
JWT, bcrypt ni multer por otras tecnologías sin una enmienda de esta constitución.

Los cambios en el backend solo MAY realizarse cuando una especificación aprobada de la Práctica 5
los justifique, por ejemplo para notificaciones push o para adaptar CORS. Esos cambios MUST
documentarse, MUST mantener los contratos existentes salvo que la propia especificación defina la
evolución y MUST verificarse con Jest y Supertest.

### Frontend móvil de la Práctica 5

- **Ionic Vue** es el framework obligatorio del frontend móvil.
- El proyecto MUST crearse con el CLI de Ionic y la plantilla `blank`, en `frontend-ionic/`.
- **Vue** es el framework de componentes obligatorio.
- **Pinia** es obligatorio para la gestión del estado compartido.
- **El router de Ionic** es obligatorio para la navegación. MUST NOT sustituirse por una navegación
  basada solo en estado local.
- **Vite** es la herramienta de build del proyecto Ionic y MUST mantenerse.
- **Ionic** es la biblioteca de componentes de la interfaz. MUST NOT mezclarse con PrimeVue ni con
  otra biblioteca de componentes sin justificación aprobada.
- **Capacitor** MAY utilizarse para el apartado adicional de aplicación nativa.
- **Vitest, Cypress, Playwright** u otra herramienta de pruebas MAY utilizarse si la plantilla de
  Ionic la incluye y la especificación o el plan lo justifican. MUST NOT imponerse una herramienta
  sin decisión previa.
- No existe todavía `frontend-ionic/` ni un `package.json` de la aplicación móvil. MUST NOT
  inventarse versiones de Ionic, Vue, Vite, Pinia, router o Capacitor en especificaciones, planes o
  documentación. Las versiones reales MUST registrarse en cuanto se cree el proyecto.
- La elección entre JavaScript y TypeScript MUST fijarse en el plan y en el `package.json` del
  proyecto. MUST NOT asumirse una elección no documentada.
- Las dependencias adicionales MUST estar justificadas en la especificación o el plan, MUST ser
  compatibles con Ionic y Pinia y MUST NOT duplicar funcionalidad ya disponible.

### Tecnologías de los apartados adicionales

- **PWA**: manifest, iconos, service worker y despliegue con HTTPS. La estrategia de caché y el
  comportamiento sin conexión MUST definirse en la especificación.
- **Notificaciones push**: Web Push con claves VAPID o un servicio externo aprobado. El envío MUST
  originarse desde el backend o desde un servicio integrado con él. Las suscripciones MUST asociarse
  a usuarios y MUST gestionarse al iniciar y cerrar sesión.
- **Capacitor**: proyecto Android o iOS generado con Capacitor, ejecutado en emulador o dispositivo,
  con al menos un plugin de dispositivo integrado de forma coherente con el dominio.
- Los proyectos nativos generados por Capacitor MUST poder regenerarse y MUST NOT incluirse en el
  `.zip` de entrega si pueden reconstruirse.

### Integración obligatoria

- El frontend MUST consumir el backend real para las operaciones de la aplicación.
- MUST NOT sustituirse una operación real por datos simulados, mocks permanentes ni almacenamiento
  local como sustituto del backend.
- Los datos de ejemplo del backend MAY usarse para pruebas manuales, pero la aplicación MUST
  funcionar contra la API real.
- La dirección del backend MUST configurarse mediante variables de entorno, conforme al README:
  `VITE_API_URL=http://localhost:3000/clasify_api`.
- Si la aplicación se ejecuta en un dispositivo físico a través de la red local, PWA desplegada o
  WebView de Capacitor, los orígenes correspondientes MUST añadirse a `FRONTEND_ORIGIN` del backend
  y MUST documentarse.
- MUST NOT simularse una integración que la entrega exija contra el backend real.

## Arquitectura y organización del código

### Backend existente

- `src/routes/` definen las rutas REST y delegan en servicios.
- `src/middleware/` contiene autenticación, validación, errores y subida de imágenes.
- `src/services/` contiene la lógica de negocio y las consultas SQL.
- `src/helpers/` contiene paginación y proyecciones compartidas.
- `src/db/` contiene el pool, el esquema, el seed y los scripts de base de datos.
- `src/errors/` contiene el error de API con el formato uniforme.
- MUST NOT introducirse un ORM, una nueva capa de controladores ni un patrón arquitectónico
  distinto sin una enmienda y una justificación técnica.
- Las rutas MUST NOT contener lógica de negocio que pertenezca a los servicios.
- Las consultas SQL MUST usar parámetros y MUST NOT concatenar valores no confiables.

### Frontend móvil

La estructura prevista MUST ser equivalente a esta, con los nombres que se aprueben en el plan:

```text
frontend-ionic/
  src/
    pages/
    components/
    stores/
    services/
    router/
    theme/
  public/
  .env.example
  package.json
```

- `pages/` MUST contener las pantallas Ionic, cada una asociada a `<ion-page>` y a una ruta.
- `components/` MUST contener componentes reutilizables y presentacionales, con lógica
  independiente de una pantalla concreta.
- `stores/` MUST contener el estado compartido con Pinia y las acciones que lo modifican.
- `services/` MUST contener el acceso HTTP al backend y las funciones de transformación de
  respuestas, sin dependencias de Ionic.
- `router/` MUST contener las rutas, los guards y la configuración del router de Ionic.
- `theme/` MAY contener variables de tema y estilos globales de Ionic.
- `public/` MAY contener el manifest, los iconos y los recursos estáticos de la PWA.

Reglas de dependencia:

- Las páginas y componentes MUST NOT importar ni invocar directamente `fetch`, un cliente HTTP o
  una URL del backend.
- Las páginas MUST obtener datos compartidos a través de stores. Para datos estrictamente locales
  de una pantalla, MAY usar la capa de servicios directamente.
- Los stores MUST llamar a los servicios y MUST NOT construir URLs ni cabeceras HTTP por su cuenta.
- Los servicios MUST encapsular la URL base, las cabeceras, la serialización y el tratamiento
  común de errores.
- Ninguna página, componente, store o servicio del frontend MUST conocer detalles de tablas, SQL,
  pool de conexiones o infraestructura interna del backend.
- La lógica de navegación y presentación MUST permanecer en páginas, componentes y router; la
  lógica de negocio MUST permanecer en el backend; el acceso a datos MUST permanecer en los
  servicios.

### Páginas y componentes

- Cada página MUST tener una responsabilidad identificable y MUST corresponder a una pantalla de la
  aplicación móvil.
- Una página MUST organizar y coordinar los componentes necesarios, no concentrar toda la
  aplicación.
- Si un componente mezcla presentación, estado compartido y acceso a datos, MUST dividirse.
- Los componentes MUST recibir datos mediante props y comunicar eventos mediante la interfaz de
  Vue, sin acceder a estado global innecesario.
- Los componentes reutilizables MUST NOT depender de una página concreta.
- La lógica de presentación MAY permanecer en el componente; la lógica de negocio MUST permanecer
  en el backend y la lógica de acceso a datos MUST permanecer en los servicios.
- Las páginas y componentes MAY usar componentes de Ionic, pero MUST mantener una estructura
  semántica y accesible.
- Las páginas MUST gestionar correctamente su ciclo de vida Ionic. Cuando una página se conserva en
  la pila y no se vuelve a montar, MUST actualizar los datos mediante `ionViewWillEnter`,
  `ionViewDidEnter`, eventos o el mecanismo que se documente, para que los cambios de crear, editar
  o borrar sean visibles al volver.

### Gestión del estado compartido

- Pinia MUST utilizarse para el estado compartido.
- El estado MUST incluir, como mínimo, la información de sesión y los datos de los listados que
  usen varias pantallas.
- El estado que solo necesita un componente o una página MUST permanecer local a ese componente o
  página.
- Cada store MUST tener una responsabilidad delimitada y MUST NOT convertirse en un almacén global
  indiscriminado.
- Los stores MUST exponer acciones para iniciar sesión, cerrar sesión, cargar listados y
  actualizar o invalidar los datos afectados por una operación.
- Después de crear, editar o eliminar un elemento, el store MUST actualizar el elemento afectado o
  invalidar y recargar el listado correspondiente. MUST NOT exigirse una recarga manual de la
  página.
- El estado derivado MUST calcularse a partir del estado fuente y MUST NOT duplicarse sin
  necesidad.
- Al cerrar sesión, los stores MUST limpiar todos los datos privados del usuario anterior,
  incluidos favoritos, conversaciones, valoraciones y cualquier caché privada.
- Los stores de la Práctica 4 SHOULD reutilizarse cuando su lógica siga siendo válida, adaptando
  solo lo necesario para el nuevo frontend.

### Acceso al backend

- Las llamadas HTTP MUST centralizarse en la capa de servicios.
- Las páginas y componentes MUST NOT realizar directamente llamadas al backend.
- Los servicios MUST abstraer la URL base, las cabeceras, el formato de las peticiones y las
  respuestas.
- Los servicios MUST gestionar los códigos HTTP y MUST convertir los errores del backend en un
  formato comprensible para la interfaz, conservando `codigo`, `mensaje` y `campo` cuando existan.
- Los servicios MUST NOT inventar endpoints ni campos que no existan en el backend.
- Los servicios MUST tratar los cuerpos `204 No Content` como respuestas válidas sin cuerpo.
- Los servicios MUST usar `VITE_API_URL` como base. MUST NOT codificarse direcciones de desarrollo
  en páginas, componentes, stores ni utilidades.
- La capa de servicios MUST poder probarse sin Ionic y SHOULD ser reutilizable entre la aplicación
  móvil y otras implementaciones del mismo backend.

### Navegación móvil

- La navegación MUST utilizar el router de Ionic y MUST organizarse en rutas que correspondan a
  páginas reales.
- La navegación MUST permitir acceder directamente a las pantallas mediante URL y MUST utilizar
  correctamente la pila de navegación y el historial.
- Las rutas MUST reflejar el estado relevante de la pantalla, como el identificador de un anuncio o
  la página del listado, cuando corresponda.
- Las rutas protegidas MUST comprobar la sesión en el frontend para la experiencia de usuario, sin
  sustituir la autorización del backend.
- El botón atrás de la cabecera y el botón atrás del navegador o del sistema MUST comportarse de
  forma coherente en todos los puntos de la aplicación.
- Tras cerrar sesión MUST limpiarse la pila de navegación y MUST redirigirse a la pantalla de
  login, de forma que no se pueda volver a pantallas privadas.
- Una pantalla privada a la que se acceda sin sesión MUST redirigir al login, conservando la
  intención de volver cuando sea posible.
- Las rutas de detalle MUST eliminar de la pila la pantalla del elemento eliminado cuando
  corresponda, para evitar volver a un recurso inexistente.

## Integración con el backend y seguridad

### Contratos de la API

El frontend MUST respetar los contratos implementados en `backend/`. Si `Diseno.md` y el código
discrepan, la implementación y los tests del backend son la referencia verificable.

| Aspecto | Contrato |
|---|---|
| URL base | `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api` según el README |
| Respuesta correcta | `{ "datos": ... }` |
| Listado paginado | `{ "datos": [...], "paginacion": { "pagina", "limite", "total", "paginas" } }` |
| Error | `{ "error": { "codigo", "mensaje", "campo" } }`, con `campo` opcional |
| Autenticación | Cabecera `Authorization: Bearer <token>` |
| Paginación | `pagina >= 1`, `limite` entre 1 y 100, por defecto 20 |
| Precio | El backend devuelve el `precio` como cadena decimal; el frontend MUST tratarlo como valor decimal y MUST NOT asumir que es un número JSON |
| Fechas | El frontend MUST tratar las fechas según el formato serializado por el backend y MUST NOT reinterpretarlas con supuestos no documentados |
| Borrado | `204 No Content` sin cuerpo |
| Imágenes | `multipart/form-data`, campo `imagen`, MIME `image/jpeg`, `image/png` o `image/webp`, máximo 5 MB |
| Imagen servida | `<VITE_API_URL>/uploads/<fichero>` |
| CORS | El backend permite los orígenes configurados en `FRONTEND_ORIGIN` |

Endpoints del alcance básico:

| Método | Ruta | Autenticación | Uso |
|---|---|---|---|
| POST | `/clasify_api/auth/login` | No | Iniciar sesión |
| GET | `/clasify_api/auth/yo` | JWT | Recuperar el usuario de la sesión |
| GET | `/clasify_api/anuncios` | No | Listar y filtrar anuncios |
| GET | `/clasify_api/anuncios/:id` | Opcional | Consultar el detalle |
| POST | `/clasify_api/anuncios` | JWT | Crear un anuncio |
| PATCH | `/clasify_api/anuncios/:id` | JWT del autor | Editar un anuncio |
| PATCH | `/clasify_api/anuncios/:id/estado` | JWT del autor | Cambiar entre disponible y vendido |
| DELETE | `/clasify_api/anuncios/:id` | JWT del autor | Eliminar un anuncio |
| GET | `/clasify_api/categorias` | No | Obtener las categorías para los filtros |
| GET | `/clasify_api/uploads/:fichero` | No | Servir una imagen subida |

El backend también expone registro, perfil de usuario, favoritos, conversaciones, mensajes y
valoraciones. Esos endpoints existen y MUST respetarse si se usan, pero no convierten sus
funcionalidades en requisitos básicos del frontend móvil.

### Autenticación y sesión

- La aplicación MUST permitir iniciar sesión con `POST /clasify_api/auth/login`, enviando `email`
  y `password`.
- La respuesta correcta de login MUST tratarse como `{ datos: { token, usuario } }`.
- La aplicación MUST identificar al usuario autenticado mediante el usuario devuelto por el login
  y MUST poder recuperar la sesión con `GET /clasify_api/auth/yo` al abrir o recargar la
  aplicación.
- El token MUST enviarse en la cabecera `Authorization: Bearer <token>` en las rutas protegidas.
- El cierre de sesión MUST eliminar el token y el estado privado del cliente. No existe endpoint de
  logout en el backend y MUST NOT inventarse uno.
- El backend no emite refresh tokens. Cuando el token caduque, el frontend MUST limpiar la sesión y
  solicitar un nuevo login.
- La persistencia del token MUST resolverse con un mecanismo aprobado en la especificación y MUST
  documentarse. MUST NOT exponerse el token en URLs, logs, notificaciones ni mensajes de error.
- La aplicación MUST actualizar el estado compartido de sesión después de iniciar y cerrar sesión.
- Al cerrar sesión MUST desaparecer toda la información privada de la interfaz, de los stores y de
  cualquier caché persistente.
- Si se implementan notificaciones push, el cierre de sesión MUST desactivar o eliminar la
  suscripción del dispositivo y MUST limpiar los datos asociados.

### Autorización y permisos

- Las operaciones disponibles MUST respetar los permisos del usuario autenticado.
- El frontend MUST ocultar o deshabilitar las acciones no permitidas, como editar, cambiar estado o
  eliminar un anuncio que no pertenece al usuario.
- La propiedad de un anuncio MUST determinarse con `id_autor` en los listados y con el autor del
  detalle, comparándolo con el identificador del usuario de la sesión.
- El frontend MUST NOT confiar exclusivamente en restricciones visuales. El backend MUST seguir
  comprobando permisos en cada operación.
- Los errores `403` MUST mostrarse como errores de permisos. Los errores `401` MUST tratarse como
  sesión ausente, caducada o inválida.
- MUST NOT mostrarse el email ni datos privados de otros usuarios. El perfil público del backend no
  incluye el email; el frontend MUST respetar esa proyección.

### Comunicación y errores

- La dirección del backend MUST configurarse mediante variables de entorno.
- MUST NOT introducirse direcciones específicas de desarrollo directamente en páginas,
  componentes, stores o utilidades.
- El frontend MUST gestionar errores de conexión, errores HTTP y errores de validación.
- Los errores de validación MUST asociarse al campo indicado por `campo` cuando esté presente.
- Los errores `409` MUST mostrarse como conflictos comprensibles, por ejemplo un email duplicado.
- Los errores `413` MUST mostrarse como un problema de tamaño de archivo.
- Los errores `5xx` MUST mostrarse con un mensaje genérico y MUST NOT exponer detalles internos.
- Los errores de conexión y la ausencia de red MUST mostrarse con un mensaje comprensible, sin
  presentar un listado vacío como si no hubiera datos.
- MUST NOT simularse operaciones que deban realizarse contra el backend real.

## Funcionalidades y experiencia de usuario

### Alcance funcional básico

El recurso principal de la Práctica 5 es `anuncios`. La aplicación MUST permitir realizar desde la
interfaz móvil, como mínimo, las mismas operaciones que la Práctica 4:

- Iniciar sesión.
- Cerrar sesión.
- Listar anuncios.
- Consultar el detalle de un anuncio.
- Crear un anuncio.
- Editar un anuncio.
- Cancelar una edición sin guardar.
- Eliminar un anuncio mediante confirmación.

Si alguna funcionalidad básica de la Práctica 4 quedó incompleta, MUST completarse en esta
práctica.

El backend también ofrece registro, perfil, favoritos, mensajería y valoraciones. Estas
funcionalidades MAY implementarse si se especifican y se aprueban; MUST NOT considerarse
obligatorias por el mero hecho de existir en el backend. El registro de usuarios y la edición del
perfil MUST NOT considerarse obligatorios; los usuarios de prueba del seed son suficientes para
comprobar la aplicación.

### Pantallas de la aplicación móvil

- La pantalla de login MUST ser la inicial cuando no haya sesión y MUST mostrar solo el formulario
  de acceso, con validación y mensajes de error comprensibles.
- La pantalla de listado MUST mostrar los anuncios mediante `<ion-list>` y MUST permitir acceder al
  detalle, crear un elemento y cerrar sesión.
- El detalle y los formularios de creación y edición MUST presentarse en pantallas, modales u otra
  solución coherente con una aplicación móvil.
- La forma concreta de cada operación MAY elegirse entre botón flotante, elementos deslizables,
  action sheet, modal u otra solución de Ionic, siempre que la elección esté descrita en la
  especificación y sea coherente en toda la aplicación.
- La aplicación MUST funcionar correctamente en un dispositivo móvil real o emulado, con un ancho
  de pantalla propio de móvil, áreas seguras y teclado virtual.

### Listado y paginación móvil

- El listado MUST consumir `GET /clasify_api/anuncios` y MUST respetar la paginación del backend.
- Si el backend devuelve datos paginados, la interfaz MUST permitir recorrer todas las páginas
  mediante un patrón móvil, como infinite scroll o un botón “cargar más”. MUST NOT limitarse a
  mostrar la primera página.
- El final del listado MUST indicarse de forma comprensible y MUST NOT generar peticiones
  innecesarias.
- El fallo al cargar una página adicional MUST mostrarse como un error recuperable, MUST conservar
  los elementos ya cargados y MUST permitir reintentar.
- La paginación MUST mantener la coherencia con los filtros y criterios de búsqueda cuando existan.
- MUST contemplarse la ausencia de resultados como un estado distinto del error de carga.
- El listado MUST poder actualizarse sin recargar la página, por ejemplo con pull to refresh.
- El listado MUST actualizarse después de crear, editar o eliminar un anuncio sin recargar
  manualmente la página, incluso si la pantalla permanece en la pila de Ionic.
- El listado por defecto del backend muestra solo anuncios disponibles. Si se ofrece un filtro de
  estado, MUST usar los valores admitidos por el backend: `disponible`, `vendido` o `todos`.
- La ordenación MUST usar solo los valores admitidos por el backend: `fecha_desc`, `fecha_asc`,
  `precio_desc` o `precio_asc`.

### Detalle

- El detalle MUST consumir `GET /clasify_api/anuncios/:id`.
- MUST mostrar los datos del anuncio, su autor, su categoría y el estado de favorito cuando el
  backend lo devuelva.
- MUST mostrar un estado de carga mientras se obtiene la información y un estado de error
  comprensible si la petición falla o el anuncio no existe.
- Las acciones de editar, cambiar estado y eliminar MUST mostrarse solo al autor del anuncio.
- El detalle MUST actualizarse después de una edición o de un cambio de estado, también cuando se
  vuelve a la pantalla desde la pila de Ionic.
- Si el anuncio se elimina, la aplicación MUST abandonar el detalle y MUST NOT dejar una pantalla
  de detalle inconsistente en la pila.

### Creación y edición

- La creación MUST consumir `POST /clasify_api/anuncios`.
- La edición MUST consumir `PATCH /clasify_api/anuncios/:id`.
- Los campos del anuncio y sus restricciones MUST respetar el backend:

| Campo | Regla |
|---|---|
| `titulo` | Obligatorio, máximo 150 caracteres |
| `descripcion` | Obligatoria, máximo 5000 caracteres |
| `precio` | Obligatorio, no negativo, máximo 99999999.99 y como máximo 2 decimales |
| `categoria` | Obligatoria y debe existir en el backend |
| `imagen` | Opcional; JPEG, PNG o WebP; máximo 5 MB |
| `estado` | `disponible` o `vendido`; se cambia mediante `PATCH /anuncios/:id/estado` |

- El autor MUST obtenerse del token en el backend. El frontend MUST NOT enviar ni permitir editar
  `id_autor` como si fuera un campo del formulario.
- La edición MUST enviar solo los campos modificados. El backend admite `PATCH` parcial.
- La edición con imagen MUST usar `multipart/form-data` con el campo `imagen`.
- Cancelar la edición MUST descartar los cambios locales, MUST NOT enviar ninguna petición y MUST
  volver a la pantalla anterior de forma coherente.
- Los errores de validación del backend MUST mostrarse junto al campo correspondiente cuando el
  backend devuelva `campo`.
- La validación del frontend complementa, pero MUST NOT sustituir, la validación del backend.
- La creación y la edición MUST impedir envíos duplicados mientras la petición esté en curso.
- Los formularios MUST usar los componentes de Ionic adecuados y MUST configurar el tipo de campo
  para que el teclado virtual sea el apropiado, por ejemplo email para el login, numérico o decimal
  para el precio y selector para la categoría.
- Los formularios MUST mostrar los errores de forma visible junto al campo y MUST facilitar el
  desplazamiento hasta el primer error.

### Eliminación

- La eliminación MUST consumir `DELETE /clasify_api/anuncios/:id`.
- MUST solicitarse confirmación explícita antes de eliminar, con un alert u otro componente móvil
  adecuado.
- La confirmación MUST indicar qué anuncio se va a eliminar y MUST ofrecer una opción de cancelar
  clara.
- Cancelar la confirmación MUST NOT enviar ninguna petición ni modificar el listado.
- Tras eliminar, el anuncio MUST desaparecer del listado y del detalle sin recargar manualmente la
  página.
- La eliminación MUST respetar la autorización del backend y MUST NOT intentarse sobre anuncios
  ajenos.

### Estados de interfaz y mensajes

La aplicación MUST distinguir y representar de forma diferente:

- Estado de carga inicial.
- Listado con resultados.
- Listado vacío.
- Error al obtener información.
- Carga de una página adicional.
- Error al cargar una página adicional.
- Fin del listado.
- Operación realizada correctamente.
- Error durante una operación.
- Error de validación.
- Error de permisos.
- Error de conexión o ausencia de red.

- La interfaz MUST mantener los datos del formulario cuando una operación falla, salvo que el
  usuario decida descartarlos.
- MUST NOT mostrarse un estado vacío cuando en realidad se ha producido un error de carga.
- Las confirmaciones, los resultados y los errores MUST comunicarse con componentes apropiados para
  móvil, como alertas y toasts de Ionic.
- Los mensajes MUST ser comprensibles y MUST NOT exponer trazas, detalles internos ni información
  privada.

### Formularios y teclado virtual

- Los formularios MUST adaptarse al teclado virtual y a las dimensiones de la pantalla.
- Los campos de email MUST configurar el tipo y el modo de entrada adecuados.
- Los campos numéricos y de precio MUST configurar un teclado numérico o decimal y MUST respetar
  las restricciones del backend.
- Los campos de fecha, si existen, MUST usar el selector adecuado.
- Los formularios MUST indicar claramente los campos obligatorios.
- Los formularios MUST validar en el cliente antes de enviar cuando sea posible, sin impedir que el
  backend valide de nuevo.
- Los errores de validación MUST mostrarse junto al campo correspondiente.
- Los formularios MUST impedir envíos duplicados y MUST indicar el estado de la operación.
- Los formularios MUST conservar los valores introducidos cuando la operación falla.

### Accesibilidad móvil

- La interfaz MUST usar HTML semántico y componentes Ionic con etiquetas accesibles.
- Los campos MUST tener etiquetas asociadas.
- La navegación por teclado y el foco visible MUST funcionar en navegador y en entornos que lo
  permitan.
- Las imágenes MUST tener texto alternativo.
- Las áreas táctiles MUST ser suficientemente grandes.
- El contraste MUST ser adecuado.
- Los mensajes de error y las confirmaciones MUST ser anunciados o perceptibles para tecnologías de
  asistencia cuando sea posible.
- La interfaz MUST respetar las áreas seguras y MUST NOT ocultar acciones relevantes bajo el
  teclado virtual.

## Calidad y pruebas

### Estrategia

- Las pruebas MAY ser manuales, automatizadas o una combinación de ambas.
- MUST NOT imponerse una herramienta de testing de frontend sin una decisión previa en la
  especificación o el plan. La plantilla de Ionic incluye configuración para pruebas unitarias y
  de extremo a extremo; su uso MUST decidirse y documentarse.
- El backend MUST seguir usando Jest y Supertest. La suite existente MUST pasar antes de dar por
  terminada cualquier modificación del backend o del contrato compartido.
- La verificación de aceptación MUST ejecutarse contra el backend real.
- Las pruebas unitarias MAY aislar la capa HTTP, pero MUST existir al menos una comprobación de
  integración real del recorrido completo.
- Cada iteración MUST tener su spec, plan y tasks y MUST registrar los resultados obtenidos.
- La validación MUST incluir la ejecución en un dispositivo móvil real o en un emulador, no
  únicamente el modo responsive del navegador de escritorio.

### Comprobaciones mínimas

Las comprobaciones MUST cubrir, como mínimo:

- Login correcto.
- Login incorrecto.
- Cierre de sesión.
- Redirección al login al acceder sin sesión a una pantalla privada.
- Imposibilidad de volver a pantallas privadas después del logout.
- Comportamiento del botón atrás de la cabecera y del navegador o sistema en distintos puntos de la
  aplicación, incluido después del logout.
- Listado con datos.
- Listado vacío.
- Error al cargar el listado.
- Carga de páginas sucesivas del listado.
- Final del listado.
- Fallo al cargar una página adicional y reintento.
- Actualización del listado sin recargar, por ejemplo con pull to refresh.
- Creación válida.
- Creación inválida.
- Edición válida.
- Edición inválida.
- Cancelación de una edición sin guardar.
- Confirmación y cancelación del borrado.
- Actualización del listado después de crear, editar o eliminar.
- Actualización del detalle después de editar, incluso al volver desde la pila de Ionic.
- Restricciones de acceso a acciones de otros usuarios.
- Persistencia y recuperación de la sesión al abrir o recargar la aplicación.
- Gestión de un `401` por token caducado o inválido.
- Integración con el backend real.
- Formularios con datos válidos e inválidos y comprobación del tipo de teclado.
- Recorrido completo de todas las páginas del listado cuando haya paginación.
- Si se implementa PWA: instalación, comportamiento sin conexión y comprobación en dispositivo o
  emulador.
- Si se implementan notificaciones push: permiso, denegación, recepción, evento que las origina y
  limpieza al cerrar sesión.
- Si se implementa Capacitor: funcionamiento en emulador o dispositivo, permiso del plugin y
  comportamiento en navegador.

### Recorrido completo obligatorio

MUST poder ejecutarse un recorrido completo con el backend real en un dispositivo móvil real o en
un emulador:

1. Iniciar sesión.
2. Crear un elemento.
3. Localizarlo en el listado.
4. Consultar su detalle.
5. Editarlo.
6. Eliminarlo.
7. Cerrar sesión.

Los pasos, los datos necesarios, los resultados esperados y los resultados obtenidos MUST quedar
documentados. El registro MUST incluir, como mínimo:

| Paso | Datos utilizados | Resultado esperado | Evidencia que debe registrarse |
|---|---|---|---|
| Iniciar sesión | Usuario de prueba | Sesión iniciada y usuario identificado | Usuario, fecha, código HTTP y resultado observado |
| Crear anuncio | Título, descripción, precio, categoría e imagen opcional | Anuncio creado y visible | Identificador del anuncio y datos observados |
| Localizar en listado | Título o filtro | Anuncio localizado en la página correcta | Página, filtros y resultado observado |
| Consultar detalle | Identificador del anuncio | Detalle correcto y acciones de autor | Datos mostrados y acciones disponibles |
| Editar | Campo modificado | Cambio visible en detalle y listado | Antes, después y resultado observado |
| Eliminar | Identificador del anuncio y confirmación | Anuncio eliminado del listado | Confirmación mostrada y resultado observado |
| Cerrar sesión | Acción de logout | Sesión eliminada y datos privados ocultos | Estado de la sesión, pila de navegación y datos privados comprobados |

La documentación de la Práctica 5 MUST completar esta tabla con los resultados obtenidos reales. No
se admiten resultados hipotéticos ni una tabla sin evidencia en la entrega final.

Además, MUST registrarse:

- Dispositivo físico o emulador utilizado, con sistema operativo y versión cuando sea posible.
- Cómo se ha accedido a la aplicación desde ese dispositivo o emulador.
- Usuario y datos necesarios para repetir el recorrido.
- Enlace al vídeo o ubicación del archivo de vídeo.
- Incidencias observadas y limitaciones conocidas.

### Datos de prueba

El seed del backend crea dos usuarios con la contraseña `Clasify123!`:

| Email | Nombre |
|---|---|
| `ana@example.com` | Ana Ruiz |
| `carlos@example.com` | Carlos Díaz |

También crea ocho categorías y veinticuatro anuncios, dos de ellos vendidos. Con el límite por
defecto de veinte, el listado tiene dos páginas. Estos datos MAY usarse para las pruebas manuales,
pero MUST NOT sustituir la integración real.

### Evidencias

- Cada tarea MUST registrar los comandos ejecutados y su resultado.
- Las pruebas del backend MUST ejecutarse con `cd backend && npm test` y la base
  `clasify_test` preparada.
- Las pruebas del frontend MUST ejecutarse con el comando que se documente en el plan y en el
  README.
- Las pruebas manuales MUST documentar los pasos, el resultado esperado y el resultado obtenido,
  además de la fecha, el entorno, el dispositivo o emulador y el usuario utilizado.
- Las pruebas automatizadas MUST indicar cómo ejecutarlas y sus resultados.
- El vídeo del recorrido completo MUST conservarse o enlazarse en la documentación de la entrega.
- Los errores conocidos MUST documentarse en la sección de limitaciones del README, no ocultarse.

## Documentación y reproducibilidad

### README obligatorio

El `README.md` MUST permitir que otra persona instale, ejecute y compruebe el proyecto. MUST incluir:

- Descripción del proyecto y de la Práctica 5.
- Tecnologías utilizadas y versiones reales.
- Requisitos previos.
- Instalación de dependencias del backend y del frontend Ionic.
- Configuración del entorno.
- Arranque del frontend Ionic.
- Cómo acceder a la aplicación desde un dispositivo móvil o emulador.
- Preparación y arranque del backend.
- Variables de entorno necesarias.
- Usuario de prueba y datos de ejemplo.
- Ejecución de las pruebas.
- Funcionalidades adicionales implementadas y su estado.
- URL de despliegue de la PWA, si se ha implementado.
- Enlaces o ubicación de los vídeos y capturas solicitados.
- Limitaciones conocidas.
- Estructura del repositorio.
- Referencia a la documentación SDD de `specs/`.
- Instrucciones para regenerar los proyectos nativos si se ha usado Capacitor.

### Variables de entorno

- El backend MUST mantener `backend/.env.example` con todas las variables necesarias y sin
  credenciales reales.
- El frontend móvil MUST disponer de su propio `.env.example` cuando se cree, con `VITE_API_URL` y
  cualquier otra variable necesaria, como la clave pública VAPID si se implementan notificaciones
  push.
- Los ficheros `.env` y sus variantes locales MUST NOT versionarse, salvo `.env.example`.
- La documentación MUST indicar cómo generar un `JWT_SECRET` seguro, cómo configurar
  `FRONTEND_ORIGIN` y, si se implementan notificaciones push, cómo generar y custodiar las claves
  VAPID.
- Las claves privadas MUST NOT incluirse en el frontend, en el repositorio ni en la documentación
  pública.

### Higiene del repositorio

- MUST NOT incluirse `node_modules`, `dist`, `coverage`, ficheros `.env` reales ni artefactos
  generados innecesarios.
- Los proyectos nativos generados por Capacitor que puedan reconstruirse MUST NOT incluirse en el
  `.zip` de entrega, salvo que la documentación indique lo contrario y explique cómo regenerarlos.
- Las imágenes subidas por los usuarios MUST NOT versionarse; solo se admite el marcador de la
  carpeta.
- Los archivos temporales, logs, vídeos pesados intermedios y configuraciones locales MUST NOT
  formar parte de la entrega, salvo los vídeos exigidos, que MUST entregarse o enlazarse según se
  indique.
- La documentación SDD MUST mantenerse actualizada y reflejar las decisiones y funcionalidades
  realmente implementadas.
- El repositorio MUST conservar su directorio `.git` en la entrega para que se pueda consultar el
  historial de commits.

### Documentación SDD

- La documentación de especificaciones, planes y tareas MUST vivir en `specs/`, con la estructura
  que genere Spec Kit.
- Cada funcionalidad nueva MUST tener su especificación, plan y lista de tareas antes de
  implementarse.
- La documentación MUST distinguir entre funcionalidades obligatorias, funcionalidades adicionales
  aprobadas y funcionalidades fuera de alcance.
- Las decisiones técnicas nuevas MUST registrarse en el plan correspondiente y, si afectan a la
  arquitectura o a las tecnologías obligatorias, MUST reflejarse en una enmienda de esta
  constitución.
- Las decisiones de interfaz móvil MUST documentarse en la especificación: navegación, pila,
  botón atrás, paginación, refresco, confirmaciones, mensajes y teclado virtual.

### Limitaciones conocidas

El README MUST documentar las limitaciones reales. En el estado verificado se conocen, al menos,
las siguientes:

- El logout es del lado del cliente porque el JWT es stateless y no hay lista negra de tokens.
- No se puede quitar solo la imagen de un anuncio: al editarlo se puede sustituir, pero no dejar el
  campo vacío sin subir una nueva.
- Pagos, envíos, moderación automática y moderación de valoraciones están fuera de alcance.
- La aplicación móvil todavía no existe en el repositorio; sus funcionalidades y limitaciones
  deberán documentarse cuando se implemente.
- Una PWA sin conexión solo podrá ofrecer lo que defina su estrategia de caché; MUST NOT prometer
  funcionamiento offline completo si no se ha implementado.
- Las notificaciones push en iOS requieren que la PWA esté instalada en la pantalla de inicio.
- Los proyectos nativos de Capacitor deben regenerarse y compilarse en un entorno con las
  herramientas de Android o iOS correspondientes.

## Entrega, evaluación y vídeo

### Evaluación de la Práctica 5

| Apartado | Máximo |
|---|---|
| Funcionalidades, organización y corrección de la app móvil | 3 |
| Pruebas y posibilidad de repetir las comprobaciones | 1 |
| Documentación del proceso SDD | 2 |
| Requerimientos adicionales | 4 |
| **Total** | **10** |

- No hay prueba presencial. La evaluación se basa en la entrega, la documentación y la capacidad de
  explicar el código y realizar una modificación razonable durante una revisión.
- Una funcionalidad que no pueda explicarse podrá no contar completamente para la nota, aunque
  aparentemente funcione.
- Las ampliaciones MUST NOT sustituir las funcionalidades básicas ni la documentación de su
  desarrollo.

### Contenido de la entrega

La entrega MUST realizarse a través de Moodle antes del 2026-12-21 a las 23:59, comprimida en un
archivo `.zip`, e incluir:

- El código fuente y los archivos de configuración y dependencias necesarios, sin `node_modules`,
  carpetas de build ni proyectos nativos generados que puedan reconstruirse.
- El directorio `.git` del repositorio.
- La documentación SDD correspondiente.
- Un `README.md` con las instrucciones para instalar y ejecutar la aplicación, acceder a ella desde
  un móvil o emulador, preparar o arrancar el backend y repetir las pruebas.
- Las variables de configuración necesarias mediante un archivo de ejemplo, sin credenciales
  privadas.
- Los datos o instrucciones para disponer de un usuario de prueba y datos de ejemplo.
- La URL de despliegue si se ha implementado la PWA.
- Los vídeos o capturas solicitados.
- Una relación de los apartados adicionales implementados.
- Las limitaciones conocidas.
- Si se ha usado Capacitor, las instrucciones para regenerar los proyectos nativos.

### Vídeo del recorrido completo

- MUST grabarse al menos un recorrido completo con el backend real en un dispositivo móvil real o
  en un emulador.
- MUST NOT considerarse suficiente el modo responsive del navegador de escritorio.
- El vídeo MUST cubrir inicio de sesión, creación, localización en el listado, detalle, edición,
  eliminación y cierre de sesión.
- La documentación MUST indicar el dispositivo o emulador, cómo se accedió a la aplicación, los
  datos o usuario necesarios y los resultados obtenidos.
- Si se implementan apartados adicionales, SHOULD grabarse también su funcionamiento en dispositivo
  o emulador, especialmente la PWA instalada, las notificaciones push y el plugin de Capacitor.

## Flujo de trabajo y Git

### Modelo observado

El repositorio tiene remoto `origin` y usa `main` como única rama de trabajo. No se usa Git Flow,
no existe una rama `develop` y no se crean ramas `feat/*` por funcionalidad. Tampoco se ha
encontrado evidencia de Pull Requests ni de integración continua. Esta constitución MUST NOT
imponer Git Flow si el equipo trabaja directamente sobre `main`.

### Ramas

- El trabajo MUST desarrollarse directamente sobre `main`.
- Las ramas `feat/<nombre-descriptivo>`, `fix/<nombre-descriptivo>` y `docs/<nombre-descriptivo>`
  MAY usarse si en el futuro se adopta esa organización, pero no son obligatorias.
- Si se usan ramas, los nombres SHOULD ser cortos, en minúsculas y separados por guiones, y MUST
  integrarse de nuevo en `main`.
- `main` MUST mantenerse estable y MUST recibir solo cambios validados.
- MUST NOT reescribirse el historial publicado de `main` sin justificación y coordinación.

### Commits

- Los commits MUST ser pequeños, descriptivos y relacionados con un cambio concreto.
- Los commits nuevos SHOULD seguir Conventional Commits con el formato
  `tipo(alcance): descripción`, por ejemplo `feat(movil): añadir listado con infinite scroll`.
- Los tipos permitidos SHOULD ser `feat`, `fix`, `docs`, `test`, `refactor` y `chore`.
- La descripción MAY escribirse en español. MUST NOT mezclarse idiomas dentro del mismo commit de
  forma innecesaria.
- MUST NOT incluirse secretos, credenciales, `.env`, `node_modules`, `dist`, `coverage` ni
  artefactos generados.
- Un commit MUST NOT mezclar cambios no relacionados de varias tareas.
- Las tareas de Spec Kit y los commits SHOULD poder relacionarse mediante el nombre de la
  funcionalidad o el identificador de la tarea.

### Pull Requests y revisión

- No existe actualmente un flujo formal de Pull Requests. Si se adopta, cada Pull Request MUST
  corresponder a una funcionalidad o corrección concreta, MUST referenciar la especificación o
  tarea correspondiente y MUST incluir las comprobaciones realizadas.
- La revisión MUST comprobar el cumplimiento de esta constitución, la ausencia de comentarios en el
  código nuevo o modificado, la separación de responsabilidades, la navegación móvil y la
  integración con el backend real.
- MUST NOT aprobarse un cambio que introduzca regresiones, invente contratos o sustituya el backend
  por datos simulados.

### Historial

- El historial MUST permitir entender qué se hizo y por qué.
- Los mensajes de commit MUST NOT ser genéricos si el cambio tiene varios efectos.
- El directorio `.git` MUST incluirse en la entrega para que el historial pueda consultarse.

## Implementación mediante Spec Kit

### Flujo obligatorio

Todos los desarrollos de nuevas funcionalidades MUST seguir la metodología Spec-Driven Development:

1. **Constitution**: reglas y principios del proyecto.
2. **Specify**: definición de requisitos y criterios de aceptación.
3. **Plan**: diseño técnico y decisiones de implementación.
4. **Tasks**: división del trabajo en tareas concretas.
5. **Implement**: desarrollo de las tareas.

- La especificación MUST aprobarse antes del plan.
- El plan MUST aprobarse antes de generar las tareas.
- Las tareas MUST aprobarse antes de implementar.
- La implementación MUST seguir el orden de las tareas y MUST NOT adelantar trabajo de tareas
  posteriores.
- Si una tarea revela un requisito no previsto, MUST detenerse y actualizar la especificación o el
  plan antes de continuar.
- Cada iteración de la Práctica 5 MUST documentar los resultados obtenidos.

### Reglas para los agentes de IA

Antes de implementar, el agente MUST:

- Analizar el código existente relacionado con la funcionalidad, incluidos el backend, el frontend
  de la Práctica 4 y la estructura de `frontend-ionic/`.
- Leer la especificación, el plan y las tareas aprobadas.
- Comprobar si la funcionalidad ya existe total o parcialmente en la Práctica 4 o en el backend.
- Identificar los contratos del backend que va a utilizar.
- Identificar los archivos que va a modificar y limitar el cambio a ese alcance.
- Identificar las decisiones de interfaz móvil que la especificación exige.

Durante la implementación, el agente MUST:

- No duplicar funcionalidades ya implementadas.
- No modificar código ajeno al alcance de la especificación.
- No introducir dependencias innecesarias.
- Respetar la arquitectura y las convenciones existentes.
- No inventar endpoints, campos ni contratos del backend.
- No sustituir integraciones reales por datos simulados.
- No añadir comentarios al código nuevo o modificado.
- Validar los cambios realizados.
- Mantener actualizada la documentación.
- Respetar siempre la regla de código sin comentarios.
- Comprobar la navegación, el botón atrás, los estados de la interfaz y el comportamiento móvil
  cuando la tarea los afecte.

El agente MUST NOT:

- Implementar funcionalidades adicionales no aprobadas.
- Cambiar la tecnología obligatoria sin enmienda.
- Modificar el backend para adaptarlo a una suposición del frontend sin especificación.
- Sustituir Ionic por otra biblioteca de componentes sin enmienda.
- Ocultar errores o limitaciones conocidas.
- Dar una tarea por terminada sin comprobaciones.

### Implementación por tareas

El agente MUST detenerse al finalizar cada tarea de la lista de tareas. Después de cada tarea MUST:

1. Resumir los cambios realizados.
2. Indicar los archivos modificados.
3. Explicar las comprobaciones realizadas.
4. Indicar posibles problemas o limitaciones.
5. Esperar la revisión del usuario antes de continuar.

El agente MUST NOT encadenar varias tareas sin intervención del usuario. Si no puede completar una
tarea, MUST detenerse, explicar el bloqueo y proponer la siguiente acción.

### Ubicación de los artefactos

- La constitución vive en `.specify/memory/constitution.md`.
- Las especificaciones, planes y tareas viven en `specs/`, con la estructura que genere Spec Kit.
- La documentación de diseño existente en `Diseno.md` MUST conservarse como referencia del backend.
- La documentación de contexto y validación existente en `docs/` MAY conservarse y MUST
  actualizarse cuando describa funcionalidades de la Práctica 5.
- Los cambios de gobernanza MUST reflejarse en esta constitución y en su Sync Impact Report.

## Requisitos adicionales y control del alcance

Las siguientes funcionalidades del enunciado son adicionales. MUST NOT considerarse obligatorias
salvo que se aprueben expresamente en una especificación. Cada una vale hasta un punto y MUST
desarrollarse y documentarse con SDD.

| Apartado | Máximo | Qué debe aportar |
|---|---|---|
| Recurso secundario con navegación por tabs o menú lateral | 1 | Una segunda sección con listado, creación y borrado, integrada mediante tabs o menú lateral, con navegación y botón atrás coherentes. |
| PWA instalable y desplegada | 1 | Manifest, iconos y service worker, instalable y desplegada con HTTPS. La SPEC debe definir el comportamiento sin conexión y comprobarlo en dispositivo o emulador. |
| Notificaciones push | 1 | Notificaciones enviadas a un usuario ante un evento relevante aunque no tenga la app abierta. El envío debe originarse en el backend o en un servicio integrado, con permiso, denegación y limpieza al cerrar sesión definidos. |
| App nativa con Capacitor y uso de una API del dispositivo | 1 | Proyecto Android o iOS generado con Capacitor, ejecutado en emulador o dispositivo, con al menos un plugin integrado con sentido en el dominio y comportamiento definido ante permisos denegados y en navegador. |

Cuando se apruebe alguna de estas ampliaciones, MUST cumplirse lo siguiente:

- Documentarse mediante Spec Kit con especificación, plan y tareas.
- Respetar la arquitectura, las convenciones y los contratos existentes.
- Utilizar el backend compartido cuando corresponda.
- Incluir sus propias validaciones y comprobaciones.
- No perjudicar el funcionamiento de los requisitos básicos.
- No sustituir ni retrasar injustificadamente las funcionalidades obligatorias.
- Actualizar el README con el estado real de la funcionalidad.
- Documentar los cambios de backend que requiera.

Reglas específicas:

- **Recurso secundario con tabs o menú lateral**: MUST usar tabs de Ionic o un menú lateral para
  organizar la segunda sección. La navegación y el botón atrás dentro de cada sección MUST ser
  coherentes. El recurso secundario MAY ser favoritos o “mis anuncios”, ya presentes en el backend.
  Si se elige otro recurso, MUST existir en el backend o MUST especificarse con su correspondiente
  cambio de backend.
- **PWA instalable y desplegada**: MUST incluir manifest, iconos y service worker; MUST desplegarse
  con HTTPS en un hosting como Firebase Hosting, Netlify o Vercel. La especificación MUST definir
  qué ocurre sin conexión y MUST garantizar como mínimo un mensaje comprensible en lugar del error
  del navegador. MUST comprobarse en dispositivo real o emulado, no solo en escritorio.
- **Notificaciones push**: la especificación MUST definir qué eventos generan notificación y a quién
  se envían, en qué momento se solicita el permiso, qué ocurre si se deniega y qué pasa con la
  suscripción al cerrar sesión. MUST usar Web Push con claves VAPID o un servicio externo aprobado.
  MUST grabarse un vídeo en móvil o emulador. Requiere service worker y HTTPS; en iOS solo funciona
  con la PWA instalada en la pantalla de inicio.
- **App nativa con Capacitor**: MUST generar el proyecto Android o iOS con Capacitor, ejecutarlo en
  emulador o dispositivo y usar al menos un plugin de cámara, geolocalización, compartir u otro
  integrado con sentido en el dominio. MUST especificarse y probarse qué ocurre si el usuario
  deniega el permiso y cómo se comporta la funcionalidad en el navegador. Los proyectos nativos
  generados MUST poder regenerarse y MUST NOT incluirse en el `.zip` si son reconstruibles.

La implementación de funcionalidades adicionales MUST NOT retrasar las funcionalidades
obligatorias. Si el tiempo es limitado, las funcionalidades básicas tienen prioridad.

## Gobernanza

### Prevalencia

Esta constitución prevalece sobre las demás prácticas, convenciones y decisiones de desarrollo del
proyecto. Cualquier cambio que entre en conflicto con ella MUST justificarse y aprobarse mediante
una actualización de la constitución.

### Procedimiento de enmienda

Toda modificación MUST:

- Estar justificada por una necesidad técnica, académica o de calidad.
- Mantener la coherencia del proyecto.
- Analizar el impacto sobre las especificaciones, planes, tareas, código y documentación.
- Actualizar la versión del documento.
- Actualizar la fecha de última modificación.
- Reflejarse en el Sync Impact Report.
- Ser revisada y aprobada por el responsable del proyecto.

El procedimiento es:

1. Proponer el cambio y explicar el problema que resuelve.
2. Identificar los principios o secciones afectados.
3. Evaluar el impacto y las alternativas.
4. Aprobar o rechazar la enmienda.
5. Actualizar `.specify/memory/constitution.md`.
6. Actualizar el Sync Impact Report y la versión.
7. Comunicar el cambio y ajustar la documentación dependiente.

### Versionado semántico

La constitución usa versionado semántico:

- **MAYOR**: eliminación o redefinición incompatible de principios existentes.
- **MENOR**: incorporación de principios, secciones o cambios importantes en las reglas.
- **PARCHE**: correcciones, aclaraciones o cambios de redacción que no alteran el significado.

La versión inicial de la Práctica 4 fue `1.0.0`. La adaptación a la Práctica 5 es `2.0.0` porque
redefine el frontend obligatorio, la navegación y la experiencia de usuario. La adaptación del flujo
de trabajo a `main` es `2.1.0` porque cambia una regla de organización del repositorio. Cada
enmienda MUST incrementar la versión según el tipo de cambio y MUST actualizar la fecha de última
modificación. La fecha de ratificación original MUST conservarse.

### Cumplimiento

- Toda especificación, plan y lista de tareas MUST incluir una comprobación de cumplimiento de esta
  constitución.
- Toda revisión de código MUST verificar los principios aplicables, especialmente la separación de
  responsabilidades, la ausencia de comentarios en código nuevo o modificado, la seguridad, la
  navegación móvil y la integración con el backend real.
- Las desviaciones MUST justificarse por escrito y aprobarse antes de implementarse. Una desviación
  recurrente MUST convertirse en una enmienda de la constitución.
- Las excepciones MUST tener alcance limitado y duración limitada; MUST NOT usarse como exención
  permanente.
- El incumplimiento de la constitución MUST bloquear la finalización de la tarea hasta que se
  corrija o se apruebe una enmienda.
- La revisión final de la Práctica 5 MUST comprobar el recorrido completo con el backend real en un
  dispositivo o emulador, la documentación de resultados y el vídeo exigido.

### Interpretación

- Las reglas MUST interpretarse de forma que se preserve la simplicidad, la seguridad, la
  experiencia móvil y la integración real con el backend.
- Si una regla admite varias interpretaciones, MUST elegirse la que menor complejidad introduzca y
  MUST documentarse la decisión.
- La ausencia de una regla explícita MUST NOT interpretarse como permiso para introducir
  tecnologías, dependencias o funcionalidades no aprobadas.

**Versión**: 2.1.0 | **Ratificada**: 2026-11-10 | **Última modificación**: 2026-12-05
