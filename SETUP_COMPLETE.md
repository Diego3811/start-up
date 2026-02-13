# ✅ SETUP COMPLETADO - Dashboard SaaS Multi-Tenant

¡Tu aplicación está lista para usar! Aquí encontrarás cómo empezar.

---

## 🚀 Servidores en Ejecución

### Backend (Express API)
- **Puerto:** 3001
- **URL:** http://localhost:3001
- **Status:** ✅ Ejecutándose

### Frontend (Astro)
- **Puerto:** 3000
- **URL:** http://localhost:3000
- **Status:** ✅ Ejecutándose

---

## 📍 Acceso Rápido

| Función | URL |
|---------|-----|
| 🏠 Inicio | http://localhost:3000 |
| 🔐 Login | http://localhost:3000/login |
| 📝 Registro | http://localhost:3000/register |
| 📊 Dashboard | http://localhost:3000/dashboard |
| 💰 Ventas | http://localhost:3000/ventas |
| 📦 Inventario | http://localhost:3000/inventario |
| 👥 Clientes | http://localhost:3000/clientes |
| 👤 Usuarios | http://localhost:3000/usuarios |
| 📈 Reportes | http://localhost:3000/reportes |

---

## 🧪 Prueba la Aplicación

### 1. Crear una Empresa (Registro)

```bash
# Ir a: http://localhost:3000/register

Formulario:
- Nombre empresa: "Mi Tienda"
- Tu nombre: "Juan Pérez"
- Email: "juan@example.com"
- Contraseña: "123456789"

Botón: "Registrarme"
```

### 2. Acceder al Dashboard

Después del registro serás redirigido al dashboard automáticamente.

### 3. Crear Datos de Prueba

**Nuevo Producto (Inventario):**
- Nombre: "Laptop"
- Categoría: "Electrónica"
- Precio: 1000
- Stock: 50

**Nueva Venta:**
- Cliente: "Cliente Ejemplo"
- Total: 100
- Fecha: Hoy

**Nuevo Cliente:**
- Nombre: "Acme Corp"
- Email: "contact@acme.com"
- Teléfono: "123456789"

---

## 📁 Estructura del Proyecto

```
start-up/
├── 🎨 Frontend (Astro)
│   ├── src/
│   │   ├── pages/
│   │   │   ├── index.astro           # Landing (redirige a login/dashboard)
│   │   │   ├── login.astro           # Página de login
│   │   │   ├── register.astro        # Registro de empresa
│   │   │   ├── dashboard.astro       # Dashboard principal
│   │   │   ├── ventas.astro          # CRUD Ventas
│   │   │   ├── inventario.astro      # CRUD Inventario
│   │   │   ├── clientes.astro        # CRUD Clientes
│   │   │   ├── usuarios.astro        # CRUD Usuarios
│   │   │   └── reportes.astro        # Analytics y reportes
│   │   ├── components/
│   │   │   ├── Sidebar.astro         # Menú lateral
│   │   │   └── Welcome.astro         # Comp bienvenida (sin usar)
│   │   ├── layouts/
│   │   │   └── Layout.astro          # Layout base
│   │   └── services/
│   │       └── api.js                # Cliente HTTP para API Backend
│   ├── .env.local                    # Config frontend
│   └── package.json
│
├── 🔌 Backend (Express.js)
│   ├── src/
│   │   ├── index.js                  # Servidor principal
│   │   ├── middleware/
│   │   │   ├── tenant.js             # Validación JWT y multi-tenant
│   │   │   └── errorHandler.js       # Manejo centralizadode errores
│   │   └── routes/
│   │       ├── auth.js               # POST /register, /login, GET /me
│   │       ├── ventas.js             # CRUD /ventas
│   │       ├── inventario.js         # CRUD /inventario
│   │       ├── clientes.js           # CRUD /clientes
│   │       ├── usuarios.js           # CRUD /usuarios
│   │       └── reportes.js           # GET /reportes/*
│   ├── .env                          # Config backend
│   ├── package.json
│   ├── Dockerfile
│   └── README.md
│
├── 🐳 docker-compose.yml             # PostgreSQL + Redis (sin usar)
├── 📚 QUICK_START.md                 # Guía rápida de inicio
└── README.md                         # Documentación principal
```

---

## 🔒 Autenticación

- **Sistema:** JWT (JSON Web Tokens)
- **Token expira en:** 7 días
- **Almacenamiento:** localStorage (frontend)
- **Header:** `Authorization: Bearer {token}`

### Usuarios de Prueba

Después de registrar tu empresa, puedes crear más usuarios en `/usuarios` (Admin only)

#### Roles disponibles:
- **admin** - Acceso total
- **usuario** - Acceso limitado

---

## 🏢 Multi-Tenancia

Cada empresa tiene su propio `tenant_id`:

```javascript
// Al login/registro, recibes:
{
  token: "eyJhbGciOi...",
  usuario: { id, nombre, email, rol },
  empresa: { id, nombre }  // <- tenant_id
}
```

Los datos se aíslan automáticamente por `tenant_id` en cada endpoint.

---

## 📊 API Endpoints

### Auth (Públicos)

```bash
POST   /api/auth/register      # Registrar empresa
POST   /api/auth/login         # Iniciar sesión
GET    /api/auth/me            # Datos usuario actual (token requerido)
```

### Recursos (Requieren token)

```bash
# Ventas
GET    /api/ventas
POST   /api/ventas
GET    /api/ventas/:id
PUT    /api/ventas/:id
DELETE /api/ventas/:id

# Inventario
GET    /api/inventario
POST   /api/inventario
GET    /api/inventario/:id
PUT    /api/inventario/:id
DELETE /api/inventario/:id

# Clientes
GET    /api/clientes
POST   /api/clientes
GET    /api/clientes/:id
PUT    /api/clientes/:id
DELETE /api/clientes/:id

# Usuarios (Admin only para crear)
GET    /api/usuarios
POST   /api/usuarios
PUT    /api/usuarios/:id
DELETE /api/usuarios/:id

# Reportes
GET    /api/reportes/resumen
GET    /api/reportes/ventas/mes/:mes
GET    /api/reportes/inventario/bajo-stock
GET    /api/reportes/clientes/top
```

---

## 🧰 Herramientas Disponibles

```bash
# Frontend
npm run dev          # Iniciar desarrollo
npm run build        # Build para producción
npm run preview      # Vista previa de build

# Backend
npm run dev          # Iniciar con nodemon
npm start            # Iniciar producción
```

---

## ⚙️ Variables de Entorno

### Frontend (`.env.local`)

```env
PUBLIC_API_URL=http://localhost:3001/api
```

### Backend (`backend/.env`)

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

---

## 🔄 Flujo de la Aplicación

```
┌─────────────────┐
│  Usuario sin auth│
└────────┬────────┘
         │
         ▼
   ┌──────────────┐
   │ /login o     │
   │ /register    │
   │ (Login Page) │
   └────────┬─────┘
            │ POST /api/auth/login ó /register
            ▼
   ┌────────────────────┐
   │ Backend valida     │
   │ Genera JWT Token   │
   │ Retorna token      │
   └────────┬───────────┘
            │
            ▼
   ┌──────────────────────┐
   │ Frontend guarda en   │
   │ localStorage         │
   │ Redirige a /dashboard│
   └────────┬─────────────┘
            │
            ▼
   ┌────────────────────────────┐
   │ Dashboard                  │
   │ - Header: usuario + salir  │
   │ - Sidebar: menu de módulos │
   │ - Stats: resumen datos     │
   │ - Módulos: Ventas, Inv, etc│
   └────────┬───────────────────┘
            │ Cada acción envía token en header
            ▼
   ┌──────────────────────────┐
   │ Endpoints API          │
   │ (todos validados con   │
   │ JWT + tenant_id)       │
   └──────────────────────────┘
```

---

## 🎯 Próximos Pasos RECOMENDADOS

1. **✅ DONE - Estructura Base** - Backend y scaffolding frontend
2. **✅ DONE - Autenticación** - Login y multi-tenant
3. ⏳ **Integrar PostgreSQL** - Reemplazar almacenamiento en memoria
4. ⏳ **Crear esquema BD** - Tablas para cada módulo
5. ⏳ **Validaciones** - Servidor y cliente
6. ⏳ **Permisos granulares** - Por roles y funciones
7. ⏳ **Tests** - Jest para backend, Vitest para frontend
8. ⏳ **Swagger/Docs** - Documentación API interactiva
9. ⏳ **Deploy** - Heroku/Vercel/AWS

---

## 🐛 Troubleshooting

### Puerto 3000 u 3001 en uso

```bash
# Cambiar puerto en .env o astro.config.mjs
netstat -ano | findstr :3000  # Windows
lsof -i :3000                  # Mac/Linux
```

### Token expirado

El token expira cada 7 días. Simplemente vuelve a hacer login.

### CORS error

Verifica que `CORS_ORIGIN` en `backend/.env` coincida con tu frontend URL.

### Base de datos error

Actualmente usa almacenamiento en memoria. Los datos se pierden al reiniciar. Próximo: PostgreSQL

---

## 📬 Soporte

📚 **Documentación**
- [backend/README.md](backend/README.md) - API completa
- [QUICK_START.md](QUICK_START.md) - Inicio rápido
- [README.md](README.md) - Descripción general

---

## ✨ ¡TODO LISTO!

Tu Dashboard SaaS está instalado y ejecutándose. 

**Accede ahora:** http://localhost:3000

¿Tienes alguna pregunta? Revisa la documentación o contáctame.

**Feliz desarrollo! 🚀**
