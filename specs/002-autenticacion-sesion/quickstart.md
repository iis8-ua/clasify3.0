# Quickstart: Autenticación y sesión

**Feature**: `specs/002-autenticacion-sesion/spec.md`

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

### Registro
1. Abrir `/registro` desde el login.
2. Crear una cuenta válida.

**Resultado esperado**: sesión iniciada y acceso al listado.

### Login
1. Cerrar sesión.
2. Entrar con `ana@example.com` / `Clasify123!`.

**Resultado esperado**: acceso al listado.

### Login incorrecto
1. Introducir una contraseña incorrecta.

**Resultado esperado**: mensaje general sin revelar si el email existe.

### Recuperación de sesión
1. Recargar o reabrir la aplicación con sesión válida.

**Resultado esperado**: no se muestra el login.

### Logout
1. Cerrar sesión y pulsar atrás.

**Resultado esperado**: no se vuelve a pantallas privadas.

## Evidencias

- Registrar el comando, el entorno, el dispositivo o emulador y el resultado.
- Documentar los resultados en `docs/validacion-p5.md`.
- Si se modifica el backend, ejecutar `cd backend && npm test`.
