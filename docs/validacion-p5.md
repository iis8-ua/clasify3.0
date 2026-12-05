# Registro de validación de la Práctica 5

- **Estado:** pendiente de ejecución.
- **Fecha de creación:** 2026-12-05.
- **Alcance:** frontend Ionic de la Práctica 5 contra el backend real de la Práctica 1.
- **Entorno:** pendiente de registrar.
- **Dispositivo o emulador:** pendiente de registrar.
- **Backend:** `http://localhost:3000/clasify_api`.
- **PWA desplegada:** pendiente de registrar.

> Este documento debe completarse con resultados reales. No se admiten resultados hipotéticos.

## 1. Comprobaciones automatizadas

| Comprobación | Comando | Resultado obtenido |
|---|---|---|
| Pruebas del backend | `cd backend && npm test` | Pendiente |
| Pruebas del frontend | Pendiente de decidir en el plan | Pendiente |
| Build del frontend | Pendiente de decidir en el plan | Pendiente |
| Integración con el backend real | Pendiente de decidir en el plan | Pendiente |

## 2. Pruebas manuales

| Comprobación | Pasos | Resultado esperado | Resultado obtenido |
|---|---|---|---|
| Login correcto | Pendiente | Sesión iniciada y listado visible | Pendiente |
| Login incorrecto | Pendiente | Mensaje general sin revelar el email | Pendiente |
| Ruta privada sin sesión | Pendiente | Redirección al login | Pendiente |
| Logout | Pendiente | Sesión eliminada y pila limpia | Pendiente |
| Botón atrás tras logout | Pendiente | No vuelve a pantallas privadas | Pendiente |
| Listado con datos | Pendiente | Anuncios visibles | Pendiente |
| Listado vacío | Pendiente | Estado vacío diferenciado | Pendiente |
| Error al cargar el listado | Pendiente | Error con reintento | Pendiente |
| Página adicional | Pendiente | Se añaden elementos sin recargar | Pendiente |
| Fin del listado | Pendiente | Mensaje de fin y sin peticiones extra | Pendiente |
| Fallo de página adicional | Pendiente | Error recuperable sin perder datos | Pendiente |
| Pull-to-refresh | Pendiente | Listado reiniciado | Pendiente |
| Creación válida | Pendiente | Anuncio creado y visible | Pendiente |
| Creación inválida | Pendiente | Errores junto a los campos | Pendiente |
| Edición válida | Pendiente | Cambio visible en detalle y listado | Pendiente |
| Edición inválida | Pendiente | Errores junto a los campos | Pendiente |
| Cancelar edición | Pendiente | Sin petición y sin cambios | Pendiente |
| Cancelar borrado | Pendiente | Anuncio conservado | Pendiente |
| Eliminación | Pendiente | Anuncio eliminado y listado actualizado | Pendiente |
| Permisos de autor | Pendiente | Acciones solo para el autor | Pendiente |
| Teclado virtual | Pendiente | Tipo de teclado adecuado | Pendiente |
| Sesión al recargar | Pendiente | Sesión recuperada | Pendiente |
| `401` | Pendiente | Sesión limpiada y login solicitado | Pendiente |

## 3. Recorrido completo

| Paso | Datos utilizados | Resultado esperado | Resultado obtenido | Evidencia |
|---|---|---|---|---|
| Iniciar sesión | Usuario de prueba | Sesión iniciada | Pendiente | Pendiente |
| Crear anuncio | Título, descripción, precio, categoría e imagen | Anuncio creado y visible | Pendiente | Pendiente |
| Localizar en listado | Título o filtro | Anuncio localizado | Pendiente | Pendiente |
| Consultar detalle | Identificador del anuncio | Detalle correcto y acciones de autor | Pendiente | Pendiente |
| Editar | Campo modificado | Cambio visible en detalle y listado | Pendiente | Pendiente |
| Eliminar | Identificador y confirmación | Anuncio eliminado | Pendiente | Pendiente |
| Cerrar sesión | Acción de logout | Sesión eliminada y sin volver atrás | Pendiente | Pendiente |

## 4. PWA

| Comprobación | Resultado esperado | Resultado obtenido |
|---|---|---|
| Manifest válido | La app es instalable | Pendiente |
| Service worker | Se registra correctamente | Pendiente |
| Instalación | La app se instala y abre en standalone | Pendiente |
| Sin conexión | Mensaje comprensible | Pendiente |
| Caché privada | No se cachean datos privados | Pendiente |
| Despliegue HTTPS | URL accesible | Pendiente |

## 5. Notificaciones push

| Comprobación | Resultado esperado | Resultado obtenido |
|---|---|---|
| Permiso desde Perfil → Notificaciones | Se explica antes de pedir permiso | Pendiente |
| Permiso denegado | Mensaje comprensible | Pendiente |
| Nuevo favorito | Notificación al autor | Pendiente |
| Nuevo mensaje | Notificación al destinatario | Pendiente |
| Nueva valoración | Notificación al usuario valorado | Pendiente |
| Logout | Suscripción eliminada o desactivada | Pendiente |
| Vídeo | Recorrido en móvil o emulador | Pendiente |

## 6. Capacitor

| Comprobación | Resultado esperado | Resultado obtenido |
|---|---|---|
| Proyecto Android/iOS | Generado y ejecutable | Pendiente |
| Cámara en crear | Imagen seleccionada y subida | Pendiente |
| Cámara en editar | Imagen seleccionada y subida | Pendiente |
| Permiso denegado | Mensaje y alternativa de galería | Pendiente |
| Navegador | Fallback al selector de archivo | Pendiente |
| Vídeo | Uso de la cámara en emulador o dispositivo | Pendiente |

## 7. Evidencias y vídeos

- **Vídeo del recorrido completo:** pendiente.
- **Vídeo de la PWA:** pendiente.
- **Vídeo de notificaciones push:** pendiente.
- **Vídeo de Capacitor:** pendiente.
- **Capturas:** pendientes.
- **Dispositivo o emulador:** pendiente.
- **Cómo se accedió a la app:** pendiente.

## 8. Limitaciones conocidas

- El logout es del lado del cliente porque el JWT es stateless y no hay lista negra de tokens.
- No se puede quitar solo la imagen de un anuncio: al editarlo se puede sustituir, pero no dejar el
  campo vacío sin subir una nueva.
- La mensajería es de texto y sin tiempo real; no incluye adjuntos ni notificaciones por email.
- El funcionamiento offline de la PWA se limita a lo que defina su estrategia de caché.
- En iOS, las notificaciones push requieren la PWA instalada en la pantalla de inicio.
- Los proyectos nativos de Capacitor deben regenerarse y compilarse en un entorno con las
  herramientas de Android o iOS correspondientes.
