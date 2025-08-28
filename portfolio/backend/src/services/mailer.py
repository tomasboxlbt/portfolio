
import os
from flask_mail import Mail, Message

_mail = None

def _get_mail(app):
    global _mail
    if _mail: return _mail
    mail = Mail(app)
    return mail

def send_mail(subject: str, body: str, to: str) -> bool:
    from flask import current_app as app
    send_email = os.getenv('SEND_EMAIL', 'False').lower() == 'true'
    if not send_email:
        app.logger.info('[mailer] SEND_EMAIL=False -> mock OK')
        return True

    mail = _get_mail(app)
    msg = Message(subject=subject, body=body, recipients=[to])
    mail.send(msg)
    return True
