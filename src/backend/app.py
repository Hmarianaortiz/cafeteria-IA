from flask import Flask, jsonify
from flask_cors import CORS

from routes_auth import auth_bp
from routes_productos import productos_bp
from routes_ordenes import ordenes_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(auth_bp)
app.register_blueprint(productos_bp)
app.register_blueprint(ordenes_bp)


@app.route('/api/health', methods=['GET'])
def health():
    return jsonify({"status": "ok"}), 200


if __name__ == "__main__":
    app.run(debug=True, port=5000)
