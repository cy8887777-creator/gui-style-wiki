---
id: e-ink-paper
zh: E-Ink 纸感
en: E-Ink / Paper
family: swiss-minimal
era: 2020s
mode: light
tags: ["大量留白", "高对比", "禁渐变", "等宽字"]
best_for: ["阅读应用", "笔记工具", "专注写作", "数字戒断产品"]
avoid_for: ["视频娱乐", "实时数据"]
source: csv
fp: {"圆角": "0-2px", "阴影": "无", "色数": "2", "渐变": "禁", "动效": "翻页硬切", "质感": "纸纹"}
colors: [{"h": "#F5F1E6", "name": "米纸", "use": "底"}, {"h": "#2B2620", "name": "墨黑", "use": "文字"}, {"h": "#B4690E", "name": "荧光橘黄", "use": "划线标记（可选）"}]
cover: {"t": "paper", "bg": "#F5F1E6", "fg": "#2B2620", "ac": "#B4690E", "x2": "#FFE082"}
gui_tier: pers
heat: 4.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/e-ink-paper/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/e-ink-paper/mobile.html"}
---

# E-Ink 纸感（E-Ink / Paper）

> 家族：swiss-minimal · 年代：2020s · 通用性：个性

## 1 一句话

E-Ink 纸感（E-Ink / Paper）：把屏幕做回一张纸——没有反光、没有余晖，只有墨和留白。

## 2 家族层

- **年代**：2020s
- **来历与演化**：电子墨水屏（Kindle、ReMarkable）的美学反哺软件：2020s 「digital wellbeing / slow tech」运动把它变成刻意的设计选择——CSV #56 记录其指纹（无运动模糊、颗粒质感、翻页式切换）。
- **vs newspaper**：报纸密排讲当日信息量；纸感讲阅读舒适与静，密度可以很低
- **vs japanese-minimal**：日式留白讲禅意构图；纸感讲墨水与纸张的物质仿真

## 3 GUI 实现层

- **结构**：单栏阅读流为主；分区用纸的物理逻辑（折叠、撕边、装订线）而非 UI 卡片。
- **字体**：衬线正文（Noto Serif / 思源宋）+ 等宽注释；墨色黑而非纯黑（#1A1A1A 级）。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#F5F1E6` | 米纸 | 底 |
| `#2B2620` | 墨黑 | 文字 |
| `#B4690E` | 荧光橘黄 | 划线标记（可选） |
- **动效**：翻页式切换（无余晖的硬切换）、墨水刷新感抖动；禁平滑滚动光晕。
- **不要**：不要渐变、不要发光、不要彩色照片（做旧成单色）。
- **素材方针**：纸纹颗粒 overlay、手写批注、单色图像。

**适用品类**：阅读应用、笔记工具、专注写作、数字戒断产品

**避开品类**：视频娱乐、实时数据

## 4 机器层

指纹速览：圆角 0-2px · 阴影 无 · 色数 2 · 渐变 禁 · 动效 翻页硬切 · 质感 纸纹

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #56（E-Ink / Paper）；slow tech 运动脉络为补写待核验。

## 6 提示词集

### 旧版九槽提示词

```
用 E-Ink 纸感风格设计：米纸底 #F5F1E6、墨黑 #2B2620 文字，衬线正文 18px 行高 2.0；纸纹颗粒质感覆盖，切换用无余晖的翻页硬切（像电子墨水刷新）；荧光橘黄划线为唯一强调；无渐变无发光无彩色照片。把屏幕做回一张安静的纸。
```

**负面约束**：不要渐变、不要发光、不要彩色照片（做旧成单色）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/e-ink-paper/web.html`
- 移动演示（mobile）：`demos/e-ink-paper/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/e-ink-paper-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

