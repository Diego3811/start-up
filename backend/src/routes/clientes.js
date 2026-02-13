import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Simulación de datos
const clientes = [];

/**
 * GET /
 * Obtener todos los clientes del tenant
 */
router.get('/', (req, res) => {
  const tenant_clientes = clientes.filter(c => c.tenant_id === req.tenant_id);
  
  res.json({
    total: tenant_clientes.length,
    clientes: tenant_clientes
  });
});

/**
 * POST /
 * Crear nuevo cliente
 */
router.post('/', (req, res) => {
  try {
    const { nombre, email, telefono, empresa, direccion } = req.body;

    if (!nombre) {
      return res.status(400).json({ error: 'Nombre requerido' });
    }

    const cliente = {
      id: uuidv4(),
      tenant_id: req.tenant_id,
      nombre,
      email,
      telefono,
      empresa,
      direccion,
      activo: true,
      total_compras: 0,
      creado_en: new Date()
    };

    clientes.push(cliente);

    res.status(201).json({
      mensaje: 'Cliente creado exitosamente',
      cliente
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /:id
 * Obtener cliente específico
 */
router.get('/:id', (req, res) => {
  const cliente = clientes.find(c => c.id === req.params.id && c.tenant_id === req.tenant_id);

  if (!cliente) {
    return res.status(404).json({ error: 'Cliente no encontrado' });
  }

  res.json(cliente);
});

/**
 * PUT /:id
 * Actualizar cliente
 */
router.put('/:id', (req, res) => {
  const cliente = clientes.find(c => c.id === req.params.id && c.tenant_id === req.tenant_id);

  if (!cliente) {
    return res.status(404).json({ error: 'Cliente no encontrado' });
  }

  Object.assign(cliente, req.body, {
    tenant_id: req.tenant_id,
    actualizado_en: new Date()
  });

  res.json({
    mensaje: 'Cliente actualizado exitosamente',
    cliente
  });
});

/**
 * DELETE /:id
 * Desactivar cliente
 */
router.delete('/:id', (req, res) => {
  const cliente = clientes.find(c => c.id === req.params.id && c.tenant_id === req.tenant_id);

  if (!cliente) {
    return res.status(404).json({ error: 'Cliente no encontrado' });
  }

  cliente.activo = false;

  res.json({ mensaje: 'Cliente desactivado exitosamente' });
});

export default router;
