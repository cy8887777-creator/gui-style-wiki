---
id: notion-style
zh: Notion 文档风
en: Notion-style
family: grid-module
era: 2020s
mode: light
tags: ["小圆角", "无阴影", "低饱和", "网格"]
best_for: ["文档工具", "知识库", "协作产品", "个人主页"]
avoid_for: ["营销首页", "游戏娱乐", "儿童/低龄教育产品"]
source: known
fp: {"圆角": "3-6px", "阴影": "无", "色数": "黑白+点睛", "渐变": "禁", "容器": "弱", "密度": "中"}
colors: [{"h": "#FFFFFF", "name": "纸白", "use": "底"}, {"h": "#37352F", "name": "暖黑", "use": "文字"}, {"h": "#2EAADC", "name": "点睛蓝", "use": "链接与选中"}]
cover: {"t": "doc", "bg": "#F7F6F3", "fg": "#37352F", "ac": "#2EAADC"}
gui_tier: main
heat: 6.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/notion-style/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/notion-style/mobile.html"}
---

# Notion 文档风（Notion-style）

> 家族：grid-module · 年代：2020s · 通用性：通用

## 1 一句话

Notion 文档风（Notion-style）：一块白纸，内容是随手拖动的积木——文档工具的当代默认长相。

## 2 家族层

- **年代**：2020s
- **来历与演化**：Notion（2016-2020 爆发）确立的块编辑器范式衍生出的视觉语言：文字黑 #37352F、纸白 #FFFFFF、点睛蓝、随手 emoji、slash 命令。被 Obsidian、飞书文档等一众工具跟随，成为「文档工具审美」的代名词。
- **vs editorial**：编辑排版重版式礼仪；Notion 风反礼仪——怎么快怎么来

## 3 GUI 实现层

- **结构**：单栏流式块堆叠：H1/H2/正文/列表/勾选/引用/数据库视图皆为「块」；缩进即层级。
- **字体**：ui-sans（系统默认感）：Inter / 苹方；标题 600 黑、正文 400；刻意「不像设计过」。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#FFFFFF` | 纸白 | 底 |
| `#37352F` | 暖黑 | 文字 |
| `#2EAADC` | 点睛蓝 | 链接与选中 |
- **动效**：块拖拽的吸附、勾选打勾动效、弹层淡入——功能性微动效，无装饰动效。
- **不要**：不要重容器（卡片海/大阴影）、不要品牌大色块、不要居中排版。
- **素材方针**：行内 emoji 与小贴图是合法装饰（内容的一部分）；配图少而小。

**适用品类**：文档工具、知识库、协作产品、个人主页

**避开品类**：营销首页、游戏娱乐、儿童/低龄教育产品

## 4 机器层

指纹速览：圆角 3-6px · 阴影 无 · 色数 黑白+点睛 · 渐变 禁 · 容器 弱 · 密度 中

## 5 血统

- 来源状态：`known`
- 血统说明：Notion 产品语言提炼；styles.csv #38 提及 Notion-style interfaces 佐证；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用 Notion 文档风设计：暖白纸面 #FFFFFF、暖黑文字 #37352F，单栏流式「块」结构（标题/正文/待办勾选/引用/简单表格），缩进表达层级；几乎无边框阴影，系统感无衬线字体；蓝色 #2EAADC 只给链接与选中；轻微的拖拽与打勾微动效。像一张聪明的白纸，轻快随性。
```

**负面约束**：不要重容器（卡片海/大阴影）、不要品牌大色块、不要居中排版。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/notion-style/web.html`
- 移动演示（mobile）：`demos/notion-style/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/notion-style-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

