# Mapa de specs de la Práctica 5

Este documento relaciona cada spec con las historias de `docs/` que debe leer e implementar. Sirve
como punto de entrada para los comandos de Spec Kit.

- La constitución está en `.specify/memory/constitution.md`.
- El contexto y las decisiones están en `docs/00-contexto-specs.md`.
- Las historias están en `docs/01-...` a `docs/23-...`.
- Las specs, planes y tareas generadas se guardarán en `specs/<número>-<nombre>/`.

## Orden de implementación

| Orden | Spec | Historias | Archivos de historia |
|---|---|---|---|
| 1 | `001-app-shell-movil` | 15, 16 | `docs/15-navegacion-movil.md`, `docs/16-estados.md` |
| 2 | `002-autenticacion-sesion` | 01, 02, 03 | `docs/01-registro.md`, `docs/02-login.md`, `docs/03-sesion.md` |
| 3 | `003-catalogo-movil` | 04, 05, 10, 11 | `docs/04-listado.md`, `docs/05-detalle.md`, `docs/10-paginacion-movil.md`, `docs/11-busqueda-filtros.md` |
| 4 | `004-gestion-anuncios` | 06, 07, 08, 09, 14 | `docs/06-crear.md`, `docs/07-editar.md`, `docs/08-cancelar-edicion.md`, `docs/09-eliminar.md`, `docs/14-estado-anuncio.md` |
| 5 | `005-favoritos-tabs` | 12 | `docs/12-favoritos.md` |
| 6 | `006-perfil` | 13 | `docs/13-perfil.md` |
| 7 | `007-mensajeria` | 17 | `docs/17-mensajeria.md` |
| 8 | `008-perfil-publico` | 18 | `docs/18-perfil-publico.md` |
| 9 | `009-valoraciones` | 19 | `docs/19-valoraciones.md` |
| 10 | `010-pwa` | 20 | `docs/20-pwa.md` |
| 11 | `011-notificaciones-push` | 21 | `docs/21-notificaciones-push.md` |
| 12 | `012-capacitor` | 22 | `docs/22-capacitor.md` |
| 13 | `013-validacion-movil` | 23 | `docs/23-validacion-movil.md` |

## Resumen por spec

### 001-app-shell-movil

- **Historias:** 15 y 16.
- **Incluye:** proyecto Ionic, tabs, router, guards, login inicial, tema, estados compartidos,
  servicio HTTP base y accesibilidad base.
- **No incluye:** login real, CRUD, favoritos, mensajería ni perfil.
- **Cierre:** la app arranca, redirige al login sin sesión, muestra las tabs y deja la
  infraestructura lista.

### 002-autenticacion-sesion

- **Historias:** 01, 02 y 03.
- **Incluye:** registro, login, persistencia, recuperación, logout con pila limpia y `401`.
- **No incluye:** perfil ni perfil público.
- **Cierre:** se puede registrar, iniciar sesión, recargar y cerrar sesión sin volver a pantallas
  privadas.

### 003-catalogo-movil

- **Historias:** 04, 05, 10 y 11.
- **Incluye:** listado, detalle, búsqueda, filtros, paginación móvil, pull-to-refresh, compartir,
  relacionados y “más de este vendedor”.
- **No incluye:** crear, editar, eliminar ni cambiar estado.
- **Cierre:** se recorren todas las páginas del listado y se consulta el detalle con estados
  correctos.

### 004-gestion-anuncios

- **Historias:** 06, 07, 08, 09 y 14.
- **Incluye:** crear, editar, cancelar, eliminar, cambiar estado, imagen, cámara, validaciones y
  actualización sin recarga.
- **No incluye:** favoritos ni perfil.
- **Cierre:** el autor puede crear, editar, cancelar, cambiar estado y eliminar con confirmación.

### 005-favoritos-tabs

- **Historias:** 12.
- **Incluye:** tab de favoritos, alta/baja, listado, paginación móvil, estados y navegación.
- **No incluye:** favoritos compartidos ni notificaciones.
- **Cierre:** el usuario guarda y quita favoritos y los ve actualizados en la tab.

### 006-perfil

- **Historias:** 13.
- **Incluye:** perfil propio, edición, contraseña, mis anuncios, valoraciones, enlace al perfil
  público y acceso a notificaciones.
- **No incluye:** perfil público ni mensajería.
- **Cierre:** el usuario consulta y edita su perfil y sus anuncios.

### 007-mensajeria

- **Historias:** 17.
- **Incluye:** bandeja, hilo, envío, contactar, no leídos y paginación móvil.
- **No incluye:** tiempo real, adjuntos ni push.
- **Cierre:** el usuario contacta, lee y responde mensajes.

### 008-perfil-publico

- **Historias:** 18.
- **Incluye:** perfil público, anuncios, valoraciones recibidas y enlaces.
- **No incluye:** edición, avatar ni seguimiento.
- **Cierre:** se consulta el perfil público de otro usuario.

### 009-valoraciones

- **Historias:** 19.
- **Incluye:** crear, editar y eliminar valoración, recibidas y escritas, paginación móvil.
- **No incluye:** moderación, respuestas ni votos.
- **Cierre:** se valora a otro usuario y se consultan las valoraciones.

### 010-pwa

- **Historias:** 20.
- **Incluye:** manifest, iconos, service worker, offline, HTTPS, despliegue e instalación.
- **No incluye:** push ni sincronización en segundo plano.
- **Cierre:** la app se instala y muestra un mensaje comprensible sin conexión.

### 011-notificaciones-push

- **Historias:** 21.
- **Incluye:** permiso, suscripción, baja, VAPID, eventos de favorito/mensaje/valoración, cambios de
  backend y pruebas.
- **No incluye:** email, SMS ni marketing.
- **Cierre:** el usuario recibe push de los tres eventos y se limpia al cerrar sesión.
- **Nota:** es el único spec que puede modificar el backend de forma sustantiva, según lo previsto
  en la historia 21. El spec 012 solo puede ajustar los orígenes CORS necesarios.

### 012-capacitor

- **Historias:** 22.
- **Incluye:** proyecto Android, cámara, permisos, fallback en navegador y regeneración. iOS queda
  fuera de alcance.
- **No incluye:** publicación en tiendas ni otros plugins.
- **Cierre:** la cámara funciona en emulador o dispositivo y se explica la denegación.

### 013-validacion-movil

- **Historias:** 23.
- **Incluye:** casos móviles, recorrido completo, dispositivo/emulador, vídeos y evidencias.
- **No incluye:** CI/CD, auditoría de seguridad ni pruebas de carga.
- **Cierre:** el recorrido completo y las ampliaciones quedan documentados y son repetibles.

## Prompts para Spec Kit

El trabajo se realiza directamente sobre `main`: no se crean ramas por feature. Cada spec se crea
con su `SPECIFY_FEATURE_DIRECTORY` para que coincida con el mapa. Mantén la spec centrada en el qué
y el porqué; los contratos y detalles técnicos se resolverán en el plan.

```text
/speckit.specify Implementa la spec 001-app-shell-movil descrita en docs/00-contexto-specs.md. Lee también docs/15-navegacion-movil.md y docs/16-estados.md. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/001-app-shell-movil.
```

```text
/speckit.specify Implementa la spec 002-autenticacion-sesion descrita en docs/00-contexto-specs.md. Lee también docs/01-registro.md, docs/02-login.md y docs/03-sesion.md. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/002-autenticacion-sesion.
```

```text
/speckit.specify Implementa la spec 003-catalogo-movil descrita en docs/00-contexto-specs.md. Lee también docs/04-listado.md, docs/05-detalle.md, docs/10-paginacion-movil.md y docs/11-busqueda-filtros.md. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/003-catalogo-movil.
```

```text
/speckit.specify Implementa la spec 004-gestion-anuncios descrita en docs/00-contexto-specs.md. Lee también docs/06-crear.md, docs/07-editar.md, docs/08-cancelar-edicion.md, docs/09-eliminar.md y docs/14-estado-anuncio.md. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/004-gestion-anuncios.
```

```text
/speckit.specify Implementa la spec 005-favoritos-tabs descrita en docs/00-contexto-specs.md. Lee también docs/12-favoritos.md. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/005-favoritos-tabs.
```

```text
/speckit.specify Implementa la spec 006-perfil descrita en docs/00-contexto-specs.md. Lee también docs/13-perfil.md. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/006-perfil.
```

```text
/speckit.specify Implementa la spec 007-mensajeria descrita en docs/00-contexto-specs.md. Lee también docs/17-mensajeria.md. Usa los endpoints existentes de conversaciones y mensajes. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/007-mensajeria.
```

```text
/speckit.specify Implementa la spec 008-perfil-publico descrita en docs/00-contexto-specs.md. Lee también docs/18-perfil-publico.md. Usa los endpoints existentes de perfil público, anuncios y valoraciones. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/008-perfil-publico.
```

```text
/speckit.specify Implementa la spec 009-valoraciones descrita en docs/00-contexto-specs.md. Lee también docs/19-valoraciones.md. Usa los endpoints existentes de valoraciones. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/009-valoraciones.
```

```text
/speckit.specify Implementa la spec 010-pwa descrita en docs/00-contexto-specs.md. Lee también docs/20-pwa.md. No modifiques el backend. SPECIFY_FEATURE_DIRECTORY=specs/010-pwa.
```

```text
/speckit.specify Implementa la spec 011-notificaciones-push descrita en docs/00-contexto-specs.md. Lee también docs/21-notificaciones-push.md. Puedes modificar el backend según lo previsto en la historia, documentando y probando los cambios. SPECIFY_FEATURE_DIRECTORY=specs/011-notificaciones-push.
```

```text
/speckit.specify Implementa la spec 012-capacitor descrita en docs/00-contexto-specs.md. Lee también docs/22-capacitor.md. No modifiques el backend salvo los orígenes CORS necesarios. SPECIFY_FEATURE_DIRECTORY=specs/012-capacitor.
```

```text
/speckit.specify Implementa la spec 013-validacion-movil descrita en docs/00-contexto-specs.md. Lee también docs/23-validacion-movil.md. No implementes funcionalidad nueva; documenta y ejecuta las comprobaciones. SPECIFY_FEATURE_DIRECTORY=specs/013-validacion-movil.
```

Después de cada `specify`:

```text
/speckit.plan
/speckit.tasks
/speckit.implement
```

## Reglas comunes

- Leer la constitución, `docs/00-contexto-specs.md` y las historias del spec antes de implementar.
- Trabajar directamente sobre `main`; no crear ramas por feature.
- Implementar una sola spec cada vez.
- No modificar el backend salvo en `011-notificaciones-push` y en los orígenes CORS necesarios.
- No inventar endpoints, campos ni estados.
- No sustituir el backend por datos simulados.
- No añadir dependencias sin justificarlas en el plan.
- No usar axios.
- No añadir comentarios al código.
- Mantener el estado compartido en Pinia.
- Usar el router y los componentes de Ionic.
- Mantener la app privada y el login como pantalla inicial sin sesión.
- Actualizar el listado y el detalle después de cada operación.
- Gestionar la pila de navegación y el botón atrás.
- Manejar `401`, `403`, `404`, `409`, `413` y `5xx`.
- Respetar la accesibilidad y los estados de interfaz.
- Detenerse al terminar cada tarea y esperar revisión.
- Actualizar la documentación cuando cambie el comportamiento.
