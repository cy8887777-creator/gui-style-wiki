---
id: tdesign
name_zh: TDesign
name_en: TDesign
family: reference
era: 2021
mode: both
tags: ["小圆角", "网格", "低饱和"]
best_for: ["腾讯云生态", "企业微信应用", "中后台"]
avoid_for: ["强个性 C 端"]
search_terms: ["TDesign", "TDesign", "小圆角", "网格", "低饱和"]
source: ref
verified: "官方规范"
fingerprint:
  圆角: "3-9px"
  阴影: "轻"
  色数: "中性+品牌蓝"
  密度: "中"
---

# TDesign（TDesign）

> 家族：reference · 年代：2021

## 1 一句话

TDesign：腾讯系的中后台音色——克制的 T 蓝，稳字当头。

**观感**：

## 2 家族层

- **年代**：2021
- **来历与演化**：腾讯 2021 年开源 tdesign.tencent.com，整合 CDC 与各 BG 设计资产；伴随腾讯云生态推广。

**易混淆判别**：

- **vs ant-design**：同赛道：TDesign 更克制保守；AntD 组件更全

## 3 GUI 实现层

- **结构**：栅格+容器；圆角 3/6/9px 梯；亮暗双模式。
- **字体**：PingFang SC / system-ui。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0052D9` | 品牌蓝 | 主操作 |
| `#F3F3F3` | 底灰 | 页面 |

品牌蓝+中性灰阶；功能色齐全。

- **排版**：标题 20px；正文 14px；数字等宽对齐。
- **动效**：标准缓动 0.2s。
- **不要**：不要过度动效。
- **素材方针**：TDesign 图标。

**适用品类**：腾讯云生态、企业微信应用、中后台
**避开品类**：强个性 C 端

## 4 机器层

指纹速览：圆角 3-9px · 阴影 轻 · 色数 中性+品牌蓝 · 密度 中

**可复制 AI 提示词**：

```
用 TDesign 风格设计：#F3F3F3 底白卡片、品牌蓝 #0052D9 主操作、3/6/9px 圆角梯、稳重表格布局；0.2s 标准缓动。腾讯系中后台——克制的 T 蓝，稳字当头。
```

## 5 血统

- 来源状态：`ref`（官方规范）
- 血统说明：官方 tdesign.tencent.com；腾讯 2021 开源。
