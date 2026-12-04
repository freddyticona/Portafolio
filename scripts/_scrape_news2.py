import re, sys, urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

URLS = {
 "intervencion": "https://larazon.bo/sociedad/2026/11/10/intervencion-policial-deja-mas-de-30-maestros-y-estudiantes-arrestados-en-la-paz/",
 "potosi": "https://www.urgente.bo/noticia/potosi-lidera-las-exportaciones-de-bolivia-con-mas-de-us-4-000-millones-y-un-crecimiento-del",
 "who": "https://www.who.int/news/item/10-11-2026-who-launches-together-for-science-and-health-movement-to-strengthen-trust-worldwide",
 "onu-eeuu": "https://www.reuters.com/legal/government/us-skip-un-human-rights-review-drawing-censure-2026-11-10/",
 "nvidia-bbc": "https://www.bbc.com/news/articles/c3dxw10rjn9no",
 "nvidia-reuters": "https://www.reuters.com/world/asia-pacific/south-korea-says-nvidia-issues-wont-affect-contracted-gpu-supplies-2026-11-09/",
 "abu-dhabi": "https://www.npr.org/2026/11/10/g-s1-000000/russia-ukraine-abu-dhabi-talks",
 "eisenkot": "https://www.reuters.com/world/middle-east/israels-eisenkot-pledges-emergency-government-after-election-2026-11-10/",
 "larazon-home": "https://larazon.bo/",
 "urgente-home": "https://www.urgente.bo/",
}

HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
       "Accept-Language": "es-ES,es;q=0.9,en;q=0.8"}

def clean(s):
    s = re.sub(r"<(script|style).*?</\1>", " ", s, flags=re.S | re.I)
    s = re.sub(r"<[^>]+>", "\n", s)
    for a, b in [("&nbsp;", " "), ("&amp;", "&"), ("&#8217;", "'"), ("&quot;", '"'),
                 ("&ldquo;", '"'), ("&rdquo;", '"'), ("&aacute;", "á"), ("&eacute;", "é"),
                 ("&iacute;", "í"), ("&oacute;", "ó"), ("&uacute;", "ú"), ("&ntilde;", "ñ")]:
        s = s.replace(a, b)
    lines = [ln.strip() for ln in s.split("\n")]
    return [ln for ln in lines if len(ln) > 60]

out = []
for k, u in URLS.items():
    out.append("\n\n===== " + k + " :: " + u)
    try:
        req = urllib.request.Request(u, headers=HDR)
        html = urllib.request.urlopen(req, timeout=45).read().decode("utf-8", "replace")
        og = re.search(r'property=["\']og:image["\'][^>]+content=["\']([^"\']+)', html)
        if not og:
            og = re.search(r'content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']', html)
        out.append("OGIMAGE: " + (og.group(1) if og else "NONE"))
        n = 0
        seen = set()
        for t in clean(html):
            if t in seen:
                continue
            seen.add(t)
            out.append("- " + t)
            n += 1
            if n >= 16:
                break
    except Exception as e:
        out.append("ERROR: " + repr(e))

open(sys.argv[1], "w", encoding="utf-8").write("\n".join(out))
print("written", sys.argv[1])
