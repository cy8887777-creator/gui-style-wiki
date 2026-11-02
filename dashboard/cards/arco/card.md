---
id: arco
zh: 字节 Arco Design
en: Arco Design
family: reference
era: 2020
mode: both
tags: ["小圆角", "网格", "低饱和"]
best_for: ["字节系产品", "新一代中后台", "飞书生态"]
avoid_for: ["重品牌 C 端", "儿童产品"]
source: ref
fp: ["圆角 0/2/4/8px", "阴影 三档浅投影", "色数 灰阶+字节蓝", "标题 500 轻字重", "密度 中偏松", "动效 三档 0.1-0.3s", "暗色模式一等公民"]
colors: [{"h": "#165DFF", "name": "字节蓝", "use": "主操作"}, {"h": "#F2F3F5", "name": "底灰", "use": "页面"}, {"h": "#1D2129", "name": "文字", "use": "标题"}]
cover: {"t": "dash", "bg": "#F2F3F5", "fg": "#1D2129", "ac": "#165DFF", "x2": "#FFFFFF"}
gui_tier: main
heat: 6.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/arco/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/arco/mobile.html"}
---

# 字节 Arco Design（Arco Design）

> 家族：reference · 年代：2020 · 通用性：通用

## 1 一句话

Arco Design：字节系的中后台口音——轻一点的字重，松一点的间距。

## 2 家族层

- **年代**：2020
- **来历与演化**：字节跳动 2020 年开源 arco.design；伴随飞书/Lark 生态推广。与 AntD 差异主要在字重（更轻）、间距（更松）与暗色模式。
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
- **动效**：偏快的匀速缓动；不抢戏。
- **不要**：不要粗字重标题。
- **素材方针**：Arco 图标库。

**适用品类**：字节系产品、新一代中后台、飞书生态

**避开品类**：重品牌 C 端、儿童产品

## 4 机器层

指纹速览：圆角 0/2/4/8px · 阴影 三档浅投影 · 色数 灰阶+字节蓝 · 标题 500 轻字重 · 密度 中偏松 · 动效 三档 0.1-0.3s · 暗色模式一等公民

## 5 血统

- 来源状态：`ref`
- 血统说明：官方 arco.design；字节 2020 开源。

## 6 提示词集

### 旧版九槽提示词

```
用 Arco Design 风格设计：#F2F3F5 底白卡片、字节蓝 #165DFF 主操作、轻字重标题（regular 不 bold）+ 2/4/8px 圆角梯，暗色模式一等公民；匀速利落动效。字节系中后台口音——轻、松、年轻。
```

**负面约束**：不要粗字重标题。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/arco/web.html`
- 移动演示（mobile）：`demos/arco/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/arco-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

