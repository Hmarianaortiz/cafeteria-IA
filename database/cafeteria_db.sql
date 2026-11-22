-- Script de creación de la base de datos cafeteria_db

CREATE DATABASE IF NOT EXISTS cafeteria_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cafeteria_db;

-- Tabla: usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    rol ENUM('cliente', 'admin') NOT NULL DEFAULT 'cliente',
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla: productos
CREATE TABLE IF NOT EXISTS productos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    precio DECIMAL(10, 2) NOT NULL,
    categoria ENUM('Bebidas', 'Snacks', 'Comida') NOT NULL,
    imagen_url VARCHAR(255) DEFAULT '',
    disponible BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla: ordenes
CREATE TABLE IF NOT EXISTS ordenes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    estado ENUM('Pendiente', 'En Preparación', 'Entregado') NOT NULL DEFAULT 'Pendiente',
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla: detalles_orden
CREATE TABLE IF NOT EXISTS detalles_orden (
    id INT AUTO_INCREMENT PRIMARY KEY,
    orden_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (orden_id) REFERENCES ordenes(id) ON DELETE CASCADE,
    FOREIGN KEY (producto_id) REFERENCES productos(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos iniciales: usuarios
INSERT INTO usuarios (nombre, email, password, rol) VALUES
    ('Administrador', 'admin@cafeteria.com', 'admin123', 'admin'),
    ('Estudiante Prueba', 'cliente@buap.mx', '123456', 'cliente');

-- Datos iniciales: productos (precios en pesos mexicanos, MXN)
INSERT INTO productos (nombre, descripcion, precio, categoria, imagen_url, disponible) VALUES
    ('Café Americano', 'Taza de café americano recién hecho 16oz', 25.00, 'Bebidas', '', TRUE),
    ('Capuchino', 'Café expreso con leche vaporizada y espuma', 35.00, 'Bebidas', '', TRUE),
    ('Sándwich de Pollo', 'Sándwich de pechuga de pollo a la plancha con vegetales', 45.00, 'Comida', '', TRUE),
    ('Chilaquiles', 'Totopos bañados en salsa verde o roja con crema, queso y pollo', 55.00, 'Comida', '', TRUE),
    ('Papas Fritas', 'Porción individual de papas a la francesa crujientes', 30.00, 'Snacks', '', TRUE),
    ('Galletas', 'Paquete de galletas artesanales con chispas de chocolate', 20.00, 'Snacks', '', TRUE);
