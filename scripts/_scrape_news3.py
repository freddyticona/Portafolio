import re, sys, urllib.request

sys.stdout.reconfigure(encoding="utf-8", errors="replace")

URLS = {
 "moneda": "https://larazon.bo/economia-y-empresa/2026/11/10/socializan-propuesta-de-moneda-digital-como-base-para-proyecto-de-ley/",
 "uruguay": "https://larazon.bo/economia-y-empresa/2026/11/10/bolivia-y-uruguay-coordinan-lazos-comerciales-de-interconexion/",
 "mariaca": "https://www.urgente.bo/noticia/caso-mariaca-secuestran-una-caja-fuerte-y-us-375-000-en-inmueble-del-mayor-aparicio",
 "abu-dhabi-npr": "https://www.npr.org/2026/11/10/g-s1-152773/russia-ukraine-war-talks",
 "abu-dhabi-aj": "https://www.aljazeera.com/news/2026/11/10/russia-ukraine-and-us-to-meet-as-zelenskyy-claims-battlefield-successes",
 "hegseth-time": "https://time.com/article/2026/11/10/hegseth-impeachment-procedural-vote-house/",
 "hegseth-cnn": "https://www.cnn.com/2026/11/10/politics/live-news/hegseth-impeachment-congress",
 "larazon-home": "https://larazon.bo/",
}

HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
       "Accept-Language": "es-ES,es;q=0.9,en;q=0.8"}

def fetch(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=HDR), timeout=45).read().decode("utf-8", "replace")

def clean(s):
    s = re.sub(r"<(script|style).*?</\1>", " ", s, flags=re.S | re.I)
    s = re.sub(r"<[^>]+>", "\n", s)
    for a, b in [("&nbsp;", " "), ("&amp;", "&"), ("&#8217;", "'"), ("&quot;", '"'),
                 ("&ldquo;", '"'), ("&rdquo;", '"'), ("&#x27;", "'"), ("&rsquo;", "'"),
                 ("&aacute;", "á"), ("&eacute;", "é"), ("&iacute;", "í"), ("&oacute;", "ó"),
                 ("&uacute;", "ú"), ("&ntilde;", "ñ"), ("&#225;", "á"), ("&#233;", "é"),
                 ("&#237;", "í"), ("&#243;", "ó"), ("&#250;", "ú"), ("&#241;", "ñ")]:
        s = s.replace(a, b)
    lines = [ln.strip() for ln in s.split("\n")]
    return [ln for ln in lines if len(ln) > 60]

out = []
for k, u in URLS.items():
    out.append("\n\n===== " + k + " :: " + u)
    try:
        html = fetch(u)
        og = re.search(r'property=["\']og:image["\'][^>]+content=["\']([^"\']+)', html)
        if not og:
            og = re.search(r'content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']', html)
        out.append("OGIMAGE: " + (og.group(1) if og else "NONE"))
        if k == "larazon-home":
            links = sorted(set(re.findall(r'href="(https://larazon\.bo/[^"]*2026/11/1[01][^"]*)"', html)))
            for l in links:
                out.append("LINK " + l)
            continue
        n = 0
        seen = set()
        for t in clean(html):
            if t in seen:
                continue
            seen.add(t)
            out.append("- " + t)
            n += 1
            if n >= 14:
                break
    except Exception as e:
        out.append("ERROR: " + repr(e))

open(sys.argv[1], "w", encoding="utf-8").write("\n".join(out))
print("written", sys.argv[1])
