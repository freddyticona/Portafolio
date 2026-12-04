import os, shutil, sys

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

SRC_PDF = r"C:\Users\Asus\Downloads\documentos bcb\Certificate AIAM - Freddy Ticona Guzman.pdf"
ROOT = r"C:\Users\Asus\Downloads\portafolio cv studio"
IMG_DIR = os.path.join(ROOT, "public", "images", "certificados")
PDF_DIR = os.path.join(ROOT, "public", "certificados")
IMG_PATH = os.path.join(IMG_DIR, "aiam-certiprof-2026.webp")
PDF_PATH = os.path.join(PDF_DIR, "aiam-certiprof-2026.pdf")

os.makedirs(IMG_DIR, exist_ok=True)
os.makedirs(PDF_DIR, exist_ok=True)
shutil.copyfile(SRC_PDF, PDF_PATH)
print("PDF copiado a:", PDF_PATH)

try:
    import pypdfium2 as pdfium
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "--quiet", "pypdfium2"])
    import pypdfium2 as pdfium

pdf = pdfium.PdfDocument(SRC_PDF)
page = pdf[0]
scale = 2.0
bitmap = page.render(scale=scale)
pil = bitmap.to_pil().convert("RGB")
w, h = pil.size
if w > 1400:
    pil = pil.resize((1400, int(h * 1400 / w)))
pil.save(IMG_PATH, "WEBP", quality=88, method=6)
print("Imagen generada:", IMG_PATH, pil.size)
