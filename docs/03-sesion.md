# Historia 03 - Sesión persistente y cierre de sesión

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `002-autenticacion-sesion`
> **Depende de:** Historia 02 - Inicio de sesión
> **Endpoint principal:** `GET /clasify_api/auth/yo`

#### Historia de usuario: Como usuario autenticado, quiero que mi sesión se recupere al recargar la aplicación y poder cerrarla cuando termine, para no iniciar sesión constantemente y para impedir que otra persona vea mis datos.

#### Especificación (spec)

El backend emite un JWT stateless y no dispone de endpoint de logout ni de lista negra de tokens.
La persistencia y el cierre de sesión son responsabilidad del frontend.

Al arrancar la aplicación, si existe un token guardado, el frontend solicita `GET /auth/yo` para
comprobar que sigue siendo válido y recuperar el perfil. Mientras se comprueba la sesión, se muestra
un estado de carga y no se habilitan acciones protegidas. Si el token ha caducado, es inválido o el
usuario ya no existe, se elimina la sesión y se muestra el login.

El mecanismo de persistencia del token se decide en el plan y se documenta. Debe ser compatible con
PWA y, si se usa Capacitor, con el almacenamiento del dispositivo. No se puede inventar en los
componentes.

El cierre de sesión elimina el token, el usuario autenticado y todos los datos privados de los
stores: listados privados, favoritos, mensajes, valoraciones, borradores y cualquier caché. También
elimina o desactiva la suscripción push si existe. Después del cierre, la aplicación navega al login
como raíz y limpia la pila, de modo que el botón atrás no vuelve a pantallas privadas.

Cuando cualquier petición protegida devuelve `401`, se trata la sesión como inválida, se limpia el
estado privado y se solicita un nuevo login.

#### Criterios de aceptación

- Al abrir o recargar la aplicación con un token guardado, se solicita `GET /auth/yo`.
- Durante la comprobación se muestra un estado de carga y no se habilitan acciones protegidas.
- Si `GET /auth/yo` responde correctamente, se restauran el usuario y la sesión.
- Si `GET /auth/yo` responde `401`, se elimina el token y se muestra el login.
- El token se guarda en el mecanismo aprobado y documentado.
- El cierre de sesión elimina el token del almacenamiento utilizado.
- El cierre de sesión limpia el usuario y todos los datos privados de los stores.
- El cierre de sesión limpia o desactiva la suscripción push.
- Después del cierre, la interfaz no muestra información privada del usuario anterior.
- Después del cierre, la navegación vuelve al login como raíz y no permite ir atrás a pantallas
  privadas.
- Un `401` en cualquier petición protegida limpia la sesión y muestra un mensaje comprensible.
- La aplicación no llama a un endpoint de logout inexistente.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `GET /clasify_api/auth/yo` |
| Autenticación | `Authorization: Bearer <token>` |
| Respuesta correcta | `200 { "datos": { "usuario": { "id", "email", "nombre", "biografia", "fecha_alta", "valoracion_media", "num_valoraciones" } } }` |
| Token ausente | `401 { "error": { "codigo": "SIN_TOKEN", "mensaje": "..." } }` |
| Token inválido | `401 { "error": { "codigo": "TOKEN_INVALIDO", "mensaje": "..." } }` |
| Token caducado | `401 { "error": { "codigo": "TOKEN_CADUCADO", "mensaje": "..." } }` |
| Usuario eliminado | `401 { "error": { "codigo": "USUARIO_NO_EXISTE", "mensaje": "..." } }` |

#### Estados de interfaz

- Comprobando sesión.
- Sesión válida.
- Visitante sin token.
- Sesión caducada o inválida.
- Cierre de sesión correcto.
- Limpieza de suscripción push en curso o fallida sin bloquear el logout.

#### Fuera de alcance

- Renovación automática del token.
- Logout en el servidor.
- Lista negra de tokens.
- Recordar la sesión entre dispositivos.
- Sincronización de sesión entre pestañas.
