import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcryptjs';

const router = express.Router();

// Simulación de datos
const usuarios = [];

/**
 * GET /
 * Obtener todos los usuarios del tenant
 */
router.get('/', (req, res) => {
  const tenant_usuarios = usuarios.filter(u => u.tenant_id === req.tenant_id);
  
  res.json({
    total: tenant_usuarios.length,
    usuarios: tenant_usuarios.map(u => ({
      id: u.id,
      nombre: u.nombre,
      email: u.email,
      rol: u.rol,
      activo: u.activo,
      creado_en: u.creado_en
    }))
  });
});

/**
 * POST /
 * Crear nuevo usuario (admin only)
 */
router.post('/', async (req, res) => {
  try {
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ error: 'Solo administradores pueden crear usuarios' });
    }

    const { nombre, email, password, rol } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const usuario = {
      id: uuidv4(),
      tenant_id: req.tenant_id,
      nombre,
      email,
      password: passwordHash,
      rol: rol || 'usuario',
      activo: true,
      creado_en: new Date()
    };

    usuarios.push(usuario);

    res.status(201).json({
      mensaje: 'Usuario creado exitosamente',
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * PUT /:id
 * Actualizar usuario
 */
router.put('/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === req.params.id && u.tenant_id === req.tenant_id);

  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  // Solo admin puede actualizar otros usuarios
  if (req.user.usuario_id !== usuario.id && req.user.rol !== 'admin') {
    return res.status(403).json({ error: 'No tienes permiso para actualizar este usuario' });
  }

  Object.assign(usuario, req.body, {
    tenant_id: req.tenant_id,
    password: usuario.password, // no actualizar password desde aquí
    actualizado_en: new Date()
  });

  res.json({
    mensaje: 'Usuario actualizado exitosamente',
    usuario: {
      id: usuario.id,
      nombre: usuario.nombre,
      email: usuario.email,
      rol: usuario.rol
    }
  });
});

/**
 * DELETE /:id
 * Desactivar usuario
 */
router.delete('/:id', (req, res) => {
  const usuario = usuarios.find(u => u.id === req.params.id && u.tenant_id === req.tenant_id);

  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  if (req.user.rol !== 'admin') {
    return res.status(403).json({ error: 'Solo administradores pueden eliminar usuarios' });
  }

  usuario.activo = false;

  res.json({ mensaje: 'Usuario desactivado exitosamente' });
});

export default router;
