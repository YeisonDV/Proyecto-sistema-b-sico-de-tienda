// ⚠️ BASE DE DATOS EN MEMORIA (TEMPORAL)
// Para usar MySQL, descomenta el código abajo y comenta esta sección

// Base de datos simulada en memoria
const db = {
  productos: [
    { id: 1, nombre: "Laptop", precio: 1200, cantidad: 5 },
    { id: 2, nombre: "Mouse", precio: 25, cantidad: 50 },
    { id: 3, nombre: "Teclado", precio: 75, cantidad: 30 }
  ],
  clientes: [
    { id: 1, nombre: "Juan Pérez", email: "juan@email.com", telefono: "3001234567" },
    { id: 2, nombre: "María García", email: "maria@email.com", telefono: "3009876543" }
  ]
};

// Funciones auxiliares para generar IDs
let productoIdCounter = 4;
let clienteIdCounter = 3;

const getNextProductoId = () => productoIdCounter++;
const getNextClienteId = () => clienteIdCounter++;

console.log('✓ Base de datos en memoria lista (sin MySQL)');

module.exports = {
  db,
  getNextProductoId,
  getNextClienteId
};

// ============================================
// CÓDIGO MYSQL (COMENTADO - PARA DESPUÉS)
// ============================================
// require('dotenv').config();
// const mysql = require('mysql2');

// const connection = mysql.createConnection({
//   host: process.env.DB_HOST || 'localhost',
//   user: process.env.DB_USER || 'root',
//   password: process.env.DB_PASSWORD || '',
//   database: process.env.DB_NAME || 'tienda',
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0
// });

// connection.connect((err) => {
//   if (err) {
//     console.error('❌ Error de conexión a MySQL:', err.message);
//     setTimeout(() => {
//       console.log('🔄 Intentando reconectar a MySQL...');
//       connection.connect();
//     }, 5000);
//     return;
//   }
//   console.log(`✓ Conectado a MySQL`);
//   console.log(`  Host: ${process.env.DB_HOST || 'localhost'}`);
//   console.log(`  Base de datos: ${process.env.DB_NAME || 'tienda'}`);
// });

// connection.on('error', (err) => {
//   console.error('❌ Error en la conexión:', err);
//   if (err.code === 'PROTOCOL_CONNECTION_LOST') {
//     connection.connect();
//   }
//   if (err.code === 'ER_CON_COUNT_ERROR') {
//     connection.connect();
//   }
//   if (err.code === 'ECONNREFUSED') {
//     console.error('⚠️ Conexión rechazada - ¿MySQL está ejecutándose?');
//     setTimeout(() => connection.connect(), 5000);
//   }
// });

// module.exports = connection;
