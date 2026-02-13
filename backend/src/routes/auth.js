import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { query } from '../db.js';

const router = express.Router();

/**
 * POST /register
 * Registrar nueva empresa y usuario admin
 */
router.post('/register', async (req, res) => {
  try {
    const { empresa_nombre, email, password, nombre_usuario } = req.body;

    if (!empresa_nombre || !email || !password || !nombre_usuario) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }

    // Validar email único
    const userExists = await query('SELECT id FROM usuarios WHERE email = $1', [email]);
    if (userExists.rows.length > 0) {
      return res.status(400).json({ error: 'Email ya registrado' });
    }

    const empresaId = uuidv4();
    const usuarioId = uuidv4();
    
    const passwordHash = await bcrypt.hash(password, 10);

    // Insertar empresa
    await query(
      'INSERT INTO empresas (id, nombre) VALUES ($1, $2)',
      [empresaId, empresa_nombre]
    );

    // Insertar usuario
    await query(
      'INSERT INTO usuarios (id, empresa_id, nombre, email, password_hash, rol) VALUES ($1, $2, $3, $4, $5, $6)',
      [usuarioId, empresaId, nombre_usuario, email, passwordHash, 'admin']
    );

    const token = jwt.sign(
      { usuario_id: usuarioId, tenant_id: empresaId, email, rol: 'admin' },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.status(201).json({
      mensaje: 'Empresa y usuario registrados exitosamente',
      token,
      usuario: {
        id: usuarioId,
        nombre: nombre_usuario,
        email,
        rol: 'admin'
      },
      empresa: {
        id: empresaId,
        nombre: empresa_nombre
      }
    });
  } catch (error) {
    console.error('Error en registro:', error);
    const message = error instanceof Error ? error.message : 'Error al registrarse';
    res.status(500).json({ error: message });
  }
});

/**
 * POST /login
 * Autenticar usuario
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email y password requeridos' });
    }

    const result = await query('SELECT * FROM usuarios WHERE email = $1', [email]);
    const usuario = result.rows[0];

    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const passwordValido = await bcrypt.compare(password, usuario.password_hash);

    if (!passwordValido) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { 
        usuario_id: usuario.id, 
        tenant_id: usuario.empresa_id, 
        email: usuario.email, 
        rol: usuario.rol 
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE }
    );

    res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    console.error('Error en login:', error);
    const message = error instanceof Error ? error.message : 'Error al iniciar sesión';
    res.status(500).json({ error: message });
  }
});

/**
 * GET /me
 * Obtener datos del usuario autenticado
 */
router.get('/me', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];

    if (!token) {
      return res.status(401).json({ error: 'Token no proporcionado' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const result = await query('SELECT * FROM usuarios WHERE id = $1', [decoded.usuario_id]);
    const usuario = result.rows[0];

    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
        tenant_id: usuario.empresa_id
      }
    });
  } catch (error) {
    console.error('Error en /me:', error);
    const message = error instanceof Error ? error.message : 'Token inválido';
    res.status(401).json({ error: message });
  }
});

export default router;
