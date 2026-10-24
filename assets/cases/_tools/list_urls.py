# list_urls.py - print <loc> urls of a sitemap or href links of a page. Usage: list_urls.py URL [filter]
import sys, re, urllib.request
url = sys.argv[1]
flt = sys.argv[2] if len(sys.argv) > 2 else ''
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/126.0'})
h = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'ignore')
urls = re.findall(r'<loc>([^<]+)</loc>', h)
if not urls:
    urls = sorted(set(re.findall(r'href=["\']([^"\']+)["\']', h)))
if flt:
    urls = [u for u in urls if flt in u]
for u in urls[:100]:
    print(u)
