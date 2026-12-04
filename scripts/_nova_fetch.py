import io, json, re, sys, urllib.request
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"}
OUT = r"C:\Users\Asus\Downloads\portafolio cv studio\public\images\news\2026-11-10\novaya-gazeta-cierra.jpg"
TITLE = "File:Potapovsky lane 3, building 1. Novaya gazeta office 30-10-2026-1.jpg"


def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=HDR), timeout=60).read()


api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&titles="
       + urllib.parse.quote(TITLE)
       + "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1600")
import urllib.parse
api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&titles="
       + urllib.parse.quote(TITLE)
       + "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1600")
data = json.loads(fetch(api).decode("utf-8"))
page = list(data["query"]["pages"].values())[0]
ii = page["imageinfo"][0]
url = ii.get("thumburl") or ii["url"]
meta = ii.get("extmetadata") or {}
artist = re.sub(r"<[^>]+>", "", (meta.get("Artist") or {}).get("value", "")).strip()
lic = (meta.get("LicenseShortName") or {}).get("value", "")
print("credit:", artist, "|", lic)

raw = fetch(url)
img = Image.open(io.BytesIO(raw)).convert("RGB")
if img.width > 1600:
    img = img.resize((1600, int(img.height * 1600 / img.width)), Image.LANCZOS)
img.save(OUT, "JPEG", quality=84, optimize=True)
print("OK", OUT, img.size)
