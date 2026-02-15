const express = require("express");
const router = express.Router();
const {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} = require("../controllers/productoController");

// GET - Obtener todos los productos
router.get("/", obtenerProductos);

// GET - Obtener un producto por ID
router.get("/:id", obtenerProductoPorId);

// POST - Crear un nuevo producto
router.post("/", crearProducto);

// PUT - Actualizar un producto
router.put("/:id", actualizarProducto);

// DELETE - Eliminar un producto
router.delete("/:id", eliminarProducto);

module.exports = router;
