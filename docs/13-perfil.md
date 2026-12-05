# Historia 13 - Perfil propio

> **Prioridad:** Obligatoria por decisión del equipo; el enunciado de la Práctica 5 no la exige.
> **Spec:** `006-perfil`
> **Depende de:** Historia 02 - Inicio de sesión
> **Endpoints principales:** `GET /usuarios/me`, `PATCH /usuarios/me`, `GET /usuarios/me/anuncios`

#### Historia de usuario: Como usuario autenticado, quiero consultar y editar mi perfil, revisar mis anuncios y gestionar mis preferencias, para mantener mis datos actualizados y controlar mi cuenta desde el móvil.

#### Especificación (spec)

El perfil propio es una pestaña de la aplicación privada. Solicita `GET /usuarios/me` y muestra el
nombre, el email, la biografía, la fecha de alta y el resumen de valoraciones. El email es visible
solo para el propio usuario y no se puede modificar.

El formulario de edición permite cambiar el nombre y la biografía. También permite cambiar la
contraseña, solicitando la contraseña actual y la nueva. La nueva contraseña debe tener al menos
ocho caracteres. El frontend valida antes de enviar, pero la validación definitiva corresponde al
backend. Si el usuario intenta enviar un email, el frontend lo impide.

La pestaña incluye un acceso a los anuncios publicados por el usuario mediante
`GET /usuarios/me/anuncios`, que devuelve un listado paginado con el mismo formato que el listado
general. Cada anuncio permite abrir su detalle y, si el usuario es su autor, acceder a las acciones
de gestión. El listado usa paginación móvil y pull-to-refresh.

La pestaña también incluye un enlace al perfil público propio, el acceso a las notificaciones push,
el selector de tema claro/oscuro y la acción de cerrar sesión. Al cerrar sesión se limpia la pila y
se vuelve al login.

Tras guardar correctamente, se actualiza el usuario del estado compartido y se muestra un toast. Si
la contraseña actual no es correcta, se muestra el error sin perder el resto de datos. Si el token
caduca, se limpia la sesión.

#### Criterios de aceptación

- La pestaña Perfil solo es accesible con sesión.
- La pestaña solicita `GET /clasify_api/usuarios/me`.
- Muestra nombre, email, biografía, fecha de alta y resumen de valoraciones.
- El email se muestra solo al propio usuario y no se puede editar.
- El formulario permite editar nombre y biografía.
- El formulario permite cambiar la contraseña solicitando la contraseña actual.
- La nueva contraseña debe tener al menos ocho caracteres.
- Un cambio correcto actualiza el usuario del estado compartido.
- Un cambio correcto muestra un toast.
- Una contraseña actual incorrecta muestra un error comprensible.
- Un error de validación se muestra en el campo correspondiente.
- La pestaña permite consultar los anuncios publicados por el usuario.
- El listado de anuncios propios es paginado, usa paginación móvil y permite abrir cada detalle.
- El listado de anuncios propios permite pull-to-refresh.
- La pestaña enlaza al perfil público propio.
- La pestaña permite acceder a la configuración de notificaciones.
- La pestaña permite cambiar el tema claro/oscuro.
- La pestaña permite cerrar sesión y limpia la pila.
- Un `401` limpia la sesión y solicita login.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Consultar perfil | `GET /clasify_api/usuarios/me` con JWT |
| Respuesta | `200 { "datos": { "usuario": { "id", "email", "nombre", "biografia", "fecha_alta", "valoracion_media", "num_valoraciones" } } }` |
| Editar perfil | `PATCH /clasify_api/usuarios/me` con JWT |
| Cuerpo permitido | `nombre`, `biografia`, `password`, `password_actual` |
| Respuesta de edición | `200 { "datos": { "usuario": { ...perfil actualizado... } } }` |
| Email no editable | `400 { "error": { "codigo": "VALIDACION", "mensaje": "El email no se puede cambiar", "campo": "email" } }` |
| Contraseña incorrecta | `401 { "error": { "codigo": "CREDENCIALES_INVALIDAS", "mensaje": "..." } }` |
| Mis anuncios | `GET /clasify_api/usuarios/me/anuncios?pagina=1&limite=20` con JWT |

#### Estados de interfaz

- Cargando el perfil.
- Perfil con datos.
- Edición sin cambios.
- Edición con cambios.
- Guardado en curso.
- Guardado correcto.
- Error de validación.
- Contraseña actual incorrecta.
- Sesión caducada.
- Listado de anuncios propios con resultados.
- Listado de anuncios propios vacío.
- Cargando una página adicional.
- Error al cargar anuncios propios.
- Configuración de notificaciones.

#### Fuera de alcance

- Cambio de email.
- Subida de avatar.
- Eliminación de la cuenta.
- Perfil público de otros usuarios; se documenta en la historia 18.
- Mensajería; se documenta en la historia 17.
- Valoraciones; se documentan en la historia 19.
