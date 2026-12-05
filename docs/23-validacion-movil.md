# Historia 23 - Validación móvil y vídeo

> **Prioridad:** Obligatoria de la Práctica 5 (transversal; cubre el punto de pruebas)
> **Spec:** `013-validacion-movil`
> **Depende de:** Historias 01–22
> **Endpoints principales:** Todos

#### Historia de usuario: Como evaluador, quiero poder repetir las comprobaciones de la app móvil y consultar sus resultados, para verificar que funciona contra el backend real en un dispositivo o emulador.

#### Especificación (spec)

La validación puede ser manual, automatizada o una combinación. La plantilla de Ionic incluye
configuración para pruebas unitarias y de extremo a extremo; su uso se decide en el plan. Las
pruebas automatizadas no sustituyen la comprobación en dispositivo o emulador.

Se cubren, como mínimo, los casos de la Práctica 4 que sigan aplicables y los aspectos propios del
móvil:

- Login correcto e incorrecto.
- Redirección al login sin sesión.
- Logout y prohibición de volver a pantallas privadas.
- Botón atrás en la pila, en las tabs y después del logout.
- Listado con datos, vacío y error.
- Carga de páginas sucesivas, fin de listado y fallo de una página adicional.
- Pull-to-refresh.
- Creación válida e inválida.
- Edición válida e inválida.
- Cancelación de edición y de borrado.
- Actualización del listado y del detalle tras crear, editar o eliminar.
- Permisos de autor.
- Formularios con datos válidos e inválidos y tipo de teclado.
- Persistencia y recuperación de la sesión.
- Gestión de `401`.
- PWA: instalación, offline y despliegue.
- Push: permiso, denegación, recepción de los tres eventos y limpieza al cerrar sesión.
- Capacitor: cámara, permiso denegado y fallback en navegador.

Se ejecuta un recorrido completo con el backend real en un dispositivo móvil real o en un emulador:
iniciar sesión, crear un elemento, localizarlo en el listado, consultar su detalle, editarlo,
eliminarlo y cerrar sesión. No basta con el modo responsive del navegador de escritorio.

Se graba un vídeo del recorrido completo y vídeos específicos de PWA, push y Capacitor. La
documentación indica el dispositivo o emulador, cómo se accedió a la app, los datos o usuario
necesarios y los resultados obtenidos.

Los resultados se registran en `docs/validacion-p5.md`. Si se modifica el backend, se ejecuta
`cd backend && npm test` y se registran los resultados. Los errores conocidos se documentan en el
README.

#### Criterios de aceptación

- Existe un documento `docs/validacion-p5.md` con el registro de comprobaciones.
- Se documentan los comandos ejecutados y sus resultados.
- Se documenta el entorno, el dispositivo o emulador y la fecha.
- Se cubren los casos mínimos enumerados en la especificación.
- Se ejecuta el recorrido completo contra el backend real.
- El recorrido se ejecuta en dispositivo o emulador.
- Se graba un vídeo del recorrido completo.
- Se graban vídeos de PWA, push y Capacitor si se implementan.
- Se documenta el usuario y los datos necesarios para repetir el recorrido.
- Se documenta cómo acceder a la app desde el dispositivo o emulador.
- Las pruebas del backend pasan si se ha modificado.
- Los errores conocidos se documentan en el README.
- Las comprobaciones pueden repetirse siguiendo la documentación.
- No se presentan resultados hipotéticos.
- La entrega puede explicarse y admitir una modificación razonable durante una revisión.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Endpoints | Todos los existentes y los nuevos de push |
| Autenticación | JWT |
| Datos de prueba | Usuarios `ana@example.com` y `carlos@example.com`, contraseña `Clasify123!` |
| Backend | `http://localhost:3000/clasify_api` |
| Pruebas backend | `cd backend && npm test` |

#### Estados de interfaz

No aplica; esta historia es transversal de validación.

#### Fuera de alcance

- Integración continua o despliegue automatizado.
- Pruebas de carga o estrés.
- Auditoría de seguridad.
- Pruebas en varios modelos de dispositivo.
- Publicación en tiendas de aplicaciones.
