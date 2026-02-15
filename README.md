# Sistema de Tienda 🛍️

Un sistema de administración de tienda web completo con gestión de productos, clientes e inventario.

## Características

✅ **CRUD Completo**
- Gestión de productos (crear, leer, actualizar, eliminar)
- Gestión de clientes con validación de email
- Control de inventario en tiempo real

✅ **Validaciones**
- Validación de campos obligatorios
- Validación de email con regex
- Evitar duplicados de email
- No vender más de lo disponible

✅ **Interfaz Visual**
- Diseño responsivo con Flexbox y Grid
- Tabla estilizada y clara
- Botones con efectos hover
- Colores coherentes
- Mensajes visuales (alertas de éxito/error)
- Modal para edición y confirmación

✅ **Experiencia de Usuario**
- Confirmación antes de eliminar
- Mensajes tipo toast animados
- Estado de inventario (Normal, Bajo, Sin Stock)
- Navegación clara entre módulos
- Interfaz intuitiva

## Estructura del Proyecto

```
sistema-tienda/
├── src/
│   ├── config/
│   │   └── db.js                    # Base de datos simulada
│   ├── controllers/
│   │   ├── productoController.js    # Lógica de productos
│   │   ├── clienteController.js     # Lógica de clientes
│   │   └── inventarioController.js  # Lógica de inventario
│   ├── routes/
│   │   ├── productoRoutes.js        # Rutas API productos
│   │   ├── clienteRoutes.js         # Rutas API clientes
│   │   └── inventarioRoutes.js      # Rutas API inventario
│   └── app.js                       # Servidor principal
├── public/
│   ├── index.html                   # Página de productos
│   ├── clientes.html                # Página de clientes
│   ├── inventario.html              # Página de inventario
│   ├── css/
│   │   └── styles.css               # Estilos globales
│   └── js/
│       ├── script.js                # Lógica de productos
│       ├── clientes.js              # Lógica de clientes
│       └── inventario.js            # Lógica de inventario
├── package.json                     # Dependencias
└── README.md                        # Este archivo
```

## Instalación

### Requisitos Previos
- Node.js (v14 o superior)
- npm (incluido con Node.js)

### Pasos

1. **Clonar o descargar el proyecto**
   ```bash
   cd "ruta/del/proyecto"
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

   Esto instalará:
   - **Express**: Framework web
   - **CORS**: Manejo de solicitudes entre dominios
   - **Nodemon** (dev): Autorecarga en desarrollo

## Uso

### Iniciar el servidor

**Modo desarrollo (con autorecarga):**
```bash
npm run dev
```

**Modo producción:**
```bash
npm start
```

El servidor se iniciará en: `http://localhost:3000`

### Acceder a la aplicación

Abre tu navegador y ve a:
- **Productos**: http://localhost:3000/
- **Clientes**: http://localhost:3000/clientes.html
- **Inventario**: http://localhost:3000/inventario.html

## API Endpoints

### Productos
- `GET /api/productos` - Obtener todos
- `GET /api/productos/:id` - Obtener uno
- `POST /api/productos` - Crear
- `PUT /api/productos/:id` - Actualizar
- `DELETE /api/productos/:id` - Eliminar

### Clientes
- `GET /api/clientes` - Obtener todos
- `GET /api/clientes/:id` - Obtener uno
- `POST /api/clientes` - Crear
- `PUT /api/clientes/:id` - Actualizar
- `DELETE /api/clientes/:id` - Eliminar

### Inventario
- `GET /api/inventario` - Stock de todos
- `GET /api/inventario/:id` - Stock de uno
- `PUT /api/inventario/:id` - Actualizar cantidad
- `GET /api/inventario/resumen` - Resumen
- `GET /api/inventario/bajo/cantidad` - Productos con bajo stock

## Validaciones Implementadas

### Productos
- Precio debe ser positivo
- Cantidad no negativa
- Nombre requerido

### Clientes
- Email válido (regex)
- Emails únicos en la BD
- Todos los campos requeridos
- Teléfono requerido

### Inventario
- No vender más de lo disponible
- Cantidad válida en operaciones
- Operaciones válidas (sumar, restar, establecer)

## Mensajes Visuales

El sistema muestra alertas animadas para:
- ✓ Acciones exitosas (verde)
- ✗ Errores (rojo)
- ℹ Información (azul)

Ejemplo:
- "Producto creado correctamente"
- "Cliente eliminado correctamente"
- "No hay suficiente inventario"

## Stack Tecnológico

### Backend
- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **CORS** - Middleware de seguridad

### Frontend
- **HTML5** - Estructura
- **CSS3** - Diseño responsivo (Flexbox, Grid)
- **Vanilla JavaScript** - sin dependencias

### Base de Datos
- **En memoria** - Simulada (perfecto para desarrollo)

## Características Bonus

✅ Validaciones completas
✅ Mensajes visuales tipo toast
✅ Diseño responsive
✅ Confirmación antes de eliminar
✅ Separación de JS en archivos
✅ Estado visual del inventario
✅ Modales para edición
✅ Navajación responsiva
✅ Tablas estilizadas
✅ Efectos hover en botones

## Capacidades

- **Productos**: Crear, editar, eliminar con validación de datos
- **Clientes**: Registro con email único y validado
- **Inventario**: Control de stock en tiempo real
- **Seguridad**: Validación de entrada en cliente y servidor

## Notas Importantes

- La base de datos es en memoria, se reinicia al reiniciar el servidor
- Para persistencia real, integrar una BD como MongoDB o PostgreSQL
- El CORS está habilitado para desarrollo local
- Los datos de ejemplo se cargan automáticamente

## Desarrollo Futuro

- Agregar autenticación de usuarios
- Integrar base de datos real (MongoDB/PostgreSQL)
- Reportes y estadísticas
- Sistema de pedidos
- Panel de administrador

## Autor

**SENA - ADSO**

---

¡Disfruta administrando tu tienda! 🚀
