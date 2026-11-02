---
id: stripe
zh: Stripe 风
en: Stripe Style
family: reference
era: 2016
mode: light
tags: ["渐变", "网格", "大量留白"]
best_for: ["开发者产品官网", "API 文档", "金融科技"]
avoid_for: ["游戏娱乐"]
source: ref
fp: ["渐变 顶带签名", "网格 白细线铺底", "色数 深蓝+渐变带", "圆角 6px", "阴影 极淡", "字体 单族代码等宽", "文档 三栏排版标杆", "密度 中", "动效 渐变缓流"]
colors: [{"h": "#0A2540", "name": "深蓝", "use": "文字与底"}, {"h": "#635BFF", "name": "blurple", "use": "渐变起"}, {"h": "#00D4FF", "name": "cyan", "use": "渐变终"}]
cover: {"t": "aurora", "bg": "#0A2540", "fg": "#00D4FF", "ac": "#635BFF", "x2": "#00D4FF"}
gui_tier: main
heat: 6.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/stripe/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/stripe/mobile.html"}
---

# Stripe 风（Stripe Style）

> 家族：reference · 年代：2016 · 通用性：通用

## 1 一句话

Stripe 风：顶部一条渐变极光带——支付公司教会全行业什么叫好看。

## 2 家族层

- **年代**：2016
- **来历与演化**：Stripe 2016 前后官网改版确立：mesh 渐变顶带 + 网格背景 + 极致文档排版体系；「Stripe-style gradient」成为 CSS 圈专有名词。
- **vs aurora**：极光渐变是它的核心手法之一；Stripe 风还包括网格底与文档排版体系

## 3 GUI 实现层

- **结构**：渐变顶带 + 网格背景 + 三栏文档排版；代码示例卡是主角。
- **字体**：Sohne（定制）/ Inter；代码等宽。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0A2540` | 深蓝 | 文字与底 |
| `#635BFF` | blurple | 渐变起 |
| `#00D4FF` | cyan | 渐变终 |
- **动效**：渐变缓慢流动；滚动揭示。
- **不要**：不要把渐变用到正文区。
- **素材方针**：网格 SVG、渐变 mesh、代码卡。

**适用品类**：开发者产品官网、API 文档、金融科技

**避开品类**：游戏娱乐

## 4 机器层

指纹速览：渐变 顶带签名 · 网格 白细线铺底 · 色数 深蓝+渐变带 · 圆角 6px · 阴影 极淡 · 字体 单族代码等宽 · 文档 三栏排版标杆 · 密度 中 · 动效 渐变缓流

## 5 血统

- 来源状态：`ref`
- 血统说明：stripe.com 2016 改版脉络。

## 6 提示词集

### 旧版九槽提示词

```
用 Stripe 风格设计：深蓝 #0A2540 底顶部多色渐变光带（#635BFF→#00D4FF 斜向流动），网格背景线，纯白文档区三栏排版，代码块一等公民；渐变缓慢流动。支付公司教会全行业什么叫好看。
```

**负面约束**：不要把渐变用到正文区。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/stripe/web.html`
- 移动演示（mobile）：`demos/stripe/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/stripe-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

