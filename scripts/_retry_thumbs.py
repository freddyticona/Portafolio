import io, json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
ROOT = r"C:\Users\Asus\Downloads\portafolio cv studio"
HDR = {"User-Agent": "PortfolioBot/1.0 (contact: local) python-urllib"}


def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=HDR), timeout=60).read()


def search(query):
    api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json"
           "&generator=search&gsrnamespace=6&gsrlimit=10&gsrsearch="
           + urllib.parse.quote(f"filetype:bitmap {query}")
           + "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1600")
    data = json.loads(fetch(api).decode("utf-8"))
    pages = list((data.get("query") or {}).get("pages", {}).values())
    pages.sort(key=lambda p: p.get("index", 99))
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        if ii.get("mime") not in ("image/jpeg", "image/png") or not ii.get("thumburl"):
            continue
        if (ii.get("width") or 0) < 900:
            continue
        meta = ii.get("extmetadata") or {}
        artist = re.sub(r"<[^>]+>", "", (meta.get("Artist") or {}).get("value", "")).strip()
        lic = (meta.get("LicenseShortName") or {}).get("value", "")
        return ii["thumburl"], artist, lic, p.get("title", "")
    return None


def save(raw, rel, credit):
    dest = os.path.join(ROOT, "public", "images", "blog", rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    img = Image.open(io.BytesIO(raw))
    if img.mode in ("RGBA", "LA", "P"):
        img = img.convert("RGBA")
        bg = Image.new("RGB", img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[-1])
        img = bg
    else:
        img = img.convert("RGB")
    if img.width > 1800:
        img = img.resize((1800, int(img.height * 1800 / img.width)), Image.LANCZOS)
    img.save(dest, "JPEG", quality=84, optimize=True)
    print("OK", rel, img.size, "|", credit)


JOBS = [
    ("2026-11/youtube-shorts-vertical.jpg", ["smartphone filming", "mobile phone video recording", "smartphone tripod"]),
    ("2026-11/cinemateca-boliviana.jpg", ["Cinemateca Boliviana", "film archive cinematheque"]),
]
for rel, queries in JOBS:
    done = False
    for q in queries:
        if done:
            break
        for attempt in range(3):
            try:
                hit = search(q)
                if hit:
                    url, artist, lic, title = hit
                    credit = f"Foto: {artist or 'Wikimedia Commons'} / Wikimedia Commons ({lic})"
                    save(fetch(url), rel, credit)
                    print("   title:", title)
                    done = True
                    break
                print("no hit", q)
                break
            except Exception as e:
                print("retry", q, repr(e))
                time.sleep(3)
