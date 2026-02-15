-- ============================================
-- SCRIPT SQL - CREAR BASE DE DATOS Y TABLAS
-- ============================================
-- Sistema de Tienda - MySQL

-- 1️⃣  CREAR BASE DE DATOS
CREATE DATABASE IF NOT EXISTS tienda;
USE tienda;

-- 2️⃣  CREAR TABLA PRODUCTOS
CREATE TABLE IF NOT EXISTS productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  cantidad INT DEFAULT 0 NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 3️⃣  CREAR TABLA CLIENTES
CREATE TABLE IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 4️⃣  INSERTAR DATOS DE EJEMPLO EN PRODUCTOS
INSERT INTO productos (nombre, precio, cantidad) VALUES
('Laptop', 1200.00, 5),
('Mouse', 25.00, 50),
('Teclado', 75.00, 30),
('Monitor', 350.00, 10),
('Cable USB', 15.00, 100);

-- 5️⃣  INSERTAR DATOS DE EJEMPLO EN CLIENTES
INSERT INTO clientes (nombre, email, telefono) VALUES
('Juan Pérez', 'juan@email.com', '3001234567'),
('María García', 'maria@email.com', '3009876543'),
('Carlos López', 'carlos@email.com', '3005555555');

-- ============================================
-- VERIFICAR DATOS INSERTADOS
-- ============================================

-- Ver productos
SELECT * FROM productos;

-- Ver clientes
SELECT * FROM clientes;

-- ============================================
-- ÍNDICES ÚTILES (Opcional pero recomendado)
-- ============================================

-- Índice en email para búsquedas rápidas
CREATE UNIQUE INDEX idx_email ON clientes(email);

-- Índice en nombre para búsquedas
CREATE INDEX idx_nombre_producto ON productos(nombre);
CREATE INDEX idx_nombre_cliente ON clientes(nombre);
