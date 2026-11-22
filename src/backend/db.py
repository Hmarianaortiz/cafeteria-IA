import os
import mysql.connector


def get_db_connection():
    try:
        return mysql.connector.connect(
            host=os.getenv("DB_HOST", "localhost"),
            user=os.getenv("DB_USER", "root"),
            password=os.getenv("DB_PASSWORD", ""),
            database=os.getenv("DB_NAME", "cafeteria_db"),
            port=int(os.getenv("DB_PORT", 3306)),
        )
    except Exception as error:
        print(f"Error al conectar con la base de datos: {error}")
        return None
