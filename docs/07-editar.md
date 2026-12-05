# Historia 07 - Edición de un anuncio

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `004-gestion-anuncios`
> **Depende de:** Historias 02 y 05
> **Endpoint principal:** `PATCH /clasify_api/anuncios/:id`

#### Historia de usuario: Como autor de un anuncio, quiero editar sus datos y su imagen desde el móvil, para corregir o actualizar la información publicada.

#### Especificación (spec)

El autor accede a la edición desde el detalle. El formulario se presenta en una pantalla o modal y
se carga con los valores actuales del anuncio. Permite modificar título, descripción, precio,
categoría e imagen. La categoría se selecciona del catálogo real. La imagen actual se muestra y
puede sustituirse por otra; el backend no permite dejar la imagen vacía sin subir una nueva.

En Capacitor se ofrece tomar una foto con la cámara; en navegador se usa el selector de archivo. Si
se deniega el permiso, se explica y se ofrece la galería. Los campos usan el teclado virtual
adecuado y los errores se muestran junto al campo.

El frontend envía únicamente los campos modificados. Si no se ha modificado ningún campo y no se ha
seleccionado una imagen, no se envía la petición. Si hay imagen nueva, se envía como
`multipart/form-data`; si no, puede enviarse como JSON.

La edición solo puede realizarla el autor. El frontend oculta la acción a los demás y, si el backend
responde `403`, muestra un error de permisos. Si el anuncio ya no existe, muestra un estado de no
encontrado. Si el token caduca, limpia la sesión y solicita login.

Tras una edición correcta, se actualiza el anuncio en el estado compartido, se refresca el listado
si corresponde, se muestra un toast y se vuelve al detalle. El botón atrás de la cabecera y el del
sistema deben respetar la historia 08 si hay cambios sin guardar. Al volver al detalle, los datos
deben estar actualizados.

#### Criterios de aceptación

- La acción de editar solo se muestra al autor del anuncio.
- El formulario carga los valores actuales del anuncio.
- El formulario permite modificar título, descripción, precio, categoría e imagen.
- Las categorías se obtienen del backend y no están codificadas.
- Solo se envían los campos modificados.
- Si no hay cambios ni imagen nueva, no se envía la petición.
- La imagen actual se muestra y puede sustituirse por otra.
- En Capacitor se ofrece la cámara y, en navegador, el selector de archivo.
- Si se deniega el permiso de cámara, se muestra un mensaje y se ofrece la galería.
- El campo de precio usa un teclado decimal.
- Si hay imagen nueva, se envía `multipart/form-data` con el campo `imagen`.
- Una edición correcta devuelve `200` y actualiza el detalle y el listado.
- Una edición correcta muestra un toast perceptible.
- Un `403` muestra un error de permisos.
- Un `404` muestra un estado de anuncio no encontrado.
- Un `401` limpia la sesión y solicita login.
- Los errores de validación se muestran en el campo correspondiente.
- El formulario advierte antes de perder cambios sin guardar.
- Al volver al detalle, los datos están actualizados sin recargar manualmente.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `PATCH /clasify_api/anuncios/:id` |
| Autenticación | `Authorization: Bearer <token>` del autor |
| Cuerpo | Campos parciales: `titulo`, `descripcion`, `precio`, `categoria`; imagen opcional |
| Formato | `multipart/form-data` si hay imagen; JSON si no hay imagen |
| Respuesta correcta | `200 { "datos": { "anuncio": { ...detalle actualizado... } } }` |
| Sin cambios | `400 { "error": { "codigo": "VALIDACION", "mensaje": "No hay ningún campo editable..." } }` |
| Sin permisos | `403 { "error": { "codigo": "SIN_PERMISOS", "mensaje": "..." } }` |
| No encontrado | `404 { "error": { "codigo": "NO_ENCONTRADO", "mensaje": "..." } }` |
| Sin token | `401 { "error": { "codigo": "SIN_TOKEN", "mensaje": "..." } }` |

#### Estados de interfaz

- Cargando el anuncio para editar.
- Formulario con valores actuales.
- Formulario con cambios.
- Permiso de cámara solicitado, concedido o denegado.
- Envío en curso.
- Edición correcta.
- Error de validación.
- Error de permisos.
- Anuncio no encontrado.
- Sesión caducada.
- Error de conexión.
- Cambios sin guardar.

#### Fuera de alcance

- Cambiar el autor del anuncio.
- Cambiar el estado desde este formulario.
- Eliminar la imagen sin sustituirla.
- Editar anuncios de otros usuarios.
- Edición colaborativa o historial de cambios.
