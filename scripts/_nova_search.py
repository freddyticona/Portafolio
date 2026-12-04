import io, json, os, re, sys, urllib.parse, urllib.request
from PIL import Image

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"}
OUT = r"C:\Users\Asus\Downloads\portafolio cv studio\public\images\news\2026-11-10\novaya-gazeta-cierra.jpg"


def fetch(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=HDR), timeout=60).read()


api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json"
       "&generator=search&gsrnamespace=6&gsrlimit=20&gsrsearch="
       + urllib.parse.quote("filetype:bitmap Novaya Gazeta")
       + "&prop=imageinfo&iiprop=url|extmetadata|mime|size&iiurlwidth=1600")
data = json.loads(fetch(api).decode("utf-8"))
pages = sorted((data.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 99))
for p in pages:
    ii = (p.get("imageinfo") or [{}])[0]
    print(p.get("title"), "|", ii.get("mime"), ii.get("width"), "|", (ii.get("extmetadata") or {}).get("LicenseShortName", {}).get("value"))
