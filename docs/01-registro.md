# Historia 01 - Registro de usuario

> **Prioridad:** Obligatoria por decisión del equipo; el enunciado de la Práctica 5 no la exige.
> **Spec:** `002-autenticacion-sesion`
> **Depende de:** Historia 02 - Inicio de sesión
> **Endpoint principal:** `POST /clasify_api/auth/register`

#### Historia de usuario: Como visitante, quiero crear una cuenta con mi email, mi nombre y una contraseña, para poder entrar en la aplicación privada y publicar anuncios.

#### Especificación (spec)

La aplicación es privada. Cuando no hay sesión, la pantalla inicial es el login, que incluye un
enlace visible a la pantalla de registro. El registro se presenta en una pantalla propia, accesible
desde el login y con una acción para volver.

El formulario solicita email, nombre y contraseña. Debe usar componentes de Ionic, con tipo de
campo y teclado adecuados para el email y una acción de mostrar u ocultar la contraseña si se decide
en el plan. Valida en el cliente que el email tiene formato válido, que el nombre no está vacío y
que la contraseña tiene al menos ocho caracteres. La validación definitiva la determina el backend.

Al enviar se muestra un estado de carga y se impide un segundo envío. Si el registro es correcto, el
backend devuelve un token y los datos del usuario. El frontend guarda la sesión, actualiza el estado
compartido y navega al listado de anuncios. Si el email ya existe, se muestra el conflicto asociado
al campo `email`. Si algún dato no es válido, se muestran los errores del backend junto a los campos
correspondientes.

#### Criterios de aceptación

- La pantalla de login ofrece un enlace visible a la pantalla de registro.
- La pantalla de registro es pública y tiene una acción para volver al login.
- El formulario contiene los campos `email`, `nombre` y `password`.
- El formulario usa componentes de Ionic y el campo de email muestra un teclado adecuado.
- El formulario impide el envío si faltan campos obligatorios o si el email no tiene formato válido.
- El nombre no puede superar los 100 caracteres.
- La contraseña debe tener al menos ocho caracteres.
- Durante el envío se muestra un estado de carga y se deshabilita el botón.
- Un registro correcto devuelve `201`, guarda el token y el usuario, y navega al listado.
- Un email duplicado muestra un mensaje comprensible asociado al campo `email`.
- Un error de validación muestra el mensaje del backend en el campo indicado por `campo`.
- Un error de conexión se muestra como un error general, sin perder los datos introducidos.
- La sesión iniciada tras el registro se refleja en el estado compartido y en la interfaz.
- La navegación tras el registro no permite volver al formulario con el botón atrás.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `POST /clasify_api/auth/register` |
| Autenticación | No requiere token |
| Cuerpo | `{ "email": "usuario@example.com", "nombre": "Nombre", "password": "Clasify123!" }` |
| Respuesta correcta | `201 { "datos": { "token": "...", "usuario": { "id", "email", "nombre" } } }` |
| Error de validación | `400 { "error": { "codigo": "VALIDACION", "mensaje": "...", "campo": "..." } }` |
| Email duplicado | `409 { "error": { "codigo": "EMAIL_DUPLICADO", "mensaje": "...", "campo": "email" } }` |

#### Estados de interfaz

- Formulario vacío.
- Formulario con errores de validación.
- Envío en curso.
- Registro correcto.
- Error de email duplicado.
- Error de conexión o error interno.

#### Fuera de alcance

- Confirmación por email.
- Recuperación de contraseña.
- Inicio de sesión con proveedores externos.
- Cambio de email después del registro.
