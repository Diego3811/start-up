# 🚀 Guía Rápida - Cómo Correr la Aplicación

## ✅ Requisitos
- Node.js instalado (v20+)
- npm o yarn

---

## 🎯 Pasos para Ejecutar

### **1. Abre dos terminales** (una para Backend, otra para Frontend)

---

### **Terminal 1: Frontend (Astro)**

```bash
# Ve a la raíz del proyecto
cd c:\Users\diego\desktop\start-up

# Instala dependencias (solo primera vez)
npm install

# Inicia el servidor frontend
npm run dev
```

**Resultado esperado:**
```
🚀 Astro v5.17.1 ready in 2s

➜ Local    http://localhost:4321/
```

---

### **Terminal 2: Backend (Express)**

```bash
# Ve a la carpeta backend
cd c:\Users\diego\desktop\start-up\backend

# Instala dependencias (solo primera vez)
npm install

# Inicia el servidor backend
npm run dev
```

**Resultado esperado:**
```
⚠️  Usando almacenamiento en-memoria (sin conexión a PostgreSQL)
✅ Servidor ejecutándose en puerto 3001
```

---

## 🌐 Accede a la Aplicación

Abre tu navegador en:
```
http://localhost:4321
```

---

## 📝 Funcionalidades Disponibles

✅ **Registro** - Crear nueva empresa y usuario  
✅ **Login** - Autenticarse con email/contraseña  
✅ **Dashboard** - Ver estadísticas (cuando estés logueado)  
✅ **Módulos** - Ventas, Inventario, Clientes, Usuarios, Reportes  

---

## 🔧 Solución de Problemas

### Puerto ya en uso
```bash
# Termina todos los procesos node
taskkill /F /IM node.exe
```

### Ver qué se está ejecutando
```bash
netstat -ano | findstr ":4321"
netstat -ano | findstr ":3001"
```

---

## 💾 Con PostgreSQL (Opcional)

Si tienes Docker instalado y quieres persistencia de datos:

```bash
# Levanta PostgreSQL
docker compose up -d

# Inicializa las tablas
cd backend
npm run init-db
```

Luego reinicia ambos servidores con `npm run dev`.

---

## 📂 Estructura del Proyecto

```
start-up/
├── src/                    # Frontend Astro
│   ├── pages/             # Página de registro, login, dashboard
│   ├── components/        # Componentes reutilizables
│   ├── layouts/           # Layout base
│   └── services/          # Cliente HTTP (api.js)
│
├── backend/               # Backend Express
│   ├── src/
│   │   ├── index.js       # Servidor principal
│   │   ├── db.js          # Conexión a BD
│   │   ├── routes/        # Endpoints de API
│   │   └── middleware/    # CORS, Auth, Errores
│   └── package.json
│
├── docker-compose.yml     # PostgreSQL + Redis (opcional)
└── package.json
```

---

## 🎓 Credenciales para Prueba

Cuando te registres, usa:
- **Empresa**: Mi Tienda
- **Nombre**: Juan Pérez
- **Email**: juan@example.com
- **Contraseña**: password123

Luego puedes loguearte con ese email/contraseña.

---

## ✨ Eso es todo!

¿Preguntas? Verifica la consola del navegador (F12) para ver errores.

¡Disfruta! 🎉
