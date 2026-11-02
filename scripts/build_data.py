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

# ---------- 架构C：md 真源聚合（md 覆盖 card.json 长文字段） ----------
def _sect(t, start, end=None):
    """取 ## 标题之间的内容"""
    i = t.find('## ' + start)
    if i < 0: return None
    i = t.find('\n', i) + 1
    j = t.find('## ', i) if end is None else t.find('## ' + end, i)
    if j < 0: j = len(t)
    return t[i:j].strip()

def aggregate_md(slug_dir, s):
    """md 真源存在时覆盖 card.json 长文字段（prompt.md/notes.md/design.md/official.md）"""
    rp = os.path.join(slug_dir, 'prompt.md')
    if os.path.exists(rp):
        t = io.open(rp, encoding='utf-8').read()
        v2 = _sect(t, '九段合并版（v2）', '旧版九槽')
        if v2: s['prompt_v2'] = v2
        old = _sect(t, '旧版九槽', '负面清单')
        if old: s['prompt'] = old
        neg = _sect(t, '负面清单')
        if neg: s['prompt_negative'] = neg
    np_ = os.path.join(slug_dir, 'notes.md')
    if os.path.exists(np_):
        t = io.open(np_, encoding='utf-8').read()
        notes = []
        for blk in t.split('\n## ')[1:]:
            lines = blk.strip().split('\n')
            anchor = lines[1].strip().strip('*') if len(lines) > 1 else ''
            note = '\n'.join(lines[2:]).strip()
            if anchor or note: notes.append({'anchor': anchor, 'note': note})
        if notes: s['prompt_notes'] = notes
    dm = os.path.join(slug_dir, 'design.md')
    if os.path.exists(dm):
        t = io.open(dm, encoding='utf-8').read()
        fm = {}
        if t.startswith('---\n'):
            j = t.find('---', 4)
            for line in t[4:j].strip().split('\n'):
                if ':' in line:
                    k, v = line.split(':', 1)
                    try: fm[k.strip()] = json.loads(v.strip())
                    except Exception: fm[k.strip()] = v.strip()
            t = t[j+3:].strip()
        dm = s.get('design_md') or {}
        dm.update(fm); dm['content_md'] = t
        s['design_md'] = dm
    op = os.path.join(slug_dir, 'official.md')
    if os.path.exists(op):
        t = io.open(op, encoding='utf-8').read()
        meta = {}
        for m in __import__('re').finditer(r'<!-- (\w+): (.*?) -->', t):
            try: meta[m.group(1)] = json.loads(m.group(2))
            except Exception: meta[m.group(1)] = m.group(2)
        entries = []
        body = __import__('re').sub(r'<!-- .*? -->\n?', '', t)
        for blk in body.split('\n## ')[1:]:
            nl = blk.find('\n')
            entries.append({'title': blk[:nl].strip(), 'content': blk[nl:].strip()})
        oa = s.get('official_ai') or {}
        oa.update(meta); oa['entries'] = entries
        s['official_ai'] = oa
    return s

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
        s = aggregate_md(os.path.join(CARDS, slug), s)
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
