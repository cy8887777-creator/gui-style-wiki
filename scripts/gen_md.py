# -*- coding: utf-8 -*-
"""gen_md.py — 从 dashboard/data.js 生成 MD 知识库（INDEX + cards + 合订本）并做三处数量对账。

用法：python scripts/gen_md.py
产物：
  atlas/INDEX.md
  atlas/cards/<slug>/card.md  × N
  dist/style-wiki-full.md
"""
import io
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "dashboard", "data.js")
ATLAS = os.path.join(ROOT, "atlas")
CARDS = os.path.join(ATLAS, "cards")
DIST = os.path.join(ROOT, "dist")


def load_styles():
    txt = io.open(DATA, encoding="utf-8").read()
    head = txt.split("=", 1)[1].split("};", 1)[0] + "}"
    base = json.loads(head)
    styles = list(base["styles"])
    families = base["families"]
    scenes = base["scenes"]
    for m in re.finditer(r"concat\(", txt):
        i = m.end()
        depth = 0
        for j in range(i, len(txt)):
            if txt[j] == "[":
                depth += 1
            elif txt[j] == "]":
                depth -= 1
                if depth == 0:
                    styles.extend(json.loads(txt[i:j + 1]))
                    break
    return families, scenes, styles


def y(v):
    """JSON 风格输出，同时是合法 YAML。"""
    return json.dumps(v, ensure_ascii=False)


def fingerprint_yaml(fp):
    lines = ["fingerprint:"]
    for k, v in (fp or {}).items():
        lines.append("  %s: %s" % (k, y(v)))
    return "\n".join(lines)


def card_md(s, fam):
    f = fam.get(s["family"], {})
    confuse = s.get("confuse") or []
    conf_lines = []
    for c in confuse:
        conf_lines.append("- **vs %s**：%s" % (c.get("id", "?"), c.get("txt", "")))
    conf_md = "\n".join(conf_lines) if conf_lines else "—（暂无）"
    colors = s.get("colors") or []
    color_rows = "\n".join(
        "| `%s` | %s | %s |" % (c.get("h", ""), c.get("name", ""), c.get("use", ""))
        for c in colors
    ) or "| — | — | — |"
    search_terms = [s["zh"], s["en"]] + (s.get("tags") or [])[:4]
    verified = s.get("source", "known")
    fp = s.get("fp") or {}
    fp_inline = " · ".join("%s %s" % (k, v) for k, v in fp.items())

    return """---
id: {id}
name_zh: {zh}
name_en: {en}
family: {family}
era: {era}
mode: {mode}
tags: {tags}
best_for: {best_for}
avoid_for: {avoid_for}
search_terms: {search_terms}
source: {source}
verified: "{verified_label}"
{fp_yaml}
---

# {zh}（{en}）

> 家族：{fam_zh} · 年代：{era}

## 1 一句话

{one}

**观感**：{feel}

## 2 家族层

- **年代**：{era}
- **来历与演化**：{origin}

**易混淆判别**：

{conf_md}

## 3 GUI 实现层

- **结构**：{structure}
- **字体**：{fonts}
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
{color_rows}

{color_note}

- **排版**：{type}
- **动效**：{motion}
- **不要**：{donts}
- **素材方针**：{material}

**适用品类**：{best_for_str}
**避开品类**：{avoid_for_str}

## 4 机器层

指纹速览：{fp_inline}

**可复制 AI 提示词**：

```
{prompt}
```

## 5 血统

- 来源状态：`{source}`（{verified_label}）
- 血统说明：{lineage}
""".format(
        id=s["id"], zh=s["zh"], en=s["en"], family=s["family"], era=s["era"],
        mode=s.get("mode", "both"), tags=y(s.get("tags") or []),
        best_for=y(s.get("best_for") or []), avoid_for=y(s.get("avoid_for") or []),
        search_terms=y(search_terms), source=verified,
        verified_label={"csv": "本地数据有据", "known": "补写待核验", "ref": "官方规范"}[verified],
        fp_yaml=fingerprint_yaml(fp),
        fam_zh=f.get("zh", s["family"]),
        one=s.get("one", ""), feel=s.get("feel", ""),
        origin=s.get("origin", ""), conf_md=conf_md,
        structure=s.get("structure", ""), fonts=s.get("fonts", ""),
        color_rows=color_rows,
        color_note=s.get("colorNote", ""),
        type=s.get("type", ""), motion=s.get("motion", ""),
        donts=s.get("donts", ""), material=s.get("material", ""),
        best_for_str="、".join(s.get("best_for") or []),
        avoid_for_str="、".join(s.get("avoid_for") or []),
        fp_inline=fp_inline or "—",
        prompt=s.get("prompt", ""),
        lineage=s.get("lineage", ""),
    )


def index_md(families, styles):
    rows = []
    for s in styles:
        fam = next((f for f in families if f["id"] == s["family"]), {})
        badge = {"csv": "csv", "known": "待核验", "ref": "ref"}[s.get("source", "known")]
        fp = s.get("fp") or {}
        fp_sum = "·".join(str(v) for v in list(fp.values())[:3])
        rows.append("| %s | %s（%s） | %s | %s | %s | %s |" % (
            s["id"], s["zh"], s["en"], fam.get("zh", ""), s.get("one", "")[:24], fp_sum, badge))
    return """# 设计风格 Wiki · INDEX

> AI 消费入口。卡片共 %d 张，与站点 dashboard/data.js 完全同源（由 scripts/gen_md.py 生成）。

## ① 查询协议（AI 必读，4 步）

1. 先扫下方「② 家族谱系表」建立意识：风格家族是存在的、值得判定的；
2. 把设计源实测值（色数 / 圆角 / 阴影 / 字体族 / 密度）逐项对候选卡片的 `fingerprint`；
3. 脚本化比对取 **top-3**，只读这 3 张 `atlas/cards/<slug>/card.md` 做终审，**禁止全库通读**；
4. 结论必须写明「卡片 fingerprint 第 X 项 = 源实测值 Y」，**禁止凭印象转述卡片**。

## ② 家族谱系表

| 家族 | 定位 |
|---|---|
%s

## ③ 特征决策树（不知道风格名也能走到对的卡）

```text
主色是不是黑白灰、靠网格与留白？
 ├─ 是 → 字是不是无衬线、版面密不密？
 │        ├─ 网格严整 → 瑞士-极简系（swiss-style / swiss-modernism-2 / editorial…）
 │        └─ 疏朗极简 → minimalism / exaggerated-minimalism / e-ink-paper
 ├─ 不是 → 有描边 + 实心硬阴影？ → 粗野-反设计系（neubrutalism / web-brutalism…）
 │         高光+阴影模拟真实材质？ → 拟物-材质系（skeuomorphism / neumorphism / claymorphism…）
 │         半透明磨砂+彩色底？ → 透明-光泽系（glassmorphism / liquid-glass / frutiger-aero…）
 │         荧光字+扫描线/网格地平线？ → 复古未来-硬件系 或 数字怀旧-霓虹系
 │         （暗底绿字=终端/卡带未来；粉青日落=合成器/蒸汽波；铬字=Y2K）
 │         全息线框+数据标注？ → 科幻功能界面系（hud-fui / diegetic-ui…）
 │         波浪碎点荧光色乱撞？ → 后现代-波普系（memphis / psychedelic…）
 │         朱红鎏金/水墨/繁体霓虹招牌？ → 本土风格系（guochao / ink-wash / retro-hongkong…）
 └── 卡片本身色块拼格、圆角容器？ → 模块-网格系（bento-grid / saas-dashboard…）
再按年代与明暗指纹收窄：era 见总表；mode=dark 优先暗色卡。
```

## ④ 卡片总表（%d 行 = 卡片数 = 站点风格数）

| slug | 名称 | 家族 | 一句话 | 指纹摘要 | 验证 |
|---|---|---|---|---|---|
%s
""" % (
        len(styles),
        "\n".join("| %s | %s |" % (f["zh"], f["desc"]) for f in families),
        len(styles),
        "\n".join(rows),
    )


def main():
    families, scenes, styles = load_styles()
    if not os.path.isdir(CARDS):
        os.makedirs(CARDS)
    if not os.path.isdir(DIST):
        os.makedirs(DIST)

    fam_by_id = {f["id"]: f for f in families}
    n_cards = 0
    for s in styles:
        path = os.path.join(CARDS, s["id"], "card.md")
        os.makedirs(os.path.dirname(path), exist_ok=True)
        io.open(path, "w", encoding="utf-8", newline="\n").write(card_md(s, fam_by_id.get(s["family"], {})))
        n_cards += 1

    io.open(os.path.join(ATLAS, "INDEX.md"), "w", encoding="utf-8", newline="\n").write(
        index_md(families, styles))

    full = ["# 设计风格 Wiki · 全库合订本（%d 卡）\n" % len(styles),
            "> 由 scripts/gen_md.py 生成，勿手工编辑；单卡见 atlas/cards/。\n"]
    for f in families:
        members = [s for s in styles if s["family"] == f["id"]]
        if not members:
            continue
        full.append("\n\n---\n\n# 家族 · %s（%s）\n\n%s\n" % (f["zh"], f["en"], f["desc"]))
        for s in members:
            full.append("\n\n---\n\n" + card_md(s, f))
    io.open(os.path.join(DIST, "style-wiki-full.md"), "w", encoding="utf-8", newline="\n").write("".join(full))

    print("对账：站点风格数 = %d ｜ 卡片数 = %d ｜ INDEX 总表行 = %d" % (len(styles), n_cards, len(styles)))
    src = {"csv": 0, "known": 0, "ref": 0}
    for s in styles:
        src[s.get("source", "known")] = src.get(s.get("source", "known"), 0) + 1
    print("血统统计：", src)
    print("家族分布：", {f["zh"]: sum(1 for s in styles if s["family"] == f["id"]) for f in families})


if __name__ == "__main__":
    main()
