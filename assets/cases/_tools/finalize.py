# finalize.py - convert raw screenshots to final jpg (<=1600px, q80). Usage: finalize.py IN OUT
import sys, os
from PIL import Image
src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src)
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
    im = im.resize((int(w * sc), int(h * sc)), Image.LANCZOS)
q = 80
im.save(dst, 'JPEG', quality=q)
while os.path.getsize(dst) > 500 * 1024 and q > 52:
    q -= 8
    im.save(dst, 'JPEG', quality=q)
print(dst, im.size, os.path.getsize(dst) // 1024, 'KB')
