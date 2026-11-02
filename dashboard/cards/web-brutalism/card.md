---
id: web-brutalism
zh: 网页粗野主义
en: Web Brutalism
family: brutalist
era: 2010s
mode: both
tags: ["直角", "高对比", "等宽字", "无阴影"]
best_for: ["艺术项目", "独立杂志", "Counter-culture 品牌", "技术博客"]
avoid_for: ["大众消费产品", "企业官网", "无障碍存疑场景慎用"]
source: csv
fp: ["圆角 0", "阴影 无", "渐变 禁", "色数 浏览器默认+单强调色", "链接 默认蓝加下划线", "字体 系统默认400/700", "允许巨型粗体标题", "文档流单列语义分节", "图标 ASCII字符顶替", "控件 原生默认保焦点环", "图片 零图或原始未处理", "动效 无过渡瞬时切换", "密度 不限定"]
colors: [{"h": "#000000", "name": "默认黑", "use": "文字"}, {"h": "#FFFFFF", "name": "默认白", "use": "底"}, {"h": "#0000EE", "name": "链接蓝", "use": "未访问链接"}, {"h": "#FF0000", "name": "警示红", "use": "强调"}]
cover: {"t": "rawbrutal", "bg": "#FFFFFF", "fg": "#000000", "ac": "#FF0000"}
gui_tier: pers
heat: 2.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/web-brutalism/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/web-brutalism/mobile.html"}
---

# 网页粗野主义（Web Brutalism）

> 家族：brutalist · 年代：2010s · 通用性：个性

## 1 一句话

网页粗野主义（Web Brutalism）：页面不装修了——Times 字体、蓝链接、默认按钮，网页的裸体展览。

## 2 家族层

- **年代**：2010s
- **来历与演化**：名字借自建筑粗野主义（raw concrete = raw HTML）；2014 年前后由 Balenciaga 官网、Craigslist 审美再评价与独立设计圈（User-Interfaces 007 等）推动成潮。CSV #4 记录其指纹（0px 圆角、700+ 粗体、无过渡）。
- **vs neubrutalism**：新粗野补了彩色、描边和实心影，糙得工整；网页粗野连工整都拒绝
- **vs anti-design**：反设计故意做错（错位、破图、乱码）；粗野只是不装饰，并没做错

## 3 GUI 实现层

- **结构**：浏览器默认流式布局；HTML 语义元素直接裸奔（hr、table、blockquote）；偶发巨型字与溢出。
- **字体**：Times New Roman / Courier / Arial——系统默认字体即正义。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#000000` | 默认黑 | 文字 |
| `#FFFFFF` | 默认白 | 底 |
| `#0000EE` | 链接蓝 | 未访问链接 |
| `#FF0000` | 警示红 | 强调 |
- **动效**：无。或故意卡顿的 hover 变色（无过渡）。
- **不要**：不要圆角、阴影、渐变、动画、图片精修——任何「设计过」的痕迹。
- **素材方针**：无图或故意低质图（马赛克、裁切错误）；纯文本与 ASCII 装饰。

**适用品类**：艺术项目、独立杂志、Counter-culture 品牌、技术博客

**避开品类**：大众消费产品、企业官网、无障碍存疑场景慎用

## 4 机器层

指纹速览：圆角 0 · 阴影 无 · 渐变 禁 · 色数 浏览器默认+单强调色 · 链接 默认蓝加下划线 · 字体 系统默认400/700 · 允许巨型粗体标题 · 文档流单列语义分节 · 图标 ASCII字符顶替 · 控件 原生默认保焦点环 · 图片 零图或原始未处理 · 动效 无过渡瞬时切换 · 密度 不限定

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #4（Brutalism）；建筑粗野主义借名与 2014 潮流脉络为通识。

## 6 提示词集

### 旧版九槽提示词

```
用网页粗野主义（Web Brutalism）风格设计：浏览器默认样式直接裸奔——Times New Roman、蓝色下划线链接 #0000EE、无圆角无阴影无过渡无渐变；HTML 语义元素直接使用（表格线、分隔线）；至多一个刺眼强调色红 #FF0000；允许巨型系统粗体字制造冲突。拒绝装修，展示网页的裸体。注意：糙但不是坏——内容结构必须完整可读。
```

**负面约束**：不要圆角、阴影、渐变、动画、图片精修——任何「设计过」的痕迹。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/web-brutalism/web.html`
- 移动演示（mobile）：`demos/web-brutalism/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/web-brutalism-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

