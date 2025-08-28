
from flask import request, jsonify
import re, time
from . import api_bp
from ..services.mailer import send_mail

RATE_LIMIT = {}  # ip -> [timestamps]
WINDOW = 60  # seconds
MAX_REQ = 5  # per window

def prune(ip):
    t = time.time()
    RATE_LIMIT[ip] = [x for x in RATE_LIMIT.get(ip, []) if t - x < WINDOW]

def allowed(ip):
    prune(ip)
    if len(RATE_LIMIT.get(ip, [])) >= MAX_REQ:
        return False
    RATE_LIMIT[ip].append(time.time())
    return True

@api_bp.get('/health')
def health():
    return {'status':'ok'}

@api_bp.post('/contact')
def contact():
    ip = request.headers.get('X-Forwarded-For', request.remote_addr)
    if not allowed(ip):
        return jsonify({'error':'rate_limit'}), 429

    data = request.get_json(force=True, silent=True) or {}
    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip().lower()
    message = (data.get('message') or '').strip()

    errors = {}
    if len(name) < 2: errors['name'] = 'too_short'
    if not re.match(r'.+@.+\..+', email): errors['email'] = 'invalid'
    if len(message) < 10: errors['message'] = 'too_short'
    if errors: return jsonify({'errors': errors}), 400

    ok = send_mail(subject='Nuevo contacto', body=f'Nombre: {name}\nEmail: {email}\nMensaje: {message}', to=email)
    return jsonify({'queued': ok})
