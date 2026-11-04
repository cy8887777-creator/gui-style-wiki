---
id: exaggerated-minimalism
zh: 夸张极简
en: Exaggerated Minimalism
family: swiss-minimal
era: 2020s
mode: both
tags: ["大量留白", "高对比", "禁渐变", "巨字排版", "超粗字重"]
best_for: ["时装品牌", "建筑事务所", "艺术项目", "宣言页"]
avoid_for: ["信息密集工具", "电商列表页", "内容资讯平台"]
source: csv
fp: ["一屏一句话", "巨字 10vw 级可出血", "字重 900/400 两极", "字距收紧 -0.05em", "留白是构图材料", "黑米白底 红至多一处", "导航极小或隐藏", "图形至多一个", "小字 11px 级退角落", "平涂无阴影无渐变", "仅淡入视差微移"]
colors: [{"h": "#141414", "name": "黑", "use": "大字"}, {"h": "#F4F2ED", "name": "米白", "use": "底"}, {"h": "#DA291C", "name": "红", "use": "可选点缀"}]
cover: {"t": "bigtype", "bg": "#F4F2ED", "fg": "#141414", "ac": "#DA291C", "ch": "静"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/exaggerated-minimalism/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/exaggerated-minimalism/mobile.html"}
---

# 夸张极简（Exaggerated Minimalism）

> 家族：swiss-minimal · 年代：2020s · 通用性：个性

## 1 一句话

夸张极简（Exaggerated Minimalism）：极简主义喝了浓缩咖啡——元素更少，字更大，气势更凶。

## 2 家族层

- **年代**：2020s
- **来历与演化**：CSV #47（Exaggerated Minimalism）记录；2010s 末起由时装屋（Balenciaga 类）与建筑事务所网站定型——把极简的「少」和瑞士的「大字对比」推到生理极限。
- **vs minimalism**：极简追求舒服的空；夸张极简追求有张力的空
- **vs big-typography**：大字排版是技法；夸张极简是「大字+极少元素+奢侈留白」的整套方案

## 3 GUI 实现层

- **结构**：一屏一信息；字号 clamp(3rem,10vw,12rem)；导航缩到极小或藏起。
- **字体**：衬线或几何无衬线皆可，字重 900 与 400 两个极端；禁中间态。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#141414` | 黑 | 大字 |
| `#F4F2ED` | 米白 | 底 |
| `#DA291C` | 红 | 可选点缀 |
- **动效**：文字淡入 + 视差级微移；切换干脆。
- **不要**：不要卡片、图标堆砌、第二屏话痨——克制垮了全盘垮。
- **素材方针**：单张高质量图或纯文字；图形元素至多一个。

**适用品类**：时装品牌、建筑事务所、艺术项目、宣言页

**避开品类**：信息密集工具、电商列表页、内容资讯平台

## 4 机器层

指纹速览：一屏一句话 · 巨字 10vw 级可出血 · 字重 900/400 两极 · 字距收紧 -0.05em · 留白是构图材料 · 黑米白底 红至多一处 · 导航极小或隐藏 · 图形至多一个 · 小字 11px 级退角落 · 平涂无阴影无渐变 · 仅淡入视差微移

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #47（Exaggerated Minimalism）；时装网站脉络为补写待核验。

## 6 提示词集

### 旧版九槽提示词

```
用夸张极简（Exaggerated Minimalism）风格设计：一屏只传达一个信息，标题字号 clamp(3rem,10vw,12rem)、字重 900、字距收紧；米白底 #F4F2ED 黑字，至多一处红点缀；导航极小化；大量奢侈留白；无卡片无阴影无渐变。安静，但有压迫感。
```

**负面约束**：不要卡片、图标堆砌、第二屏话痨——克制垮了全盘垮。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/exaggerated-minimalism/web.html`
- 移动演示（mobile）：`demos/exaggerated-minimalism/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/exaggerated-minimalism-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

