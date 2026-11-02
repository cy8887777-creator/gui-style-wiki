---
id: quiet-luxury
zh: 静奢风
en: Quiet Luxury
family: swiss-minimal
era: 2020s
mode: both
tags: ["低饱和", "大量留白", "无阴影"]
best_for: ["奢侈品牌", "高端地产", "私人银行", "高级成衣"]
avoid_for: ["促销零售", "大众快消"]
source: known
fp: ["圆角 0-4px", "阴影 无", "色数 大地中性 3-4", "渐变 禁", "留白 极大", "字体 细衬线大写字距+8px", "点缀 哑金一屏一处", "品牌 无 logo 无促销", "质感 材质特写柔光", "动效 极缓悬浮"]
colors: [{"h": "#E9E2D5", "name": "燕麦灰", "use": "底"}, {"h": "#F5F0E8", "name": "奶白", "use": "主体"}, {"h": "#4A443A", "name": "炭驼", "use": "文字"}, {"h": "#B08D57", "name": "哑金", "use": "唯一点缀"}]
cover: {"t": "quietlux", "bg": "#E9E2D5", "fg": "#4A443A", "ac": "#B08D57", "x2": "#F5F0E8"}
gui_tier: main
heat: 4.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/quiet-luxury/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/quiet-luxury/mobile.html"}
---

# 静奢风（Quiet Luxury）

> 家族：swiss-minimal · 年代：2020s · 通用性：通用

## 1 一句话

静奢风（Quiet Luxury）：把 logo 摘掉之后，昂贵靠材质的光泽自己说话。

## 2 家族层

- **年代**：2020s
- **来历与演化**：2023 年《继承之战》第四季造型与 Bottega Veneta「去 logo 化」策略引爆的潮流命名；可上溯 1990s Jil Sander、Hermès 的静默 luxury 传统。中文时尚媒体译「静奢风/老钱风」（old money aesthetic 为其亚支）。
- **vs minimalism**：极简是设计方法论；静奢是奢侈品的极简，材质成本是隐藏前提
- **vs scandinavian**：北欧亲民 functional；静奢的面料与工艺是身份信号

## 3 GUI 实现层

- **结构**：大留白 + 单件主体（产品悬浮居中）；无装饰框；信息层级少到三行以内。
- **字体**：细衬线（Didot/Cormorant Light）或极简无衬线大写字距拉开（+8px）；中文细宋。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#E9E2D5` | 燕麦灰 | 底 |
| `#F5F0E8` | 奶白 | 主体 |
| `#4A443A` | 炭驼 | 文字 |
| `#B08D57` | 哑金 | 唯一点缀 |
- **动效**：产品缓慢悬浮旋转、光影随角度流动；慢到几乎察觉不到。
- **不要**：不要 logo 大字、不要渐变彩色、不要促销感的一切。
- **素材方针**：羊绒、真丝、小牛皮、哑光金属的摄影质感。

**适用品类**：奢侈品牌、高端地产、私人银行、高级成衣

**避开品类**：促销零售、大众快消

## 4 机器层

指纹速览：圆角 0-4px · 阴影 无 · 色数 大地中性 3-4 · 渐变 禁 · 留白 极大 · 字体 细衬线大写字距+8px · 点缀 哑金一屏一处 · 品牌 无 logo 无促销 · 质感 材质特写柔光 · 动效 极缓悬浮

## 5 血统

- 来源状态：`known`
- 血统说明：2023《继承之战》/Bottega 去 logo 潮命名；Jil Sander 谱系为通识；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用静奢风（Quiet Luxury）风格设计：燕麦灰底 #E9E2D5，单件产品悬浮居中（奶白 #F5F0E8 主体），Didot/Cormorant 细衬线大写字距 +8px「MAISON」，哑金 #B08D57 一颗小点做唯一点缀；无 logo 无渐变无促销感，产品缓慢悬浮光影流动。把 logo 摘掉——昂贵靠材质自己说话。
```

**负面约束**：不要 logo 大字、不要渐变彩色、不要促销感的一切。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/quiet-luxury/web.html`
- 移动演示（mobile）：`demos/quiet-luxury/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/quiet-luxury-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

