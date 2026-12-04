import os
from PIL import Image, ImageDraw, ImageFont

ROOT = r"C:\Users\Asus\Downloads\portafolio cv studio"
FONT_DIR = r"C:\Windows\Fonts"

BG = (12, 10, 9)
CARD = (28, 25, 23)
STROKE = (68, 64, 60)
GOLD = (212, 175, 55)
TEXT = (231, 229, 228)
MUTED = (168, 162, 158)
BLUE = (96, 165, 250)


def font(name, size):
    return ImageFont.truetype(os.path.join(FONT_DIR, name), size)


semi = lambda s: font("seguisb.ttf", s)
reg = lambda s: font("segoeui.ttf", s)
mono = lambda s: font("consola.ttf", s)


def diagram_arquitectura():
    out = os.path.join(ROOT, "public", "images", "blog", "2026-11", "mcp-arquitectura-diagrama.jpg")
    W, H = 1500, 1700
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    d.text((90, 80), "MCP", font=semi(36), fill=GOLD)
    d.text((90, 140), "Model Context Protocol", font=reg(46), fill=TEXT)
    d.text((90, 205), "Host, clientes y servidores en un flujo de edición", font=reg(28), fill=MUTED)

    # Host box
    hx, hy, hw, hh = 380, 300, 740, 210
    d.rounded_rectangle([hx, hy, hx + hw, hy + hh], radius=22, fill=CARD, outline=GOLD, width=4)
    d.text((W // 2, hy + 52), "HOST", font=semi(30), fill=GOLD, anchor="mm")
    d.text((W // 2, hy + 100), "Claude · editor de video · script propio", font=reg(30), fill=TEXT, anchor="mm")
    d.text((W // 2, hy + 150), "decide qué herramienta llamar", font=reg(26), fill=MUTED, anchor="mm")

    # Client layer
    cy = 590
    d.text((W // 2, cy - 42), "1 cliente MCP por servidor", font=reg(26), fill=MUTED, anchor="mm")
    cw = 360
    for i, x in enumerate([160, W // 2 - cw // 2, W - 160 - cw]):
        d.rounded_rectangle([x, cy, x + cw, cy + 110], radius=18, fill=(20, 18, 16), outline=STROKE, width=3)
        d.text((x + cw // 2, cy + 55), "Cliente MCP", font=mono(28), fill=BLUE, anchor="mm")

    # connectors host->clients
    for x in [160 + cw // 2, W // 2, W - 160 - cw // 2]:
        d.line([(W // 2, hy + hh), (x, cy)], fill=STROKE, width=3)

    # servers
    sy = 800
    servers = [("ffmpeg", "proxies, transcode, audio"), ("NLE / API", "timeline, clips, render"), ("archivos", "metraje, hashes, metadatos")]
    for (title, desc), x in zip(servers, [160, W // 2 - cw // 2, W - 160 - cw]):
        d.line([(x + cw // 2, cy + 110), (x + cw // 2, sy)], fill=STROKE, width=3)
        d.rounded_rectangle([x, sy, x + cw, sy + 170], radius=18, fill=CARD, outline=GOLD, width=4)
        d.text((x + cw // 2, sy + 52), "Servidor MCP", font=semi(28), fill=GOLD, anchor="mm")
        d.text((x + cw // 2, sy + 96), title, font=mono(30), fill=TEXT, anchor="mm")
        d.text((x + cw // 2, sy + 136), desc, font=reg(24), fill=MUTED, anchor="mm")

    # primitives
    py = 1090
    d.text((W // 2, py - 40), "tres primitivas que expone un servidor", font=reg(26), fill=MUTED, anchor="mm")
    prims = [("tools", "acciones: cortar, exportar, normalizar"),
             ("resources", "datos: metadatos, listas, hashes"),
             ("prompts", "plantillas: tareas de edición típicas")]
    pw = 400
    for i, (name, desc) in enumerate(prims):
        x = 120 + i * (pw + 30)
        d.rounded_rectangle([x, py, x + pw, py + 130], radius=18, fill=(20, 18, 16), outline=STROKE, width=3)
        d.text((x + 24, py + 40), name, font=mono(30), fill=BLUE)
        d.text((x + 24, py + 88), desc, font=reg(23), fill=MUTED)

    # transports
    ty = 1330
    d.text((W // 2, ty - 36), "transportes", font=reg(26), fill=MUTED, anchor="mm")
    d.rounded_rectangle([240, ty, 720, ty + 90], radius=16, fill=CARD, outline=STROKE, width=3)
    d.text((480, ty + 45), "stdio · proceso local", font=mono(28), fill=TEXT, anchor="mm")
    d.rounded_rectangle([780, ty, 1260, ty + 90], radius=16, fill=CARD, outline=STROKE, width=3)
    d.text((1020, ty + 45), "HTTP · servicios remotos", font=mono(28), fill=TEXT, anchor="mm")

    d.line([(90, 1520), (W - 90, 1520)], fill=(45, 40, 36), width=2)
    d.text((90, 1545), "El host orquesta; cada servidor expone herramientas con permisos mínimos.", font=reg(28), fill=TEXT)
    d.text((W - 90, 1600), "Referencia: modelcontextprotocol.io", font=reg(26), fill=GOLD, anchor="ra")
    img.save(out, "JPEG", quality=88, optimize=True)
    print("written", out, img.size)


def diagram_pipeline():
    out = os.path.join(ROOT, "public", "images", "blog", "2026-11", "mcp-pipeline-edicion.jpg")
    W, H = 1500, 1500
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)

    d.text((90, 80), "PIPELINE MCP", font=semi(36), fill=GOLD)
    d.text((90, 140), "Del metraje al master con servidores MCP", font=reg(46), fill=TEXT)
    d.text((90, 205), "Cada etapa es una herramienta auditable y repetible", font=reg(28), fill=MUTED)

    stages = [
        ("1", "Ingesta", "offload con hash"),
        ("2", "Proxies", "ffmpeg en cola"),
        ("3", "Rough cut", "timeline por script"),
        ("4", "Subtítulos", "STT + revisión"),
        ("5", "Revisión", "humano en el bucle"),
        ("6", "Export", "master + entrega"),
    ]
    bw, bh = 1240, 130
    x0 = 130
    for i, (num, title, desc) in enumerate(stages):
        y = 300 + i * (bh + 42)
        d.rounded_rectangle([x0, y, x0 + bw, y + bh], radius=20, fill=CARD, outline=STROKE, width=3)
        d.ellipse([x0 + 30, y + bh // 2 - 33, x0 + 96, y + bh // 2 + 33], outline=GOLD, width=4)
        d.text((x0 + 63, y + bh // 2), num, font=semi(34), fill=GOLD, anchor="mm")
        d.text((x0 + 130, y + 34), title, font=semi(34), fill=TEXT)
        d.text((x0 + 130, y + 84), desc, font=reg(27), fill=MUTED)
        if i < len(stages) - 1:
            d.line([(x0 + 63, y + bh), (x0 + 63, y + bh + 42)], fill=GOLD, width=4)

    d.line([(90, 1330), (W - 90, 1330)], fill=(45, 40, 36), width=2)
    d.text((90, 1355), "El servidor MCP registra cada paso: qué corrió, con qué parámetros y qué archivos tocó.", font=reg(28), fill=TEXT)
    d.text((W - 90, 1410), "archivo del autor", font=reg(26), fill=GOLD, anchor="ra")
    img.save(out, "JPEG", quality=88, optimize=True)
    print("written", out, img.size)


diagram_arquitectura()
diagram_pipeline()
