# Historia 16 - Estados de carga, vacío y error

> **Prioridad:** Obligatoria de la Práctica 5 (transversal)
> **Spec:** `001-app-shell-movil`
> **Depende de:** Historias 02 y 04
> **Endpoints principales:** Todos los usados por las pantallas

#### Historia de usuario: Como usuario, quiero entender qué está pasando en cada momento, para distinguir si la aplicación está cargando, no tiene datos, ha fallado o no tengo conexión.

#### Especificación (spec)

Todas las pantallas asíncronas representan de forma diferenciada los estados de carga, resultados,
vacío, éxito y error. Un listado vacío no es un error y un error de carga no se muestra como si no
hubiera datos. Las operaciones de escritura muestran un estado de envío y una confirmación cuando
terminan correctamente.

Los errores se presentan con mensajes comprensibles. Cuando el backend devuelva
`{ error: { codigo, mensaje, campo } }`, se usa `mensaje` para el texto y `campo` para asociar el
error al campo. No se muestran trazas, detalles internos ni mensajes técnicos sin contexto. Los
errores de conexión tienen un mensaje propio y, cuando sea posible, una acción de reintento.

La interfaz gestiona de forma común los errores `401`, `403`, `404`, `409`, `413` y `5xx`. Un `401`
limpia la sesión y solicita login. Un `403` muestra un error de permisos. Un `404` muestra un estado
de recurso no encontrado. Un `409` muestra un conflicto comprensible. Un `413` indica que el cuerpo
es demasiado grande. Una imagen que supera el límite se muestra como error de validación del campo
`imagen`. Un `5xx` muestra un mensaje general sin exponer detalles del servidor.

En móvil se añaden estados específicos:

- Carga inicial con `IonSkeleton` o indicador local.
- Carga de una página adicional sin borrar los datos existentes.
- Error de una página adicional con reintento.
- Fin de listado.
- Operación en curso con `IonLoading` o botón deshabilitado.
- Éxito con `IonToast`.
- Confirmación destructiva con `IonAlert`.
- Ausencia de conexión o fallo de red con mensaje comprensible.
- Mensaje específico de la PWA cuando no hay conexión.

La accesibilidad se cuida en todos los estados: etiquetas asociadas, mensajes legibles por lectores
de pantalla, foco visible, navegación por teclado, áreas táctiles y textos alternativos.

#### Criterios de aceptación

- Cada pantalla asíncrona muestra un estado de carga identificable.
- Cada listado distingue resultados, vacío y error.
- Cada listado distingue el error de una página adicional del error de carga inicial.
- El error de una página adicional permite reintentar sin perder los datos cargados.
- Cada operación de escritura muestra un estado de envío y evita duplicados.
- Cada operación correcta muestra un toast perceptible.
- Los errores de validación se asocian al campo indicado por el backend.
- Los errores de conexión muestran un mensaje comprensible y, si es posible, reintento.
- La ausencia de conexión se muestra con un mensaje comprensible, no como listado vacío.
- Un `401` limpia la sesión y solicita login.
- Un `403` muestra un error de permisos.
- Un `404` muestra un recurso no encontrado.
- Un `409` muestra un conflicto comprensible.
- Un `413` muestra un error de cuerpo demasiado grande.
- Una imagen demasiado grande muestra el error de validación del campo `imagen`.
- Un `5xx` muestra un mensaje general sin detalles internos.
- Las acciones destructivas piden confirmación con `IonAlert` y permiten cancelar.
- Los formularios tienen etiquetas asociadas y errores accesibles.
- Los mensajes de error y las confirmaciones son perceptibles en móvil.
- La interfaz no muestra información privada de otros usuarios en los mensajes de error.
- El fin de listado se muestra de forma clara.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Respuesta correcta | `{ "datos": ... }` o `204` sin cuerpo |
| Error uniforme | `{ "error": { "codigo", "mensaje", "campo" } }` |
| `400` | Validación; usar `campo` cuando exista |
| `401` | Sesión ausente, inválida o caducada |
| `403` | Permisos insuficientes |
| `404` | Recurso no encontrado |
| `409` | Conflicto, por ejemplo email duplicado |
| `413` | Cuerpo de la petición demasiado grande |
| `400` de imagen | La imagen supera el límite o el formato no es válido; `campo: "imagen"` |
| `5xx` | Error interno; mensaje genérico |

#### Estados de interfaz

- Carga inicial.
- Carga de una operación.
- Listado con resultados.
- Listado vacío.
- Cargando una página adicional.
- Error de una página adicional.
- Fin de listado.
- Operación correcta.
- Error de validación.
- Error de permisos.
- Error de recurso no encontrado.
- Error de conflicto.
- Error de tamaño.
- Error de conexión.
- Sin conexión en PWA.
- Error interno.

#### Fuera de alcance

- Monitorización o analítica de errores.
- Traducción a varios idiomas.
- Notificaciones push; se documentan en la historia 21.
- Sustituir la validación del backend.
- Recuperación automática de operaciones de escritura.
