# inspect.py - fetch a page, print image candidates with probe results. Usage: inspect.py URL
import sys, re, json, urllib.request, urllib.parse
sys.path.insert(0, r'C:\Users\admin\Desktop\design-style-wiki\assets\cases\_tools')
from harvest import extract_imgs, probe, fetch

def main():
    url = sys.argv[1]
    try:
        r = fetch(url)
        raw = r.read()
        ctype = r.headers.get('Content-Type', '')
        print('PAGE', r.status, ctype[:40], len(raw))
    except Exception as e:
        print('PAGE-ERR', str(e)[:120])
        return
    cands, err = extract_imgs(url)
    out = []
    for u in cands[:30]:
        ok, ct, cl = probe(u, url)
        out.append({'u': u[:150], 'ok': ok, 'ct': ct[:20], 'kb': (cl // 1024) if cl else None})
    print(json.dumps(out, ensure_ascii=False, indent=0))

if __name__ == '__main__':
    main()
