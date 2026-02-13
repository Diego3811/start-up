# 🚀 Dashboard Backend - SaaS Multi-Tenant

Backend API construido con **Express.js** para un dashboard de gestión adaptable a diferentes negocios.

## 📋 Características

✅ **Autenticación JWT** - Registro e inicio de sesión seguro  
✅ **Multi-tenant** - Aislamiento de datos por empresa  
✅ **Módulos modulares** - Ventas, Inventario, Reportes, Usuarios, Clientes  
✅ **CORS habilitado** - Comunicación frontend-backend  
✅ **Manejo de errores centralizado** - Respuestas consistentes  

---

## 🛠️ Instalación

### 1️⃣ Instalar dependencias

```bash
cd backend
npm install
```

### 2️⃣ Configurar variables de entorno

Editar `.env`:

```env
PORT=3001
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dashboard_db
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your_jwt_secret_key_change_this_in_production
CORS_ORIGIN=http://localhost:3000
```

### 3️⃣ Ejecutar el servidor

**Desarrollo (con nodemon):**
```bash
npm run dev
```

**Producción:**
```bash
npm start
```

El servidor estará disponible en: `http://localhost:3001`

---

## 📁 Estructura

```
backend/
├── src/
│   ├── index.js                 # Servidor principal
│   ├── middleware/
│   │   ├── tenant.js           # Validación multi-tenant
│   │   └── errorHandler.js     # Manejo centralizado de errores
│   └── routes/
│       ├── auth.js             # Autenticación (login/registro)
│       ├── ventas.js           # CRUD de ventas
│       ├── inventario.js       # CRUD de productos
│       ├── reportes.js         # Reportes y analytics
│       ├── usuarios.js         # Gestión de usuarios
│       └── clientes.js         # Gestión de clientes
├── .env                        # Variables de entorno
└── package.json
```

---

## 🔌 API Endpoints

### 🔐 Autenticación

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `POST` | `/api/auth/register` | Registrar empresa y usuario |
| `POST` | `/api/auth/login` | Iniciar sesión |
| `GET` | `/api/auth/me` | Obtener datos del usuario |

**Ejemplo - Registro:**
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "empresa_nombre": "Mi Tienda",
    "nombre_usuario": "Juan Pérez",
    "email": "juan@example.com",
    "password": "securepass123"
  }'
```

**Respuesta:**
```json
{
  "mensaje": "Empresa y usuario registrados exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "usuario": {
    "id": "uuid",
    "nombre": "Juan Pérez",
    "email": "juan@example.com",
    "rol": "admin"
  },
  "empresa": {
    "id": "uuid",
    "nombre": "Mi Tienda"
  }
}
```

### 📊 Ventas (Requiere token)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/ventas` | Listar todas las ventas |
| `POST` | `/api/ventas` | Crear nueva venta |
| `GET` | `/api/ventas/:id` | Obtener venta específica |
| `PUT` | `/api/ventas/:id` | Actualizar venta |
| `DELETE` | `/api/ventas/:id` | Eliminar venta |

**Ejemplo - Crear venta:**
```bash
curl -X POST http://localhost:3001/api/ventas \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "cliente": "Juan Cliente",
    "items": [
      {"producto": "Laptop", "cantidad": 1, "precio": 1000}
    ],
    "total": 1000,
    "fecha": "2026-02-12"
  }'
```

### 📦 Inventario (Requiere token)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/inventario` | Listar productos |
| `POST` | `/api/inventario` | Crear producto |
| `GET` | `/api/inventario/:id` | Obtener producto |
| `PUT` | `/api/inventario/:id` | Actualizar producto |
| `DELETE` | `/api/inventario/:id` | Eliminar producto |

### 👥 Usuarios (Requiere token + rol admin)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/usuarios` | Listar usuarios |
| `POST` | `/api/usuarios` | Crear usuario |
| `PUT` | `/api/usuarios/:id` | Actualizar usuario |
| `DELETE` | `/api/usuarios/:id` | Desactivar usuario |

### 👤 Clientes (Requiere token)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/clientes` | Listar clientes |
| `POST` | `/api/clientes` | Crear cliente |
| `GET` | `/api/clientes/:id` | Obtener cliente |
| `PUT` | `/api/clientes/:id` | Actualizar cliente |
| `DELETE` | `/api/clientes/:id` | Desactivar cliente |

### 📈 Reportes (Requiere token)

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/reportes/resumen` | Resumen de ventas del mes |
| `GET` | `/api/reportes/ventas/mes/:mes` | Ventas por mes |
| `GET` | `/api/reportes/inventario/bajo-stock` | Productos con stock bajo |
| `GET` | `/api/reportes/clientes/top` | Top clientes |

---

## 🔑 Autenticación

Todos los endpoints (excepto autenticación) requieren un token JWT en el header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

El token contiene:
- `usuario_id` - ID del usuario
- `tenant_id` - ID de la empresa (aislamiento multi-tenant)
- `email` - Email del usuario
- `rol` - Rol del usuario (admin, usuario, etc)

---

## 🗄️ Base de Datos (Próximos pasos)

Actualmente el backend usa **almacenamiento en memoria** para demostración.
Para producción, integrar **PostgreSQL**:

```bash
# Instalar driver
npm install pg

# Crear base de datos
createdb dashboard_db
```

**Archivos a crear:**
- `src/database/connection.js` - Conexión a PostgreSQL
- `src/database/schema.sql` - Schema de tablas

---

## 🚀 Próximas Mejoras

- [ ] Integrar PostgreSQL real
- [ ] Caching con Redis
- [ ] Webhooks para eventos
- [ ] Sistema de permisos granulares
- [ ] Histórico de cambios (auditoría)
- [ ] Limite de rate limiting
- [ ] Tests automatizados

---

## 📝 Notas

🔴 **Importante:** El almacenamiento actual es en memoria, los datos se pierden al reiniciar.
Para persistencia, conecta una base de datos real.

---

## 💡 Soporte

Para consultas, revisa la documentación en la carpeta `/docs`
