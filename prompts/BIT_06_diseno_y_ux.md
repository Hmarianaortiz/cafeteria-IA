Bitácora de Prompts — Fase 06 (Diseño y UX)

Stack real del proyecto: Python/Flask (con werkzeug.utils.secure_filename y send_from_directory para imágenes locales en src/assets/img/), MySQL, HTML5 semántico, CSS3 puro y JavaScript vanilla. Sin frameworks de frontend.

Agente / Modelo utilizado en toda la fase: OpenCode (Big Pickle).

#24 - Rediseño visual moderno de src/frontend/styles.css (paleta crema/caramelo/naranja inspirada en diseño minimalista de cafetería, layout tipo dashboard con sidebar fijo en escritorio y tarjetas redondeadas)

Fecha: 2026-11-22

Número: #24

Agente / Modelo: OpenCode (Big Pickle)

Título: Rediseño visual moderno de src/frontend/styles.css

Objetivo: Reescribir la hoja de estilos completa con una estética minimalista de cafetería, manteniendo compatibilidad total con las clases e IDs existentes del HTML y del JavaScript.

Archivos generados: src/frontend/styles.css (reescritura completa)

Observaciones: Paleta en :root con fondo #F7EFE7, superficies #FFFFFF y #FCF8F4, naranja #E88B4D, caramelo #9E7458 (hover #835C43), texto #2A1E1A, secundario #7D6E66 y bordes #EADFD5. Layout tipo dashboard con body { display: flex; }, <header> como sidebar de 240px en escritorio y barra superior en móvil (≤ 820px), <main> flexible. Tarjetas .producto-card con border-radius: 20px, filtros píldora, botones principales caramelo y modales con border-radius: 22px. Se conservaron .hidden, toasts, admin, órdenes y carrito.

Prompt Exacto:

Reescribe únicamente el archivo src/frontend/styles.css para aplicar un rediseño moderno y minimalista de cafetería inspirado en un diseño estilo "Purr'Coffee", manteniendo compatibilidad 100% con todas las clases e IDs existentes en src/frontend/index.html y src/frontend/app.js.

Requisitos obligatorios de diseño:
1. Paleta de colores (:root):
   - Fondo general crema cálido: #F7EFE7
   - Superficie de tarjetas y sidebar: #FFFFFF y #FCF8F4
   - Acento naranja cálido (filtros activos, badges, alertas): #E88B4D
   - Acento café caramelo (botones principales "Agregar al carrito", "Confirmar Pedido", "Ingresar"): #9E7458 (hover: #835C43)
   - Texto principal espresso: #2A1E1A
   - Texto secundario gris cálido: #7D6E66
   - Bordes suaves: #EADFD5
   - Sombras muy sutiles y difusas.

2. Layout tipo Dashboard con Sidebar (en escritorio > 820px):
   - Usa display: flex en body para que <header> funcione como una barra lateral izquierda fija (width: 240px; min-height: 100vh; flex-direction: column; justify-content: space-between; padding: 1.5rem 1rem; background: #FCF8F4; border-right: 1px solid #EADFD5).
   - Dentro del <header>, los botones de navegación (<nav>) deben apilarse en columna, alineados a la izquierda, sin borde, con bordes redondeados (12px) y fondo naranja suave (#FBE6D6) al pasar el mouse.
   - <main> ocupa el resto del ancho (flex: 1; padding: 2rem 2.5rem; max-width: 1280px).
   - En móvil (max-width: 820px), <header> vuelve a ser una barra superior horizontal limpia.

3. Filtros y Tarjetas de Productos (.producto-card):
   - Botones .filtro-btn en forma de píldora (border-radius: 999px), fondo blanco y borde suave; el botón .filtro-btn.activo con fondo naranja cálido (#E88B4D), texto blanco y sin borde.
   - Tarjetas .producto-card con fondo blanco, border-radius: 20px, padding: 0.85rem (para que la imagen tenga margen interno y no pegue a los bordes), y la imagen (.producto-card img) con border-radius: 14px y height: 175px (object-fit: cover).
   - Botón .btn-agregar en forma de píldora (border-radius: 999px), fondo café caramelo (#9E7458), texto blanco y ancho completo.

4. Conservar intactos todos los componentes funcionales:
   - .hidden { display: none !important; }
   - Estilos limpios para .modal, .modal-contenido (border-radius: 22px, sin doble borde en #form-login y #form-register), .modal-pequeno, .modal-acciones y botones de cierre "✕" (#btn-cerrar-auth, #btn-cerrar-carrito).
   - Estilos para #vista-admin (.admin-layout centrado en 2 columnas con .admin-preview sticky).
   - Estilos para #lista-ordenes (.orden-card y .badge para Pendiente, En Preparación y Entregado).
   - Estilos para .toast-container y .toast (.toast-exito, .toast-error, .toast-info) fijos en la esquina inferior derecha.


#25 - Menú lateral responsivo (drawer móvil con overlay y botón hamburguesa) y separación de "Órdenes" activas vs "Historial" de órdenes entregadas con filtro por periodo (hoy, ayer, semana, todos)

Fecha: 2026-11-22

Número: #25

Agente / Modelo: OpenCode (Big Pickle)

Título: Menú lateral responsivo y separación de órdenes activas e historial

Objetivo: Ocultar la navegación en un drawer móvil y separar las órdenes pendientes/en preparación del historial de entregadas, con filtro de fecha.

Archivos generados: src/frontend/index.html, src/frontend/styles.css, src/frontend/app.js (modificaciones)

Observaciones: Se agregaron .mobile-topbar con #btn-menu-movil, #sidebar-overlay y la clase .sidebar-abierto para deslizar el <header> (fixed, 260px, translateX) en pantallas ≤ 820px; el sidebar se cierra al tocar el overlay o cualquier botón del header. Se creó #btn-nav-historial, #vista-historial, #selector-periodo y #lista-historial. cargarOrdenes() excluye las órdenes con estado Entregado; cargarHistorial() consulta ?estado=Entregado (más usuario_id si no es admin) y filtra en JavaScript por hoy, ayer, últimos 7 días o todos. El historial se renderiza solo lectura, sin selector de estado. Sintaxis verificada con node --check.

Prompt Exacto:

Edita src/frontend/index.html, src/frontend/styles.css y src/frontend/app.js para agregar un menú lateral desplegable en móvil y separar las órdenes activas del historial:

1. Menú lateral responsivo (Drawer) en pantallas <= 820px:
   - En index.html, agrega una barra superior móvil <div class="mobile-topbar"> visible solo en móvil que muestre únicamente:
     * Un botón hamburguesa <button type="button" id="btn-menu-movil" aria-label="Abrir menú">☰</button>
     * El título o nombre del usuario activo (<span id="mobile-usuario-titulo">Cafetería BUAP</span>).
   - Agrega un <div id="sidebar-overlay" class="sidebar-overlay hidden"></div> para cerrar el menú al tocar fuera.
   - En styles.css (dentro de @media (max-width: 820px)):
     * Oculta el <header> fuera de pantalla a la izquierda (position: fixed; left: 0; top: 0; height: 100vh; width: 260px; transform: translateX(-100%); transition: transform 0.25s ease; z-index: 900;).
     * Cuando tenga la clase .sidebar-abierto, muéstralo con transform: translateX(0).
     * Todos los botones de navegación, carrito e iniciar/cerrar sesión deben quedar dentro de ese menú lateral.
   - En app.js: conecta #btn-menu-movil y #sidebar-overlay para abrir/cerrar el sidebar, cierra automáticamente el sidebar al hacer clic en cualquier botón dentro del <header>, y actualiza #mobile-usuario-titulo con el nombre del usuario si hay sesión iniciada (o "Cafetería BUAP" si no).

2. Separar "Órdenes" (activas) de "Historial" (entregadas con filtro de fecha):
   - En index.html:
     * Agrega en <nav> el botón <button type="button" id="btn-nav-historial">Historial</button>.
     * En #vista-ordenes, deja #selector-estado solo con: "Todas las activas" (""), "Pendiente" y "En Preparación".
     * Crea una nueva sección <section id="vista-historial" class="hidden"> con <h2>Historial de Órdenes</h2>, un <select id="selector-periodo"> con opciones: "Hoy" ("hoy"), "Ayer" ("ayer"), "Esta semana" ("semana") y "Todos" ("todos"), y un contenedor <div id="lista-historial"></div>.
   - En app.js:
     * En cargarOrdenes() (#vista-ordenes): filtra los resultados para mostrar ÚNICAMENTE órdenes cuyo estado NO sea "Entregado" (así cuando el admin cambie una orden a "Entregado", desaparecerá de Órdenes activas y pasará automáticamente al Historial).
     * Crea cargarHistorial() para #vista-historial: consulta GET /api/ordenes?estado=Entregado (agregando usuario_id si no es admin) y filtra en JavaScript por fecha_creacion según #selector-periodo ("hoy", "ayer", "semana" últimos 7 días, o "todos"). Renderiza las tarjetas en #lista-historial (solo lectura, sin selector de estado).
     * Conecta #btn-nav-historial y #selector-periodo.

3. Verifica la sintaxis de src/frontend/app.js con node --check.


#26 - CRUD de productos para administrador (Editar desde el formulario con vista previa y Eliminar mediante desactivación lógica disponible=false) + ajuste de barra superior móvil dejando fija la marca "Cafetería BUAP" a la izquierda y el usuario a la derecha

Fecha: 2026-11-22

Número: #26

Agente / Modelo: OpenCode (Big Pickle)

Título: CRUD de productos para administrador y ajuste de la barra superior móvil

Objetivo: Permitir al administrador editar y eliminar productos desde el catálogo, y reorganizar la barra superior móvil.

Archivos generados: src/frontend/index.html, src/frontend/styles.css, src/frontend/app.js (modificaciones)

Observaciones: Se agregaron #btn-submit-producto y #btn-cancelar-edicion; la variable productoEditandoId controla si el submit usa POST /api/productos o PUT /api/productos/<id>, con textos "Agregar Producto" / "Guardar Cambios" y toasts de éxito en español. En las tarjetas de admin aparecen .admin-card-acciones con "Editar" (rellena los 5 campos, actualiza la vista previa y cambia a #vista-admin) y "Eliminar" (confirmación por doble clic con Toast y PUT con disponible: false). El catálogo oculta los productos desactivados. En móvil, .mobile-brand mantiene "Cafetería BUAP" a la izquierda y #mobile-usuario-titulo usa margin-left: auto con color: var(--cafe) para el nombre del usuario. Sintaxis verificada con node --check.

Prompt Exacto:

Edita src/frontend/index.html, src/frontend/styles.css y src/frontend/app.js para agregar las acciones de editar/eliminar productos para el administrador y ajustar la barra superior móvil:

1. Ajuste de la barra superior móvil (.mobile-topbar):
   - En src/frontend/index.html: dentro de .mobile-topbar, deja fijo el texto <span class="mobile-brand">Cafetería BUAP</span> junto al botón #btn-menu-movil, y deja <span id="mobile-usuario-titulo"></span> como elemento separado para el nombre del usuario.
   - En src/frontend/styles.css: haz que #mobile-usuario-titulo tenga margin-left: auto; font-size: 0.9rem; font-weight: 600; color: var(--cafe); para que siempre se alinee a la derecha mientras "Cafetería BUAP" se queda fijo a la izquierda.
   - En src/frontend/app.js: en actualizarUI(), asigna a #mobile-usuario-titulo únicamente `usuarioActual ? usuarioActual.nombre : ""` (sin borrar ni reemplazar "Cafetería BUAP").

2. En src/frontend/index.html (edición de productos):
   - Dentro de #form-producto, agrega un botón <button type="button" id="btn-cancelar-edicion" class="hidden">Cancelar edición</button> junto al botón de submit (dale id="btn-submit-producto" al botón de submit).

3. En src/frontend/app.js (Editar y Eliminar para Admin):
   - Agrega una variable global productoEditandoId = null.
   - En renderizarProductos(productos): cuando esAdmin() sea true, en lugar del botón "Agregar al carrito", renderiza un contenedor <div class="admin-card-acciones"> con dos botones:
     * "Editar": llena los 5 campos de #form-producto con los datos de ese producto, asigna productoEditandoId = producto.id, cambia el texto de #btn-submit-producto a "Guardar Cambios", muestra #btn-cancelar-edicion, actualiza la vista previa y cambia a mostrarVista("admin").
     * "Eliminar": pide confirmación (puedes usar un pequeño modal de confirmación o doble clic con aviso en Toast) y envía PUT a `${API_URL}/api/productos/${producto.id}` enviando los datos del producto con `disponible: false` para ocultarlo del catálogo sin romper órdenes pasadas. Muestra mostrarToast("Producto eliminado del menú", "info") y recarga el catálogo.
   - En el submit de #form-producto:
     * Si productoEditandoId tiene un ID, envía PUT a `${API_URL}/api/productos/${productoEditandoId}` en lugar de POST. Al responder 200, resetea productoEditandoId = null, restaura el texto del botón a "Agregar Producto", oculta #btn-cancelar-edicion, limpia el formulario, actualiza la vista previa, muestra mostrarToast("Producto actualizado correctamente", "exito") y recarga productos.
   - Conecta #btn-cancelar-edicion para cancelar el modo edición y limpiar el formulario.

4. En src/frontend/styles.css:
   - Dale estilo limpio a .admin-card-acciones (display: flex; gap: 0.5rem; margin-top: auto;) con el botón Editar en tono caramelo/café y Eliminar en rojo suave.

5. Verifica la sintaxis de src/frontend/app.js con node --check.


#27 - Reubicación del botón Carrito dentro de  y subida real de imágenes desde el navegador hacia src/assets/img/ (endpoints POST /api/productos/imagen y GET /assets/img/ en Flask + input file con vista previa en vivo)

Fecha: 2026-11-22

Número: #27

Agente / Modelo: OpenCode (Big Pickle)

Título: Carrito en la navegación y subida local de imágenes

Objetivo: Integrar el carrito en el menú de navegación y reemplazar la URL manual de imagen por una carga real de archivos al servidor Flask.

Archivos generados: src/backend/app.py, src/frontend/index.html, src/frontend/styles.css, src/frontend/app.js (modificaciones)

Observaciones: En Flask se calculó IMAGENES_DIR de forma absoluta hacia src/assets/img/ con os.makedirs(..., exist_ok=True), se agregó GET /assets/img/<path:filename> con send_from_directory y POST /api/productos/imagen que valida extensiones png/jpg/jpeg/webp, usa secure_filename con prefijo de timestamp y devuelve 201 con {"imagen_url": "http://127.0.0.1:5000/assets/img/<nombre_archivo>"}. En el frontend, #btn-carrito pasó a <nav>; #producto-imagen-url dejó de ser texto y se incorporó #producto-imagen-file (accept="image/png,image/jpeg,image/webp") más un hidden para conservar la URL al editar. actualizarVistaPrevia() usa URL.createObjectURL(archivo); el submit sube primero el archivo con FormData y usa la URL devuelta. Se verificó node --check y la sintaxis de Python.

Prompt Exacto:

Edita el backend (src/backend/app.py y/o src/backend/routes_productos.py) y el frontend (src/frontend/index.html, src/frontend/styles.css, src/frontend/app.js) para hacer estos 2 cambios:

1. Mover el botón del Carrito al menú de navegación:
   - En src/frontend/index.html, mueve <button type="button" id="btn-carrito">...</button> dentro de <nav> (junto a Menú, Mis Órdenes e Historial), dejando en el <div> inferior del <header> únicamente #usuario-info, #btn-abrir-auth y #btn-logout.

2. Subida local de imágenes a src/assets/img/ (Backend + Frontend):
   - En el Backend (Flask):
     * Calcula la ruta absoluta a la carpeta src/assets/img/ (creándola con os.makedirs(..., exist_ok=True) si no existe).
     * Agrega el endpoint GET /assets/img/<path:filename> usando send_from_directory para servir las imágenes guardadas en src/assets/img/.
     * Agrega el endpoint POST /api/productos/imagen que reciba un archivo en request.files["imagen"], valide que la extensión sea png, jpg, jpeg o webp, genere un nombre seguro con werkzeug.utils.secure_filename (agregando un prefijo de timestamp para evitar sobreescribir archivos), lo guarde en src/assets/img/ y devuelva JSON 201 con {"imagen_url": "http://127.0.0.1:5000/assets/img/<nombre_archivo>"}.
   - En src/frontend/index.html:
     * En #form-producto, reemplaza el input de texto #producto-imagen-url por un <input type="file" id="producto-imagen-file" accept="image/png,image/jpeg,image/webp"> con etiqueta "Imagen del producto", y mantén <input type="hidden" id="producto-imagen-url"> para conservar la imagen actual al editar un producto si no se elige una nueva.
   - En src/frontend/app.js:
     * En actualizarVistaPrevia(): si hay un archivo seleccionado en #producto-imagen-file, muéstralo al instante en #preview-imagen usando URL.createObjectURL(archivo); si no, usa el valor de #producto-imagen-url o PLACEHOLDER_IMAGEN.
     * Al enviar #form-producto (crear o editar): si el usuario seleccionó un archivo en #producto-imagen-file, súbelo primero con fetch POST (FormData con clave "imagen") a `${API_URL}/api/productos/imagen` y usa el `imagen_url` devuelto para crear o actualizar el producto.
     * Al limpiar el formulario o cancelar edición, resetea también #producto-imagen-file y #producto-imagen-url.

3. Al terminar, verifica la sintaxis de src/frontend/app.js con node --check.


#28 - Ajuste de proporción de imágenes en tarjetas (aspect-ratio: 4/3 con object-fit: cover) y ancho ajustado en badges de categoría (width: fit-content; align-self: flex-start)

Fecha: 2026-11-22

Número: #28

Agente / Modelo: OpenCode (Big Pickle)

Título: Ajuste de proporción de imágenes y badges en tarjetas

Objetivo: Evitar que las fotos se recorten o se vean aplastadas y evitar que la etiqueta de categoría ocupe todo el ancho de la tarjeta.

Archivos generados: src/frontend/styles.css (modificación)

Observaciones: En .producto-card img se sustituyó height: 175px por height: auto, aspect-ratio: 4 / 3, object-fit: cover y object-position: center. En .producto-card .badge se agregó align-self: flex-start y width: fit-content.

Prompt Exacto:

Edita únicamente src/frontend/styles.css para hacer estos 2 ajustes en las tarjetas de producto:
1. En .producto-card img, reemplaza la altura fija (height: 175px o 180px) por height: auto; aspect-ratio: 4 / 3; object-fit: cover; object-position: center; para que las fotos no se recorten ni se vean aplastadas.
2. En .producto-card .badge, agrega align-self: flex-start; width: fit-content; para que la etiqueta de categoría no se estire a todo el ancho de la tarjeta.


#29 - Creación de esta bitácora prompts/BIT_06_diseno_y_ux.md (este mismo prompt)

Fecha: 2026-11-22

Número: #29

Agente / Modelo: OpenCode (Big Pickle)

Título: Creación de la bitácora prompts/BIT_06_diseno_y_ux.md

Objetivo: Registrar en orden los prompts de rediseño visual, UX responsiva, historial, CRUD de administrador y subida local de imágenes.

Archivos generados: prompts/BIT_06_diseno_y_ux.md

Observaciones: Se respetó estrictamente la veracidad del stack: Python/Flask con werkzeug y send_from_directory, MySQL, HTML5, CSS3 puro y JavaScript vanilla. Agente y modelo: OpenCode (Big Pickle). Fecha obtenida automáticamente del sistema: 2026-11-22.

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo prompts/BIT_06_diseno_y_ux.md registrando en orden los prompts de rediseño visual, UX responsiva, historial, CRUD de administrador y subida local de imágenes.

REGLA ESTRICTA DE VERACIDAD (NO ALUCINES):
- Stack real: Python/Flask (con werkzeug y send_from_directory para imágenes locales en src/assets/img/), MySQL, HTML5, CSS3 puro y JavaScript vanilla.
- Agente / Modelo utilizado en toda esta fase: OpenCode (Big Pickle).

Registra exactamente estas entradas:
1. #24 - Rediseño visual moderno de src/frontend/styles.css (paleta crema/caramelo/naranja inspirada en diseño minimalista de cafetería, layout tipo dashboard con sidebar fijo en escritorio y tarjetas redondeadas).
2. #25 - Menú lateral responsivo (drawer móvil con overlay y botón hamburguesa) y separación de "Órdenes" activas vs "Historial" de órdenes entregadas con filtro por periodo (hoy, ayer, semana, todos).
3. #26 - CRUD de productos para administrador (Editar desde el formulario con vista previa y Eliminar mediante desactivación lógica disponible=false) + ajuste de barra superior móvil dejando fija la marca "Cafetería BUAP" a la izquierda y el usuario a la derecha.
4. #27 - Reubicación del botón Carrito dentro de <nav> y subida real de imágenes desde el navegador hacia src/assets/img/ (endpoints POST /api/productos/imagen y GET /assets/img/<filename> en Flask + input file con vista previa en vivo).
5. #28 - Ajuste de proporción de imágenes en tarjetas (aspect-ratio: 4/3 con object-fit: cover) y ancho ajustado en badges de categoría (width: fit-content; align-self: flex-start).
6. #29 - Creación de esta bitácora prompts/BIT_06_diseno_y_ux.md (este mismo prompt).

Usa exactamente esta estructura para cada entrada:
- Fecha: coloca automáticamente la fecha actual del sistema.
- Número: el número correspondiente.
- Agente / Modelo: OpenCode (Big Pickle).
- Título, Objetivo, Archivos generados y Observaciones: llénalos fielmente con los datos reales indicados arriba.
- Prompt Exacto: deja únicamente un bloque de código con el texto: [PEGAR PROMPT EXACTO AQUÍ]
