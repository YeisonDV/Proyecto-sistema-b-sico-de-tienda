const express = require("express");
const cors = require("cors");
const path = require("path");

// Importar conexión a BD
const db = require("./config/db");

// Importar rutas
const productoRoutes = require("./routes/productoRoutes");
const clienteRoutes = require("./routes/clienteRoutes");
const inventarioRoutes = require("./routes/inventarioRoutes");

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

// Rutas API
app.use("/api/productos", productoRoutes);
app.use("/api/clientes", clienteRoutes);
app.use("/api/inventario", inventarioRoutes);

// Ruta raíz
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../public/index.html"));
});

// Manejo de errores 404
app.use((req, res) => {
  res.status(404).json({ 
    error: "Ruta no encontrada",
    url: req.url 
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`\n${"═".repeat(50)}`);
  console.log(`✓ Servidor activo en http://localhost:${PORT}`);
  console.log(`${"═".repeat(50)}`);
  console.log(`\n📍 Endpoints disponibles:\n`);
  console.log(`  🛍️  Productos  → http://localhost:${PORT}/api/productos`);
  console.log(`  👥 Clientes    → http://localhost:${PORT}/api/clientes`);
  console.log(`  📦 Inventario  → http://localhost:${PORT}/api/inventario`);
  console.log(`\n${"═".repeat(50)}\n`);
});
