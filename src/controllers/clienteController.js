const { db, getNextClienteId } = require("../config/db");

// Obtener todos los clientes
const obtenerClientes = (req, res) => {
  res.json(db.clientes);
};

// Obtener un cliente por ID
const obtenerClientePorId = (req, res) => {
  const { id } = req.params;
  const cliente = db.clientes.find(c => c.id === parseInt(id));

  if (!cliente) {
    return res.status(404).json({ mensaje: "Cliente no encontrado" });
  }

  res.json(cliente);
};

// Crear un nuevo cliente
const crearCliente = (req, res) => {
  const { nombre, email, telefono } = req.body;

  // Validaciones
  if (!nombre || !email || !telefono) {
    return res.status(400).json({ 
      error: "Faltan campos requeridos (nombre, email, telefono)" 
    });
  }

  // Validar formato de email
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    return res.status(400).json({ error: "Formato de email no válido" });
  }

  // Verificar que el email sea único
  if (db.clientes.some(c => c.email.toLowerCase() === email.toLowerCase())) {
    return res.status(400).json({ error: "El email ya está registrado" });
  }

  const nuevoCliente = {
    id: getNextClienteId(),
    nombre: nombre.trim(),
    email: email.trim().toLowerCase(),
    telefono: telefono.trim()
  };

  db.clientes.push(nuevoCliente);
  res.status(201).json({ 
    mensaje: "Cliente creado correctamente", 
    cliente: nuevoCliente 
  });
};

// Actualizar un cliente
const actualizarCliente = (req, res) => {
  const { id } = req.params;
  const { nombre, email, telefono } = req.body;

  const cliente = db.clientes.find(c => c.id === parseInt(id));

  if (!cliente) {
    return res.status(404).json({ mensaje: "Cliente no encontrado" });
  }

  // Validar email si se proporciona
  if (email !== undefined) {
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
      return res.status(400).json({ error: "Formato de email no válido" });
    }
    
    // Verificar unicidad del email (excepto el cliente actual)
    if (db.clientes.some(c => c.id !== parseInt(id) && c.email.toLowerCase() === email.toLowerCase())) {
      return res.status(400).json({ error: "El email ya está registrado" });
    }
    
    cliente.email = email.trim().toLowerCase();
  }

  // Actualizar otros campos
  if (nombre !== undefined) {
    cliente.nombre = nombre.trim();
  }
  if (telefono !== undefined) {
    cliente.telefono = telefono.trim();
  }

  res.json({ 
    mensaje: "Cliente actualizado correctamente", 
    cliente 
  });
}

// Eliminar un cliente
const eliminarCliente = (req, res) => {
  const { id } = req.params;
  const index = db.clientes.findIndex(c => c.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ mensaje: "Cliente no encontrado" });
  }

  const clienteEliminado = db.clientes.splice(index, 1);
  res.json({ 
    mensaje: "Cliente eliminado correctamente", 
    cliente: clienteEliminado[0] 
  });
};

module.exports = {
  obtenerClientes,
  obtenerClientePorId,
  crearCliente,
  actualizarCliente,
  eliminarCliente
};
