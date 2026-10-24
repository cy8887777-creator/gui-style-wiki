# canonical.py - rename chosen files to <id>-1.jpg.. per mapping JSON. Usage: canonical.py mapping.json
# mapping: {"id": ["src1.jpg", "src2.jpg", ...]}  -> renames sequentially, deleting other <id>-*.jpg
import sys, os, re, json, shutil
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
mapping = json.load(open(sys.argv[1], encoding='utf-8'))
for id_, srcs in mapping.items():
    d = os.path.join(root, id_)
    if not os.path.isdir(d):
        print('MISSING DIR', id_); continue
    for f in os.listdir(d):
        if re.fullmatch(re.escape(id_) + r'-\d+\.(jpg|png)', f):
            os.remove(os.path.join(d, f))
    n = 0
    for s in srcs:
        sp = os.path.join(d, s)
        if not os.path.exists(sp):
            print('MISSING', id_, s); continue
        n += 1
        dst = os.path.join(d, f'{id_}-{n}.jpg')
        if os.path.abspath(sp) != os.path.abspath(dst):
            shutil.move(sp, dst)
    print(id_, n)
