# -*- coding: utf-8 -*-
"""Descarga thumbnail de la huelga de hambre (Red Uno)."""
import io
import re
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
import requests
from PIL import Image

H = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
}
OUT = r"C:\Users\Asus\Downloads\portafolio cv studio\public\images\news\2026-11-13\huelga-hambre-maestros-12-dias-la-paz.jpg"
url = "https://www.reduno.com.bo/noticias/maestros-de-la-paz-cumplen-12-dias-de-huelga-de-hambre-en-tres-piquetes-20261114143537"

r = requests.get(url, headers=H, timeout=25)
r.raise_for_status()
m = re.search(r'<meta[^>]+(?:property|name)=["\']og:image(?::secure_url)?["\'][^>]+content=["\']([^"\']+)["\']', r.text, re.I)
img_url = m.group(1)
print("og:image:", img_url)
r2 = requests.get(img_url, headers=H, timeout=30)
r2.raise_for_status()
img = Image.open(io.BytesIO(r2.content)).convert("RGB")
w, h = img.size
if w > 1800:
    img = img.resize((1800, int(h * 1800 / w)), Image.LANCZOS)
img.save(OUT, "JPEG", quality=84, optimize=True)
print("OK", img.size)
