"""Saca las lecciones en PDF (A4) a la carpeta pdf/.  Uso: python herramientas/pdf.py [pociones-1 …]
Hay que repetirlo cuando cambie el contenido de una lección. Necesita: pip install playwright pillow, y Google Chrome."""
import functools, http.server, io, sys, threading
from pathlib import Path
from urllib.parse import urlparse
from PIL import Image
from playwright.sync_api import sync_playwright
RAIZ = Path(__file__).resolve().parent.parent; SAL = RAIZ / 'pdf'; SAL.mkdir(exist_ok=True)
CON_FONDO = {'tierra', 'luna-llena'}          # se dibujan encima de líneas: conservan la transparencia

class Calla(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def plano(f):
    """El dibujo sobre blanco y en JPEG: en un PDF pesa diez veces menos que con transparencia."""
    im = Image.open(f).convert('RGBA'); b = Image.new('RGB', im.size, 'white'); b.paste(im, mask=im.getchannel('A')); s = io.BytesIO(); b.save(s, 'JPEG', quality=84, optimize=True); return s.getvalue()

def ruta(r):
    f = RAIZ / urlparse(r.request.url).path.lstrip('/')
    if f.parent.name == 'dib' and f.exists() and f.stem not in CON_FONDO: r.fulfill(body=plano(f), content_type='image/jpeg')
    else: r.continue_()

def main():
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Calla, directory=str(RAIZ))); threading.Thread(target=s.serve_forever, daemon=True).start(); url = f'http://127.0.0.1:{s.server_port}/herramientas/imprimir.html'
    with sync_playwright() as p:
        nav = p.chromium.launch(channel='chrome'); g = nav.new_page(); g.route('**/img/dib/*', ruta); g.goto(url)
        for i in sys.argv[1:] or g.evaluate('LECCIONES'):          # de una en una: con dos pestañas a la vez alguna sale en blanco
            g.goto(f'{url}?l={i}', wait_until='networkidle'); g.evaluate("Promise.all([document.fonts.ready,...[...document.images].map(i=>i.decode().catch(()=>{}))])")
            x = g.pdf(prefer_css_page_size=True, print_background=True, tagged=True)
            if len(x) < 100_000: raise SystemExit(f'{i} ha salido vacía')
            (SAL / f'{i}.pdf').write_bytes(x); print(i, round(len(x) / 1024), 'KB', flush=True)
        nav.close()

if __name__ == '__main__': main()
