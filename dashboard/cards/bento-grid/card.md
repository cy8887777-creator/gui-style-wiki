---
id: bento-grid
zh: Bento 网格
en: Bento Grid
family: grid-module
era: 2020s
mode: both
tags: ["大圆角", "网格", "柔影", "大量留白"]
best_for: ["产品营销页", "个人主页", "功能总览", "数据摘要"]
avoid_for: ["长文阅读", "复杂数据表格"]
source: csv
fp: ["大小格跨行跨列拼合", "一格一事", "间距 12-16px 等距", "圆角 14-20px", "阴影 柔影", "格底深浅交替", "色数 低饱和+1 强调", "密度 饱满不挤", "动效 微放大+逐格淡入"]
colors: [{"h": "#F5F5F3", "name": "暖灰白", "use": "页面底"}, {"h": "#1D1D1F", "name": "近黑", "use": "文字与深色格"}, {"h": "#0A84FF", "name": "苹果蓝", "use": "重点格与数据高亮"}]
cover: {"t": "bento", "bg": "#F5F5F3", "fg": "#1D1D1F", "ac": "#0A84FF"}
gui_tier: main
heat: 6.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/bento-grid/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/bento-grid/mobile.html"}
---

# Bento 网格（Bento Grid）

> 家族：grid-module · 年代：2020s · 通用性：通用

## 1 一句话

Bento 网格（Bento Grid）：把界面装进便当盒——大格装主角，小格放佐料，一格一事。

## 2 家族层

- **年代**：2020s
- **来历与演化**：名字来自日语便当盒的分区隐喻；2022-2023 年由 Apple 官网页面与 Linear 等产品页带火，CSV 中 #39/#53 两条同族变体并为一卡。它是网格系统在卡片时代的圆角化后代。
- **vs swiss-style**：瑞士网格是排版骨架不装卡片；Bento 每格都是独立圆角容器

## 3 GUI 实现层

- **结构**：CSS Grid 异构拼格：先定 4-6 列骨架，跨行跨列造大小格；格间距统一 12-16px；重要内容占大格（视觉权重=面积）。
- **字体**：SF Pro Display / Inter / MiSans——系统无衬线；格内标题 18-22px，注释 12px。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#F5F5F3` | 暖灰白 | 页面底 |
| `#1D1D1F` | 近黑 | 文字与深色格 |
| `#0A84FF` | 苹果蓝 | 重点格与数据高亮 |
- **动效**：hover scale 1.02 + 阴影加深；入场时逐格淡入上浮（stagger 40ms）。不要飞入旋转。
- **不要**：不要打破等距、不要一格塞多事、不要全部格子同大小（节奏感就没了）。
- **素材方针**：格内用真实截图、3D 渲染小图或抽象渐变；图标线性统一圆角风格。

**适用品类**：产品营销页、个人主页、功能总览、数据摘要

**避开品类**：长文阅读、复杂数据表格

## 4 机器层

指纹速览：大小格跨行跨列拼合 · 一格一事 · 间距 12-16px 等距 · 圆角 14-20px · 阴影 柔影 · 格底深浅交替 · 色数 低饱和+1 强调 · 密度 饱满不挤 · 动效 微放大+逐格淡入

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #39 与 #53 合并（同族两变体）；Apple 官网脉络为补写待核验。

## 6 提示词集

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/bento-grid/web.html`
- 移动演示（mobile）：`demos/bento-grid/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/bento-grid-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

