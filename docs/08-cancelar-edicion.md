# Historia 08 - Cancelación de una edición

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `004-gestion-anuncios`
> **Depende de:** Historia 07 - Edición de un anuncio
> **Endpoint principal:** Ninguno; la cancelación es local

#### Historia de usuario: Como autor de un anuncio, quiero cancelar la edición sin guardar los cambios, para dejar el anuncio exactamente como estaba.

#### Especificación (spec)

Mientras el formulario de edición está abierto, el autor puede cancelar. La cancelación es una
acción local: no envía ninguna petición, no modifica el anuncio y no altera el listado ni el estado
compartido.

Al cancelar, el frontend descarta los cambios, restaura los valores originales y sale del modo de
edición. Si el usuario había modificado algún campo o seleccionado una imagen, se pide confirmación
con un `IonAlert` móvil antes de descartar. Si no había cambios, puede salir directamente. El mismo
comportamiento se aplica al botón atrás de la cabecera, al gesto o botón atrás del sistema y al
botón de cancelar de la pantalla.

Después de cancelar, el usuario vuelve al detalle o a la pantalla desde la que abrió la edición. La
interfaz muestra los valores originales, sin errores pendientes y sin mensajes de una edición que
no se ha realizado. Si la edición estaba dentro de la pila, se elimina la pantalla de edición para
que el atrás no vuelva a un formulario descartado.

#### Criterios de aceptación

- La pantalla de edición ofrece una acción de cancelar.
- Cancelar no envía ninguna petición al backend.
- Cancelar no modifica el anuncio en el backend.
- Cancelar restaura los valores originales del formulario.
- Cancelar descarta la imagen nueva seleccionada.
- Si hay cambios sin guardar, se pide confirmación con un alert móvil antes de descartarlos.
- Si no hay cambios, se puede cancelar sin confirmación adicional.
- El botón atrás de la cabecera y el del sistema aplican la misma lógica.
- Cancelar elimina los errores de validación pendientes.
- Cancelar no muestra un mensaje de edición correcta.
- Después de cancelar, el detalle y el listado mantienen los datos anteriores.
- Después de cancelar, se vuelve al detalle o a la pantalla de origen.
- La pantalla de edición no queda en la pila de navegación.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Endpoint | Ninguno |
| Petición | No se realiza ninguna petición |
| Estado afectado | Solo el estado local del formulario y de la pantalla |
| Datos persistentes | No se modifican |

#### Estados de interfaz

- Edición sin cambios.
- Edición con cambios sin guardar.
- Confirmación de descarte.
- Cancelación completada.

#### Fuera de alcance

- Guardar cambios parciales.
- Cancelar una creación ya enviada.
- Deshacer una edición después de guardarla.
- Borradores persistentes.
