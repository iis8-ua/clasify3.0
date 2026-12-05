# Historia 06 - Creación de un anuncio

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `004-gestion-anuncios`
> **Depende de:** Historias 02 y 04
> **Endpoint principal:** `POST /clasify_api/anuncios`

#### Historia de usuario: Como usuario autenticado, quiero publicar un anuncio con título, descripción, precio, categoría e imagen opcional, para poner un artículo a la venta desde el móvil.

#### Especificación (spec)

El usuario autenticado accede a la creación desde el listado, mediante un botón flotante, un botón
en la cabecera u otra acción móvil coherente. El formulario se presenta en una pantalla o modal con
componentes de Ionic: `IonInput`, `IonTextarea`, `IonSelect`, `IonButton` y un selector de imagen.

El formulario contiene título, descripción, precio, categoría e imagen opcional. La categoría se
selecciona del catálogo real obtenido con `GET /categorias`; no se codifican categorías en el
frontend. La imagen es opcional y debe respetar los formatos y el tamaño admitidos por el backend.
En Capacitor se ofrece tomar una foto con la cámara; en navegador se usa el selector de archivo. Si
se deniega el permiso de cámara, se explica y se ofrece la galería.

Antes de enviar, el frontend valida que el título no está vacío y no supera 150 caracteres, que la
descripción no está vacía y no supera 5000 caracteres, que el precio es un número no negativo, no
supera 99999999.99 y tiene como máximo dos decimales, y que se ha seleccionado una categoría. La
validación del frontend no sustituye la del backend.

Los campos usan el teclado virtual adecuado: email si correspondiera, decimal para el precio y
selector para la categoría. Los errores se muestran junto al campo correspondiente. Si hay imagen,
la petición se envía como `multipart/form-data` con el campo `imagen`. El backend obtiene el autor
del token; el frontend no envía `id_autor`. Durante el envío se muestra un estado de carga y se
impide un segundo envío.

Si la creación es correcta, se incorpora el anuncio al estado compartido o se invalida el listado,
se muestra un toast y se navega al detalle del nuevo anuncio. Si hay errores de validación, se
muestran junto al campo. Si el token caduca, se limpia la sesión y se solicita login. Si hay cambios
sin guardar y el usuario intenta salir, se advierte antes de descartarlos.

#### Criterios de aceptación

- El formulario solo es accesible con sesión.
- El formulario se abre desde una acción visible del listado.
- Contiene título, descripción, precio, categoría e imagen opcional.
- Las categorías se obtienen del backend y no están codificadas.
- El título es obligatorio y no supera 150 caracteres.
- La descripción es obligatoria y no supera 5000 caracteres.
- El precio es obligatorio, no negativo, no supera 99999999.99 y tiene como máximo dos decimales.
- La categoría es obligatoria.
- La imagen es opcional y se valida como JPEG, PNG o WebP de hasta 5 MB.
- En Capacitor se ofrece la cámara y, en navegador, el selector de archivo.
- Si se deniega el permiso de cámara, se muestra un mensaje y se ofrece la galería.
- El campo de precio usa un teclado decimal.
- Los errores se muestran junto al campo correspondiente.
- La petición no incluye `id_autor`.
- Si hay imagen, se envía `multipart/form-data` con el campo `imagen`.
- Durante el envío se muestra carga y se impide el doble envío.
- Una creación correcta devuelve `201`, muestra un toast y abre el detalle.
- El listado se actualiza o invalida después de crear.
- Un `401` limpia la sesión y solicita login.
- Una imagen demasiado grande se muestra como error asociado al campo `imagen`.
- Si el usuario intenta salir con cambios, se advierte antes de perderlos.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `POST /clasify_api/anuncios` |
| Autenticación | `Authorization: Bearer <token>` |
| Cuerpo | `titulo`, `descripcion`, `precio`, `categoria`; imagen opcional en el campo `imagen` |
| Formato | `multipart/form-data` si hay imagen; JSON si no hay imagen |
| Respuesta correcta | `201 { "datos": { "anuncio": { ...detalle del anuncio... } } }` |
| Error de validación | `400 { "error": { "codigo": "VALIDACION", "mensaje": "...", "campo": "..." } }` |
| Sin token | `401 { "error": { "codigo": "SIN_TOKEN", "mensaje": "..." } }` |
| Imagen demasiado grande | `400 { "error": { "codigo": "VALIDACION", "mensaje": "La imagen no puede superar los 5 MB", "campo": "imagen" } }` |
| Cuerpo JSON demasiado grande | `413 { "error": { "codigo": "CUERPO_DEMASIADO_GRANDE", "mensaje": "..." } }` |

#### Estados de interfaz

- Formulario vacío.
- Formulario con errores de validación.
- Imagen seleccionada o previsualizada.
- Permiso de cámara solicitado, concedido o denegado.
- Envío en curso.
- Creación correcta.
- Error de validación.
- Error de imagen.
- Sesión caducada.
- Error de conexión.
- Cambios sin guardar.

#### Fuera de alcance

- Edición del anuncio, que se documenta en la historia 07.
- Cambio de estado, que se documenta en la historia 14.
- Subida de varias imágenes.
- Eliminación de la imagen sin sustituirla.
- Publicación en tiendas de aplicaciones.
