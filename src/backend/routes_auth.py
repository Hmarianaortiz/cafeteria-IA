from flask import Blueprint, request, jsonify
from db import get_db_connection

auth_bp = Blueprint('auth', __name__)


@auth_bp.route('/api/auth/register', methods=['POST'])
def register():
    conn = None
    cursor = None
    try:
        data = request.get_json(silent=True) or {}
        nombre = data.get('nombre')
        email = data.get('email')
        password = data.get('password')

        if not nombre or not email or not password:
            return jsonify({"error": "Todos los campos son obligatorios"}), 400

        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT id FROM usuarios WHERE email = %s", (email,))
        if cursor.fetchone():
            return jsonify({"error": "El email ya está registrado"}), 400

        cursor.execute(
            "INSERT INTO usuarios (nombre, email, password, rol) VALUES (%s, %s, %s, %s)",
            (nombre, email, password, 'cliente'),
        )
        conn.commit()

        return jsonify({
            "id": cursor.lastrowid,
            "nombre": nombre,
            "email": email,
            "rol": "cliente",
        }), 201
    except Exception as error:
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()


@auth_bp.route('/api/auth/login', methods=['POST'])
def login():
    conn = None
    cursor = None
    try:
        data = request.get_json(silent=True) or {}
        email = data.get('email')
        password = data.get('password')

        if not email or not password:
            return jsonify({"error": "Todos los campos son obligatorios"}), 400

        conn = get_db_connection()
        if conn is None:
            return jsonify({"error": "Error de conexión con la base de datos"}), 500

        cursor = conn.cursor(dictionary=True)
        cursor.execute(
            "SELECT id, nombre, email, rol FROM usuarios WHERE email = %s AND password = %s",
            (email, password),
        )
        usuario = cursor.fetchone()

        if usuario:
            return jsonify(usuario), 200
        return jsonify({"error": "Credenciales incorrectas"}), 401
    except Exception as error:
        return jsonify({"error": str(error)}), 500
    finally:
        if cursor is not None:
            cursor.close()
        if conn is not None:
            conn.close()
