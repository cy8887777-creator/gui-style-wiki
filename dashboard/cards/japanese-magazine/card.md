---
id: japanese-magazine
zh: 日系杂志风
en: Japanese Magazine
family: swiss-minimal
era: 2010s
mode: light
tags: ["网格", "低饱和", "高对比"]
best_for: ["生活方式品牌", "书店出版", "杂志化电商", "摄影集"]
avoid_for: ["游戏娱乐", "大促页面"]
source: known
fp: {"圆角": "0", "阴影": "无", "色数": "黑白+1 红", "渐变": "禁", "网格": "细线可见", "密度": "高但透气"}
colors: [{"h": "#F7F6F2", "name": "志纸白", "use": "底"}, {"h": "#2B2B2B", "name": "活字黑", "use": "文字"}, {"h": "#D0342C", "name": "朱印红", "use": "标签点缀"}]
cover: {"t": "jmaga", "bg": "#F7F6F2", "fg": "#2B2B2B", "ac": "#D0342C", "x2": "#D0342C"}
gui_tier: main
heat: 3.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/japanese-magazine/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/japanese-magazine/mobile.html"}
---

# 日系杂志风（Japanese Magazine）

> 家族：swiss-minimal · 年代：2010s · 通用性：通用

## 1 一句话

日系杂志风（Japanese Magazine）：竖排大字压网格——密密麻麻，但每个字都喘着气。

## 2 家族层

- **年代**：2010s
- **来历与演化**：讲谈社《POPEYE》（1976-）与《BRUTUS》确立的 City Boy 排版体系：网格严谨、竖排标题、注音假名小字、余白大方；杉本贵人等艺术总监的「杂志 grammar」影响整个东亚设计教育（台湾《诚品阅读》、中国独立杂志模仿）。
- **vs swiss-style**：同是网格信条：瑞士冷峻客观；日系多竖排与假名注音的呼吸感
- **vs editorial**：欧美杂志重大图叙事；日系重文字密度与细线秩序

## 3 GUI 实现层

- **结构**：细线网格：12 栏细分割线可见 + 竖排大标题 + 密集小字注（假名注音式）+ 留白照片；角标/标签贴纸。
- **字体**：明朝体标题（竖排）+ 黑体小字（9-10px）+ 假名注音；中西混排严格基线。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#F7F6F2` | 志纸白 | 底 |
| `#2B2B2B` | 活字黑 | 文字 |
| `#D0342C` | 朱印红 | 标签点缀 |
- **动效**：翻页感轻扫、图片淡入；克制如纸。
- **不要**：不要粗黑重线、不要大色块、不要破坏网格（细线是骨架）。
- **素材方针**：志纸、细线、竖排、贴纸标签、大量小字。

**适用品类**：生活方式品牌、书店出版、杂志化电商、摄影集

**避开品类**：游戏娱乐、大促页面

## 4 机器层

指纹速览：圆角 0 · 阴影 无 · 色数 黑白+1 红 · 渐变 禁 · 网格 细线可见 · 密度 高但透气

## 5 血统

- 来源状态：`known`
- 血统说明：《POPEYE》/《BRUTUS》City Boy 排版体系（1976-）；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用日系杂志风（Japanese Magazine）排版设计：志纸白底 #F7F6F2 细线网格可见，竖排明朝体大字「暮らしの本」压右侧，密集 9px 黑体小字分行如假名注音，左上朱红 #D0342C 标签贴角与红圆点收尾；信息密但留白透气。像在原宿书店站着看完一整本《POPEYE》。
```

**负面约束**：不要粗黑重线、不要大色块、不要破坏网格（细线是骨架）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/japanese-magazine/web.html`
- 移动演示（mobile）：`demos/japanese-magazine/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/japanese-magazine-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

