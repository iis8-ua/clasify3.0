# Historia 05 - Detalle de un anuncio

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `003-catalogo-movil`
> **Depende de:** Historia 04 - Listado de anuncios
> **Endpoint principal:** `GET /clasify_api/anuncios/:id`

#### Historia de usuario: Como usuario autenticado, quiero consultar toda la información de un anuncio, para decidir si me interesa y, si soy su autor, poder gestionarlo.

#### Especificación (spec)

El detalle es una pantalla privada que se abre desde el listado. Si no hay sesión, se redirige al
login. Al abrir el anuncio, se solicita `GET /anuncios/:id`. La pantalla se abre encima de la pila
de la pestaña activa y muestra un botón atrás en la cabecera; el botón atrás del navegador o del
sistema debe comportarse de forma coherente.

La pantalla muestra título, descripción, precio, estado, imagen o marcador, fecha de creación,
categoría con su nombre y autor con nombre, biografía y resumen de valoraciones. También muestra el
número de favoritos y el estado `es_favorito` cuando el backend lo devuelva. El email del autor no
se muestra.

Si el usuario autenticado es el autor, se muestran las acciones de editar, cambiar estado y
eliminar. La propiedad se determina comparando `id_autor` con el identificador del usuario de la
sesión. Si no es el autor, esas acciones no se muestran. Las acciones de favorito y contacto se
documentan en las historias 12 y 17.

Se conservan de la Práctica 4 las acciones de compartir el anuncio, los anuncios similares y “Más
de este vendedor”. El detalle enlaza al perfil público del autor. Si el anuncio se edita o cambia
de estado, al volver a esta pantalla se muestran los datos actualizados. Si el anuncio se elimina,
la pantalla sale de la pila y no queda un detalle inconsistente.

#### Criterios de aceptación

- Sin sesión, el detalle redirige al login.
- La pantalla solicita `GET /clasify_api/anuncios/:id` al abrirse.
- La pantalla muestra título, descripción, precio, estado, imagen o marcador, fecha y categoría.
- La pantalla muestra el nombre, la biografía y el resumen de valoraciones del autor.
- La pantalla muestra el número de favoritos y `es_favorito` cuando el backend lo devuelva.
- La pantalla no muestra el email del autor.
- Si el usuario es el autor, se muestran editar, cambiar estado y eliminar.
- Si el usuario no es el autor, las acciones de gestión no se muestran.
- El detalle enlaza al perfil público del autor.
- El detalle permite compartir el anuncio con la función nativa o copiando el enlace.
- El detalle muestra anuncios similares y “Más de este vendedor” cuando el backend lo permita.
- Un anuncio inexistente muestra un estado de no encontrado.
- Un identificador inválido muestra un error comprensible.
- Un fallo de conexión muestra un error con opción de reintentar.
- El botón atrás vuelve al listado conservando filtros y posición.
- Al volver después de editar o cambiar estado, el detalle muestra los datos actualizados.
- Si el anuncio se elimina, la pantalla no queda en la pila.
- La imagen se obtiene de `VITE_API_URL` y del campo `imagen`; si no existe, se muestra un marcador
  alternativo.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `GET /clasify_api/anuncios/:id` |
| Autenticación | La app exige sesión; con token añade `es_favorito` y datos de conversación si participa |
| Respuesta correcta | `200 { "datos": { "anuncio": { "id", "titulo", "descripcion", "precio", "estado", "imagen", "fecha_creacion", "id_autor", "id_categoria", "autor": { "id", "nombre", "biografia", "fecha_alta", "valoracion_media", "num_valoraciones" }, "categoria": { "id", "nombre" }, "num_favoritos", "es_favorito" } } }` |
| Anuncio inexistente | `404 { "error": { "codigo": "NO_ENCONTRADO", "mensaje": "..." } }` |
| Identificador inválido | `400 { "error": { "codigo": "VALIDACION", "mensaje": "...", "campo": "id" } }` |
| Sin permisos | `403 { "error": { "codigo": "SIN_PERMISOS", "mensaje": "..." } }` |

#### Estados de interfaz

- Cargando el detalle.
- Detalle con datos.
- Anuncio no encontrado.
- Identificador inválido.
- Error de conexión.
- Autor del anuncio.
- Usuario no autor.
- Datos actualizados al volver a la pantalla.

#### Fuera de alcance

- Mostrar conversaciones o mensajes completos del anuncio.
- Mostrar el email del autor.
- Gestionar favoritos desde esta historia; se documenta en la historia 12.
- Contactar con el vendedor; se documenta en la historia 17.
