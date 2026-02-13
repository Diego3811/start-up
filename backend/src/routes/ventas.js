import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Simulación de datos
const ventas = [];

/**
 * GET /
 * Obtener todas las ventas del tenant
 */
router.get('/', (req, res) => {
  const tenant_ventas = ventas.filter(v => v.tenant_id === req.tenant_id);
  
  res.json({
    total: tenant_ventas.length,
    ventas: tenant_ventas
  });
});

/**
 * POST /
 * Crear nueva venta
 */
router.post('/', (req, res) => {
  try {
    const { cliente, items, total, fecha } = req.body;

    if (!cliente || !items || !total) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }

    const venta = {
      id: uuidv4(),
      tenant_id: req.tenant_id,
      cliente,
      items,
      total,
      fecha: fecha || new Date(),
      estado: 'completada',
      creada_en: new Date()
    };

    ventas.push(venta);

    res.status(201).json({
      mensaje: 'Venta creada exitosamente',
      venta
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /:id
 * Obtener una venta específica
 */
router.get('/:id', (req, res) => {
  const venta = ventas.find(v => v.id === req.params.id && v.tenant_id === req.tenant_id);

  if (!venta) {
    return res.status(404).json({ error: 'Venta no encontrada' });
  }

  res.json(venta);
});

/**
 * PUT /:id
 * Actualizar una venta
 */
router.put('/:id', (req, res) => {
  const venta = ventas.find(v => v.id === req.params.id && v.tenant_id === req.tenant_id);

  if (!venta) {
    return res.status(404).json({ error: 'Venta no encontrada' });
  }

  Object.assign(venta, req.body, { 
    tenant_id: req.tenant_id,
    actualizada_en: new Date()
  });

  res.json({
    mensaje: 'Venta actualizada exitosamente',
    venta
  });
});

/**
 * DELETE /:id
 * Eliminar una venta
 */
router.delete('/:id', (req, res) => {
  const index = ventas.findIndex(v => v.id === req.params.id && v.tenant_id === req.tenant_id);

  if (index === -1) {
    return res.status(404).json({ error: 'Venta no encontrada' });
  }

  ventas.splice(index, 1);

  res.json({ mensaje: 'Venta eliminada exitosamente' });
});

export default router;
