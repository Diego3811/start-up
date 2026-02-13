# 🎯 Dashboard SaaS Multi-Tenant

Aplicación de gestión modular y adaptable para diferentes tipos de negocios.

## 🏗️ Estructura del Proyecto

```
start-up/
├── 🎨 Frontend - Astro (Puerto 3000)
│   ├── src/
│   │   ├── pages/          # Páginas Astro
│   │   ├── components/     # Componentes reutilizables
│   │   └── services/       # Cliente API
│   ├── package.json
│   └── astro.config.mjs
│
├── 🔌 Backend - Express.js (Puerto 3001)
│   ├── src/
│   │   ├── routes/         # Rutas de API
│   │   ├── middleware/     # Middleware (auth, tenant)
│   │   └── index.js        # Servidor principal
│   ├── package.json
│   ├── .env
│   └── Dockerfile
│
├── 🐳 docker-compose.yml   # PostgreSQL + Redis
└── 📚 Documentación
```

---

## 🚀 Inicio Rápido

### ▶️ Opción 1: Desarrollo Local (Recomendado)

#### 1. Backend

```bash
cd backend
npm install
npm run dev
```

El servidor estará en: `http://localhost:3001`

#### 2. Frontend (en otra terminal)

```bash
npm install
npm run dev
```

La aplicación estará en: `http://localhost:3000`

---

### ▶️ Opción 2: Con Docker

```bash
# Desde la raíz del proyecto
docker-compose up

# Backend: http://localhost:3001
# Frontend: verás las instrucciones en la terminal
```

---

## 🔐 Primeros Pasos

### 1. Registrar una empresa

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

Respuesta:
```json
{
  "token": "eyJhbGciOi...",
  "usuario": {"id": "...", "nombre": "Juan Pérez", ...},
  "empresa": {"id": "...", "nombre": "Mi Tienda"}
}
```

### 2. Usar el token en futuras solicitudes

```bash
curl -X GET http://localhost:3001/api/ventas \
  -H "Authorization: Bearer eyJhbGciOi..."
```

---

## 📚 Módulos Disponibles

| Módulo | Descripción | Endpoints |
|--------|-------------|-----------|
| 🔐 **Auth** | Autenticación y registro | `/api/auth/*` |
| 📊 **Ventas** | Gestión de ventas | `/api/ventas/*` |
| 📦 **Inventario** | Control de productos | `/api/inventario/*` |
| 👥 **Clientes** | Gestión de clientes | `/api/clientes/*` |
| 👤 **Usuarios** | Gestión de usuarios | `/api/usuarios/*` |
| 📈 **Reportes** | Analytics y reportes | `/api/reportes/*` |

Ver detalles en: [backend/README.md](backend/README.md)

---

## 📝 Variables de Entorno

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
JWT_SECRET=your_secret_key_here
CORS_ORIGIN=http://localhost:3000
```

---

## 🔄 Flujo de Desarrollo

```mermaid
graph LR
    A[Usuario] -->|Navega| B[Página Astro]
    B -->|Llamadas API| C[Cliente API]
    C -->|HTTP| D[Express Backend]
    D -->|Valida JWT| E[Middleware Tenant]
    E -->|Procesa| F{Módulo}
    F -->|Lee/Escribe| G[Base de Datos]
    G -->|Respuesta| D
    D -->|JSON| C
    C -->|Actualiza| B
    B -->|Renderiza| A
```

---

## 🛠️ Tecnologías

### Frontend
- **Astro** 5.17+ - Framework estático/SSR
- **JavaScript** - Cliente HTTP

### Backend
- **Node.js** 18+ - Runtime
- **Express** 4.18+ - Framework web
- **JWT** - Autenticación
- **bcryptjs** - Hash de contraseñas

### Infraestructura
- **PostgreSQL** 15 - Base de datos (próximo paso)
- **Redis** 7 - Cache (próximo paso)
- **Docker** - Containerización

---

## 📋 Checklist de Próximos Pasos

- [ ] Integrar PostgreSQL (reemplazar almacenamiento en memoria)
- [ ] Crear esquema de base de datos
- [ ] Agregar autenticación de dos factores (2FA)
- [ ] Implementar caching con Redis
- [ ] Crear páginas UI en Astro
- [ ] Agregar sistema de permisos granulares
- [ ] Tests automatizados (Jest)
- [ ] Documentación API (Swagger)
- [ ] Deploy a producción

---

## 🤝 Contribuir

Este proyecto es escalable y modulable. Para agregar nuevos módulos:

1. Crear ruta en `backend/src/routes/`
2. Agregar endpoints REST
3. Implementar en frontend con `src/services/api.js`
4. Crear componentes UI en Astro

---

## 📞 Soporte

- 📚 Documentación Backend: [backend/README.md](backend/README.md)
- 🐛 Issues: Reporta en GitHub
- 💬 Discussions: Comparte ideas

---

## 📄 Licencia

MIT

---

**¿Listo para empezar? Ejecuta `npm run dev` en ambas carpetas.** 🚀
