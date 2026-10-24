# sheet.py - build labeled contact sheets from assets/cases images
# usage: python sheet.py --root <workspace> --out <sheetpath> --files "rel1,rel2,..." [--cols 3]
import sys, os, json
from PIL import Image, ImageDraw

def main():
    args = sys.argv[1:]
    def arg(n, d=None):
        return args[args.index(n)+1] if n in args else d
    root = arg('--root'); out = arg('--out'); files = arg('--files').split(','); cols = int(arg('--cols','3'))
    tw, th, lh = 420, 260, 22
    rows = (len(files)+cols-1)//cols
    W, H = cols*tw, rows*(th+lh)
    sheet = Image.new('RGB',(W,H),(24,24,28))
    d = ImageDraw.Draw(sheet)
    for i,f in enumerate(files):
        p = os.path.join(root,f)
        x = (i%cols)*tw; y = (i//cols)*(th+lh)
        try:
            im = Image.open(p).convert('RGB')
            im.thumbnail((tw-8,th-8))
            sheet.paste(im,(x+4,y+4))
        except Exception as e:
            d.text((x+8,y+8),'ERR '+str(e)[:40],fill=(255,80,80))
        d.text((x+6,y+th+3), os.path.basename(f), fill=(240,240,240))
    sheet.save(out,'JPEG',quality=82)
    print('SAVED',out,sheet.size)

if __name__=='__main__':
    main()
