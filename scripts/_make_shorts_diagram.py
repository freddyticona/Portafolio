import os
from PIL import Image, ImageDraw, ImageFont

ROOT = r"C:\Users\Asus\Downloads\portafolio cv studio"
OUT = os.path.join(ROOT, "public", "images", "blog", "2026-11", "youtube-shorts-vertical.jpg")
os.makedirs(os.path.dirname(OUT), exist_ok=True)

W, H = 1400, 1800
BG = (12, 10, 9)
FRAME = (28, 25, 23)
STROKE = (68, 64, 60)
GOLD = (212, 175, 55)
TEXT = (231, 229, 228)
MUTED = (168, 162, 158)

FONT_DIR = r"C:\Windows\Fonts"


def font(name, size):
    return ImageFont.truetype(os.path.join(FONT_DIR, name), size)


semi = lambda s: font("seguisb.ttf", s)
reg = lambda s: font("segoeui.ttf", s)
mono = lambda s: font("consola.ttf", s)

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)

for i in range(0, W, 40):
    d.line([(i, 0), (i, H)], fill=(16, 14, 12))

d.text((90, 80), "YOUTUBE SHORTS", font=semi(34), fill=GOLD)
d.text((90, 138), "1080 \u00d7 1920 px  \u00b7  9:16", font=reg(44), fill=TEXT)
d.text((90, 200), "Zona segura y m\u00e1rgenes de interfaz", font=reg(28), fill=MUTED)

pw, ph = 720, 1280
px, py = (W - pw) // 2, 290
d.rounded_rectangle([px, py, px + pw, py + ph], radius=48, fill=FRAME, outline=STROKE, width=4)

band = int(380 * pw / 1080)
d.rounded_rectangle([px + 4, py + 4, px + pw - 4, py + band], radius=44, fill=(35, 30, 26))
d.rounded_rectangle([px + 4, py + ph - band - 4, px + pw - 4, py + ph - 4], radius=44, fill=(35, 30, 26))
d.text((px + pw // 2, py + band // 2 - 8), "380 px", font=mono(30), fill=MUTED, anchor="mm")
d.text((px + pw // 2, py + ph - band // 2 - 8), "380 px", font=mono(30), fill=MUTED, anchor="mm")

sw = int(900 * pw / 1080)
sh = int(1160 * pw / 1080)
sx = px + (pw - sw) // 2
sy = py + band
d.rectangle([sx, sy, sx + sw, sy + sh], outline=GOLD, width=5)
t = 36
for (cx, cy, dx, dy) in [(sx, sy, 1, 1), (sx + sw, sy, -1, 1), (sx, sy + sh, 1, -1), (sx + sw, sy + sh, -1, -1)]:
    d.line([(cx, cy), (cx + dx * t, cy)], fill=GOLD, width=8)
    d.line([(cx, cy), (cx, cy + dy * t)], fill=GOLD, width=8)

d.text((sx + sw // 2, sy + sh // 2 - 62), "ZONA SEGURA", font=semi(42), fill=GOLD, anchor="mm")
d.text((sx + sw // 2, sy + sh // 2), "900 \u00d7 1160 px", font=mono(36), fill=TEXT, anchor="mm")
d.text((sx + sw // 2, sy + sh // 2 + 54), "texto, rostros y logos", font=reg(26), fill=MUTED, anchor="mm")

d.text((px - 40, py + band), "t\u00edtulo / canal", font=reg(24), fill=MUTED, anchor="rm")
d.text((px - 40, py + ph - band), "descripci\u00f3n / botones", font=reg(24), fill=MUTED, anchor="rm")

d.line([(90, 1690), (W - 90, 1690)], fill=(45, 40, 36), width=2)
d.text((90, 1712), "Referencia pr\u00e1ctica de encuadre para video vertical", font=reg(26), fill=MUTED)
d.text((W - 90, 1712), "archivo del autor", font=reg(26), fill=GOLD, anchor="ra")

img.save(OUT, "JPEG", quality=88, optimize=True)
print("written", OUT, img.size)
