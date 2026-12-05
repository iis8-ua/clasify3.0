# Historia 02 - Inicio de sesión

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `002-autenticacion-sesion`
> **Depende de:** Ninguna; enlaza con la historia 01 para el registro
> **Endpoint principal:** `POST /clasify_api/auth/login`

#### Historia de usuario: Como visitante, quiero iniciar sesión con mi email y mi contraseña, para entrar en la aplicación móvil privada.

#### Especificación (spec)

La aplicación es privada. Si no hay sesión, la pantalla inicial es el login. No se muestra el
listado ni el detalle como contenido público: cualquier ruta privada redirige al login y, tras
autenticarse, el usuario vuelve a la ruta solicitada.

La pantalla de login contiene solo el formulario de acceso y un enlace a la pantalla de registro.
El formulario solicita email y contraseña, ambos obligatorios, y valida el formato del email. Usa
componentes de Ionic y configura el campo de email con el tipo y teclado adecuados. Al enviar se
muestra un estado de carga y se deshabilita el botón para evitar envíos duplicados.

Si las credenciales son incorrectas, se muestra un mensaje general sin revelar si el email existe.
Si la petición falla por conexión, se muestra un error comprensible y se conservan los datos
introducidos. Si el login es correcto, el frontend guarda el token y el usuario, actualiza el estado
compartido, limpia la pila de autenticación y navega a la ruta solicitada o al listado.

Si ya hay una sesión válida, las rutas de login y registro redirigen al listado.

#### Criterios de aceptación

- Sin sesión, la aplicación muestra el login como pantalla inicial.
- Una ruta privada sin sesión redirige al login y conserva la ruta solicitada.
- El login contiene los campos `email` y `password`.
- El login tiene un enlace visible al registro.
- Ambos campos son obligatorios y el email se valida antes de enviar.
- El campo de email usa un tipo y teclado adecuados.
- Durante el envío se muestra un estado de carga y se impide un segundo envío.
- Un login correcto devuelve `200`, guarda el token y el usuario, y actualiza el estado compartido.
- Un login correcto navega a la ruta solicitada o al listado.
- Unas credenciales incorrectas muestran un mensaje general y no revelan si el email existe.
- Un error de validación muestra el mensaje asociado al campo indicado por el backend.
- Un error de conexión se muestra como un error general sin borrar el email introducido.
- Con sesión válida, login y registro redirigen al listado.
- La navegación tras el login no permite volver al formulario con el botón atrás.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `POST /clasify_api/auth/login` |
| Autenticación | No requiere token |
| Cuerpo | `{ "email": "ana@example.com", "password": "Clasify123!" }` |
| Respuesta correcta | `200 { "datos": { "token": "...", "usuario": { "id", "email", "nombre" } } }` |
| Credenciales incorrectas | `401 { "error": { "codigo": "CREDENCIALES_INVALIDAS", "mensaje": "..." } }` |
| Error de validación | `400 { "error": { "codigo": "VALIDACION", "mensaje": "...", "campo": "..." } }` |

#### Estados de interfaz

- Formulario vacío.
- Formulario con errores de validación.
- Envío en curso.
- Login correcto.
- Credenciales incorrectas.
- Error de conexión o error interno.

#### Fuera de alcance

- Registro de usuario, que se documenta en la historia 01.
- Recuperación de contraseña.
- Inicio de sesión con proveedores externos.
- Renovación automática del token mediante refresh token.
- Navegación pública por el listado o el detalle sin sesión.
