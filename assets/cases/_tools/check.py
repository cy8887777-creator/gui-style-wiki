# check.py - build contact sheets per style for visual QC
import sys, os
from PIL import Image, ImageDraw
cases = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
outdir = os.path.join(cases, '_tools', 'check')
os.makedirs(outdir, exist_ok=True)
ids = sys.argv[1:]
if ids == ['all']:
    ids = sorted([d for d in os.listdir(cases) if os.path.isdir(os.path.join(cases, d)) and not d.startswith('_')])
THUMB = (300, 200)
COLS = 5
for id_ in ids:
    d = os.path.join(cases, id_)
    files = sorted([f for f in os.listdir(d) if f.endswith('.jpg')])
    if not files: continue
    cols = min(COLS, len(files)); rows = (len(files) + cols - 1) // cols
    W = cols * (THUMB[0] + 8) + 8; H = rows * (THUMB[1] + 28) + 8
    sheet = Image.new('RGB', (W, H), (24, 24, 24))
    dr = ImageDraw.Draw(sheet)
    for i, f in enumerate(files):
        try:
            im = Image.open(os.path.join(d, f)).convert('RGB')
        except Exception:
            continue
        im.thumbnail(THUMB)
        x = 8 + (i % cols) * (THUMB[0] + 8); y = 8 + (i // cols) * (THUMB[1] + 28)
        sheet.paste(im, (x + (THUMB[0] - im.size[0]) // 2, y + (THUMB[1] - im.size[1]) // 2))
        dr.text((x + 4, y + THUMB[1] + 6), f, fill=(255, 255, 80))
    p = os.path.join(outdir, id_ + '.jpg')
    sheet.save(p, 'JPEG', quality=72)
    print(p)
