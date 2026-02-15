# 🗄️ CONFIGURACIÓN DE BASE DE DATOS MYSQL

## 📋 Requisitos Previos

1. **Tener MySQL instalado** - [Descargar MySQL](https://www.mysql.com/downloads/)
2. **phpMyAdmin** (opcional, para interface gráfica)
3. **MySQL Client** o **MySQL Workbench**

---

## 🚀 PASOS PARA CONFIGURAR

### **PASO 1: Verificar que MySQL esté corriendo**

#### En Windows:
```bash
# Abrir PowerShell como administrador y ejecutar:
Get-Service | findstr MySQL
```

Si no está activo, iniciar el servicio:
```bash
net start MySQL80  # Cambiar 80 por tu versión
```

#### En Mac/Linux:
```bash
# Verificar si está corriendo
sudo systemctl status mysql

# Si no está, iniciarlo
sudo systemctl start mysql
```

---

### **PASO 2: Conectarse a MySQL**

```bash
# Abrir terminal/CMD y ejecutar:
mysql -u root -p

# Te pedirá contraseña, déjala vacía si no tienes
```

---

### **PASO 3: Ejecutar el script SQL**

Una vez dentro de MySQL, ejecutar el archivo SQL:

#### Opción A: Desde la línea de comandos
```bash
mysql -u root -p < DATABASE.sql
```

#### Opción B: Dentro del cliente MySQL
```sql
SOURCE DATABASE.sql;
-- O si está en otra carpeta:
SOURCE "ruta/completa/DATABASE.sql";
```

#### Opción C: Usando phpMyAdmin
1. Abrir http://localhost/phpmyadmin
2. Ir a la pestaña "Importar"
3. Seleccionar el archivo `DATABASE.sql`
4. Hacer clic en "Continuar"

---

### **PASO 4: Verificar que se creó correctamente**

```sql
-- Ver bases de datos
SHOW DATABASES;

-- Usar la base de datos tienda
USE tienda;

-- Ver tablas
SHOW TABLES;

-- Ver productos
SELECT * FROM productos;

-- Ver clientes
SELECT * FROM clientes;
```

---

## 🔧 CONFIGURACIÓN EN EL ARCHIVO db.js

Si necesitas cambiar usuario, contraseña o host, editar el archivo:

**`src/config/db.js`**

```javascript
const connection = mysql.createConnection({
  host: 'localhost',      // ← Cambiar si MySQL está en otro servidor
  user: 'root',           // ← Tu usuario MySQL
  password: '',           // ← Tu contraseña (dejar vacía si no tienes)
  database: 'tienda',     // ← Nombre de la BD
  // ... resto de config
});
```

---

## ⚠️ PROBLEMAS COMUNES

### ❌ "Error: connect ECONNREFUSED"
**Solución:** MySQL no está corriendo
```bash
# Windows
net start MySQL80

# Mac/Linux
sudo systemctl start mysql
```

### ❌ "Access denied for user 'root'@'localhost'"
**Solución:** Contraseña incorrecta o usuario no existe
```bash
# Probar con contraseña
mysql -u root -p

# O crear usuario
mysql -u root
> CREATE USER 'tienda'@'localhost' IDENTIFIED BY 'password123';
> GRANT ALL PRIVILEGES ON tienda.* TO 'tienda'@'localhost';
> FLUSH PRIVILEGES;
```

### ❌ "Unknown database 'tienda'"
**Solución:** No se ejecutó el script SQL
```bash
# Ejecutar nuevamente
mysql -u root -p < DATABASE.sql

# O manually:
mysql -u root -p
> CREATE DATABASE tienda;
> USE tienda;
> SOURCE DATABASE.sql;
```

### ❌ "Table 'tienda.productos' doesn't exist"
**Solución:** Ejecutar el script SQL completo
```sql
USE tienda;
SOURCE DATABASE.sql;
```

---

## 📊 ESTRUCTURA DE TABLAS

### Tabla: `productos`
```
┌────┬──────────┬────────┬──────────┬────────────────┐
│ id │ nombre   │ precio │ cantidad │ created_at     │
├────┼──────────┼────────┼──────────┼────────────────┤
│ 1  │ Laptop   │ 1200   │ 5        │ 2026-02-15...  │
│ 2  │ Mouse    │ 25     │ 50       │ 2026-02-15...  │
│ 3  │ Teclado  │ 75     │ 30       │ 2026-02-15...  │
└────┴──────────┴────────┴──────────┴────────────────┘
```

### Tabla: `clientes`
```
┌────┬──────────────┬─────────────────┬────────────┐
│ id │ nombre       │ email           │ telefono   │
├────┼──────────────┼─────────────────┼────────────┤
│ 1  │ Juan Pérez   │ juan@email.com  │ 3001234567 │
│ 2  │ María García │ maria@email.com │ 3009876543 │
└────┴──────────────┴─────────────────┴────────────┘
```

---

## 🔑 CREDENCIALES COMUNES

| Parámetro | Valor Común |
|-----------|------------|
| Host      | localhost  |
| Usuario   | root       |
| Contraseña| (vacía)    |
| Puerto    | 3306       |
| BD        | tienda     |

---

## 🧪 PRUEBAS RÁPIDAS

### Consulta para verificar conexión
```sql
SELECT 1 AS conexion_exitosa;
```

### Insertar un producto de prueba
```sql
INSERT INTO productos (nombre, precio, cantidad) 
VALUES ('Producto Test', 99.99, 1);

SELECT * FROM productos ORDER BY id DESC LIMIT 1;
```

### Contar registros
```sql
SELECT COUNT(*) as total_productos FROM productos;
SELECT COUNT(*) as total_clientes FROM clientes;
```

---

## 📱 conexión Local vs Remota

### Local (Local)
```javascript
host: 'localhost' o '127.0.0.1'
```

### Remoto (Servidor externo)
```javascript
host: '192.168.1.100' // o IP del servidor
port: 3306           // puerto del servidor
```

---

## 🔐 SEGURIDAD EN PRODUCCIÓN

Para producción, **cambiar las credenciales**:

```javascript
// ❌ NO hacer esto en producción
password: 'root'

// ✅ Hacer esto
password: process.env.DB_PASSWORD
```

Usar variables de entorno:

```javascript
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'tienda'
});
```

---

## 🆘 SOPORTE

Si tienes problemas:

1. Verificar que MySQL esté corriendo
2. Verificar credenciales en `src/config/db.js`
3. Ejecutar nuevamente `DATABASE.sql`
4. Ver logs del servidor: `npm start`
5. Revisar errores en la consola del navegador (F12)

---

¡Base de datos lista para usar! 🎉
