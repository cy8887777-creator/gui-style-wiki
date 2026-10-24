---
id: atlassian-design
name_zh: Atlassian 设计
name_en: Atlassian Design System
family: reference
era: 2016
mode: light
tags: ["小圆角", "网格", "低饱和"]
best_for: ["项目管理", "企业协作", "开发者平台"]
avoid_for: ["轻消费"]
search_terms: ["Atlassian 设计", "Atlassian Design System", "小圆角", "网格", "低饱和"]
source: ref
verified: "官方规范"
fingerprint:
  圆角: "3px"
  阴影: "轻"
  色数: "N 灰阶+蓝"
  表格: "密集文化"
  密度: "高"
---

# Atlassian 设计（Atlassian Design System）

> 家族：reference · 年代：2016

## 1 一句话

Atlassian：Jira 蓝加密集表格——复杂工作流里的硬核务实。

**观感**：

## 2 家族层

- **年代**：2016
- **来历与演化**：Atlassian 2016 年整合 Atlaskit 与设计指南为 atlassian.design；Jira（2002-）产品语言沉淀。

**易混淆判别**：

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

N 系列 17 灰阶 + 品牌蓝；Lozenge 状态签。

- **排版**：14px 密集正文；表格数字右对齐。
- **动效**：120ms 快速；拖拽物理。
- **不要**：不要装饰性动画。
- **素材方针**：@atlaskit/icons。

**适用品类**：项目管理、企业协作、开发者平台
**避开品类**：轻消费

## 4 机器层

指纹速览：圆角 3px · 阴影 轻 · 色数 N 灰阶+蓝 · 表格 密集文化 · 密度 高

**可复制 AI 提示词**：

```
用 Atlassian 设计风格设计：#F4F5F7 底白卡片、Atlassian 蓝 #0052CC 主操作、N 灰阶、密集表格与看板拖拽、海军蓝 #172B4D 标题；120ms 快速动效。复杂工作流里的硬核务实。
```

## 5 血统

- 来源状态：`ref`（官方规范）
- 血统说明：官方 atlassian.design；2016 整合。
