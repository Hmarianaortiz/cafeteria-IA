from flask import Blueprint, request, jsonify
from db import get_db_connection

ordenes_bp = Blueprint('ordenes', __name__)

ESTADOS_VALIDOS = ['Pendiente', 'En Preparación', 'Entregado']


@ordenes_bp.route('/api/ordenes', methods=['POST'])
def crear_orden():
    conn = None
    cursor = None
    try:
        data = request.get_json(silent=True) or {}
        usuario_id = data.get('usuario_id')
        items = data.get('items')

        if usuario_id is None or not items:
            return jsonify({"error": "usuario_id e items son obligatorios"}), 400

        total = sum(item['cantidad'] * item['precio_unitario'] for item in items)

        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        cursor.execute(
            "INSERT INTO ordenes (usuario_id, total, estado) VALUES (%s, %s, %s)",
            (usuario_id, total, 'Pendiente'),
        )
        orden_id = cursor.lastrowid

        for item in items:
            cursor.execute(
                "INSERT INTO detalles_orden (orden_id, producto_id, cantidad, precio_unitario) "
                "VALUES (%s, %s, %s, %s)",
                (orden_id, item['producto_id'], item['cantidad'], item['precio_unitario']),
            )

        conn.commit()
        return jsonify({"orden_id": orden_id, "total": total}), 201
    except Exception as error:
        if conn is not None:
            conn.rollback()
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()


@ordenes_bp.route('/api/ordenes', methods=['GET'])
def listar_ordenes():
    conn = None
    cursor = None
    try:
        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        query = (
            "SELECT o.id, o.usuario_id, o.total, o.estado, o.fecha_creacion, "
            "u.nombre AS cliente FROM ordenes o "
            "INNER JOIN usuarios u ON o.usuario_id = u.id WHERE 1=1"
        )
        params = []

        usuario_id = request.args.get('usuario_id')
        if usuario_id:
            query += " AND o.usuario_id = %s"
            params.append(usuario_id)

        estado = request.args.get('estado')
        if estado:
            query += " AND o.estado = %s"
            params.append(estado)

        query += " ORDER BY o.fecha_creacion DESC"

        if params:
            cursor.execute(query, params)
        else:
            cursor.execute(query)

        ordenes = cursor.fetchall()
        return jsonify(ordenes), 200
    except Exception as error:
        if conn is not None:
            conn.rollback()
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()


@ordenes_bp.route('/api/ordenes/<int:id>/estado', methods=['PUT'])
def actualizar_estado(id):
    conn = None
    cursor = None
    try:
        data = request.get_json(silent=True) or {}
        estado = data.get('estado')

        if estado not in ESTADOS_VALIDOS:
            return jsonify({"error": "Estado no válido"}), 400

        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        cursor.execute("UPDATE ordenes SET estado = %s WHERE id = %s", (estado, id))
        conn.commit()

        return jsonify({"mensaje": "Estado actualizado"}), 200
    except Exception as error:
        if conn is not None:
            conn.rollback()
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()
