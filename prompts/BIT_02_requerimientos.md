# BIT_02_requerimientos

---

## Prompt #3

**Fecha**: 2026-11-20

**Número**: #3

**Título**: Creación de REQUERIMIENTOS.md con matriz de trazabilidad

**Objetivo**: Generar el archivo de requerimientos completo con todos los requisitos funcionales y no funcionales del proyecto MyCafeteria, incluyendo la matriz de trazabilidad final.

**Archivos generados**:
- Archivo: docs/REQUERIMIENTOS.md

**Observaciones**: Se creó el archivo REQUERIMIENTOS.md con 6 requerimientos funcionales (RF-01 a RF-06) relacionados con autenticación, navegación, carrito, seguimiento y paneles administrativos, más 5 requerimientos no funcionales (RNF-01 a RNF-05) que incluyen rediseño visual, persistencia de datos en MySQL, desarrollo por agentes de IA, testing automatizado y control de versiones.

---

Usa tu herramienta de escritura para crear el archivo docs/REQUERIMIENTOS.md con el título "# REQUERIMIENTOS MYCAFETERIA", incluyendo una Matriz de Trazabilidad al final y estos puntos exactos:

Requerimientos Funcionales:
- RF-01 Autenticación de Usuarios: registro e inicio de sesión para clientes y administrador, validación de errores y cierre de sesión.
- RF-02 Navegación del Menú: visualización de productos activos, filtros por categoría (Todos, Bebidas, Snacks, Comida) y vista de detalle.
- RF-03 Gestión del Carrito: añadir productos, modificar cantidad, eliminar con confirmación, cálculo de subtotal/total y confirmación sencilla de pedido.
- RF-04 Seguimiento de Orden: consulta de estatus por etapas (Pendiente -> En Preparación -> Entregado) con opción para verificar estado.
- RF-05 Panel de Administrador (Menú): agregar productos, editar existentes y activar/desactivar disponibilidad.
- RF-06 Panel de Administrador (Órdenes): visualizar pedidos, filtrar por estado y fecha, y actualizar estatus.

Requerimientos No Funcionales:
- RNF-01 Rediseño Visual (UI/UX): interfaz moderna y responsiva en HTML5, CSS3 y JavaScript puro.
- RNF-02 Persistencia de Datos: base de datos MySQL (cafeteria_db) con las 4 tablas (usuarios, productos, ordenes y detalles_orden) conectada con Python y Flask.
- RNF-03 Desarrollo por Agentes de IA: generación y refactorización local con OpenCode y Ollama (qwen3.5:4b).
- RNF-04 Testing Automatizado por IA: pruebas con Pytest.
- RNF-05 Open Code y Control de Versiones: Git y GitHub.
---

## Prompt #4

**Fecha**: 2026-11-20

**Número**: #4

**Título**: Creación de bitácora de requerimientos para fase inicial

**Objetivo**: Registrar en formato estándar la ejecución de esta sesión con ambos prompts documentados secuencialmente.

**Archivos generados**:
- Archivo: prompts/BIT_02_requerimientos.md

**Observaciones**: Se creó el archivo de bitácora siguiendo estructura estandarizada con los prompts #3 y #4 completamente registrados incluyendo sus bloques de prompt exacto en su lugar correspondiente.

---

Usa tu herramienta de escritura para crear el archivo prompts/BIT_02_requerimientos.md registrando en orden los 2 prompts de esta fase:
1. Prompt #3 (creación de docs/REQUERIMIENTOS.md).
2. Prompt #4 (este mismo prompt de creación de esta bitácora).

Usa exactamente esta estructura para cada uno:
- Fecha: coloca automáticamente la fecha actual del sistema.
- Número: #3 y #4 respectivamente.
- Título, Objetivo, Archivos generados y Observaciones: llénalos tú automáticamente con lo que se ejecutó.
- Prompt Exacto: colócalo dentro de cada prompt (no al final del archivo) dejando únicamente un bloque de código con el texto: [PEGAR PROMPT EXACTO AQUÍ]
