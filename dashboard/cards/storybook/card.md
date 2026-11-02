---
id: storybook
zh: 童话绘本
en: Storybook
family: nature-wellness
era: 2010s
mode: light
tags: ["手绘", "低饱和", "大圆角"]
best_for: ["儿童教育", "睡前故事", "亲子阅读", "童书出版"]
avoid_for: ["硬核工具", "金融"]
source: known
fp: ["线稿 铅笔感抖动断续", "上色 水彩湿画留水痕", "阴影 铅笔排线", "色数 暖 3-4 色", "底色 书页米纸带纸纹", "形象 圆润稚拙小屋动物", "字体 手写童书体双轨", "构图 翻开双页·图注置底", "动效 翻页·线描生长", "密度 低"]
colors: [{"h": "#FDF8EE", "name": "书页米", "use": "底"}, {"h": "#E8956D", "name": "绘本橘", "use": "主形"}, {"h": "#C0392B", "name": "故事红", "use": "线描强调"}, {"h": "#F2B705", "name": "灯黄", "use": "月亮"}]
cover: {"t": "storybook", "bg": "#FDF8EE", "fg": "#4A5568", "ac": "#E8956D", "x2": "#C0392B", "x3": "#F2B705"}
gui_tier: na
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/storybook/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/storybook/mobile.html"}
---

# 童话绘本（Storybook）

> 家族：nature-wellness · 年代：2010s · 通用性：特殊

## 1 一句话

童话绘本（Storybook）：手绘小屋加一句 once upon a time——界面是一页翻开的旧童话。

## 2 家族层

- **年代**：2010s
- **来历与演化**：绘本传统（Sendak《野兽国》、ESO escape？——可靠谱系：Maurice Sendak、Arnold Lobel 的手绘叙事传统）+ 儿童应用插画化（Khan Academy Kids、Marble Math 一代）；「storybook UI」作为儿童交互范式被 Nielsen Norman 讨论。
- **vs cottagecore**：田园是生活方式幻想；绘本是叙事页——有一点点故事性

## 3 GUI 实现层

- **结构**：翻开的双页/手绘场景框：手绘线描 + 水彩上色 + 文字气泡；翻页动效组织流程。
- **字体**：手写衬线（Georgia Italic 童书感）+ 圆体中文（站酷快乐体）；像大人念给孩子听的字。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#FDF8EE` | 书页米 | 底 |
| `#E8956D` | 绘本橘 | 主形 |
| `#C0392B` | 故事红 | 线描强调 |
| `#F2B705` | 灯黄 | 月亮 |
- **动效**：翻页、手绘线描生长、元素从书页里弹出。
- **不要**：不要精密矢量感（要手绘抖动）、不要暗黑色、不要复杂信息层级。
- **素材方针**：铅笔线稿、水彩、纸纹、书脊、贴纸。

**适用品类**：儿童教育、睡前故事、亲子阅读、童书出版

**避开品类**：硬核工具、金融

## 4 机器层

指纹速览：线稿 铅笔感抖动断续 · 上色 水彩湿画留水痕 · 阴影 铅笔排线 · 色数 暖 3-4 色 · 底色 书页米纸带纸纹 · 形象 圆润稚拙小屋动物 · 字体 手写童书体双轨 · 构图 翻开双页·图注置底 · 动效 翻页·线描生长 · 密度 低

## 5 血统

- 来源状态：`known`
- 血统说明：绘本传统（Sendak 等）与儿童应用插画化；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用童话绘本（Storybook）风格设计：书页米底 #FDF8EE，手绘线描（深灰铅笔感）+ 水彩上色的场景（绘本橘 #E8956D 小屋、故事红 #C0392B 线描、灯黄 #F2B705 月亮），书本中缝翻开构图，斜体「once upon a time」开场；翻页与线描生长动效。翻开一本旧童话——下一页有会说话的兔子。
```

**负面约束**：不要精密矢量感（要手绘抖动）、不要暗黑色、不要复杂信息层级。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/storybook/web.html`
- 移动演示（mobile）：`demos/storybook/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/storybook-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

