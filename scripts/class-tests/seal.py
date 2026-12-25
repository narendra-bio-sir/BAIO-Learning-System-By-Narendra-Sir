#!/usr/bin/env python3
"""Seal revision-test documents so that only the teacher can open them before the release time.

Each test gets its own random 256-bit key K (kept in <private>/keys.json, never committed). The question paper, answer key
and solutions (HTML from session-test.js) are encrypted with AES-256-GCM under K into BAIO-Media/class-tests/<id>.json,
together with K wrapped (RSA-OAEP-SHA256) for the teacher's public key. The blueprint PDF is public.

Teacher: class-test.html unlocks the teacher's private key (stored in BAIO-Media/class-tests/teacher.json, encrypted with a
key derived from the teacher passcode by PBKDF2-SHA256) and opens every test at once. The passcode is not stored anywhere.
Students: at the release time K is published as BAIO-Media/class-tests/release/<id>.json (see `release`), and the page
opens the documents once the web server's clock has passed the release time.

  python3 scripts/class-tests/seal.py init <private-dir>            # once: new teacher key pair, prints the passcode
  python3 scripts/class-tests/seal.py seal <private-dir> <id> ...   # encrypt the documents of these tests
  python3 scripts/class-tests/seal.py release <private-dir> <id>    # write the release key file (at the release time)
  python3 scripts/class-tests/seal.py recover <id> ...               # teacher passcode -> restore tests/<id>.js

The test sources (scripts/class-tests/tests/<id>.js) hold the questions and answers in plain text, so they are kept out of
git (.gitignore). `seal` also stores each source, encrypted under the same key, in the sealed file ('src'); `recover` asks
for the teacher passcode and writes the sources back into scripts/class-tests/tests/.
"""
import base64, getpass, json, os, secrets, shutil, sys
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding, rsa
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

HERE = os.path.dirname(os.path.abspath(__file__))
MEDIA = os.path.normpath(os.path.join(HERE, '..', '..', '..', 'BAIO-Media', 'class-tests'))
DOCS = {'paper': 'question-paper', 'key': 'answer-key', 'sol': 'solutions'}
ITER = 600000
ALPHA = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
b64 = lambda b: base64.b64encode(b).decode()


def norm(code):
    return ''.join(c for c in code.upper() if c.isalnum())


def init(priv):
    code = ''.join(secrets.choice(ALPHA) for _ in range(8))
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    pkcs8 = key.private_bytes(serialization.Encoding.DER, serialization.PrivateFormat.PKCS8, serialization.NoEncryption())
    spki = key.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    salt, iv = os.urandom(16), os.urandom(12)
    ak = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITER).derive(norm(code).encode())
    os.makedirs(MEDIA, exist_ok=True)
    json.dump({'v': 1, 'spki': b64(spki), 'salt': b64(salt), 'iter': ITER, 'iv': b64(iv), 'ct': b64(AESGCM(ak).encrypt(iv, pkcs8, None))},
              open(os.path.join(MEDIA, 'teacher.json'), 'w'))
    print('teacher passcode:', code[:4] + '-' + code[4:])


def keys_of(priv):
    p = os.path.join(priv, 'keys.json')
    return p, (json.load(open(p)) if os.path.exists(p) else {})


def seal(priv, ids):
    t = json.load(open(os.path.join(MEDIA, 'teacher.json')))
    pub = serialization.load_der_public_key(base64.b64decode(t['spki']))
    kp, keys = keys_of(priv)
    for i in ids:
        if i not in keys:            # keep an existing key so a release already scheduled still opens a rebuilt test
            keys[i] = b64(os.urandom(32))
        k = base64.b64decode(keys[i])
        out = {'v': 1, 'id': i, 'docs': {}}
        for d, name in DOCS.items():
            iv = os.urandom(12)
            html = open(os.path.join(priv, f'{i}-{name}.html'), 'rb').read()
            out['docs'][d] = {'iv': b64(iv), 'ct': b64(AESGCM(k).encrypt(iv, html, None))}
        src = os.path.join(HERE, 'tests', i + '.js')
        if os.path.exists(src):
            iv = os.urandom(12)
            out['src'] = {'iv': b64(iv), 'ct': b64(AESGCM(k).encrypt(iv, open(src, 'rb').read(), None))}
        out['wrap'] = b64(pub.encrypt(k, padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None)))
        json.dump(out, open(os.path.join(MEDIA, f'{i}.json'), 'w'))
        shutil.copy(os.path.join(priv, f'{i}-blueprint.pdf'), os.path.join(MEDIA, f'{i}-blueprint.pdf'))
        print('sealed', i)
    json.dump(keys, open(kp, 'w'), indent=1)


def release(priv, i):
    _, keys = keys_of(priv)
    os.makedirs(os.path.join(MEDIA, 'release'), exist_ok=True)
    json.dump({'id': i, 'k': keys[i]}, open(os.path.join(MEDIA, 'release', f'{i}.json'), 'w'))
    print('released', i)


def recover(ids):
    t = json.load(open(os.path.join(MEDIA, 'teacher.json')))
    code = os.environ.get('BAIO_CT_PASSCODE') or getpass.getpass('teacher passcode: ')
    ak = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=base64.b64decode(t['salt']), iterations=t['iter']).derive(norm(code).encode())
    pk = serialization.load_der_private_key(AESGCM(ak).decrypt(base64.b64decode(t['iv']), base64.b64decode(t['ct']), None), None)
    os.makedirs(os.path.join(HERE, 'tests'), exist_ok=True)
    for i in ids:
        j = json.load(open(os.path.join(MEDIA, i + '.json')))
        k = pk.decrypt(base64.b64decode(j['wrap']), padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None))
        open(os.path.join(HERE, 'tests', i + '.js'), 'wb').write(AESGCM(k).decrypt(base64.b64decode(j['src']['iv']), base64.b64decode(j['src']['ct']), None))
        print('recovered', i)


if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'recover':
        recover(sys.argv[2:])
    else:
        priv = sys.argv[2]
        {'init': lambda: init(priv), 'seal': lambda: seal(priv, sys.argv[3:]), 'release': lambda: release(priv, sys.argv[3])}[cmd]()
