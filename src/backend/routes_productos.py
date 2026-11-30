import os
import datetime
from flask import Blueprint, request, jsonify, send_from_directory
from werkzeug.utils import secure_filename
from db import get_db_connection

productos_bp = Blueprint('productos', __name__)

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMAGENES_DIR = os.path.join(BASE_DIR, 'assets', 'img')
os.makedirs(IMAGENES_DIR, exist_ok=True)

EXTENSIONES_PERMITIDAS = {'png', 'jpg', 'jpeg', 'webp'}


@productos_bp.route('/api/productos', methods=['GET'])
def listar_productos():
    conn = None
    cursor = None
    try:
        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        query = "SELECT * FROM productos WHERE disponible = TRUE"
        params = []
        categoria = request.args.get('categoria')
        if categoria:
            query += " AND categoria = %s"
            params.append(categoria)

        if params:
            cursor.execute(query, params)
        else:
            cursor.execute(query)

        productos = cursor.fetchall()
        return jsonify(productos), 200
    except Exception as error:
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()


@productos_bp.route('/api/productos/<int:id>', methods=['GET'])
def obtener_producto(id):
    conn = None
    cursor = None
    try:
        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM productos WHERE id = %s", (id,))
        producto = cursor.fetchone()

        if producto:
            return jsonify(producto), 200
        return jsonify({"error": "Producto no encontrado"}), 404
    except Exception as error:
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()


@productos_bp.route('/api/productos', methods=['POST'])
def crear_producto():
    conn = None
    cursor = None
    try:
        data = request.get_json(silent=True) or {}
        nombre = data.get('nombre')
        descripcion = data.get('descripcion')
        precio = data.get('precio')
        categoria = data.get('categoria')
        imagen_url = data.get('imagen_url', '')
        disponible = data.get('disponible', True)

        if not nombre or precio is None or not categoria:
            return jsonify({"error": "Nombre, precio y categoría son obligatorios"}), 400

        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        cursor.execute(
            "INSERT INTO productos (nombre, descripcion, precio, categoria, imagen_url, disponible) "
            "VALUES (%s, %s, %s, %s, %s, %s)",
            (nombre, descripcion, precio, categoria, imagen_url, disponible),
        )
        conn.commit()

        return jsonify({"id": cursor.lastrowid}), 201
    except Exception as error:
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()


@productos_bp.route('/api/productos/<int:id>', methods=['PUT'])
def actualizar_producto(id):
    conn = None
    cursor = None
    try:
        data = request.get_json(silent=True) or {}
        nombre = data.get('nombre')
        descripcion = data.get('descripcion')
        precio = data.get('precio')
        categoria = data.get('categoria')
        imagen_url = data.get('imagen_url', '')
        disponible = data.get('disponible', True)

        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT imagen_url FROM productos WHERE id = %s", (id,))
        fila = cursor.fetchone()
        imagen_anterior = fila['imagen_url'] if fila else None

        cursor.execute(
            "UPDATE productos SET nombre = %s, descripcion = %s, precio = %s, "
            "categoria = %s, imagen_url = %s, disponible = %s WHERE id = %s",
            (nombre, descripcion, precio, categoria, imagen_url, disponible, id),
        )
        conn.commit()

        if imagen_anterior and "/assets/img/" in imagen_anterior and (imagen_anterior != imagen_url or not disponible):
            nombre_anterior = os.path.basename(imagen_anterior)
            ruta_anterior = os.path.join(IMAGENES_DIR, nombre_anterior)
            if os.path.isfile(ruta_anterior):
                try:
                    os.remove(ruta_anterior)
                except OSError:
                    pass

        return jsonify({"mensaje": "Producto actualizado"}), 200
    except Exception as error:
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()


@productos_bp.route('/api/productos/imagen', methods=['POST'])
def subir_imagen():
    if 'imagen' not in request.files:
        return jsonify({"error": "No se recibió ningún archivo"}), 400

    archivo = request.files['imagen']
    if archivo.filename == '':
        return jsonify({"error": "El archivo no tiene nombre"}), 400

    nombre_seguro = secure_filename(archivo.filename)
    extension = nombre_seguro.rsplit('.', 1)[-1].lower() if '.' in nombre_seguro else ''
    if extension not in EXTENSIONES_PERMITIDAS:
        return jsonify({"error": "Extensión de imagen no permitida"}), 400

    timestamp = datetime.datetime.now().strftime('%Y%m%d%H%M%S%f')
    nombre = f"{timestamp}_{nombre_seguro}"
    archivo.save(os.path.join(IMAGENES_DIR, nombre))

    return jsonify({"imagen_url": f"http://127.0.0.1:5000/assets/img/{nombre}"}), 201


@productos_bp.route('/assets/img/<path:filename>', methods=['GET'])
def servir_imagen(filename):
    return send_from_directory(IMAGENES_DIR, filename)
