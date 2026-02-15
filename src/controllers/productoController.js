const { db, getNextProductoId } = require("../config/db");

// Obtener todos los productos
const obtenerProductos = (req, res) => {
  res.json(db.productos);
};

// Obtener un producto por ID
const obtenerProductoPorId = (req, res) => {
  const { id } = req.params;
  const producto = db.productos.find(p => p.id === parseInt(id));

  if (!producto) {
    return res.status(404).json({ mensaje: "Producto no encontrado" });
  }

  res.json(producto);
};

// Crear un nuevo producto
const crearProducto = (req, res) => {
  const { nombre, precio, cantidad } = req.body;

  // Validaciones
  if (!nombre || !precio || cantidad === undefined) {
    return res.status(400).json({ 
      error: "Faltan campos requeridos (nombre, precio, cantidad)" 
    });
  }

  if (precio <= 0 || cantidad < 0) {
    return res.status(400).json({ 
      error: "El precio debe ser positivo y la cantidad no negativa" 
    });
  }

  const nuevoProducto = {
    id: getNextProductoId(),
    nombre: nombre.trim(),
    precio: parseFloat(precio),
    cantidad: parseInt(cantidad)
  };

  db.productos.push(nuevoProducto);
  res.status(201).json({ 
    mensaje: "Producto creado correctamente", 
    producto: nuevoProducto 
  });
};

// Actualizar un producto
const actualizarProducto = (req, res) => {
  const { id } = req.params;
  const { nombre, precio, cantidad } = req.body;

  const producto = db.productos.find(p => p.id === parseInt(id));

  if (!producto) {
    return res.status(404).json({ mensaje: "Producto no encontrado" });
  }

  // Validaciones
  if (nombre !== undefined) {
    producto.nombre = nombre.trim();
  }
  if (precio !== undefined) {
    if (precio <= 0) {
      return res.status(400).json({ error: "El precio debe ser positivo" });
    }
    producto.precio = parseFloat(precio);
  }
  if (cantidad !== undefined) {
    if (cantidad < 0) {
      return res.status(400).json({ error: "La cantidad no puede ser negativa" });
    }
    producto.cantidad = parseInt(cantidad);
  }

  res.json({ 
    mensaje: "Producto actualizado correctamente", 
    producto 
  });
};

// Eliminar un producto
const eliminarProducto = (req, res) => {
  const { id } = req.params;
  const index = db.productos.findIndex(p => p.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ mensaje: "Producto no encontrado" });
  }

  const productoEliminado = db.productos.splice(index, 1);
  res.json({ 
    mensaje: "Producto eliminado correctamente", 
    producto: productoEliminado[0] 
  });
};

module.exports = {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
};
