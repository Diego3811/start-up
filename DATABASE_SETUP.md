# 🗄️ Guía: Conectar PostgreSQL al Backend

## Paso 1: Levanta PostgreSQL con Docker

Si aún no tienes PostgreSQL corriendo, usa Docker:

```bash
# Desde la raíz del proyecto
docker-compose up -d
```

Esto levantará:
- **PostgreSQL** en `localhost:5432`
- **Credenciales**: user=`postgres`, password=`postgres`, database=`dashboard_db`

Verifica que está corriendo:
```bash
docker ps
```

---

## Paso 2: Inicializa la Base de Datos

Crea todas las tablas ejecutando el script de inicialización:

```bash
cd backend
npm run init-db
```

Deberías ver esto en la consola:
```
🚀 Inicializando base de datos...

✅ Tabla "empresas" creada
✅ Tabla "usuarios" creada
✅ Tabla "clientes" creada
✅ Tabla "productos" creada
✅ Tabla "ventas" creada
✅ Tabla "detalles_venta" creada
✅ Tabla "movimientos_inventario" creada

✅ Base de datos inicializada correctamente!
```

---

## Paso 3: Verifica la Conexión

El backend ahora testea la conexión automáticamente al iniciar:

```bash
cd backend
npm run dev
```

Deberías ver:
```
✅ Conexión a PostgreSQL exitosa: { now: '2026-02-12T12:34:56.789Z' }
✅ Servidor ejecutándose en puerto 3001
```

---

## Paso 4: Prueba el Registro y Login

Desde la aplicación frontend, intenta:

1. **Ir a** `http://localhost:4322/register`
2. **Completa el formulario** con datos como:
   - **Empresa**: "Mi Tienda"
   - **Nombre**: "Juan Pérez"
   - **Email**: "juan@example.com"
   - **Contraseña**: "password123"
3. **Envía el formulario**

Si funciona:
- ✅ Los datos se guardarán en PostgreSQL
- ✅ Recibirás un JWT token
- ✅ Serás redirigido al dashboard

---

## Paso 5: Verifica que los Datos Están en la BD

Conectate a PostgreSQL y verifica:

```bash
# Acceso a la BD desde línea de comandos
psql -h localhost -U postgres -d dashboard_db

# O si usas DBeaver / pgAdmin, conectate con:
# Host: localhost
# Port: 5432
# Username: postgres
# Password: postgres
# Database: dashboard_db
```

Query para ver los usuarios registrados:
```sql
SELECT id, nombre, email, rol FROM usuarios;
```

---

## 📝 Estado de Actualización

Ya actualizado a PostgreSQL:
- ✅ `backend/src/db.js` - Conexión con Pool
- ✅ `backend/src/init-db.js` - Script de inicialización
- ✅ `backend/src/routes/auth.js` - Login/Register con BD
- ✅ `backend/src/index.js` - Test de conexión

Por actualizar (usaremos en-memoria por ahora, migramos después):
- ⏳ `backend/src/routes/ventas.js`
- ⏳ `backend/src/routes/inventario.js`
- ⏳ `backend/src/routes/clientes.js`
- ⏳ `backend/src/routes/usuarios.js`
- ⏳ `backend/src/routes/reportes.js`

---

## Variables de Entorno

Tu `.env` ya está configurado:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=dashboard_db
DB_USER=postgres
DB_PASSWORD=postgres
```

Si cambias credenciales de PostgreSQL, actualiza el `.env`.

---

## 🐛 Troubleshooting

### "connect ECONNREFUSED" - PostgreSQL no está corriendo
```bash
docker-compose up -d
```

### "password authentication failed"
- Verifica credenciales en `.env`
- Asegúrate de que PostgreSQL esté iniciado

### "relation does not exist"
- Ejecuta de nuevo: `npm run init-db`

### "Database already exists or error adding schema"
- Es normal si ya creaste las tablas
- El script usa `CREATE TABLE IF NOT EXISTS`

---

## Siguientes Pasos

1. ✅ Actualizar todos los routes (ventas, inventario, etc.) para usar PostgreSQL
2. ✅ Agregar validaciones más robustas
3. ✅ Implementar búsqueda y filtrado en BD
4. ✅ Agregar índices para performance
5. ✅ Backups automáticos

¿Lista para continuar? 🚀
