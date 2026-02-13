import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// Simulación de datos
const productos = [];

/**
 * GET /
 * Obtener todos los productos del tenant
 */
router.get('/', (req, res) => {
  const tenant_productos = productos.filter(p => p.tenant_id === req.tenant_id);
  
  res.json({
    total: tenant_productos.length,
    productos: tenant_productos
  });
});

/**
 * POST /
 * Crear nuevo producto
 */
router.post('/', (req, res) => {
  try {
    const { nombre, codigo, descripcion, precio, cantidad, categoria } = req.body;

    if (!nombre || !precio || cantidad === undefined) {
      return res.status(400).json({ error: 'Campos requeridos faltantes' });
    }

    const producto = {
      id: uuidv4(),
      tenant_id: req.tenant_id,
      nombre,
      codigo: codigo || uuidv4().substring(0, 8),
      descripcion,
      precio,
      cantidad,
      categoria,
      activo: true,
      creado_en: new Date()
    };

    productos.push(producto);

    res.status(201).json({
      mensaje: 'Producto creado exitosamente',
      producto
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /:id
 * Obtener producto específico
 */
router.get('/:id', (req, res) => {
  const producto = productos.find(p => p.id === req.params.id && p.tenant_id === req.tenant_id);

  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  res.json(producto);
});

/**
 * PUT /:id
 * Actualizar producto
 */
router.put('/:id', (req, res) => {
  const producto = productos.find(p => p.id === req.params.id && p.tenant_id === req.tenant_id);

  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  Object.assign(producto, req.body, {
    tenant_id: req.tenant_id,
    actualizado_en: new Date()
  });

  res.json({
    mensaje: 'Producto actualizado exitosamente',
    producto
  });
});

/**
 * DELETE /:id
 * Eliminar producto
 */
router.delete('/:id', (req, res) => {
  const index = productos.findIndex(p => p.id === req.params.id && p.tenant_id === req.tenant_id);

  if (index === -1) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  productos.splice(index, 1);

  res.json({ mensaje: 'Producto eliminado exitosamente' });
});

export default router;
