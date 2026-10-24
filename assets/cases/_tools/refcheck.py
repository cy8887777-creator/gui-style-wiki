# refcheck.py - batch verify reference URLs reachable (HEAD, GET fallback). Prints compact JSON.
import sys, json, urllib.request, urllib.error

UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'}

def check(url):
    out = {'url': url}
    for method in ('HEAD', 'GET'):
        try:
            req = urllib.request.Request(url, headers=UA, method=method)
            r = urllib.request.urlopen(req, timeout=20)
            out['status'] = r.status
            out['ct'] = (r.headers.get('Content-Type') or '')[:40]
            if method == 'GET':
                data = r.read(3000)
                try:
                    t = data.decode('utf-8', 'ignore')
                except Exception:
                    t = ''
                import re
                m = re.search(r'<title[^>]*>([^<]{1,120})', t, re.I)
                if m: out['title'] = m.group(1).strip()
            r.close()
            out['ok'] = True
            return out
        except urllib.error.HTTPError as e:
            out['status'] = e.code
        except Exception as e:
            out['status'] = 0
            out['err'] = str(e)[:60]
    out['ok'] = out.get('status') in (200, 206, 403, 405, 429) and False
    return out

def main():
    urls = [u.strip() for u in sys.argv[1].split('|') if u.strip()]
    print(json.dumps([check(u) for u in urls], ensure_ascii=False))

if __name__ == '__main__':
    main()
