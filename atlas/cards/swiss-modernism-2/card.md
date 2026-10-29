---
id: swiss-modernism-2
zh: 瑞士现代主义 2.0
en: Swiss Modernism 2.0
family: swiss-minimal
era: 2020s
mode: both
tags: ["网格", "大量留白", "禁渐变", "高对比"]
best_for: ["开发者产品", "技术品牌", "设计工作室", "作品集"]
avoid_for: ["亲子内容", "休闲消费"]
source: csv
fp: {"圆角": "0-4px", "阴影": "无", "色数": "2-3", "渐变": "禁", "字号对比": "极大", "密度": "低"}
colors: [{"h": "#111111", "name": "碳黑", "use": "底或文字"}, {"h": "#F5F5F3", "name": "冷白", "use": "文字或底"}, {"h": "#DA291C", "name": "信号红", "use": "唯一强调"}]
cover: {"t": "swiss", "bg": "#111111", "fg": "#F5F5F3", "ac": "#DA291C"}
gui_tier: main
heat: 5.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/swiss-modernism-2/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/swiss-modernism-2/mobile.html"}
---

# 瑞士现代主义 2.0（Swiss Modernism 2.0）

> 家族：swiss-minimal · 年代：2020s · 通用性：通用

## 1 一句话

瑞士现代主义 2.0（Swiss Modernism 2.0）：瑞士海报的当代网页版——网格还是那个网格，胆子更大了。

## 2 家族层

- **年代**：2020s
- **来历与演化**：CSV #50 记录的当代变体：2010s 末起在开发者工具与加密产品官网流行——把 1950s 的网格语法与超大 display 字号、暗色模式结合。
- **vs swiss-style**：同族祖孙：2.0 字号更大、留白更极端、常见暗色；老瑞士以纸白为正统
- **vs big-typography**：大字排版只管字大；2.0 的字大必须同时咬合网格

## 3 GUI 实现层

- **结构**：12 栏网格 + 数学比率间距（8 的倍数）；用细规则线与留白分区，不用卡片容器。
- **字体**：Neue Haas / Inter / Space Grotesk，标题可到 96px+；字距收紧。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#111111` | 碳黑 | 底或文字 |
| `#F5F5F3` | 冷白 | 文字或底 |
| `#DA291C` | 信号红 | 唯一强调 |
- **动效**：几乎不动；至多细线展开与文字淡入。
- **不要**：不要卡片阴影、不要圆角容器、不要第二强调色。
- **素材方针**：技术线稿、抽象几何、等宽注释文字。

**适用品类**：开发者产品、技术品牌、设计工作室、作品集

**避开品类**：亲子内容、休闲消费

## 4 机器层

指纹速览：圆角 0-4px · 阴影 无 · 色数 2-3 · 渐变 禁 · 字号对比 极大 · 密度 低

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #50（Swiss Modernism 2.0）；「开发者产品流行」脉络为补写待核验。

## 6 提示词集

### 旧版九槽提示词

```
用瑞士现代主义 2.0 风格设计：严格网格与数学间距，深底白字或纸白底黑字，唯一强调色红 #DA291C；超大 display 标题（96px 级）配等宽小注释，细规则线分区，不用卡片容器；Inter/Neue Haas，字距收紧；几乎无动效。锋利、理性、工程师气质。
```

**负面约束**：不要卡片阴影、不要圆角容器、不要第二强调色。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/swiss-modernism-2/web.html`
- 移动演示（mobile）：`demos/swiss-modernism-2/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/swiss-modernism-2-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

