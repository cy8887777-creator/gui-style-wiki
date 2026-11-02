---
id: sketch-wireframe
zh: 手绘线框
en: Sketch / Wireframe
family: postmodern-pop
era: 2010s
mode: light
tags: ["手绘", "无阴影", "等宽字"]
best_for: ["需求评审", "早期原型", "工作坊白板", "教学演示", "设计工具官网/原型工具营销"]
avoid_for: ["正式交付物", "营销物料"]
source: known
fp: ["线条 故意抖动", "线条 重复描不重合", "占位 波浪线与叉框", "字体 手写体标注", "色数 单色铅笔稿", "批注 红色仅涂改", "阴影 无纸面平", "对齐 留手绘偏差"]
colors: [{"h": "#FBF9F2", "name": "稿纸米", "use": "底"}, {"h": "#3A3A3A", "name": "铅笔灰", "use": "全部线条"}]
cover: {"t": "wire", "bg": "#FBF9F2", "fg": "#3A3A3A", "ac": "#3A3A3A", "x2": "#3A3A3A"}
gui_tier: pers
heat: 4.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/sketch-wireframe/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/sketch-wireframe/mobile.html"}
---

# 手绘线框（Sketch / Wireframe）

> 家族：postmodern-pop · 年代：2010s · 通用性：个性

## 1 一句话

手绘线框（Sketch / Wireframe）：界面还没生出来——先用铅笔把骨架画给你看。

## 2 家族层

- **年代**：2010s
- **来历与演化**：纸笔原型是交互设计的千年老传统；2008 年 Balsamiq Mockups 把「手绘感线框」工具化并确立美学：故意的手绘抖动线防止客户误把线框当设计稿。Excalidraw（2020）把这套语言搬上白板工具。
- **vs notion-style**：Notion 是完成态文档；线框是未完成态草图——一个交付一个讨论
- **vs blueprint**：蓝图是精确制图；手绘线框是故意的不精确

## 3 GUI 实现层

- **结构**：盒线图语法：矩形=容器、圆=头像、波浪线=文字、叉框=图片；标注手写批注与箭头。
- **字体**：手写体标注（Segoe Print/Comic 类）+ 草书标题；正文位置用波浪线代替。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#FBF9F2` | 稿纸米 | 底 |
| `#3A3A3A` | 铅笔灰 | 全部线条 |
- **动效**：线条按手绘顺序生长；纸面微转。几乎静止。
- **不要**：不要上色、不要精确对齐（抖动是身份）、不要真实质感。
- **素材方针**：纸纹、铅笔颗粒、便签、回形针。

**适用品类**：需求评审、早期原型、工作坊白板、教学演示、设计工具官网/原型工具营销

**避开品类**：正式交付物、营销物料

## 4 机器层

指纹速览：线条 故意抖动 · 线条 重复描不重合 · 占位 波浪线与叉框 · 字体 手写体标注 · 色数 单色铅笔稿 · 批注 红色仅涂改 · 阴影 无纸面平 · 对齐 留手绘偏差

## 5 血统

- 来源状态：`known`
- 血统说明：Balsamiq（2008）确立语言 + Excalidraw（2020）延续；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用手绘线框（Sketch/Wireframe）风格设计：米白稿纸 #FBF9F2，铅笔灰 #3A3A3A 线条——矩形框容器、圆圈头像、波浪线占位文字、叉框占位图片，故意手绘抖动不精确；手写体标注与箭头批注；线条按手绘顺序生长。用「未完成感」把讨论聚焦在结构上。
```

**负面约束**：不要上色、不要精确对齐（抖动是身份）、不要真实质感。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/sketch-wireframe/web.html`
- 移动演示（mobile）：`demos/sketch-wireframe/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/sketch-wireframe-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

