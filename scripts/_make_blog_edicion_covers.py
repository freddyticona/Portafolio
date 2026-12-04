# -*- coding: utf-8 -*-
"""Genera las 10 portadas de los articulos de blog sobre tecnicas de edicion de video.
Estilo editorial oscuro consistente con el sitio (negro + dorado), esquematicos PIL."""
import os
import sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
from PIL import Image, ImageDraw, ImageFont

ROOT = r"C:\Users\Asus\Downloads\portafolio cv studio"
OUT_DIR = os.path.join(ROOT, "public", "images", "blog", "2026-11", "edicion")
os.makedirs(OUT_DIR, exist_ok=True)
FONT_DIR = r"C:\Windows\Fonts"

BG = (12, 10, 9)
CARD = (28, 25, 23)
CARD2 = (20, 18, 16)
STROKE = (68, 64, 60)
GOLD = (212, 175, 55)
TEXT = (231, 229, 228)
MUTED = (168, 162, 158)
BLUE = (96, 165, 250)
RED = (248, 113, 113)
GREEN = (52, 211, 153)

W, H = 1600, 900


def font(name, size):
    return ImageFont.truetype(os.path.join(FONT_DIR, name), size)


semi = lambda s: font("seguisb.ttf", s)
reg = lambda s: font("segoeui.ttf", s)
mono = lambda s: font("consola.ttf", s)
bold = lambda s: font("segoeuib.ttf", s)


def base(kicker, title):
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    # marca lateral
    d.rectangle([56, 72, 62, H - 250], fill=GOLD)
    d.text((92, 78), "FREDDYDEV", font=mono(26), fill=MUTED)
    d.text((92, 118), kicker, font=semi(30), fill=GOLD)
    d.text((92, 172), title, font=bold(58), fill=TEXT)
    # pie
    d.line([(92, H - 130), (W - 92, H - 130)], fill=STROKE, width=2)
    d.text((92, H - 104), "Tecnicas de edicion de video - serie 2026", font=reg(26), fill=MUTED)
    return img, d


def panel(d, x, y, w, h, outline=GOLD, fill=CARD, r=18, width=4):
    d.rounded_rectangle([x, y, x + w, y + h], radius=r, fill=fill, outline=outline, width=width)


def timeline_block(d, x, y, w, h, color=GOLD, label=None):
    d.rounded_rectangle([x, y, x + w, y + h], radius=10, fill=color)
    if label:
        d.text((x + w // 2, y + h // 2), label, font=mono(20), fill=BG, anchor="mm")


def save(img, name):
    p = os.path.join(OUT_DIR, name)
    img.save(p, "JPEG", quality=84, optimize=True)
    print("OK", name, img.size)


def cover_corte_ritmo():
    img, d = base("EDICION / RITMO", "El corte como decision narrativa")
    # timeline superior con cortes
    ty = 320
    d.text((92, ty - 36), "TIMELINE  00:00:14:06", font=mono(24), fill=BLUE)
    panel(d, 92, ty, W - 184, 130, outline=STROKE, fill=CARD2)
    xs = [92, 470, 640, 1010, 1220, 1440]
    colors = [GOLD, MUTED, GOLD, MUTED, GOLD]
    for i in range(5):
        timeline_block(d, xs[i] + 6, ty + 14, xs[i + 1] - xs[i] - 12, 50, colors[i])
    # marcas de corte
    for x in xs[1:5]:
        d.line([(x, ty - 16), (x, ty + 130 + 16)], fill=RED, width=4)
        d.text((x + 8, ty + 150), "corte", font=mono(20), fill=RED)
    # dos planos comparados
    py = 540
    for i, (label, dur) in enumerate([("plano A  4.2 s", 420), ("plano B  1.1 s", 210)]):
        x = 92 + i * 700
        panel(d, x, py, 520, 200, outline=STROKE)
        d.text((x + 30, py + 26), label, font=mono(26), fill=GOLD if i else MUTED)
        timeline_block(d, x + 30, py + 90, dur, 46, GOLD if i else MUTED)
        d.text((x + 30, py + 160), "mas largo = calma   ·   mas corto = tension", font=reg(22), fill=MUTED)
    save(img, "tecnicas-corte-ritmo.jpg")


def cover_eje_180():
    img, d = base("EDICION / CONTINUIDAD", "El eje de accion y los 180 grados")
    cx, cy = W // 2, 520
    # arco 180
    d.arc([cx - 420, cy - 420, cx + 420, cy + 420], start=180, end=360, fill=GOLD, width=6)
    # linea de accion
    d.line([(cx - 440, cy), (cx + 440, cy)], fill=TEXT, width=4)
    d.text((cx + 452, cy - 34), "linea de accion", font=reg(24), fill=MUTED)
    # personajes
    for dx in (-200, 200):
        panel(d, cx + dx - 55, cy - 55, 110, 110, outline=STROKE, fill=CARD, width=3)
        d.text((cx + dx, cy), "A" if dx < 0 else "B", font=bold(46), fill=TEXT, anchor="mm")
    # camaras correctas
    for ang, ok in ((210, True), (330, True), (0, False)):
        import math
        rx, ry = cx + 460 * math.cos(math.radians(ang)), cy + 460 * math.sin(math.radians(ang))
        color = GREEN if ok else RED
        d.ellipse([rx - 30, ry - 30, rx + 30, ry + 30], fill=color)
        d.text((rx, ry - 46), "OK" if ok else "salto de eje", font=semi(22), fill=color, anchor="mm")
    d.text((cx, 300), "todas las camaras de un lado del eje = continuidad espacial", font=reg(28), fill=MUTED, anchor="mm")
    save(img, "montaje-continuo-eje-accion-180.jpg")


def cover_color():
    img, d = base("EDICION / COLOR", "Del balance de blancos al look final")
    # scopes: waveform
    px, py, pw, ph = 92, 300, 680, 300
    panel(d, px, py, pw, ph, outline=STROKE, fill=CARD2)
    d.text((px + 24, py + 18), "WAVEFORM", font=mono(24), fill=BLUE)
    import math
    pts = []
    for i in range(60):
        x = px + 30 + i * (pw - 60) / 59
        y = py + 150 + 80 * math.sin(i * 0.6) * (0.5 + 0.5 * math.sin(i * 0.17))
        pts.append((x, y))
    d.line(pts, fill=GOLD, width=4)
    d.line([(px + 20, py + ph - 60), (px + pw - 20, py + ph - 60)], fill=STROKE, width=2)
    d.text((px + pw - 150, py + ph - 90), "100 IRE", font=mono(20), fill=MUTED)
    d.text((px + pw - 150, py + ph - 30), "0 IRE", font=mono(20), fill=MUTED)
    # LUT stack
    lx = 860
    d.text((lx, py), "CADENA DE COLOR", font=semi(26), fill=GOLD)
    steps = [("1. Balance de blancos", MUTED), ("2. Exposicion / contraste", MUTED), ("3. LUT tecnico", BLUE), ("4. Look creativo", GOLD)]
    for i, (txt, c) in enumerate(steps):
        panel(d, lx, py + 60 + i * 64, 620, 52, outline=STROKE, fill=CARD, width=3)
        d.text((lx + 24, py + 60 + i * 64 + 26), txt, font=reg(26), fill=c, anchor="lm")
    d.text((92, 700), "primero se corrige, despues se estiliza: scopes antes que ojos", font=reg(28), fill=MUTED)
    save(img, "color-gradacion-scopes-luts.jpg")


def cover_audio():
    img, d = base("EDICION / AUDIO", "La mitad invisible del montaje")
    # EQ curve
    px, py, pw, ph = 92, 300, 680, 280
    panel(d, px, py, pw, ph, outline=STROKE, fill=CARD2)
    d.text((px + 24, py + 16), "EQ", font=mono(24), fill=BLUE)
    import math
    pts = []
    for i in range(60):
        f = i / 59
        y = py + 200 - 60 * math.exp(-((f - 0.25) ** 2) * 40) - 40 * math.exp(-((f - 0.85) ** 2) * 60)
        pts.append((px + 30 + i * (pw - 60) / 59, y))
    d.line(pts, fill=GOLD, width=4)
    for i, lbl in enumerate(["100", "1k", "10k"]):
        d.text((px + 30 + i * (pw - 90) / 2, py + ph - 34), lbl, font=mono(20), fill=MUTED)
    # faders
    fx = 860
    d.text((fx, py), "MEZCLA", font=semi(26), fill=GOLD)
    for i, (lbl, lvl, c) in enumerate([("dialogo", 0.72, GOLD), ("musica", 0.38, BLUE), ("amb", 0.30, MUTED), ("fx", 0.45, MUTED)]):
        y = py + 66 + i * 60
        panel(d, fx, y, 620, 44, outline=STROKE, fill=CARD, width=2)
        d.text((fx + 20, y + 22), lbl, font=mono(24), fill=c, anchor="lm")
        d.rectangle([fx + 170, y + 18, fx + 170 + 430 * lvl, y + 26], fill=c)
    d.text((92, 680), "regla de oro: si el dialogo no se entiende, nada del resto importa", font=reg(28), fill=MUTED)
    d.text((92, 720), "objetivo de entrega streaming: -23 LUFS (broadcast) / -14 LUFS (web)", font=mono(24), fill=BLUE)
    save(img, "audio-mezcla-eq-compresion-loudness.jpg")


def cover_jcut_lcut():
    img, d = base("EDICION / SONIDO", "J-cut y L-cut: el audio que cruza el corte")
    ty = 330
    d.text((92, ty - 40), "J-CUT  -  el audio entra antes que la imagen", font=semi(28), fill=GOLD)
    panel(d, 92, ty, W - 184, 110, outline=STROKE, fill=CARD2)
    d.text((116, ty + 16), "V", font=mono(26), fill=BLUE)
    timeline_block(d, 560, ty + 14, 600, 36, MUTED)
    d.text((116, ty + 62), "A", font=mono(26), fill=BLUE)
    timeline_block(d, 440, ty + 58, 720, 36, GOLD)
    d.line([(560, ty - 14), (560, ty + 110 + 14)], fill=RED, width=4)
    d.text((568, ty - 18), "corte de video", font=mono(20), fill=RED)
    ty2 = 560
    d.text((92, ty2 - 40), "L-CUT  -  el audio sigue despues del corte", font=semi(28), fill=GOLD)
    panel(d, 92, ty2, W - 184, 110, outline=STROKE, fill=CARD2)
    d.text((116, ty2 + 16), "V", font=mono(26), fill=BLUE)
    timeline_block(d, 440, ty2 + 14, 340, 36, MUTED)
    timeline_block(d, 780, ty2 + 14, 420, 36, MUTED)
    d.text((116, ty2 + 62), "A", font=mono(26), fill=BLUE)
    timeline_block(d, 440, ty2 + 58, 720, 36, GOLD)
    d.line([(780, ty2 - 14), (780, ty2 + 110 + 14)], fill=RED, width=4)
    d.text((92, 730), "el corte fluye cuando la pista de audio no corta con la imagen", font=reg(28), fill=MUTED)
    save(img, "j-cut-l-cut-sonido-cruza-corte.jpg")


def cover_keyframes():
    img, d = base("EDICION / ANIMACION", "Keyframes y easing: movimiento con intencion")
    px, py, pw, ph = 92, 300, 900, 400
    panel(d, px, py, pw, ph, outline=STROKE, fill=CARD2)
    d.text((px + 24, py + 18), "GRAPH EDITOR", font=mono(24), fill=BLUE)
    # grid
    for i in range(1, 5):
        d.line([(px + 40, py + i * 70), (px + pw - 40, py + i * 70)], fill=(40, 37, 34), width=2)
    # bezier ease curve
    import math
    x0, y0, x1, y1 = px + 70, py + ph - 70, px + pw - 70, py + 70
    pts = []
    for i in range(61):
        t = i / 60
        # ease-in-out cubic
        e = 4 * t * t * t if t < 0.5 else 1 - pow(-2 * t + 2, 3) / 2
        pts.append((x0 + (x1 - x0) * t, y0 + (y1 - y0) * e))
    d.line(pts, fill=GOLD, width=5)
    for p in (x0, x1):
        d.ellipse([p - 11, (y0 if p == x0 else y1) - 11, p + 11, (y0 if p == x0 else y1) + 11], fill=BLUE)
    d.text((x0, y0 + 34), "kf inicio", font=mono(22), fill=BLUE, anchor="mm")
    d.text((x1, y1 - 34), "kf fin", font=mono(22), fill=BLUE, anchor="mm")
    # comparison
    cx = 1060
    d.text((cx, py), "linear", font=semi(24), fill=RED)
    timeline_block(d, cx, py + 40, 440, 26, RED)
    d.text((cx, py + 100), "ease in-out", font=semi(24), fill=GREEN)
    timeline_block(d, cx, py + 140, 440, 26, GREEN)
    d.text((cx, py + 210), "el easing evita el movimiento\nrobotico: suave al entrar,\nsuave al salir", font=reg(26), fill=MUTED)
    d.text((92, 760), "cada propiedad con su curva: posicion, escala, opacidad", font=reg(28), fill=MUTED)
    save(img, "keyframes-easing-animacion-curvas.jpg")


def cover_speed_ramp():
    img, d = base("EDICION / VELOCIDAD", "Speed ramping y camara lenta")
    ty = 320
    panel(d, 92, ty, W - 184, 120, outline=STROKE, fill=CARD2)
    d.text((116, ty - 36), "clip 0.25x - 1.00x - 4.00x", font=mono(24), fill=BLUE)
    timeline_block(d, 116, ty + 20, 300, 44, BLUE)
    timeline_block(d, 416, ty + 20, 420, 44, GOLD)
    timeline_block(d, 836, ty + 20, 300, 44, RED)
    for i, lbl in enumerate(["0.25x", "1.00x", "4.00x"]):
        d.text((116 + 8 + i * 420, ty + 72), lbl, font=mono(22), fill=TEXT)
    # speed graph
    gx, gy, gw, gh = 92, 530, 900, 240
    panel(d, gx, gy, gw, gh, outline=STROKE, fill=CARD2)
    d.text((gx + 24, gy + 14), "SPEED GRAPH", font=mono(22), fill=BLUE)
    pts = []
    for i in range(61):
        t = i / 60
        v = 0.25 if t < 0.3 else (4.0 if t > 0.7 else 0.25 + (t - 0.3) / 0.4 * 3.75)
        pts.append((gx + 40 + t * (gw - 80), gy + gh - 40 - (v - 0.25) / 3.75 * (gh - 90)))
    d.line(pts, fill=GOLD, width=5)
    # frame interpolation note
    ix = 1060
    d.text((ix, gy), "INTERPOLACION", font=semi(24), fill=GOLD)
    for i, txt in enumerate(["optical flow", "frame blending", "nearest (sin motion blur)"]):
        panel(d, ix, gy + 50 + i * 60, 440, 46, outline=STROKE, fill=CARD, width=2)
        d.text((ix + 20, gy + 50 + i * 60 + 23), txt, font=mono(22), fill=MUTED if i else GOLD, anchor="lm")
    d.text((92, 800), "el ramp vende emocion: acelera la accion, frena el golpe", font=reg(28), fill=MUTED)
    save(img, "speed-ramping-slow-motion-interpolacion.jpg")


def cover_organizacion():
    img, d = base("EDICION / FLUJO DE TRABAJO", "Organiza el proyecto antes de cortar")
    # folder tree
    tx, ty = 92, 300
    items = [
        ("01_metraje/", GOLD), ("  A_cam/  B_cam/  dron/", MUTED),
        ("02_audio/", GOLD), ("03_proyecto/", GOLD), ("04_proxies/", BLUE),
        ("05_exports/", GOLD), ("06_assets/", MUTED), ("_plantillas/  _docs/", MUTED),
    ]
    for i, (txt, c) in enumerate(items):
        d.text((tx, ty + i * 52), txt, font=mono(30), fill=c)
    # proxies panel
    px = 900
    panel(d, px, ty, 600, 420, outline=GOLD, fill=CARD)
    d.text((px + 30, ty + 26), "PROXIES", font=semi(28), fill=GOLD)
    rows = [("4K 10-bit 200 Mb/s", "original", MUTED), ("960x540 ProRes Proxy", "edicion", GOLD), ("todo listo antes de cortar", "", BLUE)]
    for i, (a, b, c) in enumerate(rows):
        d.text((px + 30, ty + 90 + i * 56), a, font=mono(26), fill=c)
        if b:
            d.text((px + 30 + 440, ty + 90 + i * 56), b, font=reg(24), fill=MUTED)
    d.text((px + 30, ty + 280), "regla 3-2-1:", font=semi(26), fill=TEXT)
    d.text((px + 30, ty + 322), "3 copias · 2 medios distintos", font=reg(26), fill=MUTED)
    d.text((px + 30, ty + 360), "1 copia fuera del estudio", font=reg(26), fill=MUTED)
    d.text((92, 760), "un proyecto ordenado se entrega rapido; uno desordenado, nunca", font=reg(28), fill=MUTED)
    save(img, "organizacion-proyecto-proxies-backup-321.jpg")


def cover_titulos():
    img, d = base("EDICION / TITULOS", "Tipografia en movimiento")
    # safe frame
    px, py, pw, ph = 92, 300, 880, 380
    panel(d, px, py, pw, ph, outline=STROKE, fill=CARD2, r=8)
    d.rectangle([px + 44, py + 44, px + pw - 44, py + ph - 44], outline=BLUE, width=2)
    d.text((px + 60, py + 56), "title safe", font=mono(20), fill=BLUE)
    d.text((px + pw // 2, py + 150), "LOREM IPSUM", font=bold(64), fill=TEXT, anchor="mm")
    d.text((px + pw // 2, py + 220), "subtitulo descriptivo del sujeto", font=reg(30), fill=MUTED, anchor="mm")
    d.text((px + pw // 2, py + 290), "LA PAZ - BOLIVIA", font=mono(24), fill=GOLD, anchor="mm")
    # rules
    rx = 1040
    rules = [
        ("max 2 familias tipograficas", GOLD),
        ("min 4 s en pantalla el titulo", BLUE),
        ("entrada: 12-20 frames con easing", MUTED),
        ("contraste: sombra o barra si el fondo es claro", MUTED),
    ]
    for i, (txt, c) in enumerate(rules):
        panel(d, rx, py + i * 96, 470, 76, outline=STROKE, fill=CARD, width=2)
        d.text((rx + 22, py + i * 96 + 38), txt, font=reg(24), fill=c, anchor="lm")
    d.text((92, 740), "el titulo informa, no decora: entra, se lee y sale", font=reg(28), fill=MUTED)
    save(img, "titulos-motion-graphics-tipografia-pantalla.jpg")


def cover_export():
    img, d = base("EDICION / ENTREGA", "Exportar bien: codecs, bitrate y plataformas")
    # bitrate bars
    px, py = 92, 300
    d.text((px, py - 40), "BITRATE VIDEO (1080p30, H.264)", font=semi(26), fill=GOLD)
    rows = [("YouTube 1080p", "12 Mb/s", 0.55), ("Instagram feed", "8 Mb/s", 0.38), ("Web general", "6 Mb/s", 0.30), ("Master local", "50-100 Mb/s", 0.92)]
    for i, (lbl, val, w) in enumerate(rows):
        y = py + i * 86
        panel(d, px, y, 700, 64, outline=STROKE, fill=CARD, width=2)
        d.text((px + 20, y + 32), lbl, font=reg(26), fill=TEXT, anchor="lm")
        d.rectangle([px + 320, y + 24, px + 320 + 340 * w, y + 40], fill=GOLD)
        d.text((px + 680 - 20, y + 32), val, font=mono(24), fill=MUTED, anchor="rm")
    # recipe panel
    qx = 900
    panel(d, qx, py - 40, 610, 460, outline=GOLD, fill=CARD)
    d.text((qx + 30, py - 10), "RECETA WEB ESTANDAR", font=semi(26), fill=GOLD)
    recipe = ["H.264 (x264) / H.265 si hay soporte", "CBR o VBR 2 pasadas", "audio AAC 320 kb/s, -14 LUFS", "resolucion nativa del proyecto", "keyframes cada 2 s", "sin reescalar: exporta 1:1"]
    for i, txt in enumerate(recipe):
        d.text((qx + 30, py + 56 + i * 62), "· " + txt, font=reg(26), fill=TEXT)
    d.text((92, 790), "la exportacion no es un boton final: es la ultima decision creativa", font=reg(28), fill=MUTED)
    save(img, "exportacion-codecs-bitrate-entrega-plataformas.jpg")


covers = [
    cover_corte_ritmo, cover_eje_180, cover_color, cover_audio, cover_jcut_lcut,
    cover_keyframes, cover_speed_ramp, cover_organizacion, cover_titulos, cover_export,
]

for i, fn in enumerate(covers):
    try:
        fn()
    except Exception as e:
        print(f"FALLO cover {i} ({fn.__name__}):", type(e).__name__, str(e)[:200])
