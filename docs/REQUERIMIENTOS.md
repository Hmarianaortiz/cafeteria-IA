# REQUERIMIENTOS MYCAFETERIA

## Requerimientos Funcionales

- **RF-01 Autenticación de Usuarios:** registro e inicio de sesión para clientes y administrador, validación de errores en español y cierre de sesión.
- **RF-02 Navegación del Menú:** visualización de productos activos, filtros por categoría (Todas, Bebidas, Snacks, Comida) y tarjetas con imagen.
- **RF-03 Gestión del Carrito:** añadir productos con modal de confirmación, modificar cantidad, eliminar, cálculo de subtotal/total y confirmación sencilla de pedido.
- **RF-04 Seguimiento de Orden e Historial:** consulta de órdenes activas (Pendiente -> En Preparación) y vista de Historial (Entregado) con filtros por periodo (Hoy, Ayer, Esta semana, Todos).
- **RF-05 Panel de Administrador (Menú):** agregar productos con vista previa en vivo y subida local de imágenes, editar existentes y eliminar mediante desactivación lógica (disponible = FALSE).
- **RF-06 Panel de Administrador (Órdenes):** visualizar pedidos activos, filtrar por estado, actualizar estatus y consultar historial entregado.

## Requerimientos No Funcionales

- **RNF-01 Rediseño Visual (UI/UX):** interfaz moderna y responsiva (sidebar en escritorio y drawer en móvil) en HTML5, CSS3 y JavaScript puro.
- **RNF-02 Persistencia de Datos:** base de datos MySQL (cafeteria_db) con las 4 tablas (usuarios, productos, ordenes y detalles_orden) conectada con Python y Flask.
- **RNF-03 Desarrollo por Agentes de IA:** generación y refactorización con OpenCode (Big Pickle).
- **RNF-04 Testing Automatizado por IA:** pruebas con Pytest.
- **RNF-05 Control de Versiones:** Git y GitHub.

## Matriz de Trazabilidad

| ID | Requerimiento | Tipo | Origen | Destino / Verificación |
|----|---------------|------|--------|------------------------|
| RF-01 | Autenticación de Usuarios | Funcional | Registro e inicio de sesión para clientes y administrador, validación de errores en español y cierre de sesión | Módulo de autenticación (Flask) y vistas de login/registro |
| RF-02 | Navegación del Menú | Funcional | Visualización de productos activos, filtros por categoría y tarjetas con imagen | Vista de menú y consulta de productos activos |
| RF-03 | Gestión del Carrito | Funcional | Añadir productos con modal de confirmación, modificar cantidad, eliminar, cálculo de subtotal/total y confirmación de pedido | Carrito en JavaScript y creación de orden en Flask |
| RF-04 | Seguimiento de Orden e Historial | Funcional | Consulta de órdenes activas (Pendiente -> En Preparación) e Historial (Entregado) con filtros por periodo | Vistas de seguimiento e historial con filtros |
| RF-05 | Panel de Administrador (Menú) | Funcional | Agregar productos con vista previa en vivo y subida local de imágenes, editar y desactivación lógica (disponible = FALSE) | Panel admin de productos y tabla productos |
| RF-06 | Panel de Administrador (Órdenes) | Funcional | Visualizar pedidos activos, filtrar por estado, actualizar estatus y consultar historial entregado | Panel admin de órdenes y tablas ordenes/detalles_orden |
| RNF-01 | Rediseño Visual (UI/UX) | No Funcional | Interfaz moderna y responsiva (sidebar/drawer) en HTML5, CSS3 y JavaScript puro | Plantillas HTML, CSS y scripts del frontend |
| RNF-02 | Persistencia de Datos | No Funcional | Base de datos MySQL (cafeteria_db) con 4 tablas conectada con Python y Flask | Esquema SQL y capa de datos de la aplicación |
| RNF-03 | Desarrollo por Agentes de IA | No Funcional | Generación y refactorización con OpenCode (Big Pickle) | Historial de commits y configuración de OpenCode |
| RNF-04 | Testing Automatizado por IA | No Funcional | Pruebas con Pytest | Suite de pruebas automatizadas |
| RNF-05 | Control de Versiones | No Funcional | Git y GitHub | Repositorio Git y su historial remoto |
