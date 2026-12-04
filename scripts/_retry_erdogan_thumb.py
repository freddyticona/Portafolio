# -*- coding: utf-8 -*-
"""Reintenta thumbnail de Paz-Erdogan desde El Deber."""
import io
import os
import re
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import requests
from PIL import Image

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
}
OUT = r"C:\Users\Asus\Downloads\portafolio cv studio\public\images\news\2026-11-13\rodrigo-paz-erdogan-estambul-reformas-inversion.jpg"

OG_RE = re.compile(
    r'<meta[^>]+(?:property|name)=["\']og:image(?::secure_url)?["\'][^>]+content=["\']([^"\']+)["\']', re.I)
OG_RE2 = re.compile(
    r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+(?:property|name)=["\']og:image(?::secure_url)?["\']', re.I)

url = "https://eldeber.com.bo/pais/rodrigo-paz-reune-erdogan-turquia-busca-fortalecer-vinculos-economicos-comerciales-bolivia_1794666336"
try:
    r = requests.get(url, headers=HEADERS, timeout=25)
    r.raise_for_status()
    img_url = None
    for rex in (OG_RE, OG_RE2):
        m = rex.search(r.text)
        if m:
            img_url = m.group(1)
            break
    print("og:image:", img_url)
    if img_url:
        if img_url.startswith("//"):
            img_url = "https:" + img_url
        r2 = requests.get(img_url, headers=HEADERS, timeout=30)
        r2.raise_for_status()
        img = Image.open(io.BytesIO(r2.content)).convert("RGB")
        w, h = img.size
        if w > 1800:
            img = img.resize((1800, int(h * 1800 / w)), Image.LANCZOS)
        img.save(OUT, "JPEG", quality=84, optimize=True)
        print("OK", img.size)
except Exception as e:
    print("FALLO:", type(e).__name__, str(e)[:200])
