---
id: polaris
zh: Shopify Polaris
en: Shopify Polaris
family: reference
era: 2017
mode: light
tags: ["小圆角", "网格", "低饱和"]
best_for: ["电商后台", "商家工具", "SaaS Admin"]
avoid_for: ["娱乐"]
source: ref
fp: ["布局 灰底浮白卡", "圆角 8px", "阴影 轻", "色数 墨绿+中性", "主按钮 一屏一颗墨绿", "字体 Inter 系统栈", "字重 450/550/650/700", "文案 友好规范·动词开头", "动效 短促柔和", "密度 舒适"]
colors: [{"h": "#008060", "name": "Shopify 墨绿", "use": "主操作"}, {"h": "#F1F1F1", "name": "底灰", "use": "页面"}]
cover: {"t": "dash", "bg": "#F1F1F1", "fg": "#303030", "ac": "#008060", "x2": "#FFFFFF"}
gui_tier: main
heat: 6.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/polaris/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/polaris/mobile.html"}
---

# Shopify Polaris（Shopify Polaris）

> 家族：reference · 年代：2017 · 通用性：通用

## 1 一句话

Polaris：墨绿加暖白——给不会设计的商家兜底的温柔后台。

## 2 家族层

- **年代**：2017
- **来历与演化**：Shopify 2017 开源 polaris.shopify.com；伴随 Shopify Admin 与 App 生态强制使用。其文案规范（content guidelines）与组件规范同级。
- **vs ant-design**：同赛道：Polaris 墨绿更温和，文案规范是独门

## 3 GUI 实现层

- **结构**：Admin 框架：顶导航+卡片 Page；圆角 8px；间距 base 16px。
- **字体**：Inter。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#008060` | Shopify 墨绿 | 主操作 |
| `#F1F1F1` | 底灰 | 页面 |
- **动效**：柔和 0.2s。
- **不要**：不要刺眼色。
- **素材方针**：Polaris 图标。

**适用品类**：电商后台、商家工具、SaaS Admin

**避开品类**：娱乐

## 4 机器层

指纹速览：布局 灰底浮白卡 · 圆角 8px · 阴影 轻 · 色数 墨绿+中性 · 主按钮 一屏一颗墨绿 · 字体 Inter 系统栈 · 字重 450/550/650/700 · 文案 友好规范·动词开头 · 动效 短促柔和 · 密度 舒适

## 5 血统

- 来源状态：`ref`
- 血统说明：官方 polaris.shopify.com；2017 开源。

## 6 提示词集

### 旧版九槽提示词

```
用 Shopify Polaris 风格设计：#F1F1F1 底白卡片、墨绿 #008060 主按钮、8px 圆角温和阴影、Inter 排版 + 友好文案语气；0.2s 柔和动效。给不会设计的商家兜底的后台。
```

**负面约束**：不要刺眼色。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/polaris/web.html`
- 移动演示（mobile）：`demos/polaris/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/polaris-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

