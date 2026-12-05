# Historia 15 - Navegación móvil con router de Ionic

> **Prioridad:** Obligatoria de la Práctica 5
> **Spec:** `001-app-shell-movil`
> **Depende de:** Historias 02, 04 y 05
> **Endpoints principales:** Los de las pantallas navegables

#### Historia de usuario: Como usuario, quiero navegar por la app con tabs y una pila de pantallas coherente, para usar el botón atrás sin perder el contexto y sin poder volver a pantallas privadas después de cerrar sesión.

#### Especificación (spec)

La navegación usa el **router de Ionic**. La app es privada: las únicas rutas públicas son login y
registro. Cualquier ruta privada sin sesión redirige al login y, tras autenticarse, el usuario vuelve
a la ruta solicitada.

La estructura principal es un shell de tabs con cuatro pestañas: **Anuncios, Favoritos, Mensajes y
Perfil**. Cada pestaña mantiene su propia pila. El detalle, la creación, la edición, el perfil
público y la conversación se abren encima de la pila de la pestaña activa. La barra de tabs se
oculta en detalle y formularios para aprovechar la pantalla.

El botón atrás de la cabecera, el del navegador y el del sistema deben comportarse de forma
coherente. En una pantalla hija se vuelve a la pantalla anterior. En la raíz de una pestaña distinta
de Anuncios se vuelve a Anuncios. En la raíz de Anuncios se aplica el comportamiento de salida de la
plataforma. Tras el logout se navega al login como raíz y se limpia la pila, de modo que no se puede
volver atrás a pantallas privadas.

Las rutas deben reflejar el estado relevante cuando sea posible: identificador del anuncio, página,
filtros y conversación. Las rutas inexistentes muestran una pantalla de no encontrado. Los enlaces
directos a rutas privadas sin sesión redirigen al login.

Se conserva el tema claro/oscuro de la Práctica 4, adaptado a las variables de Ionic, con un
selector accesible y preferencia guardada en el navegador o dispositivo.

#### Criterios de aceptación

- La navegación usa el router de Ionic.
- La app tiene un shell de tabs con Anuncios, Favoritos, Mensajes y Perfil.
- Sin sesión, las únicas rutas accesibles son login y registro.
- Una ruta privada sin sesión redirige al login.
- Tras el login, el usuario vuelve a la ruta solicitada.
- El detalle y los formularios se abren encima de la pila de la pestaña activa.
- La barra de tabs se oculta en detalle y formularios.
- El botón atrás de la cabecera funciona en las pantallas hijas.
- El botón atrás del navegador y del sistema funciona de forma coherente.
- En la raíz de una pestaña distinta de Anuncios, el atrás vuelve a Anuncios.
- Tras el logout se navega al login como raíz y se limpia la pila.
- Después del logout no se puede volver a pantallas privadas con el botón atrás.
- Las rutas privadas conservan el identificador, la página y los filtros cuando corresponda.
- Una ruta inexistente muestra una pantalla de no encontrado.
- Un identificador inválido o un recurso inexistente se gestiona sin romper la navegación.
- El tema claro/oscuro se puede cambiar y se conserva.
- La navegación no sustituye la autorización del backend.

#### Contrato del backend

| Aspecto | Detalle |
|---|---|
| Endpoints | Los de cada pantalla; no se crean endpoints nuevos |
| Autorización | La del backend se mantiene; el router solo mejora la experiencia |
| Datos de ruta | Identificador del anuncio, página, filtros y conversación |
| Persistencia de tema | Almacenamiento local aprobado en el plan |

#### Estados de interfaz

- Ruta pública de login o registro.
- Ruta privada con sesión.
- Ruta privada sin sesión.
- Redirección tras login.
- Pila de una pestaña.
- Cambio de pestaña.
- Ruta inexistente.
- Recurso inexistente.
- Navegación hacia atrás y adelante.
- Logout con pila limpia.

#### Fuera de alcance

- Rutas anidadas complejas más allá de las tabs y las pantallas hijas.
- Transiciones animadas personalizadas.
- Estado de navegación persistido en el servidor.
- Sustituir la autorización del backend por guards del router.
- Navegación pública por el listado o el detalle sin sesión.
