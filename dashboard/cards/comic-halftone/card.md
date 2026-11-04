---
id: comic-halftone
zh: 美式漫画
en: Comic / Halftone
family: postmodern-pop
era: 1960s
mode: light
tags: ["高对比", "拼贴", "网点", "粗描边", "拟声词"]
best_for: ["潮牌联名", "漫画IP活动", "青年向内容", "游戏技能反馈"]
avoid_for: ["奢侈品", "极简工具"]
source: known
fp: ["圆角 格框直角", "格间白边沟槽", "描边 粗黑墨线", "阴影 网点错位实色影", "色数 四色印刷高饱和", "渐变 禁网点替代", "集中线放射向焦点", "拟声词星爆斜插", "漫画体全大写描边", "按格序硬切闪现"]
colors: [{"h": "#F5C542", "name": "网点黄", "use": "天空"}, {"h": "#E8402A", "name": "印刷红", "use": "主体"}, {"h": "#141414", "name": "墨线黑", "use": "描边"}]
cover: {"t": "comic", "bg": "#F5C542", "fg": "#141414", "ac": "#E8402A"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/comic-halftone/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/comic-halftone/mobile.html"}
---

# 美式漫画（Comic / Halftone）

> 家族：postmodern-pop · 年代：1960s · 通用性：个性

## 1 一句话

美式漫画（Comic / Halftone）：粗线网点加集中线——每一格都自带「BAM!」的音效。

## 2 家族层

- **年代**：1960s
- **来历与演化**：1960s 漫威/DC 黄金印刷工艺：四色印刷的 Ben-Day 网点（Lichtenstein 放大成名）、集中线（speed lines）、拟声词美术字。数字时代 Photoshop halftone 滤镜让它成为即用语法。
- **vs pop-art**：波普借漫画的格与点谈消费社会；漫画风是叙事本体

## 3 GUI 实现层

- **结构**：分镜格构图：白边黑框格子 + 网点天空 + 集中线 + 拟声词块；出血与破格增加动感。
- **字体**：漫画展示体（Bangers/Badaboom）全大写；拟声词粗斜带描边。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#F5C542` | 网点黄 | 天空 |
| `#E8402A` | 印刷红 | 主体 |
| `#141414` | 墨线黑 | 描边 |
- **动效**：格内元素按格序闪现、集中线放射闪动；翻页节奏。
- **不要**：不要柔和渐变（用网点）、不要细描边、不要丢掉格子框。
- **素材方针**：Ben-Day 网点、speed lines、撕纸转场、对话框。

**适用品类**：潮牌联名、漫画IP活动、青年向内容、游戏技能反馈

**避开品类**：奢侈品、极简工具

## 4 机器层

指纹速览：圆角 格框直角 · 格间白边沟槽 · 描边 粗黑墨线 · 阴影 网点错位实色影 · 色数 四色印刷高饱和 · 渐变 禁网点替代 · 集中线放射向焦点 · 拟声词星爆斜插 · 漫画体全大写描边 · 按格序硬切闪现

## 5 血统

- 来源状态：`known`
- 血统说明：漫威/DC 黄金印刷工艺与 Lichtenstein 波普放大；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用美式漫画（Comic/Halftone）风格设计：分镜格构图——白边黑粗框格子内网点天空（Ben-Day dots），印刷红 #E8402A 主体带粗黑描边，集中线放射，斜插拟声词「BAM!」漫画体全大写描边字；四色印刷高饱和，中间调用网点不用渐变；按格序闪现动效。每一格都自带音效。
```

**负面约束**：不要柔和渐变（用网点）、不要细描边、不要丢掉格子框。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/comic-halftone/web.html`
- 移动演示（mobile）：`demos/comic-halftone/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/comic-halftone-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

