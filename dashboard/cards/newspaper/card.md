---
id: newspaper
zh: 报纸风
en: Newspaper / Print-inspired
family: swiss-minimal
era: 2010s
mode: light
tags: ["网格", "高对比", "禁渐变"]
best_for: ["新闻聚合", "期刊档案", "个人日报", "长文索引"]
avoid_for: ["移动端浅阅读", "儿童"]
source: known
fp: ["圆角 0", "阴影 无", "色数 2-3", "渐变 禁", "密度 极高", "栏式 4-6 栏"]
colors: [{"h": "#141414", "name": "油墨黑", "use": "全部文字"}, {"h": "#FDFDFB", "name": "新闻纸", "use": "底"}, {"h": "#B3261E", "name": "题花红", "use": "要闻标引"}]
cover: {"t": "news", "bg": "#FDFDFB", "fg": "#141414", "ac": "#B3261E"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/newspaper/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/newspaper/mobile.html"}
---

# 报纸风（Newspaper / Print-inspired）

> 家族：swiss-minimal · 年代：2010s · 通用性：个性

## 1 一句话

报纸风（Newspaper）：像打开一份严肃日报——密密麻麻的栏，粗黑标题，读起来就觉得自己在获取重要信息。

## 2 家族层

- **年代**：2010s
- **来历与演化**：报纸版式三百年的惯例（栏式、题花、字级 hierarchy）在网页上被 The New York Times、诸多独立刊物复兴；中文语境里的「数字报刊」同源。
- **vs editorial**：杂志更松弛优雅重图文节奏；报纸更密更正更「当日」
- **vs swiss-style**：瑞士疏朗客观；报纸密排、层级靠字号粗细而非留白

## 3 GUI 实现层

- **结构**：4-6 栏密排网格；粗报头 + 细栏线 + 栏间分隔；标题字号差大（报头 48px vs 栏题 15px）。
- **字体**：报头衬线特粗（Songti/Noto Serif 900）或黑体特粗；正文衬线小号；注释小型大写。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#141414` | 油墨黑 | 全部文字 |
| `#FDFDFB` | 新闻纸 | 底 |
| `#B3261E` | 题花红 | 要闻标引 |
- **动效**：不要动。报纸不动是尊严。（至多 hover 下划线）
- **不要**：不要圆角卡片、不要彩色底块、不要稀疏留白——密是它的美德。
- **素材方针**：新闻摄影、黑白或单色处理；图表做成印刷风。

**适用品类**：新闻聚合、期刊档案、个人日报、长文索引

**避开品类**：移动端浅阅读、儿童

## 4 机器层

指纹速览：圆角 0 · 阴影 无 · 色数 2-3 · 渐变 禁 · 密度 极高 · 栏式 4-6 栏

## 5 血统

- 来源状态：`known`
- 血统说明：报纸版式惯例转译；CSV 无直接条目，待核验。

## 6 提示词集

### 旧版九槽提示词

```
用报纸风（Newspaper）排版设计：4-6 栏密排网格，粗黑报头、细栏线、字号分级严格的标题体系；新闻纸白 #FDFDFB、油墨黑 #141414、题花红 #B3261E 只标要闻；正文衬线两端对齐，信息密度高、留白极省；无动效无圆角。像一份严肃日报的头版。
```

**负面约束**：不要圆角卡片、不要彩色底块、不要稀疏留白——密是它的美德。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/newspaper/web.html`
- 移动演示（mobile）：`demos/newspaper/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/newspaper-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

