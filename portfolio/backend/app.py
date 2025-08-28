
from flask import Flask
from flask_cors import CORS
from flask_talisman import Talisman
from dotenv import load_dotenv
import os

from src.api import api_bp

load_dotenv()

def create_app():
    app = Flask(__name__)
    app.config['MAX_CONTENT_LENGTH'] = 1 * 1024 * 1024  # 1MB
    app.config['JSON_SORT_KEYS'] = False

    # Security headers (CSP)
    csp = {
        'default-src': ["'self'"],
        'script-src': ["'self'"],
        'style-src': ["'self'", "'unsafe-inline'"],
        'img-src': ["'self'", "data:"],
        'connect-src': ["'self'", os.getenv('ALLOWED_ORIGIN', 'http://localhost:5173')],
    }
    Talisman(app, content_security_policy=csp)

    # CORS
    CORS(app, resources={r"/api/*": {"origins": os.getenv('ALLOWED_ORIGIN', 'http://localhost:5173')}})

    # Blueprints
    app.register_blueprint(api_bp, url_prefix='/api')

    @app.get('/')
    def root():
        return {'status': 'ok'}

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5000, debug=os.getenv('FLASK_ENV')=='development')
