# Contracts: Catálogo móvil de anuncios

**Feature**: `specs/003-catalogo-movil/spec.md`

## Convenciones comunes

- URL base: `VITE_API_URL`, por defecto `http://localhost:3000/clasify_api`.
- Respuesta correcta: `{ "datos": ... }`.
- Listado paginado: `{ "datos": [...], "paginacion": { pagina, limite, total, paginas } }`.
- Error: `{ "error": { "codigo", "mensaje", "campo" } }`.
- Autenticación: `Authorization: Bearer <token>`.
- Paginación: `pagina >= 1`, `limite` entre 1 y 100, por defecto 20.

## API

- `GET /clasify_api/anuncios` con `texto`, `categoria`, `estado`, `orden`, `pagina`, `limite`.
- `GET /clasify_api/anuncios/:id` para el detalle.
- `GET /clasify_api/categorias?pagina=1&limite=100`.
- `GET /clasify_api/uploads/:fichero` para imágenes.
- El listado devuelve `id_categoria` e `id_autor`; el detalle devuelve autor, categoría, `num_favoritos` y `es_favorito`.

## UI

- El listado exige sesión y se muestra en la tab Anuncios.
- Cada tarjeta muestra título, precio, imagen o marcador, estado y fecha.
- El detalle muestra descripción, autor, categoría, favoritos y acciones de autor.
- La búsqueda y los filtros vuelven a la página 1 y se conservan al cargar más.
- El final del listado y el error de página adicional se distinguen.
- Compartir usa la función nativa o copia el enlace.

## Errores y estados

- `401`: limpiar sesión y solicitar login.
- `403`: error de permisos.
- `404`: recurso no encontrado.
- `409`: conflicto comprensible.
- `413`: cuerpo o imagen demasiado grande.
- `5xx`: mensaje genérico sin detalles internos.
- Estados de interfaz: carga, resultados, vacío, error, éxito, error de página adicional y fin de listado.
