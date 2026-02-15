# 🧪 GUÍA DE PRUEBAS - API REST

## 🚀 Antes de empezar
Asegúrate de que el servidor esté corriendo en `http://localhost:3000`

---

## 🛍️ PRUEBAS DE PRODUCTOS

### 1. Obtener todos los productos
```bash
curl http://localhost:3000/api/productos
```

**Respuesta esperada:**
```json
[
  { "id": 1, "nombre": "Laptop", "precio": 1200, "cantidad": 5 },
  { "id": 2, "nombre": "Mouse", "precio": 25, "cantidad": 50 },
  { "id": 3, "nombre": "Teclado", "precio": 75, "cantidad": 30 }
]
```

### 2. Obtener un producto específico
```bash
curl http://localhost:3000/api/productos/1
```

### 3. Crear un nuevo producto
```bash
curl -X POST http://localhost:3000/api/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Monitor",
    "precio": 350,
    "cantidad": 10
  }'
```

**Respuesta esperada:**
```json
{
  "mensaje": "Producto creado correctamente",
  "producto": {
    "id": 4,
    "nombre": "Monitor",
    "precio": 350,
    "cantidad": 10
  }
}
```

### 4. Actualizar un producto
```bash
curl -X PUT http://localhost:3000/api/productos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Laptop Gaming",
    "precio": 1500,
    "cantidad": 3
  }'
```

### 5. Eliminar un producto
```bash
curl -X DELETE http://localhost:3000/api/productos/1
```

---

## 👥 PRUEBAS DE CLIENTES

### 1. Obtener todos los clientes
```bash
curl http://localhost:3000/api/clientes
```

**Respuesta esperada:**
```json
[
  { "id": 1, "nombre": "Juan Pérez", "email": "juan@email.com", "telefono": "3001234567" },
  { "id": 2, "nombre": "María García", "email": "maria@email.com", "telefono": "3009876543" }
]
```

### 2. Obtener un cliente específico
```bash
curl http://localhost:3000/api/clientes/1
```

### 3. Crear un nuevo cliente
```bash
curl -X POST http://localhost:3000/api/clientes \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Carlos López",
    "email": "carlos@email.com",
    "telefono": "3005555555"
  }'
```

### 4. Actualizar un cliente
```bash
curl -X PUT http://localhost:3000/api/clientes/1 \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Juan Carlos Pérez",
    "email": "juancarlos@email.com",
    "telefono": "3009999999"
  }'
```

### 5. Eliminar un cliente
```bash
curl -X DELETE http://localhost:3000/api/clientes/1
```

---

## 📦 PRUEBAS DE INVENTARIO

### 1. Obtener inventario completo
```bash
curl http://localhost:3000/api/inventario
```

**Respuesta esperada:**
```json
[
  { "id": 1, "nombre": "Laptop", "precio": 1200, "cantidad": 5 },
  { "id": 2, "nombre": "Mouse", "precio": 25, "cantidad": 50 },
  { "id": 3, "nombre": "Teclado", "precio": 75, "cantidad": 30 }
]
```

### 2. Obtener stock de un producto
```bash
curl http://localhost:3000/api/inventario/1
```

**Respuesta esperada:**
```json
{
  "id": 1,
  "nombre": "Laptop",
  "cantidad": 5
}
```

### 3. Sumar cantidad (Agregar al inventario)
```bash
curl -X PUT http://localhost:3000/api/inventario/1 \
  -H "Content-Type: application/json" \
  -d '{
    "cantidad": 10,
    "operacion": "sumar"
  }'
```

**Respuesta esperada:**
```json
{
  "mensaje": "Se sumaron 10 unidades",
  "producto": {
    "id": 1,
    "nombre": "Laptop",
    "cantidadAnterior": 5,
    "cantidadActual": 15
  }
}
```

### 4. Restar cantidad (Vender)
```bash
curl -X PUT http://localhost:3000/api/inventario/1 \
  -H "Content-Type: application/json" \
  -d '{
    "cantidad": 2,
    "operacion": "restar"
  }'
```

### 5. Establecer cantidad (Ajuste directo)
```bash
curl -X PUT http://localhost:3000/api/inventario/1 \
  -H "Content-Type: application/json" \
  -d '{
    "cantidad": 100,
    "operacion": "establecer"
  }'
```

### 6. Obtener resumen del inventario
```bash
curl http://localhost:3000/api/inventario/resumen
```

### 7. Obtener productos con bajo inventario
```bash
curl "http://localhost:3000/api/inventario/bajo/cantidad?limite=20"
```

---

## 🔴 PRUEBAS DE VALIDACIÓN

### Intentar crear producto sin precio
```bash
curl -X POST http://localhost:3000/api/productos \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Monitor",
    "cantidad": 10
  }'
```

**Respuesta esperada (Error):**
```json
{
  "error": "Faltan campos requeridos (nombre, precio, cantidad)"
}
```

### Intentar crear cliente con email duplicado
```bash
curl -X POST http://localhost:3000/api/clientes \
  -H "Content-Type: application/json" \
  -d '{
    "nombre": "Otro Cliente",
    "email": "juan@email.com",
    "telefono": "3001111111"
  }'
```

**Respuesta esperada (Error):**
```json
{
  "error": "El email ya está registrado"
}
```

### Intentar vender más de lo disponible
```bash
curl -X PUT http://localhost:3000/api/inventario/1 \
  -H "Content-Type: application/json" \
  -d '{
    "cantidad": 1000,
    "operacion": "restar"
  }'
```

**Respuesta esperada (Error):**
```json
{
  "error": "No hay suficiente inventario. Disponible: X"
}
```

---

## 💡 HERRAMIENTAS RECOMENDADAS

### Postman
- Descarga: https://www.postman.com/downloads/
- Importa los ejemplos de curl
- Guarda tus pruebas en colecciones

### Insomnia
- Descarga: https://insomnia.rest/
- Interfaz amigable
- Soporte GraphQL

### VS Code - REST Client Extension
```
Extension ID: humao.rest-client
```

Crea archivo `.http`:
```
@baseUrl = http://localhost:3000

### Obtener productos
GET {{baseUrl}}/api/productos

### Crear producto
POST {{baseUrl}}/api/productos
Content-Type: application/json

{
  "nombre": "Monitor",
  "precio": 350,
  "cantidad": 10
}
```

---

## 🧪 TEST PLAN RECOMENDADO

1. ✅ Obtener datos iniciales
2. ✅ Crear nuevo producto
3. ✅ Crear nuevo cliente
4. ✅ Editar producto
5. ✅ Editar cliente
6. ✅ Actualizar inventario (sumar)
7. ✅ Actualizar inventario (restar)
8. ✅ Intentar operación inválida (validación)
9. ✅ Eliminar producto
10. ✅ Eliminar cliente

---

## 📊 CÓDIGOS DE RESPUESTA HTTP

| Código | Significado | Ejemplo |
|--------|------------|---------|
| 200 | OK - Éxito | GET exitoso |
| 201 | Created - Creado | POST exitoso |
| 400 | Bad Request - Datos inválidos | Campo faltante |
| 404 | Not Found - No existe | ID no encontrado |
| 500 | Server Error - Error interno | Error del servidor |

---

## 🔍 DEBUGGING

### Ver la respuesta completa con headers
```bash
curl -i http://localhost:3000/api/productos
```

### Ver solo headers
```bash
curl -I http://localhost:3000/api/productos
```

### Ver el cuerpo de la petición
```bash
curl -v http://localhost:3000/api/productos
```

---

¡Listo para probar la API! 🚀
