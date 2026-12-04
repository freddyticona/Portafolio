import re, sys, urllib.request, json

URLS = {
 "inflacion": "https://larazon.bo/economia-y-empresa/2026/11/05/la-inflacion-acumulada-llega-al-603-hasta-octubre-segun-el-ine/",
 "gobernadores": "https://eju.tv/2026/11/inflacion-llega-al-603-y-los-nueve-gobernadores-rechazan-el-1-de-coparticipacion/",
 "manaco": "https://larazon.bo/economia-y-empresa/2026/11/05/manaco-ratifica-cierre-irrevocable-y-se-compromete-a-pagar-beneficios-a-550-trabajadores",
 "magisterio": "https://www.vision360.bo/noticias/2026/11/02/75264-magisterio-urbano-endurece-sus-protestas-y-anuncia-huelgas-marchas-y-paro-nacional",
 "paz": "https://www.bolivia.com/actualidad/internacionales/rodrigo-paz-ante-lideres-iberoamericanos-no-necesitamos-pensar-igual-610334",
 "pena": "https://www.bolivia.com/actualidad/internacionales/pena-renuncia-a-la-presidencia-de-paraguay-y-aprueban-juicio-politico-en-su-contra-610359",
 "maletas": "https://www.bolivia.com/actualidad/nacionales/laura-rojas-involucra-a-romer-saucedo-en-el-caso-maletas-610379",
 "papa": "https://eju.tv/2026/11/el-papa-emprende-el-viaje-a-uruguay-argentina-y-peru-tras-su-operacion-por-un-cancer/",
 "oruro": "https://eju.tv/2026/11/la-policia-de-oruro-activa-patrullaje-aereo-y-refuerza-operativo-en-previas-del-primer-convite-del-carnaval/",
}

HDR = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"}

def clean(s):
    s = re.sub(r"<script.*?</script>", " ", s, flags=re.S|re.I)
    s = re.sub(r"<style.*?</style>", " ", s, flags=re.S|re.I)
    s = re.sub(r"<[^>]+>", "\n", s)
    s = s.replace("&nbsp;", " ").replace("&amp;", "&").replace("&#8217;", "'").replace("&quot;", '"')
    lines = [ln.strip() for ln in s.split("\n")]
    return [ln for ln in lines if len(ln) > 60]

out = []
for k, u in URLS.items():
    out.append("\n\n===== " + k + " :: " + u)
    try:
        req = urllib.request.Request(u, headers=HDR)
        html = urllib.request.urlopen(req, timeout=40).read().decode("utf-8", "replace")
        og = re.search(r'<meta[^>]+property=["\']og:image["\'][^>]+content=["\']([^"\']+)', html)
        if not og:
            og = re.search(r'<meta[^>]+content=["\']([^"\']+)["\'][^>]+property=["\']og:image["\']', html)
        out.append("OGIMAGE: " + (og.group(1) if og else "NONE"))
        ps = re.findall(r"<p[^>]*>(.*?)</p>", html, flags=re.S|re.I)
        seen = set()
        n = 0
        for p in ps:
            t = re.sub(r"<[^>]+>", "", p).replace("&nbsp;", " ").strip()
            t = re.sub(r"\s+", " ", t)
            if len(t) > 70 and t not in seen:
                seen.add(t)
                out.append("- " + t)
                n += 1
            if n >= 14:
                break
    except Exception as e:
        out.append("ERROR: " + repr(e))

open(sys.argv[1], "w", encoding="utf-8").write("\n".join(out))
print("written", sys.argv[1])
