---
id: tdesign
zh: 腾讯 TDesign
en: TDesign
family: reference
era: 2021
mode: both
tags: ["小圆角", "网格", "低饱和"]
best_for: ["腾讯云生态", "企业微信应用", "中后台"]
avoid_for: ["强个性 C 端", "儿童产品"]
source: ref
fp: ["色数 中性灰阶+T蓝", "表面 浅灰底白卡片", "圆角 3/6/9px 三档", "阴影 浅影只给浮层", "字体 正文14px 标题梯", "密度 中", "动效 0.2/0.24/0.28s", "布局 侧导航白容器", "表格 第一主角"]
colors: [{"h": "#0052D9", "name": "品牌蓝", "use": "主操作"}, {"h": "#F3F3F3", "name": "底灰", "use": "页面"}]
cover: {"t": "dash", "bg": "#F3F3F3", "fg": "#333333", "ac": "#0052D9", "x2": "#FFFFFF"}
gui_tier: main
heat: 6.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/tdesign/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/tdesign/mobile.html"}
---

# 腾讯 TDesign（TDesign）

> 家族：reference · 年代：2021 · 通用性：通用

## 1 一句话

TDesign：腾讯系的中后台音色——克制的 T 蓝，稳字当头。

## 2 家族层

- **年代**：2021
- **来历与演化**：腾讯 2021 年开源 tdesign.tencent.com，整合 CDC 与各 BG 设计资产；伴随腾讯云生态推广。
- **vs ant-design**：同赛道：TDesign 更克制保守；AntD 组件更全

## 3 GUI 实现层

- **结构**：栅格+容器；圆角 3/6/9px 梯；亮暗双模式。
- **字体**：PingFang SC / system-ui。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0052D9` | 品牌蓝 | 主操作 |
| `#F3F3F3` | 底灰 | 页面 |
- **动效**：标准缓动 0.2s。
- **不要**：不要过度动效。
- **素材方针**：TDesign 图标。

**适用品类**：腾讯云生态、企业微信应用、中后台

**避开品类**：强个性 C 端、儿童产品

## 4 机器层

指纹速览：色数 中性灰阶+T蓝 · 表面 浅灰底白卡片 · 圆角 3/6/9px 三档 · 阴影 浅影只给浮层 · 字体 正文14px 标题梯 · 密度 中 · 动效 0.2/0.24/0.28s · 布局 侧导航白容器 · 表格 第一主角

## 5 血统

- 来源状态：`ref`
- 血统说明：官方 tdesign.tencent.com；腾讯 2021 开源。

## 6 提示词集

### 旧版九槽提示词

```
用 TDesign 风格设计：#F3F3F3 底白卡片、品牌蓝 #0052D9 主操作、3/6/9px 圆角梯、稳重表格布局；0.2s 标准缓动。腾讯系中后台——克制的 T 蓝，稳字当头。
```

**负面约束**：不要过度动效。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/tdesign/web.html`
- 移动演示（mobile）：`demos/tdesign/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/tdesign-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

