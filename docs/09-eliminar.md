# Historia 09 - Eliminación de un anuncio

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `004-gestion-anuncios`
> **Depende de:** Historias 02 y 05
> **Endpoint principal:** `DELETE /clasify_api/anuncios/:id`

#### Historia de usuario: Como autor de un anuncio, quiero eliminarlo con una confirmación previa, para retirarlo definitivamente de la aplicación.

#### Especificación (spec)

El autor puede eliminar su anuncio desde el detalle. La acción solo se muestra al autor. Antes de
eliminar, se muestra un `IonAlert` que identifica el anuncio y advierte de que la acción es
definitiva. La opción de cancelar debe ser clara y no envía ninguna petición.

Si el usuario confirma, se envía `DELETE /anuncios/:id`. Durante la operación se muestra un estado
de carga y se impide un segundo envío. Si el backend responde `204`, se elimina el anuncio del
estado compartido y del listado, se muestra un `IonToast` y se vuelve al listado. No se exige una
recarga manual.

Si el backend responde `403`, se muestra un error de permisos. Si responde `404`, se informa de que
el anuncio ya no existe y se retira del estado local. Si el token caduca, se limpia la sesión y se
solicita login. Si falla la conexión, se muestra un error y el anuncio permanece en la interfaz.

La pantalla de detalle y la de eliminación deben salir de la pila para que el botón atrás no vuelva
a un recurso eliminado.

#### Criterios de aceptación

- La acción de eliminar solo se muestra al autor del anuncio.
- Al pulsar eliminar se muestra un `IonAlert` con el título del anuncio.
- Cancelar la confirmación no envía ninguna petición.
- Cancelar mantiene el anuncio en el listado y en el detalle.
- Confirmar envía `DELETE /clasify_api/anuncios/:id`.
- Durante la eliminación se muestra carga y se impide el doble envío.
- Un `204` elimina el anuncio del estado compartido y del listado.
- Tras eliminar, se muestra un toast y se vuelve al listado.
- El listado se actualiza sin recargar manualmente la página.
- La pantalla de detalle del anuncio eliminado sale de la pila.
- Un `403` muestra un error de permisos.
- Un `404` informa de que el anuncio ya no existe.
- Un `401` limpia la sesión y solicita login.
- Un error de conexión no elimina el anuncio de la interfaz.
- La confirmación es accesible y permite cerrarla sin eliminar.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `DELETE /clasify_api/anuncios/:id` |
| Autenticación | `Authorization: Bearer <token>` del autor |
| Respuesta correcta | `204 No Content`, sin cuerpo |
| Sin permisos | `403 { "error": { "codigo": "SIN_PERMISOS", "mensaje": "..." } }` |
| No encontrado | `404 { "error": { "codigo": "NO_ENCONTRADO", "mensaje": "..." } }` |
| Sin token | `401 { "error": { "codigo": "SIN_TOKEN", "mensaje": "..." } }` |

#### Estados de interfaz

- Detalle con acción de eliminar.
- Confirmación de borrado.
- Eliminación en curso.
- Eliminación correcta.
- Cancelación del borrado.
- Error de permisos.
- Anuncio no encontrado.
- Sesión caducada.
- Error de conexión.

#### Fuera de alcance

- Borrado lógico o papelera.
- Restauración de un anuncio eliminado.
- Eliminación masiva.
- Eliminación de anuncios de otros usuarios.
