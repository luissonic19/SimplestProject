# simplest_project

Aplicacion FullStack para la prueba tecnica de Simplest. Implementa autenticacion con JWT, frontend en React, backend en Express y persistencia en SQL Server.

## Stack

- Frontend: React + TypeScript + Vite
- Backend: Node.js + Express + TypeScript
- Base de datos: SQL Server
- Autenticacion: JWT

Endpoints protegidos:

- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

### Fase 5 - Frontend Y Entrega

- Crear pantallas de login, registro y tareas.
- Implementar rutas publicas y protegidas.
- Conectar frontend con API.
- Agregar estilos minimos.
- Completar README con instrucciones, credenciales de prueba y video.

Estado: completada.

## Conexion A Base De Datos

```txt
Server=.\SQLEXPRESS;Database=SimplestProject;Trusted_Connection=true;TrustServerCertificate=true;Encrypt=false
```
## Estructura

```txt
simplest_project/
├─ database/
├─ backend/
└─ frontend/
```

## Ejecutar Backend

```bash
cd backend
npm install
npm run build
npm run dev
```

La API queda disponible en:

```txt
http://localhost:4000
```

Endpoints utiles:

- `GET /health`
- `GET /health/db`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `POST /api/auth/logout`
- `GET /api/tasks`
- `POST /api/tasks`
- `PUT /api/tasks/:id`
- `DELETE /api/tasks/:id`

## Ejecutar Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicacion queda disponible en:

```txt
http://localhost:5173
```

## Flujo De Prueba

1. Abrir `http://localhost:5173`.
2. Crear una cuenta.
3. Crear una tarea.
4. Editar la tarea.
5. Marcarla como completada.
6. Eliminarla.
7. Cerrar sesion.

## Credenciales Demo

```txt
Email: admin@simplest.local
Password: 123456
```
