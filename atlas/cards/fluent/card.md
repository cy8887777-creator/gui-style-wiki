---
id: fluent
name_zh: Fluent 设计
name_en: Microsoft Fluent
family: reference
era: 2017
mode: both
tags: ["玻璃透明", "柔影", "大圆角"]
best_for: ["Windows 应用", "跨平台微软生态", "企业桌面"]
avoid_for: ["强品牌个性产品"]
search_terms: ["Fluent 设计", "Microsoft Fluent", "玻璃透明", "柔影", "大圆角"]
source: ref
verified: "官方规范"
fingerprint:
  圆角: "8px"
  阴影: "柔和景深"
  色数: "主题色+材质"
  材质: "Mica/Acrylic"
  reveal: "签名交互"
  密度: "常规"
---

# Fluent 设计（Microsoft Fluent）

> 家族：reference · 年代：2017

## 1 一句话

Fluent：光、深度、动、材质、缩放五要素——Windows 11 的现代玻璃魂。

**观感**：

## 2 家族层

- **年代**：2017
- **来历与演化**：2017 Microsoft Build 发布 Fluent Design System（五要素：Light/Depth/Motion/Material/Scale），Windows 11（2021）Mica 材质定型；官方 fluent.microsoft.com。前身是 Metro/MDL2。

**易混淆判别**：

- **vs aero-glass**：Aero 是它的 2006 祖父：同样的玻璃直觉，Fluent 用 Mica 更克制

## 3 GUI 实现层

- **结构**：窗口层叠 + Mica/Acrylic 材质分区；圆角 8px；reveal 高光描边随指针。
- **字体**：Segoe UI Variable（可变字重）。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0078D4` | 微软蓝 | 主操作 |
| `#1B3A5C` | Mica 暗 | 暗色面 |

主题色+材质透色；亮暗模式一等公民。

- **排版**：Segoe 排版梯（12/14/20/28px 级）；左对齐。
- **动效**：connected animation（元素跨页连续）、reveal 高光、微视差。
- **不要**：不要滥用 Acrylic（性能与可读性）。
- **素材方针**：Mica/Acrylic 材质、Fluent 图标（细线→填充态）。

**适用品类**：Windows 应用、跨平台微软生态、企业桌面
**避开品类**：强品牌个性产品

## 4 机器层

指纹速览：圆角 8px · 阴影 柔和景深 · 色数 主题色+材质 · 材质 Mica/Acrylic · reveal 签名交互 · 密度 常规

**可复制 AI 提示词**：

```
用 Fluent Design 风格设计：Mica 材质透底、8px 圆角卡片带 reveal 高光描边（随指针点亮）、微软蓝 #0078D4 主操作；Segoe UI Variable；connected animation 跨页连续动效。光、深度、动、材质——现代玻璃魂。
```

## 5 血统

- 来源状态：`ref`（官方规范）
- 血统说明：官方 fluent.microsoft.com；Aero 传承脉络。
