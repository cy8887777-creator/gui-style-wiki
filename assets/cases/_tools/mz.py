# mz.py - fetch page, print mzstatic/app-store image URLs. Usage: mz.py URL
import sys, re, urllib.request
req = urllib.request.Request(sys.argv[1], headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0'})
h = urllib.request.urlopen(req, timeout=40).read().decode('utf-8', 'ignore')
urls = re.findall(r'https://[^"\'\\ ]+mzstatic\.com/[^"\'\\ ]+\.(?:png|jpg|webp)', h)
seen = set()
for u in urls:
    if u not in seen:
        seen.add(u)
        print(u)
