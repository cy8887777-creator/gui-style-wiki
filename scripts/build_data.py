# build_data.py — v3 索引化架构
# 真源分层：card.json=索引层真源（筛选字段+元数据+数据指针）；<slug>/*.domain.js=数据域真源；*.md=人读副本（派生）
# 本脚本职责：校验索引+域完整性 → 生成 manifest.js（筛选索引缓存）
# 写入前保护：工作区有未提交的 cards/产物改动 → 拒绝构建先报人
# 注意：不再生成 data.bundle.js（域 js 由页面按需 script 加载，file:// 与 https 同路径）
import json, io, os, sys, subprocess
sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
BASE = r'C:/Users/admin/Desktop/design-style-wiki'
CARDS = BASE + r'/dashboard/cards'
DASH = BASE + r'/dashboard'
LIGHT = ['id','zh','en','family','era','mode','tags','best_for','avoid_for','gui_tier','heat','scene','source','verified','fp','colors','cover','summary','one','platforms','feel','evolves_from','official_site']
DOMAINS = ['prompt','gui','cases','official','resources','gen']

def guard():
    r = subprocess.run(['git', '-C', BASE, 'status', '--porcelain'], capture_output=True, text=True, encoding='utf-8', errors='replace')
    dirty = [l for l in (r.stdout or '').split('\n') if l.strip() and ('cards/' in l or 'manifest' in l)]
    if dirty:
        return '工作区有未提交的 cards/改动（先 commit 固化再构建）:\n    ' + '\n    '.join(dirty[:5])
    return None

def main():
    reason = guard()
    if reason:
        print('[拒绝构建] ' + reason)
        sys.exit(2)
    styles = []
    warns = 0
    for slug in sorted(os.listdir(CARDS)):
        d = os.path.join(CARDS, slug)
        p = os.path.join(d, 'card.json')
        if not os.path.exists(p):
            continue
        s = json.load(open(p, encoding='utf-8'))
        s['id'] = slug
        # 域完整性校验
        missing = [dm for dm in DOMAINS if not os.path.exists(os.path.join(d, dm + '.domain.js'))]
        if missing:
            print(f'  [提示] {slug} 缺域文件: {",".join(missing)}（该域渲染为空）')
            warns += 1
        styles.append(s)
    styles.sort(key=lambda s: -(s.get('heat') if isinstance(s.get('heat'), (int, float)) else 0))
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
    print(f'build v3: {len(styles)} 卡索引校验完成（缺域警告 {warns}）→ manifest.js（索引缓存）')
    print('bundle 已退役：详情页数据由 cards/<slug>/*.domain.js 按需 script 加载')

if __name__ == '__main__':
    main()
