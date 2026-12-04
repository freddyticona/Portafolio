import io, re, sys

sys.stdout.reconfigure(encoding="utf-8")

src = io.open("src/data/blogPosts.ts", encoding="utf-8").read()
ids = re.findall(r'^\s*id:\s*"(\d+)"', src, re.M)
slugs = re.findall(r'^\s*slug:\s*"([^"]+)"', src, re.M)
types = re.findall(r'^\s*contentType:\s*"([^"]+)"', src, re.M)
print("total posts:", len(ids))
print("ids duplicados:", len(ids) - len(set(ids)))
print("max id:", max(int(i) for i in ids))
new = [str(x) for x in range(1420, 1440)]
batch = [(i, t, s) for i, t, s in zip(ids, types, slugs) if i in new]
print("nuevos 1420-1439:", len(batch))
for i, t, s in batch:
    print(" ", i, t, s)
