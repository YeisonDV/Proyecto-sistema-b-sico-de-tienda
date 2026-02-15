const { db } = require("../config/db");

// Obtener inventario completo
const obtenerInventario = (req, res) => {
  const inventario = db.productos.map(p => ({
    id: p.id,
    nombre: p.nombre,
    precio: p.precio,
    cantidad: p.cantidad
  }));
  res.json(inventario);
};

// Obtener inventario de un producto específico
const obtenerInventarioPorProducto = (req, res) => {
  const { id } = req.params;
  const producto = db.productos.find(p => p.id === parseInt(id));

  if (!producto) {
    return res.status(404).json({ mensaje: "Producto no encontrado" });
  }

  res.json({
    id: producto.id,
    nombre: producto.nombre,
    cantidad: producto.cantidad
  });
};

// Actualizar cantidad en inventario
const actualizarCantidad = (req, res) => {
  const { id } = req.params;
  const { cantidad, operacion } = req.body;

  // Validaciones
  if (cantidad === undefined || cantidad < 0) {
    return res.status(400).json({ error: "Cantidad inválida" });
  }

  if (!["restar", "sumar", "establecer"].includes(operacion)) {
    return res.status(400).json({ 
      error: "Operación inválida (restar, sumar, establecer)" 
    });
  }

  // Obtener producto
  const producto = db.productos.find(p => p.id === parseInt(id));

  if (!producto) {
    return res.status(404).json({ mensaje: "Producto no encontrado" });
  }

  const cantidadAnterior = producto.cantidad;
  let nuevaCantidad = producto.cantidad;
  let mensaje = "";

  // Calcular nueva cantidad
  if (operacion === "restar") {
    if (cantidad > producto.cantidad) {
      return res.status(400).json({ 
        error: `No hay suficiente inventario. Disponible: ${producto.cantidad}` 
      });
    }
    nuevaCantidad = producto.cantidad - cantidad;
    mensaje = `Se restaron ${cantidad} unidades`;
  } else if (operacion === "sumar") {
    nuevaCantidad = producto.cantidad + cantidad;
    mensaje = `Se sumaron ${cantidad} unidades`;
  } else if (operacion === "establecer") {
    nuevaCantidad = cantidad;
    mensaje = `Se estableció la cantidad en ${cantidad}`;
  }

  // Actualizar la cantidad
  producto.cantidad = nuevaCantidad;

  res.json({
    mensaje,
    producto: {
      id: producto.id,
      nombre: producto.nombre,
      cantidadAnterior,
      cantidadActual: nuevaCantidad
    }
  });
};

// Obtener productos con bajo inventario
const obtenerBajoInventario = (req, res) => {
  const { limite = 10 } = req.query;
  const productos = db.productos
    .filter(p => p.cantidad <= parseInt(limite))
    .sort((a, b) => a.cantidad - b.cantidad);

  res.json({
    limite: parseInt(limite),
    cantidad: productos.length,
    productos
  });
};

// Obtener resumen de inventario
const obtenerResumenInventario = (req, res) => {
  const totalProductos = db.productos.length;
  const totalUnidades = db.productos.reduce((sum, p) => sum + p.cantidad, 0);
  const productosSinStock = db.productos.filter(p => p.cantidad === 0).length;

  res.json({
    totalProductos,
    totalUnidades,
    productosSinStock,
    productos: db.productos
  });
};

module.exports = {
  obtenerInventario,
  obtenerInventarioPorProducto,
  actualizarCantidad,
  obtenerBajoInventario,
  obtenerResumenInventario
};
