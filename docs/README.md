# Historias de usuario del frontend móvil

Documentación de referencia para construir el frontend Ionic de Clasify contra el backend ya
existente. Estas historias describen el trabajo del frontend móvil y, en la historia 21, los cambios
de backend necesarios para las notificaciones push.

La guía para ejecutar y corregir la entrega está en [guia-corrector.md](guia-corrector.md).

## Alcance vigente

El alcance acordado es **todo el frontend de la Práctica 4 adaptado a Ionic**, más las ampliaciones
de la Práctica 5:

- Historias **01–19**: funcionalidad arrastrada de la Práctica 4, incluido registro, búsqueda,
  favoritos, perfil, cambio de estado, mensajería, perfil público y valoraciones.
- Historias **20–22**: PWA instalable, notificaciones push y app nativa con Capacitor.
- Historia **23**: validación móvil, recorrido completo y vídeo.

La app es privada: sin sesión solo se accede al login y al registro. El listado, el detalle, los
favoritos, la mensajería y el perfil requieren sesión.

El documento de contexto para Spec Kit es [00-contexto-specs.md](00-contexto-specs.md). Prevalece
sobre las etiquetas de prioridad de las historias cuando haya discrepancia.

| Estado | Historias |
|---|---|
| En alcance obligatorio | 01–19 |
| Ampliaciones puntuables | 20–22 |
| Validación transversal | 23 |

## Historias

| Nº | Historia | Archivo | Spec | Depende de |
|---|---|---|---|---|
| 01 | Registro de usuario | [01-registro.md](01-registro.md) | 002 | 02 |
| 02 | Inicio de sesión | [02-login.md](02-login.md) | 002 | — |
| 03 | Sesión persistente y cierre de sesión | [03-sesion.md](03-sesion.md) | 002 | 02 |
| 04 | Listado de anuncios | [04-listado.md](04-listado.md) | 003 | 02, 03 |
| 05 | Detalle de un anuncio | [05-detalle.md](05-detalle.md) | 003 | 04 |
| 06 | Creación de un anuncio | [06-crear.md](06-crear.md) | 004 | 02, 04 |
| 07 | Edición de un anuncio | [07-editar.md](07-editar.md) | 004 | 02, 05 |
| 08 | Cancelación de una edición | [08-cancelar-edicion.md](08-cancelar-edicion.md) | 004 | 07 |
| 09 | Eliminación de un anuncio | [09-eliminar.md](09-eliminar.md) | 004 | 02, 05 |
| 10 | Paginación móvil del listado | [10-paginacion-movil.md](10-paginacion-movil.md) | 003 | 04 |
| 11 | Búsqueda y filtros | [11-busqueda-filtros.md](11-busqueda-filtros.md) | 003 | 04, 10 |
| 12 | Favoritos y recurso secundario | [12-favoritos.md](12-favoritos.md) | 005 | 02, 05 |
| 13 | Perfil propio | [13-perfil.md](13-perfil.md) | 006 | 02 |
| 14 | Cambio de estado del anuncio | [14-estado-anuncio.md](14-estado-anuncio.md) | 004 | 02, 05 |
| 15 | Navegación móvil con router de Ionic | [15-navegacion-movil.md](15-navegacion-movil.md) | 001 | 02, 04, 05 |
| 16 | Estados de carga, vacío y error | [16-estados.md](16-estados.md) | 001 | 02, 04 |
| 17 | Mensajería | [17-mensajeria.md](17-mensajeria.md) | 007 | 02, 05 |
| 18 | Perfil público | [18-perfil-publico.md](18-perfil-publico.md) | 008 | 02, 05 |
| 19 | Valoraciones | [19-valoraciones.md](19-valoraciones.md) | 009 | 02, 18 |
| 20 | PWA instalable y desplegada | [20-pwa.md](20-pwa.md) | 010 | 01, 02 |
| 21 | Notificaciones push | [21-notificaciones-push.md](21-notificaciones-push.md) | 011 | 12, 17, 19, 20 |
| 22 | App nativa con Capacitor y cámara | [22-capacitor.md](22-capacitor.md) | 012 | 06, 07 |
| 23 | Validación móvil y vídeo | [23-validacion-movil.md](23-validacion-movil.md) | 013 | 01–22 |

## Convenciones comunes

- El frontend se implementa con **Ionic Vue**, Vue y Pinia.
- La URL base se configura con `VITE_API_URL`. El valor documentado es
  `http://localhost:3000/clasify_api`.
- Las peticiones protegidas usan `Authorization: Bearer <token>`.
- Las respuestas correctas usan `{ datos: ... }`.
- Los listados usan `{ datos: [...], paginacion: { pagina, limite, total, paginas } }`.
- Los errores usan `{ error: { codigo, mensaje, campo } }`; `campo` es opcional.
- El `precio` llega como cadena decimal. El frontend debe tratarlo como valor decimal, no asumir
  que sea un número JSON.
- Las llamadas HTTP se centralizan en servicios. Las páginas y componentes no llaman directamente
  al backend.
- El estado compartido de sesión y de listados se gestiona con Pinia.
- La navegación usa el router de Ionic y tabs inferiores: Anuncios, Favoritos, Mensajes y Perfil.
- Después de crear, editar o eliminar, los datos afectados deben actualizarse sin recargar
  manualmente la página.
- La app es privada: sin sesión se redirige al login.
- Las acciones destructivas usan `IonAlert` y las confirmaciones de éxito usan `IonToast`.
- No se debe inventar ningún endpoint ni campo distinto de los documentados en cada historia.
- Los cambios de backend solo se permiten para las notificaciones push y los orígenes CORS, según
  la historia 21 y la constitución.

## Usuarios de prueba

El seed del backend crea estos usuarios con la contraseña `Clasify123!`:

| Email | Nombre |
|---|---|
| `ana@example.com` | Ana Ruiz |
| `carlos@example.com` | Carlos Díaz |

También crea ocho categorías y veinticuatro anuncios. Dos están vendidos y, con el límite por
defecto de veinte, el listado tiene dos páginas.

## Fuera de alcance

- Implementación móvil del frontend React alternativo. `frontend-react/` puede quedarse como está.
- Pagos, envíos, logística y moderación automática.
- Mensajería en tiempo real, adjuntos y conversaciones grupales.
- Avatar, cambio de email, recuperación de contraseña, 2FA y eliminación de cuenta.
- Subida de varias imágenes y eliminación de la imagen sin sustituirla.
- Mapa, filtros por rango de precio y búsquedas guardadas.
- Edición colaborativa, borradores persistentes, historial de estados, papelera y programación de
  venta.
- Publicación en App Store o Google Play.

Cualquier funcionalidad adicional debe especificarse aparte y respetar la constitución del
proyecto.

## Validación

La validación de la Práctica 5 se registra en [validacion.md](validacion.md), con dispositivo o
emulador, comandos, resultados y vídeos.
