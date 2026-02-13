import express from 'express';

const router = express.Router();

/**
 * GET /resumen
 * Obtener resumen de ventas del mes
 */
router.get('/resumen', (req, res) => {
  const tenant_id = req.tenant_id;

  // TODO: Conectar con base de datos real
  res.json({
    periodo: 'Febrero 2026',
    resumen: {
      total_ventas: 0,
      total_ingresos: 0,
      promedio_venta: 0,
      numero_clientes: 0
    },
    tendencia: 'neutral'
  });
});

/**
 * GET /ventas/mes/:mes
 * Reporte de ventas por mes
 */
router.get('/ventas/mes/:mes', (req, res) => {
  const { mes } = req.params;
  const tenant_id = req.tenant_id;

  res.json({
    mes,
    total_ventas: 0,
    ingresos: 0,
    detalle: []
  });
});

/**
 * GET /inventario/bajo-stock
 * Productos con stock bajo
 */
router.get('/inventario/bajo-stock', (req, res) => {
  const tenant_id = req.tenant_id;

  res.json({
    threshold: 10,
    productos: []
  });
});

/**
 * GET /clientes/top
 * Top clientes por compras
 */
router.get('/clientes/top', (req, res) => {
  const tenant_id = req.tenant_id;

  res.json({
    clientes: [],
    periodo: 'Últimos 30 días'
  });
});

export default router;
