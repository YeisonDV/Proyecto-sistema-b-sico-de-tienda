# 🏗️ ARQUITECTURA MVC - SEPARACIÓN DE RESPONSABILIDADES

## 📚 ¿QUÉ ES MVC?

MVC significa **Model-View-Controller** (Modelo-Vista-Controlador)

Es un patrón de arquitectura que separa la aplicación en tres capas:

```
┌─────────────────────────────────────────────────────────┐
│                      USUARIO                             │
├─────────────────────────────────────────────────────────┤
│                  VIEW (VISTA)                            │
│    HTML, CSS, JavaScript (Frontend)                     │
│    index.html, clientes.html, inventario.html           │
├─────────────────────────────────────────────────────────┤
│                 CONTROLLER                              │
│    Lógica de negocio que conecta Vista con Modelo      │
│    productoController.js, clienteController.js          │
├─────────────────────────────────────────────────────────┤
│                  MODEL (MODELO)                          │
│    Base de datos (MySQL)                                │
│    Tablas: productos, clientes                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🔄 FLUJO DE UNA SOLICITUD

### Ejemplo: Crear un producto

```
1️⃣  USUARIO INTERACTÚA (View)
    ↓
    Usuario rellena formulario y hace clic en "Agregar"
    ↓
2️⃣  JAVASCRIPT CAPTURA EL EVENTO (public/js/script.js)
    ↓
    Valida datos en cliente
    Envía solicitud POST a /api/productos
    ↓
3️⃣  SERVIDOR RECIBE (Express - src/app.js)
    ↓
    Express routing dirige a /api/productos → productoRoutes.js
    ↓
4️⃣  RUTA LLAMA AL CONTROLADOR (src/routes/productoRoutes.js)
    ↓
    router.post('/', productoController.crearProducto)
    ↓
5️⃣  CONTROLADOR BUSCA EN BD (src/controllers/productoController.js)
    ↓
    const sql = "INSERT INTO productos..."
    db.query(sql, [datos], callback)
    ↓
6️⃣  MODELO EJECUTA QUERY (src/config/db.js)
    ↓
    MySQL ejecuta: INSERT INTO productos (nombre, precio...)
    ↓
7️⃣  RESPUESTA REGRESA AL CLIENTE (Controller)
    ↓
    res.status(201).json({mensaje: 'Producto creado'})
    ↓
8️⃣  JAVASCRIPT ACTUALIZA LA PÁGINA (View)
    ↓
    Muestra alerta, recarga tabla, limpia formulario
```

---

## 📁 SEPARACIÓN DE RESPONSABILIDADES IMPLEMENTADA

### **CAPA 1: VIEW (Vista) - Frontend**

**Ubicación:** `public/`

**Responsabilidades:**
- Mostrar datos al usuario
- Capturar entrada del usuario
- Enviar datos al servidor
- Mostrar respuestas y errores

**Archivos:**
```
public/
├── index.html              ← Interfaz de Productos
├── clientes.html           ← Interfaz de Clientes
├── inventario.html         ← Interfaz de Inventario
├── css/
│   └── styles.css          ← Estilos
└── js/
    ├── script.js           ← Lógica JS Productos
    ├── clientes.js         ← Lógica JS Clientes
    └── inventario.js       ← Lógica JS Inventario
```

**Ejemplo:**
```javascript
// public/js/script.js
async function crearProducto(e) {
  e.preventDefault();
  
  // Capturar datos del formulario
  const nombre = document.getElementById('nombre').value;
  const precio = parseFloat(document.getElementById('precio').value);
  const cantidad = parseInt(document.getElementById('cantidad').value);
  
  // Enviar al servidor
  const respuesta = await fetch(`${API_BASE}/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nombre, precio, cantidad })
  });
  
  // Mostrar resultado
  const data = await respuesta.json();
  mostrarAlerta(data.mensaje, 'exito');
}
```

---

### **CAPA 2: CONTROLLER (Controlador) - Backend**

**Ubicación:** `src/controllers/`

**Responsabilidades:**
- Recibir datos del cliente
- Validar datos
- Llamar al modelo (BD)
- Devolver respuesta formateada

**Archivos:**
```
src/controllers/
├── productoController.js    ← Lógica de Productos
├── clienteController.js     ← Lógica de Clientes
└── inventarioController.js  ← Lógica de Inventario
```

**Ejemplo:**
```javascript
// src/controllers/productoController.js
const crearProducto = (req, res) => {
  // 1️⃣  Obtener datos del cliente
  const { nombre, precio, cantidad } = req.body;

  // 2️⃣  Validar
  if (!nombre || precio <= 0) {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  // 3️⃣  Llamar al modelo (ejecutar query)
  const sql = "INSERT INTO productos (nombre, precio, cantidad) VALUES (?, ?, ?)";
  db.query(sql, [nombre, precio, cantidad], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Error al crear" });
    }

    // 4️⃣  Devolver respuesta
    res.status(201).json({
      mensaje: "Producto creado correctamente",
      producto: {
        id: result.insertId,
        nombre, precio, cantidad
      }
    });
  });
};
```

---

### **CAPA 3: MODEL (Modelo) - Base de Datos**

**Ubicación:** `src/config/db.js`

**Responsabilidades:**
- Conectar a la base de datos
- Ejecutar queries SQL
- Manejar errores de conexión

**Archivos:**
```
src/config/
└── db.js                   ← Conexión a MySQL
```

**Ejemplo:**
```javascript
// src/config/db.js
const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'tienda'
});

connection.connect((err) => {
  if (err) {
    console.error('Error de conexión:', err);
    return;
  }
  console.log('✓ Conectado a MySQL');
});

module.exports = connection;
```

**Base de Datos:**
```sql
CREATE DATABASE tienda;
USE tienda;

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  precio DECIMAL(10,2),
  cantidad INT
);

CREATE TABLE clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  telefono VARCHAR(20)
);
```

---

## 🛣️ CAPA DE RUTAS - Middleware entre Controller y Express

**Ubicación:** `src/routes/`

**Responsabilidades:**
- Definir endpoints
- Mapear rutas a controladores
- Especificar métodos HTTP

**Archivos:**
```
src/routes/
├── productoRoutes.js       ← Rutas de productos
├── clienteRoutes.js        ← Rutas de clientes
└── inventarioRoutes.js     ← Rutas de inventario
```

**Ejemplo:**
```javascript
// src/routes/productoRoutes.js
const express = require('express');
const router = express.Router();
const productoController = require('../controllers/productoController');

// Mapear rutas a controladores
router.get('/', productoController.obtenerProductos);
router.post('/', productoController.crearProducto);
router.put('/:id', productoController.actualizarProducto);
router.delete('/:id', productoController.eliminarProducto);

module.exports = router;
```

---

## 🚀 SERVIDOR PRINCIPAL - app.js

**Ubicación:** `src/app.js`

**Responsabilidades:**
- Crear la aplicación Express
- Configurar middlewares
- Importar rutas
- Iniciar servidor

**Ejemplo:**
```javascript
// src/app.js
const express = require('express');
const cors = require('cors');
const productoRoutes = require('./routes/productoRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/productos', productoRoutes);

// Iniciar
app.listen(3000, () => {
  console.log('Servidor corriendo en puerto 3000');
});
```

---

## 📊 FLUJO DE DATOS COMPLETO

```
CLIENTE (Navegador)
    ↓
    User interactúa (clic en botón)
    ↓
JavaScript (public/js/script.js)
    ↓
    Captura evento
    Valida datos
    Envía: fetch('/api/productos', {...})
    ↓
SERVIDOR (Node.js + Express)
    ↓
    app.js (recibe solicitud)
    ↓
    src/routes/productoRoutes.js (mapea a controlador)
    ↓
src/controllers/productoController.js (lógica)
    ↓
    - Valida datos
    - Construye query SQL
    - Llama a: db.query(sql, ...)
    ↓
src/config/db.js (conexión MySQL)
    ↓
    Ejecuta: INSERT INTO productos...
    ↓
BASE DE DATOS (MySQL)
    ↓
    Guarda datos
    Retorna resultado
    ↓
    Controller recibe resultado
    ↓
    res.status(201).json({...})
    ↓
JavaScript (recibe respuesta)
    ↓
    Muestra alerta
    Recarga tabla
    ↓
USUARIO VE CAMBIOS
```

---

## 🎯 VENTAJAS DE ESTA ARQUITECTURA

✅ **Separación clara de responsabilidades**
- Cada archivo tiene un propósito específico
- Fácil de encontrar dónde hacer cambios

✅ **Reutilización de código**
- Controladores reutilizables
- Funciones genéricas

✅ **Fácil de testear**
- Cada capa se puede probar independientemente

✅ **Escalabilidad**
- Agregar nuevas rutas sin afectar otras

✅ **Mantenibilidad**
- Código organizado
- Fácil de entender para nuevos desarrolladores

---

## 🔍 EJEMPLO COMPLETO: CREAR UN PRODUCTO

### 1. Usuario en la interfaz (View)
```html
<!-- public/index.html -->
<form id="formProducto">
  <input id="nombre" placeholder="Nombre">
  <input id="precio" type="number" placeholder="Precio">
  <input id="cantidad" type="number" placeholder="Cantidad">
  <button type="submit">Agregar</button>
</form>
```

### 2. JavaScript captura y envía (View → Network)
```javascript
// public/js/script.js
formProducto.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const datos = {
    nombre: document.getElementById('nombre').value,
    precio: parseFloat(document.getElementById('precio').value),
    cantidad: parseInt(document.getElementById('cantidad').value)
  };
  
  const respuesta = await fetch('http://localhost:3000/api/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  });
  
  const resultado = await respuesta.json();
  console.log(resultado); // { mensaje: "Producto creado", producto: {...} }
});
```

### 3. Express recibe y enruta (Server)
```javascript
// src/app.js
app.use('/api/productos', productoRoutes);
```

### 4. Ruta llama al controlador
```javascript
// src/routes/productoRoutes.js
router.post('/', productoController.crearProducto);
```

### 5. Controlador valida y consulta BD (Business Logic)
```javascript
// src/controllers/productoController.js
const crearProducto = (req, res) => {
  const { nombre, precio, cantidad } = req.body;
  
  if (!nombre || precio <= 0) {
    return res.status(400).json({ error: "Datos inválidos" });
  }
  
  const sql = "INSERT INTO productos VALUES (NULL, ?, ?, ?)";
  db.query(sql, [nombre, precio, cantidad], (err, result) => {
    res.status(201).json({
      mensaje: "Producto creado correctamente",
      producto: { id: result.insertId, nombre, precio, cantidad }
    });
  });
};
```

### 6. BD ejecuta y retorna (Database)
```sql
-- MySQL ejecuta automáticamente:
INSERT INTO productos (nombre, precio, cantidad) 
VALUES ('Laptop', 1200, 5);
-- Retorna insertId = 4
```

### 7. Respuesta vuelve al cliente
```json
{
  "mensaje": "Producto creado correctamente",
  "producto": {
    "id": 4,
    "nombre": "Laptop",
    "precio": 1200,
    "cantidad": 5
  }
}
```

### 8. JavaScript procesa respuesta (View actualizada)
```javascript
mostrarAlerta('✓ Producto creado correctamente', 'exito');
formProducto.reset();
cargarProductos(); // Recarga la tabla
```

---

## 📝 RESUMEN

| Capa | Ubicación | Responsabilidad |
|------|-----------|-----------------|
| **VIEW** | `public/` | Interfaz, interacción usuario |
| **CONTROLLER** | `src/controllers/` | Lógica de negocio |
| **ROUTES** | `src/routes/` | Mapeo de endpoints |
| **MODEL** | `src/config/` | Conexión BD |
| **DATABASE** | MySQL | Almacenamiento persistente |

---

## 🎓 LO QUE APRENDES

✅ Arquitectura profesional MVC  
✅ Separación de responsabilidades  
✅ Desarrollo backend escalable  
✅ Patrones de diseño  
✅ Mejores prácticas de código  

---

¡Ahora entiendes cómo funciona una aplicación web profesional! 🚀
