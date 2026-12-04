# -*- coding: utf-8 -*-
"""Descarga thumbnails og:image de las fuentes para el lote de noticias 13-14 nov 2026.
Procesa a RGB, max 1800px de ancho, JPEG q84. Fallback: genera imagen tipografica."""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

import requests
from PIL import Image, ImageDraw, ImageFont

ROOT = r"C:\Users\Asus\Downloads\portafolio cv studio"
OUT_DIR = os.path.join(ROOT, "public", "images", "news", "2026-11-13")
os.makedirs(OUT_DIR, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
    "Accept": "text/html,image/*,*/*",
}

# (slug, [urls de articulo / imagen candidatas])
ITEMS = [
    ("bcb-levanta-restricciones-dolares-transferencias-exterior",
     ["https://www.noticiasfides.com/economia/el-banco-central-levanta-restricciones-a-las-operaciones-entre-bancos-y-transferencias-al-exterior-en-dolares"]),
    ("certificacion-reservas-gas-23-tcf",
     ["https://eju.tv/2026/11/agenda-informativa-el-magisterio-define-nuevas-medidas-y-el-gobierno-presenta-las-reservas-de-gas-este-viernes/"]),
    ("magisterio-urbano-rompe-mesa-dialogo-descentralizacion",
     ["https://www.reduno.com.bo/noticias/tras-fracasar-dialogo-con-maestros-urbanos-gobierno-insiste-en-el-dialogo-20261113193721",
      "https://larazon.bo/nacional/2026/11/14/ministro-de-educacion-descarta-renunciar-y-mantiene-propuesta-de-descentralizacion/"]),
    ("detienen-exjuez-aldo-quezada-narcotrafico-caso-maletas",
     ["https://www.france24.com/es/minuto-a-minuto/20261114-detienen-por-narcotr%C3%A1fico-a-un-exjuez-en-bolivia-luego-de-que-eeuu-cancelara-su-visa"]),
    ("rodrigo-paz-erdogan-estambul-reformas-inversion",
     ["https://www.infobae.com/america/america-latina/2026/11/14/rodrigo-paz-se-reunio-en-turquia-con-recep-tayyip-erdogan-y-anuncio-reformas-legislativas-para-atraer-a-inversiones-a-bolivia/"]),
    ("cop31-rodrigo-paz-fondos-verdes-tfff",
     ["https://larazon.bo/energias-negocios/2026/11/14/cop31-el-presidente-rodrigo-paz-pide-fondos-verdes-y-tecnologia/"]),
    ("sismo-magnitud-50-tarija-aniceto-arce",
     ["https://www.reduno.com.bo/noticias/sismo-de-magnitud-5-0-sacude-la-provincia-aniceto-arce-de-tarija-20261114155241"]),
    ("incendios-chiquitania-549-focos-calor-taperas",
     ["https://www.reduno.com.bo/noticias/santa-cruz-registra-549-focos-de-calor-este-14-de-noviembre-20261114164649"]),
    ("gemini-4-hydrogen-google-search-gratis",
     ["https://casosdeusoia.ai/noticias/2026-11-13"]),
    ("openai-chatgpt-wallet-agentes-compras",
     ["https://iaparahoy.com/hoy/2026-11-14"]),
]

OG_RE = re.compile(
    r'<meta[^>]+(?:property|name)=["\']og:image(?::secure_url)?["\'][^>]+content=["\']([^"\']+)["\']',
    re.I,
)
OG_RE2 = re.compile(
    r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']og:image(?::secure_url)?["\']',
    re.I,
)


def find_og_image(url):
    r = requests.get(url, headers=HEADERS, timeout=25)
    r.raise_for_status()
    for rex in (OG_RE, OG_RE2):
        m = rex.search(r.text)
        if m:
            return m.group(1)
    return None


def fetch_image(url):
    r = requests.get(url, headers=HEADERS, timeout=30)
    r.raise_for_status()
    img = Image.open(io.BytesIO(r.content))
    return img.convert("RGB")


def process(img, path):
    w, h = img.size
    if w > 1800:
        img = img.resize((1800, int(h * 1800 / w)), Image.LANCZOS)
    img.save(path, "JPEG", quality=84, optimize=True)
    print("OK ", os.path.basename(path), img.size)


def fallback(path, label):
    """Imagen tipografica de respaldo, estilo editorial oscuro."""
    W, H = 1200, 675
    img = Image.new("RGB", (W, H), (10, 10, 10))
    d = ImageDraw.Draw(img)
    d.rectangle([0, H - 90, W, H], fill=(20, 20, 20))
    d.rectangle([60, 60, 120, H - 120], outline=(201, 162, 39), width=4)
    try:
        f_big = ImageFont.truetype("georgia.ttf", 56)
        f_small = ImageFont.truetype("georgiab.ttf", 30)
    except OSError:
        f_big = f_small = ImageFont.load_default()
    d.text((160, H // 2 - 60), "FREDDYDEV", font=f_big, fill=(201, 162, 39))
    d.text((160, H // 2 + 20), label[:48], font=f_small, fill=(200, 200, 200))
    d.text((160, H - 70), "Noticias FreddyDev - 13/14 de noviembre de 2026", font=f_small, fill=(150, 150, 150))
    img.save(path, "JPEG", quality=84, optimize=True)
    print("FALLBACK ", os.path.basename(path))


for slug, urls in ITEMS:
    out = os.path.join(OUT_DIR, slug + ".jpg")
    if os.path.exists(out):
        print("SKIP", slug)
        continue
    done = False
    for u in urls:
        try:
            img_url = u if u.lower().endswith((".jpg", ".jpeg", ".png", ".webp")) else find_og_image(u)
            if not img_url:
                continue
            if img_url.startswith("//"):
                img_url = "https:" + img_url
            process(fetch_image(img_url), out)
            done = True
            break
        except Exception as e:
            print("  fallo", slug, type(e).__name__, str(e)[:100])
    if not done:
        fallback(out, slug)
