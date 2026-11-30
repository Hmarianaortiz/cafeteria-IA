Bitácora de Prompts — Fase 05 (Frontend)

Stack real del frontend: HTML5 semántico, CSS3 puro y JavaScript vanilla. Sin frameworks ni librerías de UI (React, Angular, Bootstrap, Tailwind). Toda la comunicación se realiza mediante fetch() con la API Flask en http://127.0.0.1:5000 y la sesión se guarda en localStorage bajo la clave "usuario_cafeteria".

Agente / Modelo utilizado en toda la fase: OpenCode (Big Pickle).

#17 - Creación de src/frontend/index.html (estructura semántica con header, menú, filtros, vista de órdenes, panel admin y modales de carrito y auth)

Fecha: 2026-11-21

Número: #17

Agente / Modelo: OpenCode (Big Pickle)

Título: Creación de src/frontend/index.html

Objetivo: Construir la estructura HTML5 semántica completa de la aplicación web de la cafetería, con enlace a styles.css en el <head> y a app.js con defer al final del <body>.

Archivos generados: src/frontend/index.html

Observaciones: Se incluyeron el <header> con navegación, carrito y zona de usuario; #vista-menu con filtros data-categoria y #grid-productos; #vista-ordenes; #vista-admin con #form-producto; y los modales #modal-carrito y #modal-auth. HTML5 semántico y limpio, sin CSS ni JavaScript inline.

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo src/frontend/index.html en español para una aplicación web de cafetería moderna.

Reglas obligatorias:
- Enlaza <link rel="stylesheet" href="styles.css"> en el <head> y <script src="app.js" defer></script> al final del <body>.
- No pongas CSS ni JavaScript inline; solo HTML5 semántico y limpio.

Incluye exactamente estas secciones con sus IDs para conectarlas después desde app.js:
1. <header>: nombre de la cafetería ("Cafetería BUAP"), botones de navegación ("Menú", "Mis Órdenes", "Panel Admin" con id="btn-nav-admin" oculto por defecto), contador de carrito (<button id="btn-carrito">Carrito (<span id="carrito-count">0</span>)</button>) y zona de usuario (<span id="usuario-info"></span> + <button id="btn-abrir-auth">Iniciar Sesión</button> + <button id="btn-logout" class="hidden">Salir</button>).
2. Sección de Menú (<section id="vista-menu">):
   - Botones de filtro por categoría con atributo data-categoria: "Todas" (""), "Bebidas", "Snacks", "Comida".
   - Contenedor <div id="grid-productos" class="grid-productos"></div> donde JS renderizará las tarjetas.
3. Sección de Órdenes (<section id="vista-ordenes" class="hidden">):
   - Contenedor <div id="lista-ordenes"></div> para mostrar las órdenes del usuario (o todas si es admin, con selector de estado).
4. Sección Panel Admin (<section id="vista-admin" class="hidden">):
   - Formulario <form id="form-producto"> para crear un producto con inputs: nombre, descripcion, precio, categoria (select: Bebidas, Snacks, Comida) e imagen_url, y botón "Agregar Producto".
5. Modal de Carrito (<div id="modal-carrito" class="modal hidden">):
   - Lista <div id="carrito-items"></div>, total <span id="carrito-total">$0.00</span>, botón <button id="btn-confirmar-orden">Confirmar Pedido</button> y botón cerrar.
6. Modal de Auth (<div id="modal-auth" class="modal hidden">):
   - Formulario <form id="form-login"> (email, password) y formulario <form id="form-register" class="hidden"> (nombre, email, password), con botones para alternar entre Login y Registro.


#17.1 - Corrección de src/frontend/index.html (ajuste de opciones de #selector-estado a Pendiente, En Preparación y Entregado; cambio de #producto-imagen-url a type="text" sin required)

Fecha: 2026-11-21

Número: #17.1

Agente / Modelo: OpenCode (Big Pickle)

Título: Corrección de src/frontend/index.html

Objetivo: Alinear el select de estados con los valores de la base de datos y hacer opcional el campo de URL de imagen del formulario de productos.

Archivos generados: src/frontend/index.html (modificación)

Observaciones: #selector-estado quedó con exactamente cuatro opciones: Todas, Pendiente, En Preparación y Entregado. #producto-imagen-url cambió de type="url" a type="text" y se le quitó el atributo required. El resto del archivo se mantuvo sin cambios.

Prompt Exacto:

Edita src/frontend/index.html haciendo únicamente estos 2 cambios:
1. Dentro de <select id="selector-estado">, deja exactamente estas 4 opciones para que coincidan con la base de datos:
   - <option value="">Todas</option>
   - <option value="Pendiente">Pendiente</option>
   - <option value="En Preparación">En Preparación</option>
   - <option value="Entregado">Entregado</option>
2. En el input id="producto-imagen-url", cambia type="url" por type="text" y quita el atributo required.


#18 - Creación inicial de src/frontend/styles.css (paleta cálida de cafetería con variables CSS, Flexbox, CSS Grid responsivo y estilos de modales)

Fecha: 2026-11-21

Número: #18

Agente / Modelo: OpenCode (Big Pickle)

Título: Creación inicial de src/frontend/styles.css

Objetivo: Dar estilo moderno, limpio y responsivo a todos los elementos del HTML con una paleta cálida de cafetería.

Archivos generados: src/frontend/styles.css

Observaciones: CSS3 puro, sin frameworks. Variables CSS en :root (#FAF7F2, #FFFFFF, #4A2C2A, #C87D55, #2B2118, #E6DDD3), clase .hidden { display: none !important; }, header Flexbox adaptable a móvil, .grid-productos con repeat(auto-fill, minmax(250px, 1fr)), tarjetas .producto-card, filtros, formularios, badges de órdenes y modales centrados con flexbox.

Prompt Exacto:

Usa tu herramienta de escritura para crear src/frontend/styles.css con un diseño moderno, limpio y responsivo para "Cafetería BUAP" que dé estilo a todos los elementos de src/frontend/index.html.

Requisitos de diseño:
- Paleta cálida de cafetería usando variables CSS (:root): fondo claro (#FAF7F2), tarjetas blancas (#FFFFFF), café oscuro principal (#4A2C2A), acento caramelo (#C87D55), texto oscuro (#2B2118) y bordes suaves (#E6DDD3).
- Clase obligatoria .hidden { display: none !important; } para ocultar vistas y modales.
- <header> fijo o limpio con Flexbox (título a la izquierda, navegación al centro y botones de carrito/usuario a la derecha) que se adapte bien a móvil.
- .grid-productos con CSS Grid responsivo (repeat(auto-fill, minmax(250px, 1fr))) y tarjetas (.producto-card) con sombra suave, imagen de altura fija (object-fit: cover), precio destacado y botón de agregar al carrito.
- Estilos para .filtros y botón activo (.filtro-btn.activo), formularios de #vista-admin y tarjetas de órdenes (#lista-ordenes) con badges de estado.
- Estilos para .modal (fondo oscuro semitransparente centrado con flexbox) y .modal-contenido (caja blanca redondeada con sombra).


#19 - Creación de src/frontend/app.js (conexión completa con fetch a /api/productos, /api/auth/login, /api/auth/register y /api/ordenes, carrito, sesión y validación con node --check)

Fecha: 2026-11-21

Número: #19

Agente / Modelo: OpenCode (Big Pickle)

Título: Creación de src/frontend/app.js

Objetivo: Conectar todos los elementos del HTML con el backend Flask mediante JavaScript vanilla, implementando catálogo, carrito, autenticación, órdenes y panel admin.

Archivos generados: src/frontend/app.js

Observaciones: JavaScript puro, sin librerías externas. Constante API_URL = "http://127.0.0.1:5000"; sesión persistida en localStorage con la clave "usuario_cafeteria"; estado global usuarioActual y carrito. Se usaron fetch() a /api/productos, /api/auth/login, /api/auth/register, /api/ordenes y /api/ordenes/:id/estado. Sintaxis verificada con node --check sin errores.

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo src/frontend/app.js en JavaScript puro (sin librerías externas) que conecte todos los elementos de src/frontend/index.html con el backend Flask en http://127.0.0.1:5000.

Requisitos obligatorios:
1. Constante API_URL = "http://127.0.0.1:5000".
2. Estado global:
   - usuarioActual: cargado desde localStorage (clave "usuario_cafeteria").
   - carrito: arreglo de objetos { producto_id, nombre, precio_unitario, cantidad }.
3. Navegación entre vistas (#btn-nav-menu, #btn-nav-ordenes, #btn-nav-admin) mostrando/ocultando con la clase "hidden" las secciones #vista-menu, #vista-ordenes y #vista-admin.
   - Si usuarioActual tiene rol === "admin", mostrar #btn-nav-admin; si no, ocultarlo.
4. Catálogo de productos:
   - Función cargarProductos(categoria = "") que haga GET a `${API_URL}/api/productos` (si hay categoría, agregar `?categoria=${encodeURIComponent(categoria)}`).
   - Renderizar tarjetas dentro de #grid-productos con imagen (si falla la carga con onerror, usar un placeholder SVG o imagen por defecto para que no salga rota), nombre, descripción, categoría, precio formateado con parseFloat(p.precio).toFixed(2) y botón "Agregar al carrito".
   - Conectar los botones .filtro-btn (usando data-categoria) para filtrar y marcar el botón activo con la clase "activo".
5. Carrito (#modal-carrito, #btn-carrito, #btn-cerrar-carrito, #carrito-items, #carrito-count, #carrito-total):
   - Permitir agregar productos, sumar/restar cantidad o eliminar del carrito, y actualizar contador y total en tiempo real.
   - Botón #btn-confirmar-orden: si no hay usuarioActual, abrir #modal-auth y avisar con alert. Si hay sesión, enviar POST a `${API_URL}/api/ordenes` con { usuario_id: usuarioActual.id, items: carrito }. Si responde 201, vaciar carrito, cerrar modal, avisar éxito y cargar órdenes.
6. Autenticación (#modal-auth, #btn-abrir-auth, #btn-cerrar-auth, #btn-logout, #form-login, #form-register, #btn-mostrar-register, #btn-mostrar-login):
   - Login: POST a `${API_URL}/api/auth/login` con { email, password }. Guardar respuesta en localStorage y actualizar UI (#usuario-info).
   - Registro: POST a `${API_URL}/api/auth/register` con { nombre, email, password }. Guardar respuesta en localStorage y actualizar UI.
   - Logout: limpiar localStorage, resetear usuarioActual y regresar a la vista Menú.
7. Órdenes (#vista-ordenes, #lista-ordenes, #selector-estado):
   - Función cargarOrdenes() que haga GET a `${API_URL}/api/ordenes` (si no es admin, filtrar con `?usuario_id=${usuarioActual.id}`; si #selector-estado tiene valor, agregar `estado=...`).
   - Mostrar cada orden con ID, cliente, fecha, total y estado. Si el usuario es admin, mostrar un <select> con "Pendiente", "En Preparación", "Entregado" que al cambiar envíe PUT a `${API_URL}/api/ordenes/${orden.id}/estado` con { estado }.
8. Panel Admin (#form-producto):
   - Al enviar, hacer POST a `${API_URL}/api/productos` con nombre, descripcion, precio (parseFloat), categoria e imagen_url. Limpiar formulario, avisar éxito y recargar productos.
9. Al cargar el DOM (DOMContentLoaded), actualizar UI de sesión y ejecutar cargarProductos().


#20 - Mejoras de UX en index.html, styles.css y app.js (reemplazo de alert() por notificaciones Toast, modales sin doble borde, etiquetas dinámicas "Órdenes" y "Agregar Producto" para admin, y ocultamiento de carrito para rol admin)

Fecha: 2026-11-21

Número: #20

Agente / Modelo: OpenCode (Big Pickle)

Título: Mejoras de UX en index.html, styles.css y app.js

Objetivo: Modernizar las notificaciones, limpiar el diseño de los modales y adaptar textos y controles según el rol del usuario.

Archivos generados: src/frontend/index.html, src/frontend/styles.css, src/frontend/app.js (modificaciones)

Observaciones: Se agregó #toast-container y la función mostrarToast(mensaje, tipo) con variantes .toast-exito, .toast-error y .toast-info, eliminando por completo los alert(). Los formularios de auth dentro de .modal-contenido perdieron borde, sombra y padding duplicado; los botones de cierre pasaron a ser una ✕ limpia. Para administradores se oculta #btn-carrito, se muestran las etiquetas "Órdenes" y "Agregar Producto", y no aparece el botón de agregar al carrito en las tarjetas. Sintaxis verificada con node --check sin errores.

Prompt Exacto:

Edita src/frontend/index.html, src/frontend/styles.css y src/frontend/app.js para aplicar estas 4 mejoras de diseño y experiencia de usuario:

1. Reemplazar TODOS los alert() por notificaciones Toast modernas:
   - En index.html, agrega <div id="toast-container" class="toast-container"></div> al final del <body>.
   - En styles.css, dale estilo fijo en la esquina inferior derecha (.toast-container) con tarjetas redondeadas (.toast), sombra suave, animación de entrada y variantes .toast-exito (verde), .toast-error (rojo) y .toast-info (café/caramelo).
   - En app.js, crea una función mostrarToast(mensaje, tipo = "info") que muestre el toast y lo elimine automáticamente después de 3 segundos, y reemplaza absolutamente todos los alert(...) por mostrarToast(...).

2. Rediseñar los modales (#modal-auth y #modal-carrito):
   - En styles.css, quita el borde, la sombra y el padding duplicado de #form-login y #form-register cuando están dentro de .modal-contenido para que sea una sola caja limpia (sin efecto de doble tarjeta).
   - Mejora los botones #btn-cerrar-auth y #btn-cerrar-carrito para que sean una "✕" limpia en la esquina superior derecha sin encimarse sobre ningún borde.

3. Ajustar textos y visibilidad según el rol (Admin vs Cliente):
   - En index.html, cambia el texto de #btn-nav-admin y el <h2> de #vista-admin de "Panel Admin" a "Agregar Producto".
   - En app.js, dentro de actualizarUI():
     * Si esAdmin() es true: oculta #btn-carrito, cambia el texto de #btn-nav-ordenes y del <h2> dentro de #vista-ordenes a "Órdenes".
     * Si esAdmin() es false: muestra #btn-carrito y deja el texto en "Mis Órdenes".
   - En renderizarProductos() de app.js: si esAdmin() es true, NO renderices el botón "Agregar al carrito" en las tarjetas.
   - Al iniciar sesión o cerrar sesión, vuelve a llamar cargarProductos(categoriaActual) para que los botones de "Agregar al carrito" aparezcan o desaparezcan al instante.

4. Al terminar, verifica la sintaxis de src/frontend/app.js con node --check.


#21 - Vista previa en vivo en #vista-admin (layout centrado de 2 columnas con tarjeta .producto-card actualizándose en tiempo real mientras se llena el formulario)

Fecha: 2026-11-21

Número: #21

Agente / Modelo: OpenCode (Big Pickle)

Título: Vista previa en vivo en #vista-admin

Objetivo: Centrar la vista de administración y mostrar en tiempo real cómo se verá el producto que se está creando.

Archivos generados: src/frontend/index.html, src/frontend/styles.css, src/frontend/app.js (modificaciones)

Observaciones: Se creó .admin-layout con grid-template-columns: 1fr 320px, max-width: 920px y margin: 0 auto, con .admin-preview sticky y una sola columna en pantallas menores a 768px. La tarjeta #preview-card reutiliza .producto-card. La función actualizarVistaPrevia() lee los cinco campos del formulario, formatea el precio con $0.00, usa PLACEHOLDER_IMAGEN si la URL está vacía o falla, y se conecta a los eventos input y change; también se llama al cargar el DOM y tras evento.target.reset(). Sintaxis verificada con node --check sin errores.

Prompt Exacto:

Edita src/frontend/index.html, src/frontend/styles.css y src/frontend/app.js para centrar la sección #vista-admin y agregar una vista previa en tiempo real del producto mientras se llena el formulario:

1. En src/frontend/index.html:
   - Dentro de <section id="vista-admin">, envuelve el formulario #form-producto y un nuevo bloque de vista previa dentro de un contenedor <div class="admin-layout">.
   - El bloque de vista previa (<div class="admin-preview">) debe tener un subtítulo <h3>Vista previa</h3> y una tarjeta idéntica a las del menú (<article class="producto-card" id="preview-card">) con:
     * <img id="preview-imagen" alt="Vista previa">
     * <div class="producto-info"> con <h3 id="preview-nombre">Nombre del producto</h3>, <p id="preview-descripcion">Descripción del producto...</p>, <span id="preview-categoria" class="badge">Bebidas</span> y <span id="preview-precio" class="producto-precio">$0.00</span>.

2. En src/frontend/styles.css:
   - Centra el <h2> de #vista-admin (text-align: center).
   - Dale estilo a .admin-layout para que quede centrado horizontalmente (max-width: 920px; margin: 0 auto; display: grid; grid-template-columns: 1fr 320px; gap: 2rem; align-items: start;).
   - En pantallas menores a 768px, cambia .admin-layout a una sola columna (grid-template-columns: 1fr).
   - Haz que .admin-preview tenga position: sticky; top: 5.5rem; para que acompañe al formulario.

3. En src/frontend/app.js:
   - Crea una función actualizarVistaPrevia() que lea los valores actuales de #producto-nombre, #producto-descripcion, #producto-precio, #producto-categoria y #producto-imagen-url y actualice #preview-nombre, #preview-descripcion, #preview-precio (formateado como $0.00), #preview-categoria y #preview-imagen (usando PLACEHOLDER_IMAGEN si está vacío o si falla la carga con error).
   - Conecta los eventos "input" y "change" de los 5 campos del formulario a actualizarVistaPrevia().
   - Llama actualizarVistaPrevia() al cargar el DOM y también justo después de evento.target.reset() cuando se crea un producto exitosamente.

4. Verifica la sintaxis de src/frontend/app.js con node --check.


#22 - Validaciones 100% en español (novalidate + validaciones manuales con Toast) y modal compacto de confirmación al agregar productos al carrito

Fecha: 2026-11-21

Número: #22

Agente / Modelo: OpenCode (Big Pickle)

Título: Validaciones 100% en español y modal compacto de confirmación al agregar al carrito

Objetivo: Evitar tooltips nativos del navegador en inglés y confirmar visualmente cada producto agregado al carrito.

Archivos generados: src/frontend/index.html, src/frontend/styles.css, src/frontend/app.js (modificaciones)

Observaciones: Se agregó novalidate a #form-login, #form-register y #form-producto. Las validaciones manuales verifican campos vacíos, correo con @ y dominio, y precio mayor a 0, mostrando mensajes claros en español con mostrarToast(..., "error"); todos los mensajes de error y advertencia del archivo quedaron en español. Se creó #modal-confirmacion-carrito con .modal-pequeno, .modal-acciones y #btn-ir-carrito destacado con --cafe; agregarAlCarrito() actualiza #confirmacion-carrito-texto y abre el modal, con botones para seguir comprando o ver el carrito. Sintaxis verificada con node --check sin errores.

Prompt Exacto:

Edita src/frontend/index.html, src/frontend/styles.css y src/frontend/app.js para hacer estos 2 cambios:

1. Todas las advertencias y validaciones 100% en español:
   - En src/frontend/index.html, agrega el atributo novalidate a los formularios #form-login, #form-register y #form-producto para evitar que el navegador muestre tooltips nativos en inglés ("Please fill out this field").
   - En src/frontend/app.js, antes de enviar cada uno de esos 3 formularios, valida manualmente los campos y si falta alguno o es inválido (ej. correo sin "@" o precio menor o igual a 0), detén el envío y muestra un mensaje claro en español usando mostrarToast(..., "error").
   - Revisa todos los mensajes de error o advertencia en src/frontend/app.js para asegurar que ninguno quede en inglés.

2. Modal pequeño de confirmación al agregar al carrito:
   - En src/frontend/index.html, agrega un nuevo modal compacto:
     <div id="modal-confirmacion-carrito" class="modal hidden">
       <div class="modal-contenido modal-pequeno">
         <h3>¡Agregado al carrito!</h3>
         <p id="confirmacion-carrito-texto"></p>
         <div class="modal-acciones">
           <button type="button" id="btn-seguir-comprando">Seguir comprando</button>
           <button type="button" id="btn-ir-carrito">Ver carrito</button>
         </div>
       </div>
     </div>
   - En src/frontend/styles.css, dale estilo a .modal-pequeno (max-width: 360px; text-align: center;) y a .modal-acciones (display: flex; gap: 0.75rem; justify-content: center; margin-top: 1rem;), destacando #btn-ir-carrito con el color principal (--cafe).
   - En src/frontend/app.js:
     * Al final de agregarAlCarrito(producto), actualiza #confirmacion-carrito-texto con `Se agregó "${producto.nombre}" a tu carrito.` y abre #modal-confirmacion-carrito.
     * Conecta #btn-seguir-comprando para cerrar #modal-confirmacion-carrito.
     * Conecta #btn-ir-carrito para cerrar #modal-confirmacion-carrito y abrir #modal-carrito.

3. Al terminar, verifica la sintaxis de src/frontend/app.js con node --check.


#23 - Creación de src/assets/img/.gitkeep y de esta bitácora prompts/BIT_05_frontend.md (este mismo prompt)

Fecha: 2026-11-21

Número: #23

Agente / Modelo: OpenCode (Big Pickle)

Título: Creación de src/assets/img/.gitkeep y de la bitácora prompts/BIT_05_frontend.md

Objetivo: Registrar la carpeta de imágenes en Git y documentar en orden todos los prompts de la Fase 05 (Frontend).

Archivos generados: src/assets/img/.gitkeep (archivo vacío), prompts/BIT_05_frontend.md

Observaciones: Se respetó estrictamente la veracidad del stack: solo HTML5 semántico, CSS3 puro y JavaScript vanilla, sin frameworks; todo conectado por fetch() a la API Flask en http://127.0.0.1:5000 con sesión en localStorage ("usuario_cafeteria"). Agente y modelo: OpenCode (Big Pickle). Fecha obtenida automáticamente del sistema: 2026-11-21.

Prompt Exacto:

Usa tu herramienta de escritura para realizar estas 2 tareas:

1. Crea el archivo vacío src/assets/img/.gitkeep para que la carpeta de imágenes exista y quede registrada en Git.

2. Crea el archivo prompts/BIT_05_frontend.md registrando en orden los prompts de la Fase 05 (Frontend).

REGLA ESTRICTA DE VERACIDAD (NO ALUCINES):
- El stack real del frontend es únicamente: HTML5 semántico, CSS3 puro y JavaScript vanilla (sin frameworks, sin React, sin Angular, sin Bootstrap, sin Tailwind).
- Todo se conecta mediante fetch() a la API Flask en http://127.0.0.1:5000 y guarda la sesión en localStorage ("usuario_cafeteria").
- El agente y modelo utilizados en toda esta fase fueron: OpenCode (Big Pickle).

Registra exactamente estas entradas:
1. #17 - Creación de src/frontend/index.html (estructura semántica con header, menú, filtros, vista de órdenes, panel admin y modales de carrito y auth).
2. #17.1 - Corrección de src/frontend/index.html (ajuste de opciones de #selector-estado a Pendiente, En Preparación y Entregado; cambio de #producto-imagen-url a type="text" sin required).
3. #18 - Creación inicial de src/frontend/styles.css (paleta cálida de cafetería con variables CSS, Flexbox, CSS Grid responsivo y estilos de modales).
4. #19 - Creación de src/frontend/app.js (conexión completa con fetch a /api/productos, /api/auth/login, /api/auth/register y /api/ordenes, carrito, sesión y validación con node --check).
5. #20 - Mejoras de UX en index.html, styles.css y app.js (reemplazo de alert() por notificaciones Toast, modales sin doble borde, etiquetas dinámicas "Órdenes" y "Agregar Producto" para admin, y ocultamiento de carrito para rol admin).
6. #21 - Vista previa en vivo en #vista-admin (layout centrado de 2 columnas con tarjeta .producto-card actualizándose en tiempo real mientras se llena el formulario).
7. #22 - Validaciones 100% en español (novalidate + validaciones manuales con Toast) y modal compacto de confirmación al agregar productos al carrito.
8. #23 - Creación de src/assets/img/.gitkeep y de esta bitácora prompts/BIT_05_frontend.md (este mismo prompt).

Usa exactamente esta estructura para cada entrada:
- Fecha: coloca automáticamente la fecha actual del sistema.
- Número: el número correspondiente.
- Agente / Modelo: OpenCode (Big Pickle).
- Título, Objetivo, Archivos generados y Observaciones: llénalos fielmente con los datos reales indicados arriba.
- Prompt Exacto: deja únicamente un bloque de código con el texto: [PEGAR PROMPT EXACTO AQUÍ]
