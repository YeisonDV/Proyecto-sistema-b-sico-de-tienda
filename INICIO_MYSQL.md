# 🚀 GUÍA RÁPIDA - SISTEMA DE TIENDA CON MYSQL

## 📋 PRE-REQUISITOS

1. ✅ [Descargar Node.js](https://nodejs.org/) (v14+)
2. ✅ [Descargar MySQL](https://www.mysql.com/downloads/)
3. ✅ MySQL **debe estar corriendo**

---

## 🔧 CONFIGURACIÓN INICIAL (Primera vez)

### **PASO 1: Descargar e instalar MySQL**

#### Windows:
- Descargar: https://dev.mysql.com/downloads/mysql/
- Ejecutar instalador
- Configurar puerto 3306 (predeterminado)
- Crear usuario root sin contraseña (para desarrollo)

#### Mac:
```bash
brew install mysql
brew services start mysql
```

#### Linux:
```bash
sudo apt-get install mysql-server
sudo systemctl start mysql
```

---

### **PASO 2: Verificar que MySQL esté corriendo**

```bash
mysql -u root -p
# Si no pide contraseña, presionar Enter
# Si funciona, debería ver: mysql>
# Escribir: exit
```

---

### **PASO 3: Crear la base de datos**

**Opción A: Automática (Más fácil)**
```bash
cd "ruta/del/proyecto"
mysql -u root -p < DATABASE.sql
```

**Opción B: Manual**
```bash
mysql -u root -p
# En la ventana de MySQL:
> CREATE DATABASE tienda;
> USE tienda;
> SOURCE DATABASE.sql;
> exit
```

---

### **PASO 4: Configurar variables de entorno**

1. Copiar `.env.example` y renombrar a `.env`
2. Editar `.env` con tus valores:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=tienda
   ```

---

### **PASO 5: Instalar dependencias**

```bash
cd "ruta/del/proyecto"
npm install
```

Esto instala:
- **express** - Framework web
- **cors** - CORS middleware
- **mysql2** - Driver MySQL
- **dotenv** - Variables de entorno

---

## 🚀 EJECUTAR EL PROYECTO

### Opción A: Modo desarrollo (con autorecarga)
```bash
npm run dev
```

### Opción B: Modo producción
```bash
npm start
```

---

## 🌐 ACCEDER A LA APLICACIÓN

Una vez que está corriendo, abrir en navegador:

```
http://localhost:3000
```

### Páginas disponibles:
- **Productos**: http://localhost:3000/
- **Clientes**: http://localhost:3000/clientes.html
- **Inventario**: http://localhost:3000/inventario.html

---

## 📊 ESTRUCTURA DEL PROYECTO

```
sistema-tienda/
├── src/
│   ├── config/db.js           ← Conexión MySQL
│   ├── controllers/           ← Lógica de negocio
│   │   ├── productoController.js
│   │   ├── clienteController.js
│   │   └── inventarioController.js
│   ├── routes/                ← Definición de rutas
│   │   ├── productoRoutes.js
│   │   ├── clienteRoutes.js
│   │   └── inventarioRoutes.js
│   └── app.js                 ← Servidor principal
├── public/                    ← Frontend
│   ├── index.html
│   ├── clientes.html
│   ├── inventario.html
│   ├── css/styles.css
│   └── js/
│       ├── script.js
│       ├── clientes.js
│       └── inventario.js
├── DATABASE.sql               ← Script BD
├── .env.example               ← Variables de entorno
├── package.json               ← Dependencias
└── README.md

```

---

## ⚠️ SOLUCIÓN DE PROBLEMAS

### ❌ "Error: connect ECONNREFUSED"
**MySQL no está corriendo**

**Solución:**
```bash
# Windows
net start MySQL80

# Mac
brew services start mysql

# Linux
sudo systemctl start mysql
```

### ❌ "Access denied for user 'root'"
**Contraseña incorrecta**

**Solución:**
```bash
# Cambiar la contraseña en .env
DB_PASSWORD=tu_contraseña_aqui
```

### ❌ "Unknown database 'tienda'"
**No se ejecutó el script SQL**

**Solución:**
```bash
mysql -u root -p < DATABASE.sql
```

### ❌ "Cannot find module 'mysql2'"
**Dependencias no instaladas**

**Solución:**
```bash
npm install
```

---

## 🧪 PROBAR QUE FUNCIONA

### Verificar conexión a BD
```bash
# En la carpeta del proyecto:
node -e "require('./src/config/db')"
# Debería mostrar: ✓ Conectado a MySQL
```

### Probar API (sin servidor)
```bash
# Abrir navegador:
http://localhost:3000/api/productos
```

---

## 🎯 ENDPOINTS API

### Productos (15 endpoints totales)
```
GET    /api/productos          - Obtener todos
GET    /api/productos/:id      - Obtener uno
POST   /api/productos          - Crear
PUT    /api/productos/:id      - Actualizar
DELETE /api/productos/:id      - Eliminar
```

### Clientes
```
GET    /api/clientes           - Obtener todos
GET    /api/clientes/:id       - Obtener uno
POST   /api/clientes           - Crear
PUT    /api/clientes/:id       - Actualizar
DELETE /api/clientes/:id       - Eliminar
```

### Inventario
```
GET    /api/inventario                - Stock completo
GET    /api/inventario/:id            - Stock de uno
PUT    /api/inventario/:id            - Actualizar cantidad
GET    /api/inventario/resumen        - Resumen
GET    /api/inventario/bajo/cantidad  - Bajo stock
```

---

## 📚 DOCUMENTACIÓN ADICIONAL

- `README.md` - Documentación completa
- `CONFIG_BD.md` - Configuración MySQL detallada
- `ESTRUCTURA.md` - Estructura del proyecto
- `PRUEBAS_API.md` - Ejemplos de API
- `RESUMEN_FINAL.md` - Resumen del proyecto

---

## 🎓 CONCEPTO CLAVE

Este proyecto enseña:

✅ **Separación de Responsabilidades**
- `config/db.js` → Conexión a BD
- `controllers/` → Lógica de negocio
- `routes/` → Definición de endpoints
- `app.js` → Configuración del servidor

✅ **Patrón MVC** (Model - View - Controller)
- Views: HTML + CSS + JS
- Controllers: Lógica
- Models: Datos en BD

---

## 🎉 ¡LISTO!

```bash
npm install && npm start
# Luego abre: http://localhost:3000
```

---

## 💡 TIPS

- **Reiniciar después de cambiar .env**
- **MySQL debe estar activo siempre**
- **Los cambios se guardan en la BD** (no en memoria)
- **Ver logs en consola para depuración**

---

¡Disfruta tu API REST! 🚀
