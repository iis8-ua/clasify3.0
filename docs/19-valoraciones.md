# Historia 19 - Valoraciones

> **Prioridad:** Obligatoria por decisión del equipo; arrastre de la Práctica 4.
> **Spec:** `009-valoraciones`
> **Depende de:** Historias 02 y 18
> **Endpoints principales:** `GET /usuarios/me/valoraciones`, `GET /usuarios/:id/valoraciones`, `PUT /usuarios/:id/valoracion`, `DELETE /usuarios/:id/valoracion`

#### Historia de usuario: Como usuario autenticado, quiero valorar a otros usuarios y consultar las valoraciones recibidas y escritas, para construir y consultar la reputación dentro de la app.

#### Especificación (spec)

Desde el perfil público de otro usuario se puede crear o actualizar una valoración con una
puntuación de 1 a 5 y un comentario opcional de hasta 500 caracteres. La operación usa
`PUT /usuarios/:id/valoracion`. La valoración propia se puede eliminar con confirmación mediante
`DELETE /usuarios/:id/valoracion`.

El perfil propio muestra las valoraciones recibidas y las escritas mediante
`GET /usuarios/me/valoraciones`. El perfil público muestra las recibidas de solo lectura con
`GET /usuarios/:id/valoraciones`. Los listados usan paginación móvil y pull-to-refresh.

Las valoraciones incluyen enlaces al perfil público del autor. No hay moderación, respuestas, votos
de utilidad ni valoraciones anónimas. Las operaciones muestran estados de carga, éxito y error, y
las acciones destructivas piden confirmación con `IonAlert`.

Al crear una valoración se puede generar una notificación push al usuario valorado según la
historia 21. Al cerrar sesión se limpian las valoraciones del usuario anterior.

#### Criterios de aceptación

- El formulario de valoración aparece en el perfil público de otro usuario.
- La puntuación es obligatoria y está entre 1 y 5.
- El comentario es opcional y no supera 500 caracteres.
- Crear o actualizar envía `PUT /clasify_api/usuarios/:id/valoracion`.
- Eliminar envía `DELETE /clasify_api/usuarios/:id/valoracion`.
- Eliminar pide confirmación con `IonAlert` y permite cancelar.
- Tras guardar o eliminar, el perfil y las listas se actualizan sin recarga manual.
- El perfil propio muestra las valoraciones recibidas y escritas.
- El perfil público muestra las valoraciones recibidas de solo lectura.
- Los listados usan paginación móvil y pull-to-refresh.
- Las valoraciones enlazan al perfil público del autor.
- Los errores de validación se muestran en el campo correspondiente.
- Un `401` limpia la sesión y solicita login.
- Un `403` muestra un error de permisos.
- Un `404` muestra usuario no encontrado.
- Al cerrar sesión se limpian las valoraciones del usuario anterior.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Mis valoraciones | `GET /clasify_api/usuarios/me/valoraciones` con JWT |
| Recibidas | `GET /clasify_api/usuarios/:id/valoraciones?pagina=1&limite=20` |
| Crear o editar | `PUT /clasify_api/usuarios/:id/valoracion` con JWT |
| Cuerpo | `{ "puntuacion": 1-5, "comentario": "..." }` |
| Eliminar | `DELETE /clasify_api/usuarios/:id/valoracion` con JWT |
| Respuesta | `{ "datos": ... }` con la valoración o el listado |
| Sin token | `401 { "error": { "codigo": "SIN_TOKEN", "mensaje": "..." } }` |
| Sin permisos | `403 { "error": { "codigo": "SIN_PERMISOS", "mensaje": "..." } }` |

#### Estados de interfaz

- Sin valoración.
- Valoración existente.
- Formulario de valoración.
- Guardado en curso.
- Valoración guardada.
- Confirmación de eliminación.
- Eliminación correcta.
- Error de validación.
- Error de permisos.
- Usuario no encontrado.
- Sesión caducada.
- Listados con resultados, vacíos o con error.

#### Fuera de alcance

- Moderación de valoraciones.
- Respuestas a valoraciones.
- Votos de utilidad.
- Valoraciones anónimas.
- Valoraciones de anuncios; solo se valoran usuarios.
- Notificaciones push; se documentan en la historia 21.
