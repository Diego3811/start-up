import { pool } from './db.js';

const initDB = async () => {
	try {
		console.log('🚀 Inicializando base de datos...\n');

		// 1. Tabla de empresas
		await pool.query(`
			CREATE TABLE IF NOT EXISTS empresas (
				id UUID PRIMARY KEY,
				nombre VARCHAR(255) NOT NULL,
				creada_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
				actualizada_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			)
		`);
		console.log('✅ Tabla "empresas" creada');

		// 2. Tabla de usuarios
		await pool.query(`
			CREATE TABLE IF NOT EXISTS usuarios (
				id UUID PRIMARY KEY,
				empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
				nombre VARCHAR(255) NOT NULL,
				email VARCHAR(255) NOT NULL UNIQUE,
				password_hash VARCHAR(255) NOT NULL,
				rol VARCHAR(50) DEFAULT 'user',
				activo BOOLEAN DEFAULT true,
				creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
				actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			)
		`);
		console.log('✅ Tabla "usuarios" creada');

		// 3. Tabla de clientes
		await pool.query(`
			CREATE TABLE IF NOT EXISTS clientes (
				id UUID PRIMARY KEY,
				empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
				nombre VARCHAR(255) NOT NULL,
				email VARCHAR(255),
				telefono VARCHAR(20),
				direccion TEXT,
				ciudad VARCHAR(100),
				pais VARCHAR(100),
				tipo VARCHAR(50),
				creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
				actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			)
		`);
		console.log('✅ Tabla "clientes" creada');

		// 4. Tabla de productos
		await pool.query(`
			CREATE TABLE IF NOT EXISTS productos (
				id UUID PRIMARY KEY,
				empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
				nombre VARCHAR(255) NOT NULL,
				descripcion TEXT,
				precio DECIMAL(10, 2) NOT NULL,
				costo DECIMAL(10, 2),
				cantidad INTEGER DEFAULT 0,
				sku VARCHAR(100),
				categoria VARCHAR(100),
				activo BOOLEAN DEFAULT true,
				creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
				actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			)
		`);
		console.log('✅ Tabla "productos" creada');

		// 5. Tabla de ventas
		await pool.query(`
			CREATE TABLE IF NOT EXISTS ventas (
				id UUID PRIMARY KEY,
				empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
				cliente_id UUID REFERENCES clientes(id) ON DELETE SET NULL,
				usuario_id UUID NOT NULL REFERENCES usuarios(id),
				total DECIMAL(10, 2) NOT NULL,
				estado VARCHAR(50) DEFAULT 'pendiente',
				notas TEXT,
				creada_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
				actualizada_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			)
		`);
		console.log('✅ Tabla "ventas" creada');

		// 6. Tabla de detalles de ventas
		await pool.query(`
			CREATE TABLE IF NOT EXISTS detalles_venta (
				id UUID PRIMARY KEY,
				venta_id UUID NOT NULL REFERENCES ventas(id) ON DELETE CASCADE,
				producto_id UUID NOT NULL REFERENCES productos(id),
				cantidad INTEGER NOT NULL,
				precio_unitario DECIMAL(10, 2) NOT NULL,
				subtotal DECIMAL(10, 2) NOT NULL
			)
		`);
		console.log('✅ Tabla "detalles_venta" creada');

		// 7. Tabla de movimientos de inventario
		await pool.query(`
			CREATE TABLE IF NOT EXISTS movimientos_inventario (
				id UUID PRIMARY KEY,
				empresa_id UUID NOT NULL REFERENCES empresas(id) ON DELETE CASCADE,
				producto_id UUID NOT NULL REFERENCES productos(id) ON DELETE CASCADE,
				tipo VARCHAR(50) NOT NULL,
				cantidad INTEGER NOT NULL,
				razon VARCHAR(255),
				creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
			)
		`);
		console.log('✅ Tabla "movimientos_inventario" creada');

		console.log('\n✅ Base de datos inicializada correctamente!\n');
		process.exit(0);
	} catch (error) {
		console.error('❌ Error al inicializar la base de datos:', error.message);
		console.error(error);
		process.exit(1);
	}
};

// Ejecutar inicialización
initDB();
