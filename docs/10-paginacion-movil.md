# Historia 10 - Paginación móvil del listado

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `003-catalogo-movil`
> **Depende de:** Historia 04 - Listado de anuncios
> **Endpoint principal:** `GET /clasify_api/anuncios`

#### Historia de usuario: Como usuario autenticado, quiero recorrer todas las páginas del listado con un patrón móvil, para no perderme anuncios que no caben en la primera página.

#### Especificación (spec)

El backend devuelve los listados paginados con `paginacion: { pagina, limite, total, paginas }`.
El frontend no puede limitarse a mostrar la primera página. En móvil se usa preferentemente
**infinite scroll**; también se admite un botón “cargar más” si el plan lo justifica.

La primera carga solicita la página 1. Al llegar al final del listado se solicita la página
siguiente y se añaden los elementos a los ya mostrados. Cuando no quedan páginas, se muestra un
mensaje de fin de listado y no se hacen peticiones adicionales. Mientras se carga una página se
muestra un indicador sin borrar los elementos existentes.

Pull-to-refresh recarga la primera página y reinicia el listado. Si falla la carga de una página
adicional, se conserva lo ya cargado y se muestra un error inline con una acción para reintentar.
Si falla la carga inicial, se muestra el estado de error general del listado.

La paginación conserva los filtros y el orden activos. Al cambiar un filtro se vuelve a la primera
página. El límite usado está entre 1 y 100; por defecto se usa 20. No se exigen controles de página
manuales, aunque pueden existir como alternativa si el plan lo decide.

El mismo patrón se aplica a favoritos, mensajes, anuncios de un usuario y valoraciones cuando estén
paginados.

#### Criterios de aceptación

- El listado lee `pagina`, `limite`, `total` y `paginas` de la respuesta.
- La primera carga solicita la página 1.
- Al llegar al final se carga la página siguiente y se añaden los elementos.
- El listado no muestra solo la primera página.
- Se muestra un indicador al cargar una página adicional.
- Se muestra un mensaje de fin de listado cuando no quedan páginas.
- No se hacen peticiones adicionales después del final.
- Pull-to-refresh recarga la primera página y reinicia el listado.
- Si falla una página adicional, se conservan los elementos cargados.
- El error de una página adicional ofrece reintentar sin perder datos.
- Si falla la carga inicial, se muestra el error general del listado.
- Al cambiar de página se conservan los filtros y el orden.
- Al cambiar un filtro se vuelve a la primera página.
- El límite usado está entre 1 y 100; por defecto se usa 20.
- La paginación funciona sin recargar manualmente la página.
- El patrón es accesible y no genera peticiones duplicadas.
- El mismo patrón se reutiliza en los listados paginados de favoritos, mensajes, anuncios de un
  usuario y valoraciones.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Método y ruta | `GET /clasify_api/anuncios` |
| Parámetros | `pagina` y `limite`, además de los filtros activos |
| Valores | `pagina >= 1`; `limite` entre 1 y 100; por defecto 20 |
| Respuesta correcta | `200 { "datos": [...], "paginacion": { "pagina", "limite", "total", "paginas" } }` |
| Página fuera de rango | `200` con `datos` vacío y la paginación real |
| Error de paginación | `400 { "error": { "codigo": "VALIDACION", "mensaje": "...", "campo": "pagina" } }` |

#### Estados de interfaz

- Cargando la primera página.
- Listado con resultados.
- Cargando una página adicional.
- Error al cargar una página adicional.
- Fin del listado.
- Actualizando con pull-to-refresh.
- Página vacía.
- Error general de carga.

#### Fuera de alcance

- Controles de página manuales como patrón principal.
- Cambio del tamaño de página si no se decide en el plan.
- Paginación de la lista de categorías como funcionalidad visible.
- Scroll infinito en listados que no sean paginados por el backend.
