# API REST de Gestión de Usuarios

API RESTful desarrollada con Node.js, Express y MongoDB que proporciona un sistema completo de autenticación JWT y gestión de usuarios.

## Características

- Autenticación y autorización con JWT (JSON Web Tokens)
- Hash seguro de contraseñas con bcryptjs
- CRUD completo de usuarios
- Validación de datos con Mongoose
- Sistema de desactivación de usuarios
- Health check endpoint
- Docker Compose para MongoDB
- Variables de entorno configurables

## Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express 5** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB
- **JWT** - Autenticación basada en tokens
- **bcryptjs** - Encriptación de contraseñas
- **dotenv** - Gestión de variables de entorno
- **nodemon** - Recarga automática en desarrollo

## Prerequisitos

- Node.js v14 o superior
- Docker y Docker Compose (para MongoDB)
- npm o yarn

## Instalación

1. Clonar el repositorio:
```bash
git clone <url-del-repositorio>
cd proyecto-node
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar MongoDB con Docker Compose:
```bash
docker-compose up -d
```

4. Configurar variables de entorno (ver sección de Configuración)

5. Iniciar el servidor:
```bash
# Modo desarrollo con nodemon
npm run dev

# Modo producción
npm start
```

## Configuración

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
MONGODB_URI=mongodb://admin:admin@localhost:27017/proyecto-node?authSource=admin
PORT=3000
JWT_SECRET=tu_secreto_super_seguro_cambialo_en_produccion
JWT_EXPIRES_IN=7d
```

### Variables de Entorno

| Variable | Descripción | Valor por Defecto |
|----------|-------------|-------------------|
| `MONGODB_URI` | URI de conexión a MongoDB | `mongodb://admin:admin@localhost:27017/proyecto-node?authSource=admin` |
| `PORT` | Puerto del servidor | `3000` |
| `JWT_SECRET` | Clave secreta para firmar tokens JWT | - |
| `JWT_EXPIRES_IN` | Tiempo de expiración de tokens | `7d` |

## Estructura del Proyecto

```
proyecto-node/
├── src/
│   ├── config/
│   │   └── db.js                 # Configuración de MongoDB
│   ├── controllers/
│   │   ├── authController.js     # Controlador de autenticación
│   │   └── userController.js     # Controlador de usuarios
│   ├── middlewares/
│   │   └── auth.js               # Middleware de autenticación JWT
│   ├── models/
│   │   └── User.js               # Modelo de usuario
│   ├── routes/
│   │   ├── authRoutes.js         # Rutas de autenticación
│   │   └── userRoutes.js         # Rutas de usuarios
│   └── server.js                 # Punto de entrada
├── .env                          # Variables de entorno
├── .gitignore
├── docker-compose.yml            # Configuración de MongoDB
├── package.json
└── README.md
```

## API Endpoints

### Health Check

```http
GET /health
```

Verifica el estado del servidor y la conexión a MongoDB.

**Respuesta:**
```json
{
  "status": "OK",
  "timestamp": "2025-10-28T12:00:00.000Z",
  "mongodb": "connected"
}
```

### Autenticación

#### Registro de Usuario

```http
POST /api/auth/register
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "password": "password123",
  "edad": 30
}
```

**Respuesta exitosa (201):**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "edad": 30,
    "activo": true
  }
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "juan@example.com",
  "password": "password123"
}
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "_id": "...",
    "nombre": "Juan Pérez",
    "email": "juan@example.com"
  }
}
```

#### Obtener Usuario Actual

```http
GET /api/auth/me
Authorization: Bearer <token>
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "user": {
    "_id": "...",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "edad": 30,
    "activo": true
  }
}
```

### Gestión de Usuarios

Todos los endpoints de usuarios requieren autenticación JWT mediante el header `Authorization: Bearer <token>`.

#### Crear Usuario

```http
POST /api/users
Authorization: Bearer <token>
Content-Type: application/json

{
  "nombre": "María García",
  "email": "maria@example.com",
  "password": "password123",
  "edad": 25
}
```

#### Obtener Todos los Usuarios

```http
GET /api/users
Authorization: Bearer <token>
```

**Respuesta exitosa (200):**
```json
{
  "success": true,
  "count": 2,
  "users": [...]
}
```

#### Obtener Usuario por ID

```http
GET /api/users/:id
Authorization: Bearer <token>
```

#### Actualizar Usuario

```http
PUT /api/users/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "nombre": "Juan Carlos Pérez",
  "edad": 31
}
```

#### Eliminar Usuario

```http
DELETE /api/users/:id
Authorization: Bearer <token>
```

#### Desactivar Usuario

```http
PATCH /api/users/:id/deactivate
Authorization: Bearer <token>
```

## Modelo de Usuario

El modelo de usuario incluye las siguientes propiedades:

| Campo | Tipo | Requerido | Validaciones |
|-------|------|-----------|--------------|
| `nombre` | String | Sí | Mínimo 2 caracteres |
| `email` | String | Sí | Único, formato email válido |
| `password` | String | Sí | Mínimo 6 caracteres, hasheado automáticamente |
| `edad` | Number | No | Entre 0 y 150 |
| `activo` | Boolean | No | Por defecto `true` |
| `createdAt` | Date | Auto | Fecha de creación |
| `updatedAt` | Date | Auto | Fecha de última actualización |

## Scripts Disponibles

```bash
# Iniciar en modo desarrollo con nodemon
npm run dev

# Iniciar en modo producción
npm start

# Gestionar MongoDB con Docker
docker-compose up -d    # Iniciar MongoDB
docker-compose down     # Detener MongoDB
docker-compose logs     # Ver logs de MongoDB
```

## Seguridad

- Las contraseñas se hashean automáticamente antes de guardarse usando bcryptjs con salt de 10 rondas
- Los tokens JWT expiran después del tiempo configurado (por defecto 7 días)
- El campo de contraseña no se incluye por defecto en las consultas (select: false)
- Validación de email mediante expresión regular
- Middleware de autenticación protege rutas sensibles

## Manejo de Errores

La API maneja los siguientes códigos de estado HTTP:

- `200` - OK
- `201` - Creado
- `400` - Bad Request (validación fallida)
- `401` - No autorizado (token inválido o ausente)
- `404` - No encontrado
- `409` - Conflicto (email duplicado)
- `500` - Error interno del servidor

## Docker

El proyecto incluye un `docker-compose.yml` que configura:

- MongoDB 7
- Puerto: 27017
- Usuario admin: admin
- Contraseña: admin
- Volumen persistente para los datos

## Desarrollo

Para contribuir al proyecto:

1. Fork el repositorio
2. Crear una rama para tu feature (`git checkout -b feature/amazing-feature`)
3. Commit tus cambios (`git commit -m 'Add some amazing feature'`)
4. Push a la rama (`git push origin feature/amazing-feature`)
5. Abrir un Pull Request

## Licencia

ISC

## Autor

Tu nombre/organización
