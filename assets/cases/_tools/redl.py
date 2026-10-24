# redl.py - batch re-download direct image URLs into <id>-N.jpg. Usage: redl.py list.json
# list.json: {"id": [["img_url", "page_url"], ...]}
import sys, os, io, json, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import harvest
from PIL import Image

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
plan = json.load(open(sys.argv[1], encoding='utf-8'))
for id_, items in plan.items():
    d = os.path.join(root, id_)
    os.makedirs(d, exist_ok=True)
    n = 0
    for url, page in items:
        try:
            r = harvest.fetch(url, referer=page or None)
            data = r.read(16 * 1024 * 1024)
            im = Image.open(io.BytesIO(data)); im.load()
            if im.mode in ('RGBA', 'LA', 'P'):
                im = im.convert('RGBA')
                bg = Image.new('RGB', im.size, (255, 255, 255))
                bg.paste(im, mask=im.split()[-1])
                im = bg
            else:
                im = im.convert('RGB')
            w, h = im.size
            if max(w, h) > 1600:
                sc = 1600.0 / max(w, h)
                im = im.resize((max(1, int(w * sc)), max(1, int(h * sc))), Image.LANCZOS)
            n += 1
            out = os.path.join(d, f'{id_}-{n}.jpg')
            q = 80
            im.save(out, 'JPEG', quality=q)
            while os.path.getsize(out) > 500 * 1024 and q > 52:
                q -= 8
                im.save(out, 'JPEG', quality=q)
            print(id_, n, im.size, os.path.getsize(out) // 1024, 'KB', url[:90])
        except Exception as e:
            print(id_, 'FAIL', str(e)[:80], url[:90])
