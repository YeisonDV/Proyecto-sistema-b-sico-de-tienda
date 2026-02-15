const express = require("express");
const router = express.Router();
const {
  obtenerInventario,
  obtenerInventarioPorProducto,
  actualizarCantidad,
  obtenerBajoInventario,
  obtenerResumenInventario
} = require("../controllers/inventarioController");

// GET - Obtener inventario completo
router.get("/", obtenerInventario);

// GET - Obtener resumen del inventario
router.get("/resumen", obtenerResumenInventario);

// GET - Obtener productos con bajo inventario
router.get("/bajo/cantidad", obtenerBajoInventario);

// GET - Obtener inventario de un producto específico
router.get("/:id", obtenerInventarioPorProducto);

// PUT - Actualizar cantidad
router.put("/:id", actualizarCantidad);

module.exports = router;
