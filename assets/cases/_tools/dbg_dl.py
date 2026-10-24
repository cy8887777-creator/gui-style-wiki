# dbg_dl.py - debug download+convert of one image. Usage: dbg_dl.py URL OUTDIR ID
import sys, io, os, urllib.request
sys.path.insert(0, r'C:\Users\admin\Desktop\design-style-wiki\assets\cases\_tools')
from harvest import fetch, to_rgb
from PIL import Image

url, outdir, id_ = sys.argv[1], sys.argv[2], sys.argv[3]
try:
    r = fetch(url, referer=None)
    data = r.read(20 * 1024 * 1024)
    print('downloaded', len(data))
    im = Image.open(io.BytesIO(data)); im.load()
    print('size', im.size, im.mode)
    im = to_rgb(im)
    w, h = im.size
    if max(w, h) > 1600:
        sc = 1600.0 / max(w, h)
        im = im.resize((int(w * sc), int(h * sc)), Image.LANCZOS)
    out = os.path.join(outdir, f'{id_}.jpg')
    im.save(out, 'JPEG', quality=80)
    print('saved', out, os.path.getsize(out) // 1024, 'KB', im.size)
except Exception as e:
    import traceback
    traceback.print_exc()
