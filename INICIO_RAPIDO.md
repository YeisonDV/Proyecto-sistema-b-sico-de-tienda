# 🚀 GUÍA RÁPIDA DE INICIO

## Pasos para ejecutar el proyecto

### 1. Abrir Terminal en la carpeta del proyecto
```bash
cd "c:\Users\Asus\OneDrive\Documents\SENA TEC\NODE-ADSO\node js + spress"
```

### 2. Instalar dependencias (primera vez)
```bash
npm install
```

### 3. Ejecutar el servidor
**Opción A - Modo Desarrollo (con autorecarga):**
```bash
npm run dev
```

**Opción B - Modo Producción:**
```bash
npm start
```

### 4. Abrir en el navegador
```
http://localhost:3000
```

---

## 📋 Funcionalidades por Página

### 🛍️ Productos (index.html)
- ✅ Ver todos los productos
- ✅ Crear nuevo producto (nombre, precio, cantidad)
- ✅ Editar productos
- ✅ Eliminar productos
- ✅ Validación de datos

**API Base:** `http://localhost:3000/api/productos`

### 👥 Clientes (clientes.html)
- ✅ Ver todos los clientes
- ✅ Registrar nuevo cliente (nombre, email, teléfono)
- ✅ Editar clientes
- ✅ Eliminar clientes
- ✅ Validación de email único

**API Base:** `http://localhost:3000/api/clientes`

### 📦 Inventario (inventario.html)
- ✅ Ver stock de todos los productos
- ✅ Actualizar cantidad (sumar, restar, establecer)
- ✅ Ver estado del inventario (Normal, Bajo, Sin Stock)
- ✅ Confirmación antes de cambios
- ✅ Validación de cantidad disponible

**API Base:** `http://localhost:3000/api/inventario`

---

## 🎨 Características de Diseño

- ✨ Diseño responsivo (Flexbox + Grid)
- 📱 Compatible con móviles
- 🎯 Navegación clara y moderna
- 🔔 Alertas visuales animadas
- 📊 Tablas estilizadas
- 🖱️ Botones con efectos hover
- 🌈 Colores coherentes

---

## 📊 Datos Iniciales

El sistema viene con datos de ejemplo:

### Productos
1. Laptop - $1200.00 (5 disponibles)
2. Mouse - $25.00 (50 disponibles)
3. Teclado - $75.00 (30 disponibles)

### Clientes
1. Juan Pérez - juan@email.com
2. María García - maria@email.com

---

## ⚠️ Notas Importantes

- Los datos se guardan en memoria (se pierden al reiniciar el servidor)
- Para guardar datos permanentemente, integrar una base de datos real
- El servidor corre en puerto 3000
- CORS está habilitado para desarrollo

---

## 🛠️ Solución de problemas

### Puerto 3000 ocupado
Si el puerto 3000 está ocupado, editar `src/app.js` y cambiar:
```javascript
const PORT = 3000; // Cambiar a otro puerto
```

### npm no funciona
Asegurarse de tener Node.js instalado:
```bash
node --version
npm --version
```

### La página no carga
1. Verificar que el servidor esté corriendo
2. Limpiar caché del navegador (Ctrl+Shift+Delete)
3. Revisar la consola del navegador (F12)

---

## 📚 Para más detalles
Ver archivo `README.md` en la raíz del proyecto

¡Listo para usar! 🎉
