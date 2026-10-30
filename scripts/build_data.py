# build_data.py — 正式构建脚本：cards/ + instances.json + rest.json + data.meta.json → dashboard/data.js
# 事实源 = atlas/cards/<slug>/card.md（人只维护这里）；本脚本产物可随时重建
import json, io, os, sys
BASE = r'C:/Users/admin/Desktop/design-style-wiki'
CARDS = BASE + r'/atlas/cards'
TMP = BASE + r'/.tmp-session-log/v4-rebuild/.tmp-build'
sys.path.insert(0, TMP)
from equiv_check import parse_card_md

def main():
    instances = json.load(open(os.path.join(TMP, 'instances.json'), encoding='utf-8'))
    rest = json.load(open(os.path.join(TMP, 'rest.json'), encoding='utf-8'))
    meta = json.load(open(os.path.join(TMP, 'data.meta.json'), encoding='utf-8'))
    styles = []
    for slug in sorted(os.listdir(CARDS)):
        p = os.path.join(CARDS, slug, 'card.md')
        if not os.path.exists(p):
            print('  [警告] 缺 card.md:', slug)
            continue
        s = parse_card_md(io.open(p, encoding='utf-8').read())
        s['id'] = slug
        s.update(rest.get(slug, {}))
        s['gen_instances'] = instances.get(slug, [])
        styles.append(s)
    out = {'styles': styles, 'families': meta.get('families', []), 'scenes': meta.get('scenes', [])}
    dst = BASE + r'/dashboard/data.js'
    io.open(dst, 'w', encoding='utf-8').write(
        'window.DSW_DATA = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
    print('build_data: 生成 %d 卡 / %d 家族 / %d 场景 → dashboard/data.js' % (len(styles), len(out['families']), len(out['scenes'])))

if __name__ == '__main__':
    main()
