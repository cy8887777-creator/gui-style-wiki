# harvest2.py - extract candidate UI-case images from pages (or direct URLs), strict-HEAD-verify, download+compress.
# Usage:
#   python harvest2.py --root <workspace> --id <style-id> --pages <url1>|<url2> --take 3 [--minw 500] [--minh 300]
#   python harvest2.py --root <workspace> --id <style-id> --direct "<imgurl>::<pageurl>|<imgurl>::<pageurl>" --take 3
# Output: one JSON line array: [{local,img,page,kb,w,h,head_ok}, ...]
import sys, os, re, json, io, urllib.request, urllib.parse, urllib.error
from PIL import Image

UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
      'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8'}

BAD_RE = re.compile(r'(icon|logo|avatar|emoji|sprite|favicon|badge|qrcode|qr-|weixin|wechat|comment|gravatar|\.svg($|\?|)|\.gif($|\?|)|blank|loading|placeholder|spacer|1x1|banner|ads?/|share|social)', re.I)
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
        html = raw.decode('utf-8', 'ignore')
    except Exception as e:
        return [], str(e)
    urls = []
    if '<img' in html or '![' in html or 'html' in ctype:
        for m in re.finditer(r'<img[^>]*>', html, re.I):
            tag = m.group(0)
            src = None
            for attr in ('data-src', 'data-original', 'src'):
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
        for m in re.finditer(r'https?://[^"\'\s<>]+\.(?:jpe?g|png|webp)', html):
            urls.append(m.group(0))
    out = []
    for u in urls:
        u = u.strip().replace('&amp;', '&')
        if u.startswith('//'): u = 'https:' + u
        if u.startswith('data:'): continue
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

def strict_head(url, referer=None, allowget=False):
    try:
        r = fetch(url, referer=referer, method='HEAD', timeout=20)
        ct = (r.headers.get('Content-Type') or '').lower()
        cl = r.headers.get('Content-Length')
        return r.status == 200 and ct.startswith('image/'), ct, (int(cl) if cl else None)
    except urllib.error.HTTPError as e:
        if allowget and e.code in (403, 404, 405, 400):
            try:
                r = fetch(url, referer=referer, method='GET', timeout=30)
                ct = (r.headers.get('Content-Type') or '').lower()
                if r.status == 200 and ct.startswith('image/'):
                    r.close()
                    return True, ct, None
            except Exception as e2:
                return False, 'get:' + str(e2)[:40], e.code
        return False, (e.headers.get('Content-Type') or '') if e.headers else '', e.code
    except Exception as e:
        return False, '', str(e)[:60]

def to_rgb(im):
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGB', im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        return bg
    return im.convert('RGB')

def save_img(im, outdir, fname):
    q = 80
    im.save(os.path.join(outdir, fname), 'JPEG', quality=q)
    while os.path.getsize(os.path.join(outdir, fname)) > 500 * 1024 and q > 52:
        q -= 8
        im.save(os.path.join(outdir, fname), 'JPEG', quality=q)

def main():
    args = sys.argv[1:]
    def arg(name, default=None):
        return args[args.index(name) + 1] if name in args else default
    root = arg('--root')
    id_ = arg('--id')
    pages_opt = arg('--pages')
    direct_opt = arg('--direct')
    take = int(arg('--take', '3'))
    minw = int(arg('--minw', '500'))
    minh = int(arg('--minh', '300'))
    outdir = os.path.join(root, 'assets', 'cases', id_)
    os.makedirs(outdir, exist_ok=True)
    existing = sorted([f for f in os.listdir(outdir) if re.fullmatch(rf'{re.escape(id_)}-\d+\.jpg', f)])
    idx = len(existing) + 1
    results = []
    saved_total = 0
    if direct_opt:
        for pair in direct_opt.split('|'):
            if saved_total >= take: break
            if '::' in pair: u, page = pair.split('::', 1)
            else: u, page = pair, ''
            head_ok, ct, extra = strict_head(u, referer=page or None)
            if not head_ok:
                results.append({'img': u, 'page': page, 'head_ok': False, 'why': str(ct) + ' ' + str(extra)})
                continue
            try:
                r = fetch(u, referer=page or None)
                data = r.read(12 * 1024 * 1024)
                im = Image.open(io.BytesIO(data)); im.load()
                w, h = im.size
                if w < minw or h < minh:
                    results.append({'img': u, 'page': page, 'head_ok': True, 'why': f'too small {w}x{h}'})
                    continue
                im = to_rgb(im)
                if max(w, h) > 1600:
                    sc = 1600.0 / max(w, h)
                    im = im.resize((max(1, int(w * sc)), max(1, int(h * sc))), Image.LANCZOS)
                fname = f'{id_}-{idx}.jpg'
                save_img(im, outdir, fname)
                kb = os.path.getsize(os.path.join(outdir, fname)) // 1024
                results.append({'local': f'assets/cases/{id_}/{fname}', 'img': u, 'page': page, 'kb': kb, 'w': im.size[0], 'h': im.size[1], 'head_ok': True})
                idx += 1; saved_total += 1
            except Exception as e:
                results.append({'img': u, 'page': page, 'head_ok': True, 'why': 'dl fail ' + str(e)[:60]})
    if pages_opt:
        for page in pages_opt.split('|'):
            if saved_total >= take: break
            cands, err = extract_imgs(page)
            verified = []
            for u in cands[:50]:
                head_ok, ct, extra = strict_head(u, referer=page)
                if head_ok and (extra is None or extra > 15000 or not isinstance(extra, int)):
                    verified.append((extra if isinstance(extra, int) and extra else 10**9, u))
            verified.sort(key=lambda t: -(t[0] if t[0] != 10**9 else 0))
            saved_here = 0
            for cl, u in verified:
                if saved_total >= take: break
                try:
                    r = fetch(u, referer=page)
                    data = r.read(12 * 1024 * 1024)
                    im = Image.open(io.BytesIO(data)); im.load()
                    w, h = im.size
                    if w < minw or h < minh: continue
                    im = to_rgb(im)
                    if max(w, h) > 1600:
                        sc = 1600.0 / max(w, h)
                        im = im.resize((max(1, int(w * sc)), max(1, int(h * sc))), Image.LANCZOS)
                    fname = f'{id_}-{idx}.jpg'
                    save_img(im, outdir, fname)
                    kb = os.path.getsize(os.path.join(outdir, fname)) // 1024
                    if kb < 30:
                        os.remove(os.path.join(outdir, fname)); continue
                    results.append({'local': f'assets/cases/{id_}/{fname}', 'img': u, 'page': page, 'kb': kb, 'w': im.size[0], 'h': im.size[1], 'head_ok': True})
                    idx += 1; saved_total += 1; saved_here += 1
                except Exception:
                    continue
            if saved_here == 0:
                results.append({'page': page, 'note': err if err else f'no usable image (candidates={len(cands)}, verified={len(verified)})'})
    print(json.dumps(results, ensure_ascii=False))

if __name__ == '__main__':
    main()
