import re, sys, urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
       "Accept-Language": "es-ES,es;q=0.9,en;q=0.8"}

html = urllib.request.urlopen(urllib.request.Request("https://www.urgente.bo/", headers=HDR), timeout=45).read().decode("utf-8", "replace")
links = sorted(set(re.findall(r'href="(/noticia/[^"]+)"', html)))
for l in links:
    print("https://www.urgente.bo" + l)
