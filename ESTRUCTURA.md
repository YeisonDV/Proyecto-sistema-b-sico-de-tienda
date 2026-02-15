# 📁 ESTRUCTURA COMPLETA DEL PROYECTO

## Árbol de Carpetas

```
sistema-tienda/
│
├── 📋 ARCHIVOS RAÍZ
│   ├── package.json                 ← Dependencias (express, cors)
│   ├── README.md                    ← Documentación completa
│   ├── INICIO_RAPIDO.md            ← Guía de inicio rápido
│   ├── ESTRUCTURA.md               ← Este archivo
│   └── .gitignore                  ← Archivos a ignorar en git
│
├── 📂 src/ (Backend - Código del servidor)
│   │
│   ├── 📂 config/
│   │   └── db.js
│   │       └─ Base de datos simulada en memoria
│   │       └─ Con datos de ejemplo precargados
│   │
│   ├── 📂 controllers/ (Lógica de negocio)
│   │   │
│   │   ├── productoController.js
│   │   │   ├─ obtenerProductos()
│   │   │   ├─ obtenerProductoPorId()
│   │   │   ├─ crearProducto()
│   │   │   ├─ actualizarProducto()
│   │   │   └─ eliminarProducto()
│   │   │
│   │   ├── clienteController.js
│   │   │   ├─ obtenerClientes()
│   │   │   ├─ obtenerClientePorId()
│   │   │   ├─ crearCliente()
│   │   │   ├─ actualizarCliente()
│   │   │   └─ eliminarCliente()
│   │   │   └─ Validación de email único
│   │   │
│   │   └── inventarioController.js
│   │       ├─ obtenerInventario()
│   │       ├─ obtenerInventarioPorProducto()
│   │       ├─ actualizarCantidad()
│   │       ├─ obtenerBajoInventario()
│   │       └─ obtenerResumenInventario()
│   │
│   ├── 📂 routes/ (Definición de endpoints)
│   │   ├── productoRoutes.js
│   │   │   └─ GET, POST, PUT, DELETE /api/productos
│   │   │
│   │   ├── clienteRoutes.js
│   │   │   └─ GET, POST, PUT, DELETE /api/clientes
│   │   │
│   │   └── inventarioRoutes.js
│   │       └─ GET, PUT /api/inventario
│   │
│   └── app.js (Servidor principal)
│       ├─ Configuración Express
│       ├─ Middlewares (CORS, JSON)
│       ├─ Rutas importadas
│       └─ Puerto 3000
│
└── 📂 public/ (Frontend - Interfaz)
    │
    ├── 📄 PÁGINAS HTML
    │   ├── index.html
    │   │   └─ Gestión de Productos
    │   │       ├─ Formulario crear producto
    │   │       ├─ Tabla de productos
    │   │       └─ Modal para editar
    │   │
    │   ├── clientes.html
    │   │   └─ Gestión de Clientes
    │   │       ├─ Formulario registro cliente
    │   │       ├─ Tabla de clientes
    │   │       └─ Modal para editar
    │   │
    │   └── inventario.html
    │       └─ Gestión de Inventario
    │           ├─ Tabla de stock
    │           ├─ Control de cantidad
    │           └─ Modal de confirmación
    │
    ├── 📂 css/
    │   └── styles.css (570+ líneas)
    │       ├─ Variables CSS (colores, sombras)
    │       ├─ Estilos globales
    │       ├─ Navbar pegajoso
    │       ├─ Formularios
    │       ├─ Tablas estilizadas
    │       ├─ Botones con hover
    │       ├─ Modales
    │       ├─ Alertas animadas
    │       ├─ Responsive Design
    │       └─ Animaciones suave
    │
    └── 📂 js/ (JavaScript Frontend)
        ├── script.js (Productos)
        │   ├─ Cargar productos
        │   ├─ Crear, editar, eliminar
        │   ├─ Validaciones cliente
        │   └─ Llamadas a API
        │
        ├── clientes.js (Clientes)
        │   ├─ Cargar clientes
        │   ├─ CRUD completo
        │   ├─ Validación email
        │   └─ Manejo de errores
        │
        └── inventario.js (Inventario)
            ├─ Cargar inventario
            ├─ Actualizar cantidades
            ├─ Confirmación modal
            └─ Estados (Normal, Bajo, Sin Stock)

```

---

## 📋 ENDPOINTS API

### **PRODUCTOS**
```
GET    /api/productos           - Obtener todos
GET    /api/productos/:id       - Obtener uno
POST   /api/productos           - Crear
PUT    /api/productos/:id       - Actualizar
DELETE /api/productos/:id       - Eliminar
```

### **CLIENTES**
```
GET    /api/clientes            - Obtener todos
GET    /api/clientes/:id        - Obtener uno
POST   /api/clientes            - Crear
PUT    /api/clientes/:id        - Actualizar
DELETE /api/clientes/:id        - Eliminar
```

### **INVENTARIO**
```
GET    /api/inventario                 - Stock completo
GET    /api/inventario/:id             - Stock de producto
PUT    /api/inventario/:id             - Actualizar cantidad
GET    /api/inventario/resumen         - Resumen
GET    /api/inventario/bajo/cantidad   - Bajo stock
```

---

## 🎯 REQUISITOS CUMPLIDOS

### ✅ Backend
- [x] CRUD Productos (Crear, Leer, Actualizar, Eliminar)
- [x] CRUD Clientes (Crear, Leer, Actualizar, Eliminar)
- [x] Manejo de cantidad en inventario
- [x] Validaciones en servidor
- [x] Estructura MVC clara

### ✅ Frontend
- [x] Página principal con navegación
- [x] CRUD visual funcional
- [x] CSS personalizado (570+ líneas)
- [x] Diseño limpio y profesional
- [x] Flexbox y Grid
- [x] Tabla estilizada
- [x] Botones con hover
- [x] Colores coherentes
- [x] Mensajes visuales (alertas)

### ✅ Bonus
- [x] Validaciones completas (cliente y servidor)
- [x] Mensajes visuales tipo toast
- [x] Diseño responsive (móvil, tablet, desktop)
- [x] Validación de cantidad disponible
- [x] Confirmación antes de eliminar
- [x] Mensajes de éxito/error personalizados
- [x] Separación de JS en archivos
- [x] Modales elegantes
- [x] Estado visual del inventario
- [x] Animaciones suaves

---

## 🚀 PARA INICIAR

### Opción 1: Línea de Comandos
```bash
cd "ruta/del/proyecto"
npm install
npm start
```

### Opción 2: Navegador
1. Abrir Terminal en la carpeta del proyecto
2. Ejecutar: `npm install` (primera vez)
3. Ejecutar: `npm start`
4. Ir a: http://localhost:3000

---

## 📦 DEPENDENCIAS INSTALADAS

```json
{
  "express": "^4.18.2",      // Framework web
  "cors": "^2.8.5",          // CORS middleware
  "nodemon": "^3.0.1"        // Dev auto-reload
}
```

---

## 💾 PERSISTENCIA DE DATOS

**Actualmente:** En memoria (se pierden al reiniciar)

**Para hacer persistente:**
```javascript
// Agregar una BD real como:
// - MongoDB
// - PostgreSQL
// - SQLite
// - Firebase
```

---

## 🎨 PALETA DE COLORES

```css
--primary-color: #2196F3      (Azul)
--danger-color: #f44336       (Rojo)
--success-color: #4CAF50      (Verde)
--warning-color: #ff9800      (Naranja)
--secondary-color: #757575    (Gris)
--light-bg: #f5f5f5          (Fondo claro)
```

---

## 📱 RESPONSIVE BREAKPOINTS

- **Desktop:** >= 1200px
- **Tablet:** 768px - 1199px
- **Mobile:** < 768px

---

## ✨ CARACTERÍSTICAS ESPECIALES

1. **Alertas Animadas** - Toast notifications que aparecen y desaparecen
2. **Modal Elegante** - Dialogo para editar y confirmar acciones
3. **Tablas Responsivas** - Se adaptan a cualquier tamaño
4. **Validación Email** - Regex para validar y evitar duplicados
5. **Estado Inventario** - Badges que muestran si está Normal, Bajo o Sin Stock
6. **Confirmación** - Antes de eliminar, se pide confirmación
7. **Autorecarga** - Con nodemon en desarrollo

---

¡Proyecto completo y listo para usar! 🎉
