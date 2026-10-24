---
id: arco
name_zh: Arco Design
name_en: Arco Design
family: reference
era: 2020
mode: both
tags: ["小圆角", "网格", "低饱和"]
best_for: ["字节系产品", "新一代中后台", "飞书生态"]
avoid_for: ["重品牌 C 端"]
search_terms: ["Arco Design", "Arco Design", "小圆角", "网格", "低饱和"]
source: ref
verified: "官方规范"
fingerprint:
  圆角: "2-8px"
  阴影: "轻"
  色数: "中性+arcoblue"
  字重: "light 签名"
  密度: "中"
---

# Arco Design（Arco Design）

> 家族：reference · 年代：2020

## 1 一句话

Arco Design：字节系的中后台口音——轻一点的字重，松一点的间距。

**观感**：

## 2 家族层

- **年代**：2020
- **来历与演化**：字节跳动 2020 年开源 arco.design；伴随飞书/Lark 生态推广。与 AntD 差异主要在字重（更轻）、间距（更松）与暗色模式。

**易混淆判别**：

- **vs ant-design**：同赛道：Arco 字重更轻、暗色更成熟；AntD 生态更深

## 3 GUI 实现层

- **结构**：栅格+卡片化；圆角 2/4/8px 梯；暗色模式一等公民。
- **字体**：PingFang SC / Inter；light+regular 组合。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#165DFF` | 字节蓝 | 主操作 |
| `#F2F3F5` | 底灰 | 页面 |
| `#1D2129` | 文字 | 标题 |

12 级色板 + 中性阶；暗色模式完备。

- **排版**：标题 20px regular（非 bold）——轻字重是身份；正文 14px。
- **动效**：偏快的匀速缓动；不抢戏。
- **不要**：不要粗字重标题。
- **素材方针**：Arco 图标库。

**适用品类**：字节系产品、新一代中后台、飞书生态
**避开品类**：重品牌 C 端

## 4 机器层

指纹速览：圆角 2-8px · 阴影 轻 · 色数 中性+arcoblue · 字重 light 签名 · 密度 中

**可复制 AI 提示词**：

```
用 Arco Design 风格设计：#F2F3F5 底白卡片、字节蓝 #165DFF 主操作、轻字重标题（regular 不 bold）+ 2/4/8px 圆角梯，暗色模式一等公民；匀速利落动效。字节系中后台口音——轻、松、年轻。
```

## 5 血统

- 来源状态：`ref`（官方规范）
- 血统说明：官方 arco.design；字节 2020 开源。
