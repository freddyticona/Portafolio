import re, sys, urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

URLS = {
 "arrestan15": "https://www.urgente.bo/noticia/arrestan-al-menos-15-personas-tras-gasificacion-docentes-y-estudiantes-que-intentaban",
 "vigilia": "https://www.urgente.bo/noticia/padres-de-familia-hacen-vigilia-y-piden-la-libertad-de-estudiantes-arrestados-del-pedro",
 "nanosatelite": "https://www.urgente.bo/noticia/estudiantes-de-la-ucb-trabajan-en-el-primer-nanosatelite-boliviano-y-planean-lanzarlo-el",
 "trafigura": "https://www.urgente.bo/noticia/trafigura-un-gigante-del-mundo-quiere-profundizar-sus-acuerdos-con-bolivia-y-dice-que-nunca",
 "paz-ano": "https://www.urgente.bo/noticia/radiografia-del-primer-ano-de-gestion-de-rodrigo-paz",
 "moneda": "https://larazon.bo/economia-y-empresa/2026/11/10/socializan-propuesta-de-moneda-digital-como-base-para-proyecto-de-ley/",
}

HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
       "Accept-Language": "es-ES,es;q=0.9,en;q=0.8"}

def fetch(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=HDR), timeout=45).read().decode("utf-8", "replace")

out = []
for k, u in URLS.items():
    out.append("\n\n===== " + k + " :: " + u)
    try:
        html = fetch(u)
        og = re.search(r'property=["\']og:image["\'][^>]+content=["\']([^"\']+)', html)
        if not og:
            og = re.search(r'content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']', html)
        out.append("OGIMAGE: " + (og.group(1) if og else "NONE"))
        ps = re.findall(r"<p[^>]*>(.*?)</p>", html, flags=re.S | re.I)
        seen = set()
        n = 0
        for p in ps:
            t = re.sub(r"<[^>]+>", "", p)
            for a, b in [("&nbsp;", " "), ("&amp;", "&"), ("&#8217;", "'"), ("&quot;", '"'),
                         ("&ldquo;", '"'), ("&rdquo;", '"'), ("&#x27;", "'"), ("&rsquo;", "'"),
                         ("&aacute;", "á"), ("&eacute;", "é"), ("&iacute;", "í"),
                         ("&oacute;", "ó"), ("&uacute;", "ú"), ("&ntilde;", "ñ")]:
                t = t.replace(a, b)
            t = re.sub(r"\s+", " ", t).strip()
            if len(t) > 70 and t not in seen:
                seen.add(t)
                out.append("- " + t)
                n += 1
            if n >= 15:
                break
    except Exception as e:
        out.append("ERROR: " + repr(e))

open(sys.argv[1], "w", encoding="utf-8").write("\n".join(out))
print("written", sys.argv[1])
