# Contexto y decisiones para los specs del frontend móvil

> **Uso:** este documento es la fuente de verdad para crear los `specs` del frontend móvil con
> Spec Kit. No es una especificación por sí mismo y no sustituye a la constitución del proyecto.
> Todas las historias 01–23 están en alcance según las decisiones recogidas aquí.
>
> **Punto de partida:** frontend de la Práctica 4 (`frontend-vue/`) y backend de la Práctica 1
> (`backend/`). La aplicación móvil es un proyecto nuevo en `frontend-ionic/`, creado con el CLI de
> Ionic y la plantilla `blank`.

## 1. Objetivo

Convertir el frontend de la Práctica 4 en una aplicación con aspecto y comportamiento de app móvil
usando **Ionic Vue**, manteniendo el backend real de la Práctica 1. La aplicación debe consumir los
endpoints reales, respetar sus contratos y no sustituirlos por datos simulados.

La app será **totalmente privada**: si no hay sesión, la pantalla inicial es el login; el listado,
el detalle, los favoritos, la mensajería y el perfil requieren sesión. La autorización real sigue
correspondiendo al backend.

La documentación de historias de usuario está en `docs/`. La constitución está en
`.specify/memory/constitution.md` y prevalece sobre este documento en caso de conflicto.

## 2. Estado verificado del repositorio

| Elemento | Estado |
|---|---|
| Backend | Node.js, Express 5, MySQL, `mysql2`, JWT, bcrypt, multer y CORS |
| Prefijo de API | `/clasify_api` |
| Frontend de la Práctica 4 | `frontend-vue/` implementado con Vue 3, Vite, Pinia, Vue Router, PrimeVue y `fetch` |
| Frontend móvil de la Práctica 5 | `frontend-ionic/` está vacío; debe crearse con el CLI de Ionic y la plantilla `blank` |
| Frontend React alternativo | `frontend-react/` implementa un alcance parcial; no forma parte de la app móvil |
| Node.js | `v26.8.2` verificado; el backend declara `>=20.6.0` |
| npm | `11.19.1` verificado |
| MySQL | Cliente `8.0.46` verificado; servidor MySQL 8 según README y validación de la Práctica 4 |
| CLI de Ionic | No instalado en el entorno comprobado |
| Pruebas backend | Jest + Supertest en `backend/tests/` |
| Pruebas Práctica 4 | Vitest en `frontend-vue/tests/` y `frontend-react/tests/` |
| Documentación | `README.md`, `Diseno.md`, `Practica5.html`, `docs/`, `.specify/memory/constitution.md` y `specs/README.md` |
| Specs | `specs/README.md` contiene el mapa; todavía no hay specs generadas |
| Git | Remoto `clasify3.0`; `main` es la única rama de trabajo y no tenía commits en la revisión inicial. No se usan ramas `feat/*` ni `develop`. |

## 3. Alcance acordado

Está en alcance todo el frontend de la Práctica 4, adaptado a Ionic, más las ampliaciones de la
Práctica 5:

- **Historias 01–19:** funcionalidad arrastrada de la Práctica 4, incluidas registro, búsqueda,
  favoritos, perfil, cambio de estado, mensajería, perfil público y valoraciones.
- **Historias 20–22:** ampliaciones puntuables de la Práctica 5: PWA instalable, notificaciones push
  y app nativa con Capacitor.
- **Historia 23:** validación móvil, recorrido completo y vídeo.

Decisiones de alcance:

- La app es privada: login inicial si no hay sesión y rutas privadas protegidas.
- El **router de Ionic** es obligatorio y la navegación se organiza con tabs inferiores.
- Las tabs son **Anuncios, Favoritos, Mensajes y Perfil**.
- El recurso secundario de la Práctica 5 son los **favoritos**, integrados en su propia tab.
- El registro, la búsqueda, el perfil, el cambio de estado, la mensajería, el perfil público y las
  valoraciones se mantienen como **obligatorios por decisión del equipo**, aunque el enunciado de
  la Práctica 5 no los exija.
- Se conservan de la Práctica 4 el tema claro/oscuro, compartir anuncio, los anuncios similares y
  “Más de este vendedor”.
- La cámara de Capacitor se integra en la creación y edición de anuncios.
- Las notificaciones push se envían por nuevo favorito, nuevo mensaje y nueva valoración.
- El tamaño de página del backend se mantiene en 20.
- La validación se ejecuta contra el backend real y en dispositivo o emulador.

### Fuera de alcance

- Implementación móvil del frontend React alternativo. `frontend-react/` puede quedarse como está,
  pero no forma parte de la app Ionic.
- Pagos, envíos y logística.
- Moderación automática o de contenido y moderación de valoraciones.
- Mensajería en tiempo real, adjuntos en mensajes y conversaciones grupales.
- Avatar o imagen de perfil.
- Cambio de email, recuperación de contraseña, 2FA y eliminación de cuenta.
- Subida de varias imágenes y eliminación de la imagen sin sustituirla.
- Mapa, filtros por rango de precio y búsquedas guardadas.
- Edición colaborativa, borradores persistentes, historial de estados, papelera y programación de
  venta.
- Publicación en App Store o Google Play. Capacitor se ejecuta en emulador o dispositivo.

### Prioridad de implementación

1. `001-app-shell-movil`, `002-autenticacion-sesion`, `003-catalogo-movil` y
   `004-gestion-anuncios`: mínimos de la Práctica 5.
2. `005-favoritos-tabs`, `006-perfil`, `007-mensajeria`, `008-perfil-publico` y
   `009-valoraciones`: arrastre de la Práctica 4. `005` cubre además el recurso secundario
   adicional de la Práctica 5.
3. `010-pwa`, `011-notificaciones-push` y `012-capacitor`: ampliaciones.
4. `013-validacion-movil`: comprobación final y evidencias.

Las ampliaciones no deben retrasar los mínimos. Si el tiempo es limitado, se priorizan los specs
001–004.

## 4. Stack y arquitectura

### Tecnologías

| Tecnología | Uso | Decisión |
|---|---|---|
| Ionic Vue | Framework de la app móvil | Obligatorio |
| Vue 3 | Componentes y reactividad | Obligatorio |
| Vite | Build y servidor de desarrollo | Obligatorio |
| Pinia | Estado compartido | Obligatorio |
| Router de Ionic | Navegación, tabs, pila y guards | Obligatorio |
| Componentes Ionic | Interfaz móvil | Obligatorio |
| Capacitor | App nativa y cámara | Obligatorio para el spec 012 |
| `fetch` nativo | Peticiones HTTP | Obligatorio; no usar axios |
| Web Push + VAPID | Notificaciones push | Obligatorio para el spec 011 |
| Service worker | PWA y push | Obligatorio para los specs 010 y 011 |
| Vitest / Cypress / Playwright | Pruebas | Opcional según el plan y la plantilla de Ionic |
| npm | Gestión de dependencias | Obligatorio |

Las versiones exactas de Ionic, Vue, Vite, Pinia, router, Capacitor y herramientas de prueba se
fijarán en el `plan` y en el `package.json`. **No deben inventarse en los specs.**

La elección entre JavaScript y TypeScript se fijará en el plan. No se asume una elección no
documentada.

### Estructura

```text
frontend-ionic/
  src/
    pages/
    components/
    router/
    services/
    stores/
    theme/
  public/
  tests/
  .env.example
  package.json
```

- `pages/`: pantallas Ionic asociadas a `<ion-page>` y a una ruta.
- `components/`: componentes reutilizables y presentacionales.
- `router/`: rutas, tabs, guards y configuración del router de Ionic.
- `services/`: única capa autorizada para hacer peticiones HTTP.
- `stores/`: estado compartido con Pinia.
- `theme/`: variables de tema y estilos globales de Ionic.
- `public/`: manifest, iconos y recursos estáticos de la PWA.
- `tests/`: pruebas de servicios, stores, componentes y flujos clave.

Los servicios y stores de `frontend-vue/` SHOULD reutilizarse cuando su lógica siga siendo válida.
Las plantillas y componentes visuales se adaptan a Ionic; no se reescribe la lógica de acceso al
backend sin necesidad.

### Reglas de dependencia

- Las páginas y componentes no deben importar ni invocar `fetch` directamente.
- Las páginas y componentes deben usar stores para el estado compartido.
- Los stores deben llamar a los servicios.
- Los servicios deben construir URLs, cabeceras, serialización y normalización de errores.
- Ningún componente debe conocer SQL, tablas o detalles internos del backend.
- La lógica de negocio permanece en el backend.
- La lógica de navegación y presentación permanece en páginas, componentes y router.

### Stores previstos

- `useSessionStore`: token, usuario, login, registro, logout y recuperación de sesión.
- `useAnunciosStore`: listado, paginación, filtros, detalle y operaciones de gestión.
- `useCategoriasStore`: catálogo de categorías y mapa `id → nombre`.
- `useFavoritosStore`: favoritos del usuario.
- `useMensajesStore`: conversaciones, hilos y envío de mensajes.
- `usePerfilStore`: perfil propio, anuncios propios y valoraciones.
- `usePerfilPublicoStore`: perfil público, anuncios y valoraciones de otro usuario.
- `useValoracionesStore`: valoraciones recibidas, escritas y mutaciones.
- `useNotificacionesStore`: permiso, suscripción push y estado de notificaciones.
- `useUiStore` o equivalente: toasts, alerts, carga global y confirmaciones.

Los nombres exactos pueden ajustarse en el plan, pero las responsabilidades no deben mezclarse.

### Servicios previstos

- `authService`: registro, login y `/auth/yo`.
- `anunciosService`: listado, detalle, creación, edición, cambio de estado y eliminación.
- `categoriasService`: catálogo de categorías.
- `favoritosService`: añadir, quitar y listar favoritos.
- `usuariosService`: perfil propio y anuncios propios.
- `perfilPublicoService`: perfil público, anuncios y valoraciones de otro usuario.
- `mensajesService`: conversaciones e hilos.
- `valoracionesService`: valoraciones recibidas, escritas y mutaciones.
- `notificacionesService`: suscripción push y baja.
- Servicio HTTP base: `VITE_API_URL`, cabecera `Authorization`, serialización, `204` y errores.

### Sesión

- La app es privada: sin sesión, la única pantalla accesible es login o registro.
- El token se guarda en el mecanismo que apruebe el plan y se documenta en la spec 002.
- Al arrancar la app, si hay token se llama a `GET /auth/yo`.
- Un `401` limpia la sesión, los datos privados y redirige al login.
- El logout es local: no existe endpoint de logout en el backend.
- Al cerrar sesión se limpia el token, el usuario, los stores privados y la suscripción push.
- Tras el logout se reinicia la navegación al login y no se puede volver atrás a pantallas privadas.

### Tabs y navegación

| Ruta | Pantalla | Acceso |
|---|---|---|
| `/login` | LoginPage | Pública; redirige a Anuncios si hay sesión |
| `/registro` | RegistroPage | Pública; redirige a Anuncios si hay sesión |
| `/tabs/anuncios` | AnunciosListadoPage | Privada |
| `/tabs/favoritos` | FavoritosPage | Privada |
| `/tabs/mensajes` | MensajesPage | Privada |
| `/tabs/perfil` | PerfilPage | Privada |
| `/tabs/:tab/anuncios/nuevo` | AnuncioCrearPage | Privada |
| `/tabs/:tab/anuncios/:id` | AnuncioDetallePage | Privada |
| `/tabs/:tab/anuncios/:id/editar` | AnuncioEditarPage | Privada |
| `/tabs/:tab/usuarios/:id` | PerfilPublicoPage | Privada |
| `/tabs/:tab/conversaciones/:id` | ConversacionPage | Privada |
| `/tabs/:tab/perfil/notificaciones` | NotificacionesPage | Privada |
| `/:pathMatch(.*)*` | NotFoundPage | Pública si no hay sesión; privada si la hay |

La tabla es orientativa. El plan debe fijar la estructura exacta de rutas anidadas para que el
detalle y los formularios se abran dentro de la pila de la pestaña activa y el botón atrás vuelva a
la pantalla correcta.

Reglas de navegación:

- El shell de tabs usa `ion-tabs` e `ion-tab-bar` con cuatro pestañas.
- Cada pestaña mantiene su propia pila de navegación.
- El detalle y los formularios se abren encima de la pila de la pestaña activa.
- La barra de tabs se oculta en detalle y formularios para aprovechar la pantalla.
- Las páginas que Ionic conserva en la pila actualizan sus datos al volver mediante
  `ionViewWillEnter`, `ionViewDidEnter`, eventos o el estado compartido, para que crear, editar o
  borrar se refleje sin recargar manualmente.
- El botón atrás de la cabecera, el del navegador y el del sistema deben comportarse de forma
  coherente con la pila.
- En la raíz de una pestaña distinta de Anuncios, el atrás vuelve a Anuncios. En la raíz de
  Anuncios, se aplica el comportamiento de salida de la plataforma.
- Tras el logout se usa `navigateRoot('/login')` o equivalente y se limpia la pila.
- Las rutas privadas sin sesión redirigen a `/login` conservando la ruta solicitada.
- Tras el login se vuelve a la ruta solicitada o a `/tabs/anuncios`.
- Los filtros y el identificador del anuncio pueden reflejarse en la URL cuando sea posible.

## 5. Decisiones de interfaz y experiencia

### Pantallas

- **Login**: pantalla inicial sin sesión; solo formulario de acceso y enlace a registro.
- **Registro**: pantalla pública con email, nombre y contraseña; tras registrarse, sesión iniciada
  y navegación al listado.
- **Listado**: pantalla principal privada con `<ion-list>`, búsqueda, filtros, infinite scroll,
  pull-to-refresh, botón de creación y logout.
- **Favoritos**: segunda pestaña con el listado de favoritos, alta/baja y paginación móvil.
- **Mensajes**: bandeja e hilos de conversación.
- **Perfil**: perfil propio, edición, cambio de contraseña, “mis anuncios”, valoraciones y acceso a
  notificaciones.
- **Detalle**: pantalla privada con datos, autor, categoría, favoritos, acciones de autor,
  compartir, relacionados y “más de este vendedor”.
- **Crear/editar**: pantallas o modales con formularios Ionic.
- **Perfil público**: pantalla privada con datos públicos, anuncios y valoraciones.
- **Conversación**: hilo de mensajes.
- **Notificaciones**: estado del permiso, activación y baja de la suscripción push.

### Listados y paginación móvil

- El listado usa `GET /anuncios` y respeta la paginación del backend.
- El patrón preferido es **infinite scroll**; se admite “cargar más” si se justifica.
- Al llegar al final se muestra un mensaje de fin de listado y no se hacen peticiones extra.
- Si falla una página adicional, se conserva lo ya cargado y se ofrece reintentar.
- Pull-to-refresh recarga la primera página y reinicia el listado.
- Los filtros y el orden se conservan al cargar páginas adicionales.
- Al cambiar un filtro se vuelve a la primera página.
- El mismo patrón se aplica a favoritos, mensajes, anuncios de un usuario y valoraciones cuando
  estén paginados.

### Formularios y teclado virtual

- Los campos usan componentes de Ionic: `IonInput`, `IonTextarea`, `IonSelect`, `IonSearchbar`,
  `IonDatetime` si hay fechas y `IonButton`.
- El email usa tipo email y `inputmode`/`autocomplete` adecuados.
- El precio usa teclado decimal y respeta el máximo de dos decimales.
- Los errores se muestran junto al campo correspondiente.
- Se impiden envíos duplicados y se muestra el estado de envío.
- Los datos se conservan si la operación falla.
- Si hay cambios sin guardar, se advierte antes de salir.
- La cámara de Capacitor se ofrece en crear/editar imagen; en navegador se usa el selector de
  archivo.

### Confirmaciones y mensajes

- Las acciones destructivas usan `IonAlert` con el nombre del elemento y opción de cancelar.
- Los resultados correctos usan `IonToast`.
- Los errores usan toasts, alerts o mensajes inline según el contexto.
- Los estados de carga usan `IonLoading`, `IonSkeleton` o indicadores locales.
- No se muestran trazas, detalles internos ni información privada.

### Estados comunes

Todas las pantallas asíncronas deben distinguir:

- Carga inicial.
- Resultados.
- Vacío.
- Error de carga.
- Carga de página adicional.
- Error de página adicional.
- Fin de listado.
- Operación en curso.
- Operación correcta.
- Error de operación.
- Error de validación.
- Error de permisos.
- Error de conexión o ausencia de red.

### Tema y accesibilidad

- Se conserva el tema claro/oscuro de la Práctica 4, adaptado a las variables de Ionic.
- HTML semántico, etiquetas asociadas, foco visible, navegación por teclado, contraste, áreas
  táctiles y textos alternativos.
- La interfaz respeta las áreas seguras y el teclado virtual.
- Las confirmaciones y alerts deben poder cerrarse sin ratón.

### 401, 403, 404, 409, 413 y 5xx

- `401`: limpiar sesión, datos privados y suscripción push; redirigir al login.
- `403`: mostrar error de permisos.
- `404`: mostrar recurso no encontrado.
- `409`: mostrar conflicto comprensible.
- `413`: mostrar error de cuerpo demasiado grande.
- Imagen demasiado grande: error `400` de validación con `campo: "imagen"`.
- `5xx`: mensaje general sin detalles internos.

## 6. Contratos del backend

### Endpoints existentes

| Recurso | Endpoint | Autenticación |
|---|---|---|
| Registro | `POST /clasify_api/auth/register` | No |
| Login | `POST /clasify_api/auth/login` | No |
| Sesión | `GET /clasify_api/auth/yo` | JWT |
| Listado | `GET /clasify_api/anuncios` | No |
| Detalle | `GET /clasify_api/anuncios/:id` | Opcional |
| Crear | `POST /clasify_api/anuncios` | JWT |
| Editar | `PATCH /clasify_api/anuncios/:id` | JWT del autor |
| Cambiar estado | `PATCH /clasify_api/anuncios/:id/estado` | JWT del autor |
| Eliminar | `DELETE /clasify_api/anuncios/:id` | JWT del autor |
| Categorías | `GET /clasify_api/categorias` | No |
| Añadir favorito | `POST /clasify_api/anuncios/:id/favorito` | JWT |
| Quitar favorito | `DELETE /clasify_api/anuncios/:id/favorito` | JWT |
| Mis favoritos | `GET /clasify_api/usuarios/me/favoritos` | JWT |
| Perfil propio | `GET /clasify_api/usuarios/me` | JWT |
| Editar perfil | `PATCH /clasify_api/usuarios/me` | JWT |
| Mis anuncios | `GET /clasify_api/usuarios/me/anuncios` | JWT |
| Perfil público | `GET /clasify_api/usuarios/:id` | Opcional |
| Anuncios de un usuario | `GET /clasify_api/usuarios/:id/anuncios` | No |
| Valoraciones recibidas | `GET /clasify_api/usuarios/:id/valoraciones` | No |
| Mis valoraciones escritas | `GET /clasify_api/usuarios/me/valoraciones` | JWT |
| Crear o editar valoración | `PUT /clasify_api/usuarios/:id/valoracion` | JWT |
| Eliminar valoración | `DELETE /clasify_api/usuarios/:id/valoracion` | JWT |
| Bandeja de conversaciones | `GET /clasify_api/usuarios/me/conversaciones` | JWT |
| Hilo de mensajes | `GET /clasify_api/conversaciones/:id/mensajes` | JWT del participante |
| Enviar mensaje | `POST /clasify_api/conversaciones/:id/mensajes` | JWT del participante |
| Iniciar conversación | `POST /clasify_api/anuncios/:id/mensajes` | JWT |
| Conversación del comprador | `GET /clasify_api/anuncios/:id/mensajes` | JWT |
| Imágenes | `GET /clasify_api/uploads/:fichero` | No |

Contratos comunes:

- Respuesta correcta: `{ "datos": ... }`.
- Listado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { codigo, mensaje, campo } }`; `campo` es opcional.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.
- El listado devuelve `id_categoria` e `id_autor`, no los nombres.
- El detalle devuelve el autor, la categoría, `num_favoritos` y `es_favorito`.
- El precio llega como cadena decimal.
- Las imágenes se suben como `multipart/form-data` en el campo `imagen`.

### Endpoints nuevos para notificaciones push

Los endpoints de suscripción push **no existen todavía**. La spec 011 debe definirlos, documentarlos
y probarlos. Propuesta a confirmar en la spec:

| Recurso | Endpoint propuesto | Autenticación |
|---|---|---|
| Suscribir | `POST /clasify_api/usuarios/me/push-suscripciones` | JWT |
| Dar de baja | `DELETE /clasify_api/usuarios/me/push-suscripciones` | JWT |

La spec 011 también debe definir la tabla de suscripciones, las claves VAPID y los eventos que
generan notificación. Los nombres definitivos se fijarán en el plan y en la spec, no en este
documento.

### Cambios de backend previstos

- **Push:** tabla de suscripciones, endpoints de alta/baja, claves VAPID y envío desde los servicios
  de favoritos, mensajes y valoraciones.
- **CORS:** añadir los orígenes de la PWA desplegada y de Capacitor si no están cubiertos por
  `FRONTEND_ORIGIN`.
- **Ningún otro cambio** sin una especificación aprobada.

Los cambios de backend deben documentarse y verificarse con Jest y Supertest.

## 7. Mapa de specs

| Spec | Historias | Incluye | No incluye | Criterio de cierre |
|---|---|---|---|---|
| `001-app-shell-movil` | 15, 16 | Proyecto Ionic, tabs, router, guards, login inicial, tema, estados compartidos, servicio HTTP base, accesibilidad base | Login real, CRUD, favoritos, mensajería, perfil | La app arranca, redirige al login sin sesión, muestra tabs y deja la infraestructura lista |
| `002-autenticacion-sesion` | 01, 02, 03 | Registro, login, persistencia, recuperación, logout con pila limpia, `401` | Perfil, perfil público | Se puede registrar, iniciar sesión, recargar y cerrar sesión sin volver a pantallas privadas |
| `003-catalogo-movil` | 04, 05, 10, 11 | Listado, detalle, búsqueda, filtros, paginación móvil, pull-to-refresh, compartir, relacionados, “más de este vendedor” | Crear, editar, eliminar, cambiar estado | Se recorren todas las páginas del listado y se consulta el detalle con estados correctos |
| `004-gestion-anuncios` | 06, 07, 08, 09, 14 | Crear, editar, cancelar, eliminar, cambiar estado, imagen, cámara, validaciones, actualización sin recarga | Favoritos, perfil | El autor puede crear, editar, cancelar, cambiar estado y eliminar con confirmación |
| `005-favoritos-tabs` | 12 | Tab de favoritos, alta/baja, listado, paginación móvil, estados, navegación | Favoritos compartidos, notificaciones | El usuario guarda y quita favoritos y los ve actualizados en la tab |
| `006-perfil` | 13 | Perfil propio, edición, contraseña, mis anuncios, valoraciones, enlace al perfil público, notificaciones | Perfil público, mensajería | El usuario consulta y edita su perfil y sus anuncios |
| `007-mensajeria` | 17 | Bandeja, hilo, envío, contactar, no leídos, paginación móvil | Tiempo real, adjuntos, push | El usuario contacta, lee y responde mensajes |
| `008-perfil-publico` | 18 | Perfil público, anuncios, valoraciones recibidas, enlaces | Edición, avatar, seguimiento | Se consulta el perfil público de otro usuario |
| `009-valoraciones` | 19 | Crear, editar, eliminar valoración, recibidas y escritas, paginación móvil | Moderación, respuestas, votos | Se valora a otro usuario y se consultan las valoraciones |
| `010-pwa` | 20 | Manifest, iconos, service worker, offline, HTTPS, despliegue, instalación | Push, sync en segundo plano | La app se instala y muestra un mensaje comprensible sin conexión |
| `011-notificaciones-push` | 21 | Permiso, suscripción, baja, VAPID, eventos de favorito/mensaje/valoración, backend y pruebas | Email, SMS, marketing | El usuario recibe push de los tres eventos y se limpia al cerrar sesión |
| `012-capacitor` | 22 | Proyecto Android/iOS, cámara, permisos, fallback en navegador, regeneración | Publicación en tiendas, otros plugins | La cámara funciona en emulador o dispositivo y se explica la denegación |
| `013-validacion-movil` | 23 | Casos móviles, recorrido completo, dispositivo/emulador, vídeos, evidencias | CI/CD, auditoría de seguridad | El recorrido completo y las ampliaciones quedan documentados y son repetibles |

## 8. Prompts para Spec Kit

Ejecutar los comandos en este orden y de uno en uno. No encadenar varias specs sin revisar la
anterior.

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

## 9. Reglas para los agentes de Spec Kit

- Leer este documento, la constitución y las historias indicadas antes de escribir código.
- Trabajar directamente sobre `main`; no crear ramas por feature.
- Implementar una sola spec cada vez y detenerse al terminar cada tarea.
- No modificar el backend salvo en la spec 011 y en los orígenes CORS necesarios.
- No inventar endpoints, campos ni estados.
- No sustituir el backend por datos simulados.
- No añadir dependencias sin justificarlas en el plan.
- No usar axios.
- No añadir comentarios al código.
- No duplicar lógica de acceso HTTP en componentes.
- Mantener el estado compartido en Pinia.
- Usar el router de Ionic y los componentes de Ionic.
- Mantener la app privada y el login como pantalla inicial sin sesión.
- Actualizar el listado y el detalle después de cada operación.
- Gestionar la pila de navegación y el botón atrás.
- Manejar `401`, `403`, `404`, `409`, `413` y `5xx`.
- Respetar la accesibilidad y los estados de interfaz.
- Actualizar `README.md` y la documentación cuando cambie el comportamiento.
- No añadir funcionalidades fuera de las historias 01–23.

## 10. Pruebas y definición de terminado

### Pruebas

- Las pruebas pueden ser manuales, automatizadas o una combinación.
- La plantilla de Ionic incluye configuración para pruebas unitarias y de extremo a extremo; su
  uso se decide en el plan.
- Se deben cubrir servicios, stores y componentes clave.
- Las pruebas unitarias pueden simular HTTP.
- La aceptación y el recorrido completo se ejecutan contra el backend real.
- Las pruebas se ejecutan en dispositivo móvil real o emulador.
- Si se modifica el backend, se ejecuta `cd backend && npm test`.

### Recorrido completo obligatorio

1. Iniciar sesión.
2. Crear un anuncio.
3. Localizarlo en el listado.
4. Consultar su detalle.
5. Editarlo.
6. Eliminarlo.
7. Cerrar sesión.

Además, según las ampliaciones:

- Instalar la PWA y comprobar el mensaje sin conexión.
- Recibir una notificación push de favorito, mensaje y valoración.
- Usar la cámara en Capacitor y comprobar la denegación de permiso.
- Comprobar el botón atrás en la pila, en las tabs y después del logout.

### Evidencias

- Registrar comandos, entorno, dispositivo o emulador y resultados.
- Grabar al menos un vídeo del recorrido completo en dispositivo o emulador.
- Grabar vídeos específicos de PWA, push y Capacitor.
- Documentar los resultados en `docs/validacion-p5.md`.
- Documentar las limitaciones conocidas en el `README.md`.

### Definición de terminado

- La spec está aprobada.
- El plan y las tareas están aprobados.
- El código no tiene comentarios.
- No hay llamadas HTTP directas desde componentes.
- La funcionalidad usa el backend real.
- Los estados de carga, vacío, error y éxito están resueltos.
- La navegación y el botón atrás son coherentes.
- La accesibilidad básica está comprobada.
- Las pruebas pasan y el recorrido se ha documentado.
- El README y la documentación están actualizados.
- No se ha modificado el backend fuera de lo previsto.

## 11. Entrega

La entrega se realiza a través de Moodle antes del **2026-12-21 a las 23:59**, comprimida en un
archivo `.zip`. Debe incluir:

- Código fuente y archivos de configuración y dependencias necesarios.
- Exclusión de `node_modules`, `dist`, `coverage`, `.env` reales y proyectos nativos generados que
  puedan reconstruirse.
- El directorio `.git` del repositorio.
- La documentación SDD de `specs/`.
- El `README.md` con instalación, arranque, acceso desde móvil o emulador, backend, pruebas y
  variables de entorno.
- Un `.env.example` sin credenciales privadas.
- Usuario de prueba y datos de ejemplo.
- La URL de despliegue de la PWA, si se implementa.
- Los vídeos o capturas solicitados.
- La relación de apartados adicionales implementados.
- Las limitaciones conocidas.

El `README.md` raíz debe actualizarse durante la implementación para reflejar la app Ionic, la
estructura real, las versiones fijadas y las instrucciones de la Práctica 5.

## 12. Decisiones técnicas que debe cerrar el plan

- Versiones exactas de Ionic, Vue, Vite, Pinia, router, Capacitor y herramientas de prueba.
- Elección entre JavaScript y TypeScript.
- Mecanismo de persistencia del token.
- Valores concretos de los tokens visuales y del tema claro/oscuro.
- Formato exacto de precio: se propone EUR y formato `es-ES`.
- Configuración de las tabs y de la pila de navegación.
- Estrategia de paginación móvil: infinite scroll o botón “cargar más”.
- Estrategia de carga del catálogo de categorías.
- Plugin o configuración concreta de la PWA.
- Generación y custodia de las claves VAPID.
- Esquema de la tabla de suscripciones push y endpoints definitivos.
- Eventos exactos de push y textos de las notificaciones.
- Configuración de Capacitor y del plugin de cámara.
- Orígenes CORS de la PWA y de Capacitor.
- Herramienta de pruebas y escenarios automatizados.

Si alguna de estas decisiones afecta al alcance o a la constitución, debe detenerse la
implementación y actualizar la documentación antes de continuar.
