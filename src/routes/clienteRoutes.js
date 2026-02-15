const express = require("express");
const router = express.Router();
const {
  obtenerClientes,
  obtenerClientePorId,
  crearCliente,
  actualizarCliente,
  eliminarCliente
} = require("../controllers/clienteController");

// GET - Obtener todos los clientes
router.get("/", obtenerClientes);

// GET - Obtener un cliente por ID
router.get("/:id", obtenerClientePorId);

// POST - Crear un nuevo cliente
router.post("/", crearCliente);

// PUT - Actualizar un cliente
router.put("/:id", actualizarCliente);

// DELETE - Eliminar un cliente
router.delete("/:id", eliminarCliente);

module.exports = router;
