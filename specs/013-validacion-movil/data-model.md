# Data Model: Validación móvil y evidencias

**Feature**: `specs/013-validacion-movil/spec.md`

## Evidencia
- **Campos**: fecha, entorno, dispositivo/emulador, comando, resultado esperado, resultado obtenido.
- **Reglas**: sin resultados hipotéticos.

## Recorrido
- **Campos**: login, creación, localización, detalle, edición, eliminación, logout.
- **Reglas**: contra el sistema real y en móvil/emulador.

## Dispositivo
- **Campos**: modelo o emulador, sistema operativo, cómo se accedió.
- **Reglas**: se documenta en el registro.

## Video
- **Campos**: recorrido completo y ampliaciones.
- **Reglas**: se conserva o se enlaza en la entrega.

## Limitacion
- **Campos**: error conocido, impacto, alternativa.
- **Reglas**: se documenta en el README.

## Reglas transversales

- Los identificadores son los del backend existente.
- Las fechas se tratan como valores serializados por el sistema y se formatean en la interfaz.
- El precio se trata como valor decimal y se formatea en euros con formato `es-ES`.
- Los errores conservan `codigo`, `mensaje` y `campo` cuando existan.
