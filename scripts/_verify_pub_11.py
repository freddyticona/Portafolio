import io, re, sys

sys.stdout.reconfigure(encoding="utf-8")

posts = io.open("src/data/blogPosts.ts", encoding="utf-8").read()
block = posts[posts.index("export const blogPosts"):]
entries = re.findall(r'id:\s*"(\d+)",\s*contentType:\s*"(\w+)",\s*slug:\s*"([^"]+)"', block)
batch = [(i, t, s) for i, t, s in entries if 1400 <= int(i) <= 1439]

sm = io.open("public/sitemap.xml", encoding="utf-8").read()
sn = io.open("public/sitemap-news.xml", encoding="utf-8").read()
rss = io.open("public/rss.xml", encoding="utf-8").read()

bad = []
for i, t, s in batch:
    url = ("/blog/" if t == "blog" else "/noticias/") + s
    if url not in sm:
        bad.append("SITEMAP " + url)
    if t == "news" and s not in sn:
        bad.append("NEWS-SITEMAP " + s)
    if s not in rss:
        bad.append("RSS " + s)

print("entries checked:", len(batch))
print("news en news-sitemap:", len([1 for i, t, s in batch if t == "news" and s in sn]))
print("faltantes:", len(bad))
for b in bad[:15]:
    print(" ", b)
