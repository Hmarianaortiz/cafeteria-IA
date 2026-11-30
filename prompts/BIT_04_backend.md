Bitácora de Desarrollo - Fase 04: Backend (Python + Flask)

Prompt #8

Fecha: 2026-11-21

Número: #8

Título: Creación de src/backend/requirements.txt

Objetivo: Definir las dependencias exactas de Python necesarias para el servidor API REST y pruebas del proyecto MyCafeteria.

Archivos generados: src/backend/requirements.txt

Observaciones: Se generaron las 4 dependencias con versiones fijas (Flask==3.0.0, flask-cors==4.0.0, mysql-connector-python==8.2.0, pytest==7.4.3). Sin errores.

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo src/backend/requirements.txt con las dependencias exactas para el backend de MyCafeteria en Python:
- Flask
- flask-cors
- mysql-connector-python
- pytest


Prompt #9

Fecha: 2026-11-21

Número: #9

Título: Creación inicial de src/backend/db.py

Objetivo: Establecer la conexión a MySQL (cafeteria_db) usando mysql-connector-python mediante variables de entorno y manejo básico de errores.

Archivos generados: src/backend/db.py

Observaciones: El modelo introdujo 3 errores que impedían la ejecución: importó dotenv (no incluido en requirements.txt), usó connection.connect en lugar de mysql.connector.connect y empleó llamadas erróneas con getattr(__import__('os')...).

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo src/backend/db.py en Python usando mysql-connector-python.

Debe contener una función llamada get_db_connection() que devuelva una conexión a la base de datos MySQL "cafeteria_db", leyendo la configuración desde variables de entorno con estos valores por defecto:
- DB_HOST: "localhost"
- DB_USER: "root"
- DB_PASSWORD: ""
- DB_NAME: "cafeteria_db"
- DB_PORT: 3306

Incluye manejo básico de errores (try/except) que imprima el error si falla la conexión y devuelva None.


Prompt #10

Fecha: 2026-11-21

Número: #10

Título: Corrección de src/backend/db.py eliminando dotenv y getattr

Objetivo: Limpiar el módulo de conexión a MySQL utilizando únicamente la librería estándar os y mysql.connector.

Archivos generados: src/backend/db.py (modificado)

Observaciones: Se limpió el código eliminando dotenv y getattr, usando mysql.connector.connect(), os.getenv() para variables de entorno y convirtiendo DB_PORT a int. Archivo validado al 100%.

Prompt Exacto:

Sobrescribe el archivo src/backend/db.py con código Python limpio y sin errores:
- Usa únicamente "import os" y "import mysql.connector" (NO uses dotenv ni getattr).
- En la función get_db_connection(), conéctate usando mysql.connector.connect(...) pasando:
  * host=os.getenv("DB_HOST", "localhost")
  * user=os.getenv("DB_USER", "root")
  * password=os.getenv("DB_PASSWORD", "")
  * database=os.getenv("DB_NAME", "cafeteria_db")
  * port=int(os.getenv("DB_PORT", 3306))
- Mantén el bloque try/except que imprime el error y devuelve None si falla.


Prompt #11

Fecha: 2026-11-21

Número: #11

Título: Creación inicial monolítica de src/backend/app.py

Objetivo: Implementar todos los endpoints REST de la API (salud, autenticación, productos y órdenes) en un solo archivo Flask.

Archivos generados: src/backend/app.py

Observaciones: Al ser un archivo extenso (~240 líneas), el modelo local 4B generó múltiples errores de manejo de conexiones (get_db_connection().commit() abriendo nuevas conexiones), cursor.rowcount[0]['id'], filtros SQL sin parámetros y saturación de contexto. Se decidió refactorizar a una arquitectura modular con Flask Blueprints.

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo src/backend/app.py con Flask y flask_cors (CORS habilitado) importando get_db_connection desde db.

Implementa exactamente estos endpoints REST conectados a MySQL (usando cursor con dictionary=True) respetando las 4 tablas (usuarios, productos, ordenes, detalles_orden):

1. Salud:
   - GET /api/health -> devuelve {"status": "ok"}

2. Autenticación (tabla usuarios: id, nombre, email, password, rol):
   - POST /api/auth/register -> recibe nombre, email, password; inserta como 'cliente' y devuelve 201 (error 400 si el email ya existe).
   - POST /api/auth/login -> recibe email, password; valida credenciales y devuelve los datos del usuario (id, nombre, email, rol) o 401 si falla.

3. Productos (tabla productos: id, nombre, descripcion, precio, categoria, imagen_url, disponible):
   - GET /api/productos -> lista productos (soporta filtro opcional ?categoria= y ?solo_activos=true).
   - GET /api/productos/<int:id> -> devuelve detalle de un producto o 404.
   - POST /api/productos -> crea producto nuevo (admin) y devuelve 201.
   - PUT /api/productos/<int:id> -> edita nombre, descripcion, precio, categoria, imagen_url o disponible.

4. Órdenes (tablas ordenes y detalles_orden):
   - POST /api/ordenes -> recibe usuario_id y lista items [{producto_id, cantidad, precio_unitario}]; calcula el total, inserta en ordenes (estado 'Pendiente') y sus filas en detalles_orden; devuelve orden_id y 201.
   - GET /api/ordenes -> lista órdenes (soporta filtros opcionales ?usuario_id= y ?estado=).
   - PUT /api/ordenes/<int:id>/estado -> recibe {"estado": "..."} (Pendiente, En Preparación o Entregado) y actualiza la orden.

Al final agrega if __name__ == "__main__": app.run(debug=True, port=5000).


Prompt #12

Fecha: 2026-11-21

Número: #12

Título: Refactorización a Flask Blueprints: creación de src/backend/routes_auth.py

Objetivo: Separar los endpoints de registro e inicio de sesión en un Blueprint independiente para reducir la complejidad por archivo.

Archivos generados: src/backend/routes_auth.py

Observaciones: La lógica SQL y de respuestas HTTP quedó correcta, pero el modelo omitió el import from db import get_db_connection y el bloque finally para cerrar el cursor y la conexión.

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo src/backend/routes_auth.py usando Flask Blueprint (auth_bp = Blueprint('auth', __name__)) e importando get_db_connection desde db.

Implementa solo estos 2 endpoints:
1. POST /api/auth/register: recibe nombre, email, password (JSON). Abre conn = get_db_connection(), usa cursor(dictionary=True), inserta en usuarios (rol 'cliente'), haz conn.commit(), obtén el id con cursor.lastrowid, cierra cursor y conn en finally, y devuelve 201 (o 400 si falta algún campo o el email ya existe).
2. POST /api/auth/login: recibe email, password (JSON). Consulta SELECT id, nombre, email, rol FROM usuarios WHERE email = %s AND password = %s. Si existe devuelve el usuario con 200; si no, devuelve {"error": "Credenciales incorrectas"} con 401. Cierra cursor y conn en finally.


Prompt #12.1

Fecha: 2026-11-21

Número: #12.1

Título: Corrección de import get_db_connection y bloque finally en routes_auth.py

Objetivo: Corregir el import faltante y garantizar el cierre seguro de recursos de base de datos en register y login.

Archivos generados: src/backend/routes_auth.py (modificado)

Observaciones: Se añadió from db import get_db_connection y se agregaron los bloques finally cerrando cursor y conn. Módulo validado al 100%.

Prompt Exacto:

Sobrescribe src/backend/routes_auth.py manteniendo exactamente la misma lógica de register y login, pero aplica estas 2 correcciones obligatorias:
1. Agrega "from db import get_db_connection" en los imports de arriba.
2. En ambas funciones (register y login), inicializa "conn = None" y "cursor = None" antes del try, y agrega un bloque finally que cierre cursor y conn si existen.


Prompt #13

Fecha: 2026-11-21

Número: #13

Título: Creación de src/backend/routes_productos.py

Objetivo: Crear el Blueprint encargado del listado, filtrado, consulta individual, creación y edición de productos.

Archivos generados: src/backend/routes_productos.py

Observaciones: Se generaron los 4 endpoints con imports, commit() y finally correctos; sin embargo, en el filtro solo_activos=true se agregó un params.append(1) innecesario para la cláusula AND disponible = TRUE.

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo src/backend/routes_productos.py usando Flask Blueprint (productos_bp = Blueprint('productos', __name__)).

Reglas obligatorias en este archivo:
- Incluye explícitamente en los imports de arriba: "from flask import Blueprint, request, jsonify" y "from db import get_db_connection".
- En cada endpoint inicializa "conn = None" y "cursor = None" antes del try, abre "conn = get_db_connection()" (devuelve 500 si es None), usa "cursor = conn.cursor(dictionary=True)", ejecuta "conn.commit()" en INSERT/UPDATE, y cierra cursor y conn en un bloque finally.

Implementa únicamente estos 4 endpoints:
1. GET /api/productos: construye la consulta con "SELECT * FROM productos WHERE 1=1", agrega "AND categoria = %s" si llega ?categoria= y "AND disponible = TRUE" si llega ?solo_activos=true, guardando los valores en una lista params = [] que se pasa a cursor.execute(query, params).
2. GET /api/productos/<int:id>: devuelve el producto (200) o {"error": "Producto no encontrado"} (404).
3. POST /api/productos: recibe nombre, descripcion, precio, categoria, imagen_url y disponible (default True); inserta en productos, haz conn.commit() y devuelve {"id": cursor.lastrowid}, 201.
4. PUT /api/productos/<int:id>: actualiza los campos del producto por id, haz conn.commit() y devuelve {"mensaje": "Producto actualizado"}, 200.


Prompt #13.1

Fecha: 2026-11-21

Número: #13.1

Título: Corrección de parámetro sobrante en filtro solo_activos de routes_productos.py

Objetivo: Eliminar el parámetro extra que provocaría un error de ejecución en MySQL al filtrar productos disponibles.

Archivos generados: src/backend/routes_productos.py (modificado)

Observaciones: Se eliminó params.append(1) en listar_productos(). Módulo validado al 100%.

Prompt Exacto:

Sobrescribe src/backend/routes_productos.py manteniendo todo exactamente igual, excepto en la función listar_productos():
- Elimina la línea "params.append(1)" dentro del bloque "if request.args.get('solo_activos') == 'true':" porque la consulta "AND disponible = TRUE" no lleva parámetro %s.


Prompt #14

Fecha: 2026-11-21

Número: #14

Título: Creación de src/backend/routes_ordenes.py

Objetivo: Crear el Blueprint para registrar nuevas órdenes con sus detalles, listar órdenes con filtros y actualizar el estado del pedido.

Archivos generados: src/backend/routes_ordenes.py

Observaciones: La lógica SQL quedó correcta, pero se detectaron dos errores de sintaxis/librería: códigos HTTP (400/500) colocados dentro de jsonify(...) y el uso del método inexistente conn.transaction_active().

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo src/backend/routes_ordenes.py usando Flask Blueprint (ordenes_bp = Blueprint('ordenes', __name__)).

Reglas obligatorias en este archivo:
- Incluye explícitamente arriba: "from flask import Blueprint, request, jsonify" y "from db import get_db_connection".
- En cada endpoint inicializa "conn = None" y "cursor = None" antes del try, abre "conn = get_db_connection()" (devuelve 500 si es None), usa "cursor = conn.cursor(dictionary=True)", ejecuta "conn.commit()" en INSERT/UPDATE, y cierra cursor y conn en un bloque finally.

Implementa únicamente estos 3 endpoints:
1. POST /api/ordenes: recibe usuario_id y lista items [{producto_id, cantidad, precio_unitario}] en JSON (devuelve 400 si faltan). Calcula total sumando (item['cantidad'] * item['precio_unitario']) de cada item. Inserta en ordenes (usuario_id, total, estado) con estado 'Pendiente', obtén orden_id = cursor.lastrowid, recorre items con un for insertando cada uno en detalles_orden (orden_id, producto_id, cantidad, precio_unitario), haz conn.commit() y devuelve {"orden_id": orden_id, "total": total}, 201.
2. GET /api/ordenes: consulta "SELECT o.id, o.usuario_id, o.total, o.estado, o.fecha_creacion, u.nombre AS cliente FROM ordenes o INNER JOIN usuarios u ON o.usuario_id = u.id WHERE 1=1". Agrega "AND o.usuario_id = %s" si llega ?usuario_id= y "AND o.estado = %s" si llega ?estado=, pasando los valores en params = []. Ordena con "ORDER BY o.fecha_creacion DESC".
3. PUT /api/ordenes/<int:id>/estado: recibe {"estado": "..."}. Valida que estado esté en ['Pendiente', 'En Preparación', 'Entregado'] (si no, devuelve 400). Actualiza ordenes SET estado = %s WHERE id = %s, haz conn.commit() y devuelve {"mensaje": "Estado actualizado"}, 200.


Prompt #14.1

Fecha: 2026-11-21

Número: #14.1

Título: Corrección de rollback y códigos HTTP fuera de jsonify en routes_ordenes.py (Iteración 1)

Objetivo: Sacar los códigos HTTP (400 y 500) fuera de jsonify() y reemplazar conn.transaction_active() por if conn is not None:.

Archivos generados: src/backend/routes_ordenes.py (modificado)

Observaciones: Se corrigieron correctamente los bloques except y conn.rollback(), pero quedaron 6 líneas de validación con los códigos 400 y 500 todavía dentro de jsonify(...).

Prompt Exacto:

Sobrescribe src/backend/routes_ordenes.py manteniendo exactamente la misma lógica SQL, pero aplica estas 2 correcciones obligatorias en todas las funciones:
1. Saca los códigos HTTP (400 y 500) fuera de los paréntesis de jsonify, por ejemplo: return jsonify({"mensaje": "Faltan campos"}), 400.
2. En los bloques except, reemplaza "if conn is not None and conn.transaction_active():" simplemente por "if conn is not None:".


Prompt #14.2

Fecha: 2026-11-21

Número: #14.2

Título: Corrección de códigos HTTP en validaciones de routes_ordenes.py (Iteración 2)

Objetivo: Corregir explícitamente las 6 líneas restantes donde los códigos 400 y 500 seguían dentro de jsonify(...).

Archivos generados: src/backend/routes_ordenes.py (modificado)

Observaciones: El modelo corrigió las 3 líneas correspondientes a crear_orden y listar_ordenes, dejando pendientes las 3 últimas de actualizar_orden_estado.

Prompt Exacto:

Edita src/backend/routes_ordenes.py y cambia las 6 líneas donde el 400 o 500 sigue adentro de jsonify(...):
- Cambia "return jsonify({"mensaje": "Faltan campos"}, 400)" por "return jsonify({"mensaje": "Faltan campos"}), 400"
- Cambia "return jsonify({"mensaje": "Falta el campo estado"}, 400)" por "return jsonify({"mensaje": "Falta el campo estado"}), 400"
- Cambia "return jsonify({"mensaje": "Estado inválido"}, 400)" por "return jsonify({"mensaje": "Estado inválido"}), 400"
- Cambia los tres "return jsonify({"mensaje": "Error al conectar con la base de datos"}, 500)" por "return jsonify({"mensaje": "Error al conectar con la base de datos"}), 500"
No cambies nada más del archivo.


Prompt #14.3

Fecha: 2026-11-21

Número: #14.3

Título: Corrección final de actualizar_orden_estado en routes_ordenes.py (Iteración 3)

Objetivo: Finalizar la corrección de los últimos 3 retornos jsonify en actualizar_orden_estado.

Archivos generados: src/backend/routes_ordenes.py (modificado)

Observaciones: Tras limpiar la sesión con /new, el modelo aplicó las 3 correcciones con exactitud. Módulo routes_ordenes.py validado al 100%.

Prompt Exacto:

Edita únicamente la función actualizar_orden_estado en el archivo src/backend/routes_ordenes.py para sacar el código HTTP fuera de los paréntesis de jsonify en estas 3 líneas exactas:
1. Cambia `return jsonify({"mensaje": "Falta el campo estado"}, 400)` por `return jsonify({"mensaje": "Falta el campo estado"}), 400`
2. Cambia `return jsonify({"mensaje": "Estado inválido"}, 400)` por `return jsonify({"mensaje": "Estado inválido"}), 400`
3. Cambia `return jsonify({"mensaje": "Error al conectar con la base de datos"}, 500)` por `return jsonify({"mensaje": "Error al conectar con la base de datos"}), 500`

No modifiques ninguna otra parte del archivo.


Prompt #15

Fecha: 2026-11-21

Número: #15

Título: Sobrescritura modular de src/backend/app.py registrando los 3 Blueprints

Objetivo: Reemplazar el archivo monolítico app.py por un punto de entrada limpio que registre auth_bp, productos_bp y ordenes_bp, habilite CORS y exponga /api/health.

Archivos generados: src/backend/app.py (sobrescrito)

Observaciones: El archivo quedó de 21 líneas, claro, modular y sin errores de sintaxis. Fase de código Backend completada al 100%.

Prompt Exacto:

Sobrescribe por completo el archivo src/backend/app.py para que sea un archivo limpio y corto que únicamente:
- Importe Flask, jsonify, CORS desde flask_cors, y los 3 Blueprints: auth_bp (de routes_auth), productos_bp (de routes_productos) y ordenes_bp (de routes_ordenes).
- Cree app = Flask(__name__) y habilite CORS(app).
- Registre los 3 Blueprints con app.register_blueprint(...).
- Mantenga solo el endpoint GET /api/health que devuelve jsonify({"status": "ok"}), 200.
- Al final incluya if __name__ == "__main__": app.run(debug=True, port=5000).


Prompt #16

Fecha: 2026-11-21

Número: #16

Título: Creación inicial de prompts/BIT_04_backend.md

Objetivo: Documentar de forma cronológica todos los prompts ejecutados en la Fase 04 (Backend).

Archivos generados: prompts/BIT_04_backend.md

Observaciones: Tras limpiar el contexto con /new, el modelo no tenía acceso al historial previo y alucinó librerías no utilizadas (SQLAlchemy, JWT, SQLite, Flask-Migrate).

Prompt Exacto:

Usa tu herramienta de escritura para crear el archivo prompts/BIT_04_backend.md registrando en orden los prompts de esta fase de Backend:
1. Prompt #8 (creación de src/backend/requirements.txt).
2. Prompt #9 (creación inicial de src/backend/db.py).
3. Prompt #10 (corrección de src/backend/db.py eliminando dotenv y getattr).
4. Prompt #11 (creación inicial monolítica de src/backend/app.py).
5. Prompt #12 (refactorización a Flask Blueprints: creación de src/backend/routes_auth.py).
6. Prompt #12.1 (corrección de import get_db_connection y bloque finally en routes_auth.py).
7. Prompt #13 (creación de src/backend/routes_productos.py).
8. Prompt #13.1 (corrección de parámetro sobrante en filtro solo_activos de routes_productos.py).
9. Prompt #14 (creación de src/backend/routes_ordenes.py).
10. Prompt #14.1, #14.2 y #14.3 (correcciones iterativas de códigos HTTP fuera de jsonify y rollback en routes_ordenes.py).
11. Prompt #15 (sobrescritura modular de src/backend/app.py registrando los 3 Blueprints).
12. Prompt #16 (este mismo prompt de creación de esta bitácora).

Usa exactamente esta estructura para cada uno:
- Fecha: coloca automáticamente la fecha actual del sistema.
- Número: el número correspondiente (#8, #9, #10, #11, #12, #12.1, #13, #13.1, #14, #14.1-#14.3, #15, #16).
- Título, Objetivo, Archivos generados y Observaciones: llénalos tú automáticamente con lo que se ejecutó.
- Prompt Exacto: colócalo dentro de cada prompt dejando únicamente un bloque de código con el texto: [PEGAR PROMPT EXACTO AQUÍ]


Prompt #16.1

Fecha: 2026-11-21

Número: #16.1

Título: Corrección y sobrescritura de prompts/BIT_04_backend.md con el stack real

Objetivo: Reescribir la bitácora prohibiendo referencias a librerías inexistentes y documentando el stack real (Python, Flask, flask-cors, mysql-connector-python, pytest).

Archivos generados: prompts/BIT_04_backend.md (sobrescrito)

Observaciones: Se eliminó la mayoría de alucinaciones, quedando únicamente 3 detalles menores por ajustar en las entradas #9, #10 y #14.1.

Prompt Exacto:

Sobrescribe por completo el archivo prompts/BIT_04_backend.md.

REGLA ESTRICTA DE VERACIDAD (NO ALUCINES):
- El stack real del backend es únicamente: Python, Flask, flask-cors, mysql-connector-python y pytest, conectado a MySQL (base de datos "cafeteria_db").
- PROHIBIDO mencionar SQLAlchemy, JWT, SQLite, PostgreSQL, Flask-Login, Flask-Migrate o sesiones. Todo se hizo con consultas SQL directas usando get_db_connection() y Flask Blueprints.

Registra en orden exactamente estos prompts de la Fase 04 (Backend):
1. #8 - Creación de src/backend/requirements.txt (dependencias: Flask==3.0.0, flask-cors==4.0.0, mysql-connector-python==8.2.0, pytest==7.4.3).
2. #9 - Creación inicial de src/backend/db.py (generó errores al importar dotenv y usar getattr).
3. #10 - Corrección de src/backend/db.py (código limpio usando os.getenv y mysql.connector.connect).
4. #11 - Creación inicial monolítica de src/backend/app.py (presentó bugs de conexiones/commits por ser un archivo demasiado grande para el modelo 4B).
5. #12 - Refactorización a Flask Blueprints: creación de src/backend/routes_auth.py (endpoints POST /api/auth/register y /api/auth/login contra tabla usuarios).
6. #12.1 - Corrección de src/backend/routes_auth.py (se agregó "from db import get_db_connection" y bloques finally para cerrar cursor y conn).
7. #13 - Creación de src/backend/routes_productos.py (endpoints GET/POST/PUT sobre tabla productos con filtros categoria y solo_activos).
8. #13.1 - Corrección de src/backend/routes_productos.py (se eliminó params.append(1) sobrante en el filtro solo_activos).
9. #14 - Creación de src/backend/routes_ordenes.py (endpoints POST/GET /api/ordenes y PUT /api/ordenes/<id>/estado usando tablas ordenes y detalles_orden).
10. #14.1, #14.2 y #14.3 - Correcciones iterativas de src/backend/routes_ordenes.py (se sacaron los códigos HTTP 400 y 500 fuera de jsonify(...) y se corrigió conn.rollback() eliminando conn.transaction_active()).
11. #15 - Sobrescritura modular de src/backend/app.py (archivo corto con CORS, GET /api/health y registro de auth_bp, productos_bp y ordenes_bp).
12. #16 - Creación inicial de prompts/BIT_04_backend.md (presentó alucinaciones de librerías no usadas tras limpiar contexto con /new).
13. #16.1 - Corrección y sobrescritura de prompts/BIT_04_backend.md con el stack real del proyecto (este mismo prompt).

Usa exactamente esta estructura para cada entrada:
- Fecha: coloca automáticamente la fecha actual del sistema.
- Número: el número correspondiente.
- Título, Objetivo, Archivos generados y Observaciones: llénalos fielmente con los datos reales indicados arriba.
- Prompt Exacto: colócalo dentro de cada entrada dejando únicamente un bloque de código con el texto: [PEGAR PROMPT EXACTO AQUÍ]


Prompt #16.2

Fecha: 2026-11-21

Número: #16.2

Título: Edición puntual final de prompts/BIT_04_backend.md

Objetivo: Corregir los últimos 3 detalles de texto en las entradas #9, #10 y #14.1 para dejar la bitácora 100% fiel a lo ejecutado.

Archivos generados: prompts/BIT_04_backend.md (modificado)

Observaciones: Se eliminaron por completo las menciones residuales a SQLAlchemy en #9 y #10, se ajustó la descripción de #14.1 y se integraron todos los prompts exactos del #8 al #16.2. Fase 04 cerrada.

Prompt Exacto:

Edita el archivo prompts/BIT_04_backend.md para corregir únicamente estos 3 detalles sin modificar el resto del archivo:
1. En el Prompt #9, cambia el Objetivo "Establecer la base de datos con SQLAlchemy para el backend." por "Establecer la conexión a MySQL usando mysql-connector-python para el backend."
2. En el Prompt #10, cambia las Observaciones para eliminar la palabra "SQLAlchemy" y dejar: "Se limpió el código eliminando dotenv y getattr, usando mysql.connector.connect(), os.getenv() para variables de entorno y get_db_connection()."
3. En el Prompt #14.1, cambia el Objetivo a "Sacar los códigos HTTP (400 y 500) fuera de jsonify()." y las Observaciones a "Se sacaron los códigos HTTP 400 y 500 que estaban mal colocados dentro de jsonify(...) y se corrigió conn.rollback()."
