
from app import create_app

def test_contact_validation():
    app = create_app()
    client = app.test_client()
    r = client.post('/api/contact', json={'name':'a','email':'x','message':'short'})
    assert r.status_code == 400
    assert 'errors' in r.get_json()

def test_contact_ok():
    app = create_app()
    client = app.test_client()
    r = client.post('/api/contact', json={'name':'John Doe','email':'john@example.com','message':'Hello, this is a valid message.'})
    assert r.status_code == 200
    assert r.get_json()['queued'] is True
