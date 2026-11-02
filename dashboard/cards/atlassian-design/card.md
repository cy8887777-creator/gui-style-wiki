---
id: atlassian-design
zh: Atlassian 设计
en: Atlassian Design System
family: reference
era: 2016
mode: light
tags: ["小圆角", "网格", "低饱和"]
best_for: ["项目管理", "企业协作", "开发者平台"]
avoid_for: ["轻消费"]
source: ref
fp: ["圆角 2-4px", "阴影 两层轻投影", "色数 灰阶+单蓝", "标题 海军蓝", "系统字体栈", "密度 高", "动效 100-150ms", "缓动 利落无回弹", "表格看板主角"]
colors: [{"h": "#0052CC", "name": "Atlassian 蓝", "use": "主操作"}, {"h": "#F4F5F7", "name": "底灰", "use": "中性面"}, {"h": "#172B4D", "name": "海军蓝", "use": "标题"}]
cover: {"t": "dash", "bg": "#F4F5F7", "fg": "#172B4D", "ac": "#0052CC", "x2": "#FFFFFF"}
gui_tier: main
heat: 5.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/atlassian-design/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/atlassian-design/mobile.html"}
---

# Atlassian 设计（Atlassian Design System）

> 家族：reference · 年代：2016 · 通用性：通用

## 1 一句话

Atlassian：Jira 蓝加密集表格——复杂工作流里的硬核务实。

## 2 家族层

- **年代**：2016
- **来历与演化**：Atlassian 2016 年整合 Atlaskit 与设计指南为 atlassian.design；Jira（2002-）产品语言沉淀。
- **vs carbon**：同为 B 端硬核：Atlassian 表格文化更密；Carbon 网格仪式更重

## 3 GUI 实现层

- **结构**：密集表格与看板（拖拽卡）；顶栏+侧栏+主区；信息密度高。
- **字体**：system-ui + Charlie Display（定制展示体）。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0052CC` | Atlassian 蓝 | 主操作 |
| `#F4F5F7` | 底灰 | 中性面 |
| `#172B4D` | 海军蓝 | 标题 |
- **动效**：120ms 快速；拖拽物理。
- **不要**：不要装饰性动画。
- **素材方针**：@atlaskit/icons。

**适用品类**：项目管理、企业协作、开发者平台

**避开品类**：轻消费

## 4 机器层

指纹速览：圆角 2-4px · 阴影 两层轻投影 · 色数 灰阶+单蓝 · 标题 海军蓝 · 系统字体栈 · 密度 高 · 动效 100-150ms · 缓动 利落无回弹 · 表格看板主角

## 5 血统

- 来源状态：`ref`
- 血统说明：官方 atlassian.design；2016 整合。

## 6 提示词集

### 旧版九槽提示词

```
用 Atlassian 设计风格设计：#F4F5F7 底白卡片、Atlassian 蓝 #0052CC 主操作、N 灰阶、密集表格与看板拖拽、海军蓝 #172B4D 标题；120ms 快速动效。复杂工作流里的硬核务实。
```

**负面约束**：不要装饰性动画。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/atlassian-design/web.html`
- 移动演示（mobile）：`demos/atlassian-design/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/atlassian-design-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

