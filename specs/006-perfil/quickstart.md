# Quickstart: Perfil propio

**Feature**: `specs/006-perfil/spec.md`

## Prerrequisitos

- Backend arrancado en `http://localhost:3000/clasify_api`.
- Base de datos preparada y seed cargado.
- Usuarios de prueba: `ana@example.com` y `carlos@example.com`, contraseña `Clasify123!`.
- `frontend-ionic/` con dependencias instaladas y `VITE_API_URL` configurada.

## Puesta en marcha

```bash
cd backend
npm start

cd ../frontend-ionic
cp .env.example .env
npm install
npm run dev
```

## Escenarios de validación

### Consultar perfil
1. Abrir la tab Perfil.

**Resultado esperado**: se muestran los datos y el resumen de valoraciones.

### Editar
1. Cambiar nombre o biografía y guardar.
2. Enviar datos inválidos.

**Resultado esperado**: el perfil se actualiza o se muestran errores por campo.

### Contraseña
1. Cambiar la contraseña con la actual correcta.
2. Repetir con una incorrecta.

**Resultado esperado**: el cambio se acepta o se muestra error sin cerrar sesión.

### Mis anuncios
1. Abrir la lista de anuncios propios.
2. Abrir un detalle y volver.

**Resultado esperado**: se conserva la posición y se incluyen los vendidos.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
