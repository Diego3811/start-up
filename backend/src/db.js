import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';

dotenv.config();

let dbConnected = false;

// Configurar el pool de conexiones
export const pool = new Pool({
	host: process.env.DB_HOST || 'localhost',
	port: process.env.DB_PORT || 5432,
	database: process.env.DB_NAME || 'dashboard_db',
	user: process.env.DB_USER || 'postgres',
	password: process.env.DB_PASSWORD || 'postgres',
});

// Evento de error del pool (no terminar proceso)
pool.on('error', (err) => {
	console.error('⚠️  Error en el pool de conexiones:', err.message);
});

// Almacenamiento en-memoria como fallback
export const inMemoryDB = {
	usuarios: [],
	empresas: [],
	clientes: [],
	productos: [],
	ventas: [],
	detalles_venta: [],
	movimientos_inventario: []
};

// Función para testear la conexión
export const testConnection = async () => {
	try {
		const result = await pool.query('SELECT NOW()');
		console.log('✅ Conexión a PostgreSQL exitosa');
		dbConnected = true;
		return true;
	} catch (error) {
		console.error('⚠️  PostgreSQL no disponible. Usando almacenamiento en-memoria.');
		dbConnected = false;
		return false;
	}
};

// Función query wrapper que usa BD o fallback en-memoria
export const query = async (text, params) => {
	if (!dbConnected) {
		// Fallback a en-memoria para demostración
		console.log('📝 Query (en-memoria):', text.substring(0, 50) + '...');
		
		// Simular respuesta para operaciones comunes
		if (text.includes('SELECT') && text.includes('FROM usuarios WHERE email')) {
			const email = params?.[0];
			const usuario = inMemoryDB.usuarios.find(u => u.email === email);
			return { rows: usuario ? [usuario] : [] };
		}
		
		if (text.includes('SELECT') && text.includes('FROM usuarios WHERE id')) {
			const id = params?.[0];
			const usuario = inMemoryDB.usuarios.find(u => u.id === id);
			return { rows: usuario ? [usuario] : [] };
		}
		
		if (text.includes('INSERT INTO usuarios')) {
			const [id, empresa_id, nombre, email, password_hash, rol] = params || [];
			inMemoryDB.usuarios.push({ id, empresa_id, nombre, email, password_hash, rol, creado_en: new Date() });
			return { rowCount: 1 };
		}
		
		if (text.includes('INSERT INTO empresas')) {
			const [id, nombre] = params || [];
			inMemoryDB.empresas.push({ id, nombre, creada_en: new Date() });
			return { rowCount: 1 };
		}
		
		if (text.includes('INSERT INTO clientes')) {
			inMemoryDB.clientes.push({ id: params[0], empresa_id: params[1], ...params });
			return { rowCount: 1 };
		}
		
		if (text.includes('INSERT INTO productos')) {
			inMemoryDB.productos.push(params);
			return { rowCount: 1 };
		}
		
		if (text.includes('INSERT INTO ventas')) {
			inMemoryDB.ventas.push(params);
			return { rowCount: 1 };
		}
		
		if (text.includes('SELECT') && text.includes('FROM clientes')) {
			return { rows: inMemoryDB.clientes };
		}
		
		if (text.includes('SELECT') && text.includes('FROM productos')) {
			return { rows: inMemoryDB.productos };
		}
		
		if (text.includes('SELECT') && text.includes('FROM ventas')) {
			return { rows: inMemoryDB.ventas };
		}
		
		// Por defecto, retornar vacío
		return { rows: [], rowCount: 0 };
	}
	
	// Si está conectado a BD real, usar pool
	return pool.query(text, params);
};

export default pool;
