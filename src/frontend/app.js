const API_URL = "http://127.0.0.1:5000";
const PLACEHOLDER_IMAGEN = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">' +
    '<rect width="400" height="300" fill="#F7EFE7"/>' +
    '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#9E7458">Sin imagen</text>' +
    '</svg>'
);

const ESTADOS_ORDEN = ["Pendiente", "En Preparación", "Entregado"];

let usuarioActual = null;
try {
    const sesionGuardada = localStorage.getItem("usuario_cafeteria");
    if (sesionGuardada) {
        usuarioActual = JSON.parse(sesionGuardada);
    }
} catch (error) {
    localStorage.removeItem("usuario_cafeteria");
    usuarioActual = null;
}

let carrito = [];
let categoriaActual = "";
let productoEditandoId = null;
let productoPendienteEliminar = null;
let temporizadorEliminar = null;
let urlVistaPreviaActual = null;

function esAdmin() {
    return Boolean(usuarioActual && usuarioActual.rol === "admin");
}

function formatoPrecio(valor) {
    return "$" + Number(valor).toFixed(2) + " MXN";
}

function mostrarToast(mensaje, tipo = "info") {
    const contenedor = document.getElementById("toast-container");
    if (!contenedor) return;
    const toast = document.createElement("div");
    toast.className = "toast toast-" + tipo;
    toast.textContent = mensaje;
    contenedor.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

function actualizarUI() {
    const btnCarrito = document.getElementById("btn-carrito");
    const btnNavAdmin = document.getElementById("btn-nav-admin");
    const btnNavOrdenes = document.getElementById("btn-nav-ordenes");
    const tituloOrdenes = document.querySelector("#vista-ordenes h2");
    const usuarioInfo = document.getElementById("usuario-info");
    const btnAuth = document.getElementById("btn-abrir-auth");
    const btnLogout = document.getElementById("btn-logout");
    const mobileTitulo = document.getElementById("mobile-usuario-titulo");

    if (esAdmin()) {
        btnCarrito.classList.add("hidden");
        btnNavAdmin.classList.remove("hidden");
        btnNavOrdenes.textContent = "Órdenes";
        tituloOrdenes.textContent = "Órdenes";
    } else {
        btnCarrito.classList.remove("hidden");
        btnNavAdmin.classList.add("hidden");
        btnNavOrdenes.textContent = "Mis Órdenes";
        tituloOrdenes.textContent = "Mis Órdenes";
    }

    usuarioInfo.textContent = usuarioActual ? usuarioActual.nombre + " (" + usuarioActual.rol + ")" : "Invitado";
    btnAuth.classList.toggle("hidden", Boolean(usuarioActual));
    btnLogout.classList.toggle("hidden", !usuarioActual);
    mobileTitulo.textContent = usuarioActual ? usuarioActual.nombre : "";
}

function abrirSidebar() {
    document.querySelector("header").classList.add("sidebar-abierto");
    document.getElementById("sidebar-overlay").classList.remove("hidden");
}

function cerrarSidebar() {
    document.querySelector("header").classList.remove("sidebar-abierto");
    document.getElementById("sidebar-overlay").classList.add("hidden");
}

function mostrarVista(vista) {
    const ids = ["vista-menu", "vista-ordenes", "vista-historial", "vista-admin"];
    ids.forEach(id => document.getElementById(id).classList.add("hidden"));

    const destino = {
        menu: "vista-menu",
        ordenes: "vista-ordenes",
        historial: "vista-historial",
        admin: "vista-admin"
    }[vista];

    if (destino) {
        document.getElementById(destino).classList.remove("hidden");
    }

    if (vista === "menu") {
        cargarProductos(categoriaActual);
    } else if (vista === "ordenes" && typeof cargarOrdenes === "function") {
        cargarOrdenes();
    } else if (vista === "historial" && typeof cargarHistorial === "function") {
        cargarHistorial();
    } else if (vista === "admin" && typeof prepararFormularioAdmin === "function") {
        prepararFormularioAdmin();
    }

    cerrarSidebar();
}

async function cargarProductos(categoria = "") {
    categoriaActual = categoria;
    try {
        const url = categoria
            ? API_URL + "/api/productos?categoria=" + encodeURIComponent(categoria)
            : API_URL + "/api/productos";
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error("No se pudieron cargar los productos");
        }
        renderizarProductos(await respuesta.json());
    } catch (error) {
        mostrarToast(error.message, "error");
    }
}

function renderizarProductos(productos) {
    const grid = document.getElementById("grid-productos");
    grid.innerHTML = "";

    if (productos.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "vacio";
        vacio.textContent = "No hay productos disponibles en esta categoría.";
        grid.appendChild(vacio);
        return;
    }

    productos.forEach(producto => {
        const card = document.createElement("article");
        card.className = "producto-card";

        const imagen = document.createElement("img");
        imagen.src = producto.imagen_url || PLACEHOLDER_IMAGEN;
        imagen.alt = producto.nombre;
        imagen.onerror = () => {
            imagen.src = PLACEHOLDER_IMAGEN;
        };

        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        const descripcion = document.createElement("p");
        descripcion.textContent = producto.descripcion || "";

        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = producto.categoria;

        const precio = document.createElement("span");
        precio.className = "producto-precio";
        precio.textContent = formatoPrecio(producto.precio);

        card.append(imagen, nombre, descripcion, badge, precio);

        if (esAdmin()) {
            const acciones = document.createElement("div");
            acciones.className = "admin-card-acciones";

            const btnEditar = document.createElement("button");
            btnEditar.type = "button";
            btnEditar.className = "btn-editar";
            btnEditar.textContent = "Editar";
            btnEditar.addEventListener("click", () => {
                if (typeof iniciarEdicionProducto === "function") {
                    iniciarEdicionProducto(producto);
                }
            });

            const btnEliminar = document.createElement("button");
            btnEliminar.type = "button";
            btnEliminar.className = "btn-eliminar";
            btnEliminar.textContent = "Eliminar";
            btnEliminar.addEventListener("click", () => confirmarEliminacionProducto(producto, btnEliminar));

            acciones.append(btnEditar, btnEliminar);
            card.appendChild(acciones);
        } else {
            const btnAgregar = document.createElement("button");
            btnAgregar.type = "button";
            btnAgregar.className = "btn-agregar";
            btnAgregar.textContent = "Agregar al carrito";
            btnAgregar.addEventListener("click", () => agregarAlCarrito(producto));
            card.appendChild(btnAgregar);
        }

        grid.appendChild(card);
    });
}

function confirmarEliminacionProducto(producto, boton) {
    if (productoPendienteEliminar === producto.id) {
        clearTimeout(temporizadorEliminar);
        productoPendienteEliminar = null;
        desactivarProducto(producto);
        return;
    }

    productoPendienteEliminar = producto.id;
    boton.textContent = "Confirma clic";
    mostrarToast("¿Eliminar " + producto.nombre + "? Haz clic de nuevo para confirmar.", "info");
    temporizadorEliminar = setTimeout(() => {
        productoPendienteEliminar = null;
        boton.textContent = "Eliminar";
    }, 5000);
}

async function desactivarProducto(producto) {
    try {
        const respuesta = await fetch(API_URL + "/api/productos/" + producto.id, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: producto.nombre,
                descripcion: producto.descripcion,
                precio: producto.precio,
                categoria: producto.categoria,
                imagen_url: producto.imagen_url || "",
                disponible: false
            })
        });
        if (!respuesta.ok) {
            throw new Error("No se pudo eliminar el producto");
        }
        mostrarToast("Producto eliminado del menú.", "exito");
        cargarProductos(categoriaActual);
    } catch (error) {
        mostrarToast(error.message, "error");
    }
}

function agregarAlCarrito(producto) {
    const existente = carrito.find(item => item.producto_id === producto.id);
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({
            producto_id: producto.id,
            nombre: producto.nombre,
            precio_unitario: Number(producto.precio),
            cantidad: 1
        });
    }
    actualizarContadorCarrito();
    abrirModal("modal-confirmacion-carrito");
}

function totalCarrito() {
    return carrito.reduce((total, item) => total + item.precio_unitario * item.cantidad, 0);
}

function actualizarContadorCarrito() {
    document.getElementById("carrito-count").textContent =
        carrito.reduce((suma, item) => suma + item.cantidad, 0);
}

function renderizarCarrito() {
    const contenedor = document.getElementById("carrito-items");
    contenedor.innerHTML = "";

    if (carrito.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "vacio";
        vacio.textContent = "Tu carrito está vacío.";
        contenedor.appendChild(vacio);
    } else {
        carrito.forEach(item => {
            const fila = document.createElement("div");
            fila.className = "carrito-item";

            const info = document.createElement("div");
            const nombre = document.createElement("strong");
            nombre.textContent = item.nombre;
            const subtotal = document.createElement("div");
            subtotal.className = "producto-precio";
            subtotal.textContent = formatoPrecio(item.precio_unitario * item.cantidad);
            info.append(nombre, subtotal);

            const controles = document.createElement("div");
            controles.className = "controles";

            const btnMenos = document.createElement("button");
            btnMenos.type = "button";
            btnMenos.textContent = "−";
            btnMenos.addEventListener("click", () => cambiarCantidad(item.producto_id, -1));

            const cantidad = document.createElement("span");
            cantidad.textContent = item.cantidad;

            const btnMas = document.createElement("button");
            btnMas.type = "button";
            btnMas.textContent = "+";
            btnMas.addEventListener("click", () => cambiarCantidad(item.producto_id, 1));

            const btnQuitar = document.createElement("button");
            btnQuitar.type = "button";
            btnQuitar.textContent = "✕";
            btnQuitar.addEventListener("click", () => eliminarDelCarrito(item.producto_id));

            controles.append(btnMenos, cantidad, btnMas, btnQuitar);
            fila.append(info, controles);
            contenedor.appendChild(fila);
        });
    }

    document.getElementById("carrito-total").textContent = "Total: " + formatoPrecio(totalCarrito());
    actualizarContadorCarrito();
}

function cambiarCantidad(productoId, delta) {
    const item = carrito.find(producto => producto.producto_id === productoId);
    if (!item) return;
    item.cantidad += delta;
    if (item.cantidad <= 0) {
        eliminarDelCarrito(productoId);
        return;
    }
    renderizarCarrito();
}

function eliminarDelCarrito(productoId) {
    carrito = carrito.filter(producto => producto.producto_id !== productoId);
    renderizarCarrito();
}

function abrirModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove("hidden");
    }
}

function cerrarModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.add("hidden");
    }
}

async function confirmarOrden() {
    if (!usuarioActual) {
        cerrarModal("modal-carrito");
        abrirModal("modal-auth");
        mostrarToast("Inicia sesión para confirmar tu pedido.", "info");
        return;
    }

    if (carrito.length === 0) {
        mostrarToast("Tu carrito está vacío.", "error");
        return;
    }

    try {
        const respuesta = await fetch(API_URL + "/api/ordenes", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                usuario_id: usuarioActual.id,
                items: carrito.map(item => ({
                    producto_id: item.producto_id,
                    cantidad: item.cantidad,
                    precio_unitario: item.precio_unitario
                }))
            })
        });
        if (respuesta.status !== 201) {
            throw new Error("No se pudo confirmar el pedido");
        }
        carrito = [];
        renderizarCarrito();
        cerrarModal("modal-carrito");
        mostrarToast("Pedido confirmado correctamente.", "exito");
        mostrarVista("ordenes");
    } catch (error) {
        mostrarToast(error.message, "error");
    }
}

function esEmailValido(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

async function leerError(respuesta, mensajePorDefecto) {
    try {
        const datos = await respuesta.json();
        if (datos && datos.error) return datos.error;
    } catch (error) {
        return mensajePorDefecto;
    }
    return mensajePorDefecto;
}

function alternarFormularioAuth(mostrarRegistro) {
    document.getElementById("form-login").classList.toggle("hidden", mostrarRegistro);
    document.getElementById("form-register").classList.toggle("hidden", !mostrarRegistro);
}

function finalizarAutenticacion(usuario, mensaje) {
    usuarioActual = usuario;
    localStorage.setItem("usuario_cafeteria", JSON.stringify(usuario));
    document.getElementById("form-login").reset();
    document.getElementById("form-register").reset();
    alternarFormularioAuth(false);
    cerrarModal("modal-auth");
    actualizarUI();
    mostrarToast(mensaje, "exito");
    cargarProductos(categoriaActual);
}

async function iniciarSesion(evento) {
    evento.preventDefault();
    const correo = document.getElementById("login-email").value.trim();
    const contrasena = document.getElementById("login-password").value;

    if (!correo) {
        mostrarToast("Escribe tu correo electrónico.", "error");
        return;
    }
    if (!esEmailValido(correo)) {
        mostrarToast("Escribe un correo electrónico válido.", "error");
        return;
    }
    if (!contrasena) {
        mostrarToast("Escribe tu contraseña.", "error");
        return;
    }

    try {
        const respuesta = await fetch(API_URL + "/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: correo, password: contrasena })
        });
        if (!respuesta.ok) {
            throw new Error(await leerError(respuesta, "No se pudo iniciar sesión"));
        }
        finalizarAutenticacion(await respuesta.json(), "Sesión iniciada correctamente.");
    } catch (error) {
        mostrarToast(error.message, "error");
    }
}

async function registrarUsuario(evento) {
    evento.preventDefault();
    const nombre = document.getElementById("register-nombre").value.trim();
    const correo = document.getElementById("register-email").value.trim();
    const contrasena = document.getElementById("register-password").value;

    if (!nombre) {
        mostrarToast("Escribe tu nombre.", "error");
        return;
    }
    if (nombre.length < 2) {
        mostrarToast("El nombre debe tener al menos 2 caracteres.", "error");
        return;
    }
    if (!correo) {
        mostrarToast("Escribe tu correo electrónico.", "error");
        return;
    }
    if (!esEmailValido(correo)) {
        mostrarToast("Escribe un correo electrónico válido.", "error");
        return;
    }
    if (!contrasena) {
        mostrarToast("Escribe una contraseña.", "error");
        return;
    }
    if (contrasena.length < 6) {
        mostrarToast("La contraseña debe tener al menos 6 caracteres.", "error");
        return;
    }

    try {
        const respuesta = await fetch(API_URL + "/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ nombre: nombre, email: correo, password: contrasena })
        });
        if (!respuesta.ok) {
            throw new Error(await leerError(respuesta, "No se pudo crear la cuenta"));
        }
        finalizarAutenticacion(await respuesta.json(), "Cuenta creada correctamente.");
    } catch (error) {
        mostrarToast(error.message, "error");
    }
}

function cerrarSesion() {
    usuarioActual = null;
    localStorage.removeItem("usuario_cafeteria");
    actualizarUI();
    mostrarToast("Sesión cerrada correctamente.", "exito");
    cargarProductos(categoriaActual);
}

function parsearFecha(valor) {
    if (!valor) return null;
    const fecha = new Date(String(valor).replace(" ", "T"));
    return isNaN(fecha.getTime()) ? null : fecha;
}

function formatearFecha(valor) {
    const fecha = parsearFecha(valor);
    if (!fecha) return valor || "Fecha desconocida";
    return fecha.toLocaleString("es-MX", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function mostrarMensajeLista(id, mensaje) {
    const contenedor = document.getElementById(id);
    if (!contenedor) return;
    contenedor.innerHTML = "";
    const parrafo = document.createElement("p");
    parrafo.className = "vacio";
    parrafo.textContent = mensaje;
    contenedor.appendChild(parrafo);
}

function crearOrdenCard(orden, editable) {
    const card = document.createElement("article");
    card.className = "orden-card";

    const info = document.createElement("div");

    const titulo = document.createElement("strong");
    titulo.textContent = "Pedido #" + orden.id;
    info.appendChild(titulo);

    if (esAdmin() && orden.cliente) {
        const cliente = document.createElement("div");
        cliente.textContent = "Cliente: " + orden.cliente;
        info.appendChild(cliente);
    }

    const total = document.createElement("div");
    total.textContent = "Total: " + formatoPrecio(orden.total);
    info.appendChild(total);

    const fecha = document.createElement("div");
    fecha.textContent = "Fecha: " + formatearFecha(orden.fecha_creacion);
    info.appendChild(fecha);

    card.appendChild(info);

    const estado = document.createElement("span");
    estado.className = "estado";
    estado.textContent = orden.estado;

    if (editable && esAdmin()) {
        const selector = document.createElement("select");
        ESTADOS_ORDEN.forEach(nombreEstado => {
            const opcion = document.createElement("option");
            opcion.value = nombreEstado;
            opcion.textContent = nombreEstado;
            selector.appendChild(opcion);
        });
        selector.value = orden.estado;
        selector.addEventListener("change", () => cambiarEstadoOrden(orden.id, selector.value, selector));
        card.appendChild(selector);
    } else {
        card.appendChild(estado);
    }

    return card;
}

async function cambiarEstadoOrden(ordenId, estado, selector) {
    selector.disabled = true;
    try {
        const respuesta = await fetch(API_URL + "/api/ordenes/" + ordenId + "/estado", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ estado: estado })
        });
        if (!respuesta.ok) {
            throw new Error(await leerError(respuesta, "No se pudo actualizar el estado"));
        }
        mostrarToast("Estado actualizado correctamente.", "exito");
        cargarOrdenes();
    } catch (error) {
        selector.disabled = false;
        mostrarToast(error.message, "error");
    }
}

async function cargarOrdenes() {
    if (!usuarioActual) {
        mostrarMensajeLista("lista-ordenes", "Inicia sesión para ver tus órdenes.");
        return;
    }

    const selectorEstado = document.getElementById("selector-estado");
    const filtro = selectorEstado ? selectorEstado.value : "";

    try {
        let url = API_URL + "/api/ordenes";
        if (!esAdmin()) {
            url += "?usuario_id=" + encodeURIComponent(usuarioActual.id);
        }
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error(await leerError(respuesta, "No se pudieron cargar las órdenes"));
        }
        const ordenes = await respuesta.json();
        const activas = ordenes.filter(orden =>
            orden.estado !== "Entregado" && (!filtro || orden.estado === filtro)
        );

        if (activas.length === 0) {
            mostrarMensajeLista("lista-ordenes", "No hay órdenes activas.");
            return;
        }

        const contenedor = document.getElementById("lista-ordenes");
        contenedor.innerHTML = "";
        activas.forEach(orden => contenedor.appendChild(crearOrdenCard(orden, true)));
    } catch (error) {
        mostrarToast(error.message, "error");
    }
}

async function cargarHistorial() {
    if (!usuarioActual) {
        mostrarMensajeLista("lista-historial", "Inicia sesión para ver tu historial.");
        return;
    }

    const selectorPeriodo = document.getElementById("selector-periodo");
    const periodo = selectorPeriodo ? selectorPeriodo.value : "todos";

    try {
        let url = API_URL + "/api/ordenes?estado=Entregado";
        if (!esAdmin()) {
            url += "&usuario_id=" + encodeURIComponent(usuarioActual.id);
        }
        const respuesta = await fetch(url);
        if (!respuesta.ok) {
            throw new Error(await leerError(respuesta, "No se pudo cargar el historial"));
        }
        const ordenes = await respuesta.json();

        const ahora = new Date();
        const inicioHoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
        const inicioManana = new Date(inicioHoy);
        inicioManana.setDate(inicioManana.getDate() + 1);
        const inicioAyer = new Date(inicioHoy);
        inicioAyer.setDate(inicioAyer.getDate() - 1);
        const inicioSemana = new Date(inicioHoy);
        inicioSemana.setDate(inicioSemana.getDate() - 6);

        const entregadas = ordenes.filter(orden => {
            const fecha = parsearFecha(orden.fecha_creacion);
            if (!fecha) return periodo === "todos";
            if (periodo === "hoy") return fecha >= inicioHoy && fecha < inicioManana;
            if (periodo === "ayer") return fecha >= inicioAyer && fecha < inicioHoy;
            if (periodo === "semana") return fecha >= inicioSemana && fecha < inicioManana;
            return true;
        });

        if (entregadas.length === 0) {
            mostrarMensajeLista("lista-historial", "No hay órdenes entregadas en este periodo.");
            return;
        }

        const contenedor = document.getElementById("lista-historial");
        contenedor.innerHTML = "";
        entregadas.forEach(orden => contenedor.appendChild(crearOrdenCard(orden, false)));
    } catch (error) {
        mostrarToast(error.message, "error");
    }
}

function actualizarVistaPrevia() {
    const archivo = document.getElementById("producto-imagen-file").files[0];
    const urlArchivo = archivo ? URL.createObjectURL(archivo) : null;
    const imagen = document.getElementById("preview-imagen");
    const campoUrl = document.getElementById("producto-imagen-url");

    imagen.src = urlArchivo || campoUrl.value.trim() || PLACEHOLDER_IMAGEN;
    imagen.onerror = () => {
        imagen.onerror = null;
        imagen.src = PLACEHOLDER_IMAGEN;
    };

    if (urlVistaPreviaActual && urlVistaPreviaActual.startsWith("blob:")) {
        URL.revokeObjectURL(urlVistaPreviaActual);
    }
    urlVistaPreviaActual = urlArchivo;

    document.getElementById("preview-nombre").textContent =
        document.getElementById("producto-nombre").value.trim() || "Nombre del producto";
    document.getElementById("preview-descripcion").textContent =
        document.getElementById("producto-descripcion").value.trim() || "Descripción del producto";
    document.getElementById("preview-categoria").textContent =
        document.getElementById("producto-categoria").value || "Categoría";

    const valorPrecio = document.getElementById("producto-precio").value;
    const precio = Number(valorPrecio);
    document.getElementById("preview-precio").textContent =
        valorPrecio === "" || isNaN(precio) ? "$0.00" : formatoPrecio(precio);
}

function prepararFormularioAdmin() {
    if (productoEditandoId === null) {
        document.getElementById("form-producto").reset();
    }
    actualizarVistaPrevia();
}

function iniciarEdicionProducto(producto) {
    productoEditandoId = producto.id;
    document.getElementById("producto-nombre").value = producto.nombre || "";
    document.getElementById("producto-descripcion").value = producto.descripcion || "";
    document.getElementById("producto-precio").value = producto.precio;
    document.getElementById("producto-categoria").value = producto.categoria;
    document.getElementById("producto-imagen-url").value = producto.imagen_url || "";
    document.getElementById("producto-imagen-file").value = "";
    document.getElementById("btn-submit-producto").textContent = "Guardar Cambios";
    document.getElementById("btn-cancelar-edicion").classList.remove("hidden");
    mostrarVista("admin");
    actualizarVistaPrevia();
}

function cancelarEdicion() {
    productoEditandoId = null;
    document.getElementById("form-producto").reset();
    document.getElementById("btn-submit-producto").textContent = "Agregar Producto";
    document.getElementById("btn-submit-producto").disabled = false;
    document.getElementById("btn-cancelar-edicion").classList.add("hidden");
    actualizarVistaPrevia();
}

async function guardarProducto(evento) {
    evento.preventDefault();
    const boton = document.getElementById("btn-submit-producto");
    if (boton.disabled) return;

    const nombre = document.getElementById("producto-nombre").value.trim();
    const descripcion = document.getElementById("producto-descripcion").value.trim();
    const valorPrecio = document.getElementById("producto-precio").value;
    const categoria = document.getElementById("producto-categoria").value;
    const campoUrl = document.getElementById("producto-imagen-url");
    const archivo = document.getElementById("producto-imagen-file").files[0];

    if (!nombre) {
        mostrarToast("Escribe el nombre del producto.", "error");
        return;
    }
    const precio = Number(valorPrecio);
    if (valorPrecio === "" || isNaN(precio) || precio <= 0) {
        mostrarToast("Escribe un precio válido mayor que cero.", "error");
        return;
    }
    if (!categoria) {
        mostrarToast("Selecciona una categoría.", "error");
        return;
    }
    if (archivo && !archivo.type.startsWith("image/")) {
        mostrarToast("Selecciona un archivo de imagen válido.", "error");
        return;
    }

    boton.disabled = true;
    boton.textContent = "Guardando...";

    try {
        let imagenUrl = campoUrl.value.trim();
        if (archivo) {
            const datosImagen = new FormData();
            datosImagen.append("imagen", archivo);
            const respuestaImagen = await fetch(API_URL + "/api/productos/imagen", {
                method: "POST",
                body: datosImagen
            });
            if (!respuestaImagen.ok) {
                throw new Error(await leerError(respuestaImagen, "No se pudo subir la imagen"));
            }
            imagenUrl = (await respuestaImagen.json()).imagen_url;
        }

        const esNuevo = productoEditandoId === null;
        const url = esNuevo
            ? API_URL + "/api/productos"
            : API_URL + "/api/productos/" + productoEditandoId;
        const respuesta = await fetch(url, {
            method: esNuevo ? "POST" : "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nombre: nombre,
                descripcion: descripcion,
                precio: precio,
                categoria: categoria,
                imagen_url: imagenUrl,
                disponible: true
            })
        });
        if (!respuesta.ok) {
            throw new Error(await leerError(respuesta, "No se pudo guardar el producto"));
        }

        mostrarToast(esNuevo ? "Producto agregado correctamente." : "Producto actualizado correctamente.", "exito");
        cancelarEdicion();
        cargarProductos(categoriaActual);
    } catch (error) {
        mostrarToast(error.message, "error");
    } finally {
        boton.disabled = false;
        boton.textContent = productoEditandoId === null ? "Agregar Producto" : "Guardar Cambios";
    }
}

function inicializarEventos() {
    document.getElementById("btn-menu-movil").addEventListener("click", abrirSidebar);
    document.getElementById("sidebar-overlay").addEventListener("click", cerrarSidebar);
    document.querySelectorAll("header button").forEach(boton => {
        boton.addEventListener("click", cerrarSidebar);
    });

    document.getElementById("btn-nav-menu").addEventListener("click", () => mostrarVista("menu"));
    document.getElementById("btn-nav-ordenes").addEventListener("click", () => mostrarVista("ordenes"));
    document.getElementById("btn-nav-historial").addEventListener("click", () => mostrarVista("historial"));
    document.getElementById("btn-nav-admin").addEventListener("click", () => mostrarVista("admin"));
    document.getElementById("btn-carrito").addEventListener("click", () => {
        renderizarCarrito();
        abrirModal("modal-carrito");
    });

    document.querySelectorAll(".filtro-btn").forEach(boton => {
        boton.addEventListener("click", () => {
            document.querySelectorAll(".filtro-btn").forEach(otro => otro.classList.remove("activo"));
            boton.classList.add("activo");
            cargarProductos(boton.dataset.categoria || "");
        });
    });

    document.getElementById("btn-cerrar-carrito").addEventListener("click", () => cerrarModal("modal-carrito"));
    document.getElementById("btn-confirmar-orden").addEventListener("click", confirmarOrden);
    document.getElementById("btn-seguir-comprando").addEventListener("click", () => cerrarModal("modal-confirmacion-carrito"));
    document.getElementById("btn-ir-carrito").addEventListener("click", () => {
        cerrarModal("modal-confirmacion-carrito");
        renderizarCarrito();
        abrirModal("modal-carrito");
    });

    document.getElementById("btn-abrir-auth").addEventListener("click", () => {
        alternarFormularioAuth(false);
        abrirModal("modal-auth");
    });
    document.getElementById("btn-cerrar-auth").addEventListener("click", () => cerrarModal("modal-auth"));
    document.getElementById("btn-logout").addEventListener("click", cerrarSesion);
    document.getElementById("btn-mostrar-register").addEventListener("click", () => alternarFormularioAuth(true));
    document.getElementById("btn-mostrar-login").addEventListener("click", () => alternarFormularioAuth(false));
    document.getElementById("form-login").addEventListener("submit", iniciarSesion);
    document.getElementById("form-register").addEventListener("submit", registrarUsuario);

    document.getElementById("selector-estado").addEventListener("change", cargarOrdenes);
    document.getElementById("selector-periodo").addEventListener("change", cargarHistorial);

    document.getElementById("producto-imagen-file").addEventListener("change", actualizarVistaPrevia);
    ["producto-nombre", "producto-descripcion", "producto-precio"].forEach(id => {
        document.getElementById(id).addEventListener("input", actualizarVistaPrevia);
    });
    ["producto-categoria", "producto-imagen-url"].forEach(id => {
        document.getElementById(id).addEventListener("change", actualizarVistaPrevia);
    });
    document.getElementById("form-producto").addEventListener("submit", guardarProducto);
    document.getElementById("btn-cancelar-edicion").addEventListener("click", cancelarEdicion);
}

document.addEventListener("DOMContentLoaded", () => {
    inicializarEventos();
    actualizarUI();
    renderizarCarrito();
    actualizarVistaPrevia();
    cargarProductos(categoriaActual);
});
