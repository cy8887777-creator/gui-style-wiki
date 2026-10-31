# build_data.py — 正式构建脚本 v2（L2 架构）
# 真源 = dashboard/cards/<slug>/card.json（只读不写！写入它=事故重演）
# 产物 = manifest.js（轻索引） + data.bundle.js（file:// 全量）
# 写入前保护：工作区有未提交的 cards/产物改动 → 拒绝构建先报人
import json, io, os, sys, subprocess
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
BASE = r'C:/Users/admin/Desktop/design-style-wiki'
CARDS = BASE + r'/dashboard/cards'
DASH = BASE + r'/dashboard'
LIGHT = ['id','zh','en','family','era','mode','tags','best_for','avoid_for','gui_tier','heat','scene','source','verified','fp','cover','summary','one','platforms','colors']

def guard():
    """写入前保护：返回拒绝原因或 None"""
    r = subprocess.run(['git', '-C', BASE, 'status', '--porcelain'], capture_output=True, text=True, encoding='utf-8', errors='replace')
    dirty = [l for l in (r.stdout or '').split('\n') if l.strip() and ('cards/' in l or 'data.bundle' in l or 'manifest' in l)]
    if dirty:
        return '工作区有未提交的 cards/产物改动（先 commit 固化再构建）:\n    ' + '\n    '.join(dirty[:5])
    return None

def main():
    reason = guard()
    if reason:
        print('[拒绝构建] ' + reason)
        sys.exit(2)
    styles = []
    for slug in sorted(os.listdir(CARDS)):
        p = os.path.join(CARDS, slug, 'card.json')
        if not os.path.exists(p):
            print('  [警告] 缺 card.json:', slug)
            continue
        s = json.load(open(p, encoding='utf-8'))
        s['id'] = slug
        styles.append(s)
    bundle = {s['id']: s for s in styles}
    manifest = []
    for s in styles:
        light = {k: s.get(k) for k in LIGHT if k in s}
        light['summary'] = (s.get('summary') or '')[:120]
        manifest.append(light)
    out = {'styles': manifest, 'families': [], 'scenes': []}
    mp = BASE + r'/.tmp-session-log/v4-rebuild/.tmp-build/data.meta.json'
    if os.path.exists(mp):
        meta = json.load(open(mp, encoding='utf-8'))
        out['families'] = meta.get('families', [])
        out['scenes'] = meta.get('scenes', [])
    io.open(DASH + r'/manifest.js', 'w', encoding='utf-8').write(
        'window.DSW_DATA = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
    io.open(DASH + r'/data.bundle.js', 'w', encoding='utf-8').write(
        'window.DSW_BUNDLE = ' + json.dumps(bundle, ensure_ascii=False) + ';')
    print('build_data v2: %d 卡 → manifest.js + data.bundle.js（真源=dashboard/cards/*/card.json，只读）' % len(styles))

if __name__ == '__main__':
    main()
