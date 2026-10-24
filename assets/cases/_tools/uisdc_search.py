# uisdc_search.py - search uisdc.com, print top article urls+titles as JSON
import sys, json, re, urllib.request, urllib.parse
q = sys.argv[1]
url = 'https://www.uisdc.com/?s=' + urllib.parse.quote(q)
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0'})
h = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')
ms = re.findall(r'href=[\'"](https://www\.uisdc\.com/[a-zA-Z0-9][a-zA-Z0-9_-]*)[\'"]', h)
seen = set(); out = []
for u in ms:
    if '/u/' in u or u in seen: continue
    seen.add(u); out.append({'url': u})
    if len(out) >= 8: break
print(json.dumps(out, ensure_ascii=False))
