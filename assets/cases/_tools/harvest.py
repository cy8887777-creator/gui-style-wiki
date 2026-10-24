# harvest.py - fetch pages, extract candidate UI-case images, HEAD-verify, download+compress
import sys, os, re, json, io, urllib.request, urllib.parse, urllib.error
from PIL import Image

UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'}

BAD_RE = re.compile(r'(icon|logo|avatar|emoji|sprite|favicon|badge|qrcode|qr-|weixin|wechat|comment|gravatar|\.svg($|\?|)|\.gif($|\?|)|blank|loading|placeholder|spacer|1x1|banner|feature-image|promo|advert|newsletter|subscribe|-ad-|/ads/)', re.I)
IMGEXT = re.compile(r'\.(jpe?g|png|webp)(\?|#|$)', re.I)

def fetch(url, referer=None, method='GET', timeout=25):
    h = dict(UA)
    if referer: h['Referer'] = referer
    req = urllib.request.Request(url, headers=h, method=method)
    return urllib.request.urlopen(req, timeout=timeout)

def extract_imgs(page_url):
    try:
        r = fetch(page_url)
        raw = r.read()
        final_url = r.geturl()
        ctype = r.headers.get('Content-Type', '')
        try:
            html = raw.decode('utf-8', 'ignore')
        except Exception:
            html = raw.decode('latin-1', 'ignore')
    except Exception as e:
        return [], str(e)
    urls = []
    if 'html' in ctype or page_url.endswith('.md') or '<img' in html or '![' in html:
        for m in re.finditer(r'<img[^>]*>', html, re.I):
            tag = m.group(0)
            src = None
            for attr in ('data-src', 'src'):
                ms = re.search(r'\b' + attr + r'=["\']([^"\']+)["\']', tag)
                if ms and not ms.group(1).startswith('data:'):
                    src = ms.group(1); break
            best = src
            msset = re.search(r'\bsrcset=["\']([^"\']+)["\']', tag)
            if msset:
                cands = []
                for part in msset.group(1).split(','):
                    p = part.strip().split()
                    if p and p[0].startswith('http'):
                        w = 0
                        if len(p) > 1 and re.fullmatch(r'\d+w', p[1]):
                            w = int(p[1][:-1])
                        cands.append((w, p[0]))
                if cands:
                    cands.sort(reverse=True)
                    best = cands[0][1]
            if best: urls.append(best)
        for m in re.finditer(r'<meta[^>]+property=["\']og:image["\'][^>]*content=["\']([^"\']+)["\']', html, re.I):
            urls.append(m.group(1))
        for m in re.finditer(r'!\[[^\]]*\]\((https?://[^)\s]+)\)', html):
            urls.append(m.group(1))
    out = []
    for u in urls:
        u = u.strip().replace('&amp;', '&')
        if u.startswith('data:') or u.startswith('//'): 
            if u.startswith('//'): u = 'https:' + u
            else: continue
        u = urllib.parse.urljoin(final_url, u)
        if not u.startswith('http'): continue
        if not IMGEXT.search(u): continue
        if BAD_RE.search(u): continue
        out.append(u)
    seen = set(); ded = []
    for u in out:
        if u not in seen:
            seen.add(u); ded.append(u)
    return ded, None

def probe(url, referer):
    # returns (ok, ct, cl) - HEAD first, GET fallback (headers only)
    for method in ('HEAD', 'GET'):
        try:
            r = fetch(url, referer=referer, method=method)
            ct = (r.headers.get('Content-Type') or '').lower()
            cl = r.headers.get('Content-Length')
            cl = int(cl) if cl else None
            if method == 'GET':
                r.close()
            if r.status == 200 and ct.startswith('image/'):
                return True, ct, cl
        except urllib.error.HTTPError as e:
            ct = (e.headers.get('Content-Type') or '') if e.headers else ''
            if method == 'GET':
                return False, ct, None
        except Exception:
            if method == 'GET':
                return False, '', None
    return False, '', None

def to_rgb(im):
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGB', im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        return bg
    return im.convert('RGB')

def main():
    args = sys.argv[1:]
    def arg(name, default=None):
        return args[args.index(name) + 1] if name in args else default
    id_ = arg('--id')
    pages = arg('--pages').split('|')
    take = int(arg('--take', '3'))
    minw = int(arg('--minw', '500'))
    minh = int(arg('--minh', '300'))
    maxprobe = int(arg('--maxprobe', '45'))
    skips = (arg('--skip', '') or '').split(',')
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    outdir = os.path.join(root, id_)
    os.makedirs(outdir, exist_ok=True)
    existing = sorted([f for f in os.listdir(outdir) if re.fullmatch(rf'{re.escape(id_)}-\d+\.jpg', f)])
    idx = len(existing) + 1
    from PIL import Image
    saved_total = 0
    results = []
    for page in pages:
        if saved_total >= take: break
        if IMGEXT.search(page):
            cands, err = [page], None
        else:
            cands, err = extract_imgs(page)
        checked = []
        for u in cands[:60]:
            if any(s and s in u for s in skips):
                continue
            ok, ct, cl = probe(u, page)
            if ok and (cl is None or cl > 15000):
                checked.append((cl if cl else 10**9, u))
            if len(checked) >= maxprobe: break
        checked.sort(reverse=True)
        saved_here = 0
        for cl, u in checked:
            if saved_total >= take: break
            try:
                r = fetch(u, referer=page)
                data = r.read(12 * 1024 * 1024)
                im = Image.open(io.BytesIO(data))
                im.load()
                w, h = im.size
                if w < minw or h < minh:
                    continue
                im = to_rgb(im)
                if max(w, h) > 1600:
                    sc = 1600.0 / max(w, h)
                    im = im.resize((max(1, int(w * sc)), max(1, int(h * sc))), Image.LANCZOS)
                fname = f'{id_}-{idx}.jpg'
                path = os.path.join(outdir, fname)
                q = 80
                im.save(path, 'JPEG', quality=q)
                while os.path.getsize(path) > 500 * 1024 and q > 52:
                    q -= 8
                    im.save(path, 'JPEG', quality=q)
                kb = os.path.getsize(path) // 1024
                if kb < 30:
                    os.remove(path); continue
                results.append({'local': f'assets/cases/{id_}/{fname}', 'img': u, 'page': page, 'kb': kb, 'w': im.size[0], 'h': im.size[1]})
                idx += 1; saved_total += 1; saved_here += 1
            except Exception:
                continue
        if saved_here == 0:
            results.append({'page': page, 'note': err if err else f'no usable image (candidates={len(cands)})'})
    print(json.dumps(results, ensure_ascii=False))

if __name__ == '__main__':
    main()
