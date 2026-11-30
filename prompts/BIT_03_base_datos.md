# Bitácora de Desarrollo - Fase 03: Base de Datos

---

## Prompt #5

- **Fecha:** Sat Nov 21 2026
- **Número:** #5
- **Título:** Creación inicial del archivo database/cafeteria_db.sql
- **Objetivo:** Crear el script SQL para MySQL con la base de datos "cafeteria_db" incluyendo 4 tablas (usuarios, productos, ordenes, detalles_orden) con sus relaciones foráneas y 2 usuarios + 6 productos en prueba.
- **Archivos generados:** database/cafeteria_db.sql
- **Observaciones:** Script creado con CREATE DATABASE IF NOT EXISTS, 4 tablas con llaves primarias AUTO_INCREMENT, ENUMs adecuados, y Foráneas con ON DELETE CASCADE donde aplica.

**Prompt Exacto:**
```
Usa tu herramienta de escritura para crear el archivo database/cafeteria_db.sql para MySQL con la base de datos llamada "cafeteria_db" (incluyendo CREATE DATABASE IF NOT EXISTS y USE cafeteria_db).

Crea exactamente estas 4 tablas con sus llaves primarias y foráneas:
1. usuarios: id (AUTO_INCREMENT), nombre, email (UNIQUE), password, rol (ENUM 'cliente', 'admin' por defecto 'cliente'), fecha_registro (TIMESTAMP).
2. productos: id (AUTO_INCREMENT), nombre, descripcion, precio (DECIMAL 10,2), categoria (ENUM 'Bebidas', 'Snacks', 'Comida'), imagen_url (VARCHAR opcional), disponible (BOOLEAN por defecto TRUE).
3. ordenes: id (AUTO_INCREMENT), usuario_id (FK a usuarios), total (DECIMAL 10,2), estado (ENUM 'Pendiente', 'En Preparación', 'Entregado' por defecto 'Pendiente'), fecha_creacion (TIMESTAMP).
4. detalles_orden: id (AUTO_INCREMENT), orden_id (FK a ordenes con ON DELETE CASCADE), producto_id (FK a productos), cantidad (INT), precio_unitario (DECIMAL 10,2).

Al final del script agrega datos de prueba (INSERT):
- 1 usuario administrador y 1 usuario cliente.
- 6 productos repartidos entre Bebidas, Snacks y Comida (por ejemplo: Café Americano, Capuchino, Sándwich de Pollo, Chilaquiles, Papas Fritas, Galletas).
```

---

## Prompt #6

- **Fecha:** Sat Nov 21 2026
- **Número:** #6
- **Título:** Corrección de precios a MXN y descripciones de productos
- **Objetivo:** Sobrescribir el archivo database/cafeteria_db.sql manteniendo la estructura original pero corrigiendo los INSERT de productos para usar precios realistas en pesos mexicanos (MXN) y descripciones más detalladas.
- **Archivos generados:** database/cafeteria_db.sql
- **Observaciones:** Se actualizaron 6 productos con nuevos precios en MXN (ranging from $20 to $55), descripciones más completas, manteniendo la misma estructura de tablas y usuarios de prueba.

**Prompt Exacto:**
```
Sobrescribe el archivo database/cafeteria_db.sql manteniendo exactamente la misma estructura de las 4 tablas y los usuarios de prueba, pero corrige los INSERT de la tabla productos para que tengan precios realistas en pesos mexicanos (MXN) y descripciones correctas:
- Café Americano: 'Taza de café americano recién hecho 16oz', precio 25.00, Bebidas
- Capuchino: 'Café expreso con leche vaporizada y espuma', precio 35.00, Bebidas
- Sándwich de Pollo: 'Sándwich de pechuga de pollo a la plancha con vegetales', precio 45.00, Comida
- Chilaquiles: 'Totopos bañados en salsa verde o roja con crema, queso y pollo', precio 55.00, Comida
- Papas Fritas: 'Porción individual de papas a la francesa crujientes', precio 30.00, Snacks
- Galletas: 'Paquete de galletas artesanales con chispas de chocolate', precio 20.00, Snacks
```

---

## Prompt #7

- **Fecha:** Sat Nov 21 2026
- **Número:** #7
- **Título:** Creación de archivo prompts/BIT_03_base_datos.md registrando los prompts de la fase
- **Objetivo:** Registra en un archivo markdown los 3 prompts ejecutados durante esta fase de base de datos, incluyendo fecha automática, número, título, objetivo, archivos generados y observaciones para cada uno.
- **Archivos generados:** prompts/BIT_03_base_datos.md
- **Observaciones:** Archivo bitácora creado con la estructura estándar: Fecha (automática), Número (#5, #6, #7), Título, Objetivo, Archivos generados, Observaciones y bloque de código para el Prompt Exacto en cada entrada.

**Prompt Exacto:**
```
Usa tu herramienta de escritura para crear el archivo prompts/BIT_03_base_datos.md registrando en orden los 3 prompts de esta fase:
1. Prompt #5 (creación inicial de database/cafeteria_db.sql).
2. Prompt #6 (corrección de precios a MXN y descripciones de productos en database/cafeteria_db.sql).
3. Prompt #7 (este mismo prompt de creación de esta bitácora).

Usa exactamente esta estructura para cada uno:
- Fecha: coloca automáticamente la fecha actual del sistema.
- Número: #5, #6 y #7 respectivamente.
- Título, Objetivo, Archivos generados y Observaciones: llénalos tú automáticamente con lo que se ejecutó.
- Prompt Exacto: colócalo dentro de cada prompt (no al final del archivo) dejando únicamente un bloque de código con el texto: [PEGAR PROMPT EXACTO AQUÍ]
```

---
