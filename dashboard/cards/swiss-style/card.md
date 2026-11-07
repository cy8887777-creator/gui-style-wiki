---
id: swiss-style
zh: 瑞士风格
en: Swiss Style / International Typographic Style
family: swiss-minimal
era: 1950s
mode: both
tags: ["网格", "大量留白", "禁渐变", "无阴影", "直角", "高对比"]
best_for: ["企业官网", "文档站", "博物馆", "咨询报告"]
avoid_for: ["儿童产品", "娱乐应用", "情感化品牌"]
source: csv
fp: ["网格 12栏咬合", "字体 单族新怪诞", "字号 超大对极小", "对齐 左对齐右不齐", "色数 黑白+一点红", "渐变 禁", "阴影 无", "圆角 直角至2px", "图形 几何形细线纪实照", "密度 中低", "动效 纸不动"]
colors: [{"h": "#111111", "name": "墨黑", "use": "标题与正文"}, {"h": "#FFFFFF", "name": "纸白", "use": "大面积底色"}, {"h": "#DA291C", "name": "瑞士红", "use": "唯一强调色"}]
cover: {"t": "swiss", "bg": "#F7F5F0", "fg": "#141414", "ac": "#DA291C"}
gui_tier: main
heat: 9.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/swiss-style/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/swiss-style/mobile.html"}
---

# 瑞士风格（Swiss Style / International Typographic Style）

> 家族：swiss-minimal · 年代：1950s · 通用性：通用

## 1 一句话

瑞士风格（Swiss Style）：用看不见的网格统治一切的秩序美学——像一张 1950 年代的瑞士海报，冷静到极致。

## 2 家族层

- **年代**：1950s
- **来历与演化**：1920 年代包豪斯与「新排版」运动的后代，1950 年代在瑞士巴塞尔与苏黎世成形（Müller-Brockmann、Ruder 确立网格系统），后成为全球企业与信息设计的默认语言。进入 GUI 时代后，它是文档站、企业官网与现代后台审美的直系祖先。
- **vs minimalism**：极简做减法可以没有网格；瑞士必须有栏式网格与模块化结构
- **vs swiss-modernism-2**：2.0 是它的网页时代变体：字号更大、留白更狠，本质同源

## 3 GUI 实现层

- **结构**：12 栏网格统摄全页，模块化排版；大量留白；不对称但平衡；信息层级用位置与字号表达，不用装饰。
- **字体**：Helvetica Neue / Inter / 思源黑体——单一无衬线字族走天下，靠字重（400/700）与字号拉开层级；数字与正文同族。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#111111` | 墨黑 | 标题与正文 |
| `#FFFFFF` | 纸白 | 大面积底色 |
| `#DA291C` | 瑞士红 | 唯一强调色 |
- **动效**：克制：150-250ms 的淡入与色彩过渡。页面如纸，不滑、不弹、不视差。
- **不要**：不要装饰性图形、渐变、大圆角、居中排版、多于一个的强调色。
- **素材方针**：摄影用客观纪实风或几何抽象；图标细线统一；插画克制到近乎没有。

**适用品类**：企业官网、文档站、博物馆、咨询报告

**避开品类**：儿童产品、娱乐应用、情感化品牌

## 4 机器层

指纹速览：网格 12栏咬合 · 字体 单族新怪诞 · 字号 超大对极小 · 对齐 左对齐右不齐 · 色数 黑白+一点红 · 渐变 禁 · 阴影 无 · 圆角 直角至2px · 图形 几何形细线纪实照 · 密度 中低 · 动效 纸不动

## 5 血统

- 来源状态：`csv`
- 血统说明：ui-ux-pro-max styles.csv #1（Minimalism & Swiss Style）提供机器层数据；家族层与判别参考设计史通识及《设计风小课》01 期。

## 6 提示词集

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/swiss-style/web.html`
- 移动演示（mobile）：`demos/swiss-style/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/swiss-style-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

