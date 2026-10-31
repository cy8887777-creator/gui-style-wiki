---
id: papercut
zh: 剪纸风
en: Papercut / Layered Paper
family: postmodern-pop
era: 2010s
mode: light
tags: ["高饱和", "3D 质感", "有机形状"]
best_for: ["儿童教育", "节庆活动", "绘本应用", "文化品牌"]
avoid_for: ["暗黑题材", "硬核科技"]
source: known
fp: {"圆角": "纸形", "阴影": "层间投影", "色数": "4-6 彩纸", "渐变": "禁", "层次": "3-5 层", "质感": "纸边光"}
colors: [{"h": "#FF6B4A", "name": "珊瑚橘", "use": "主层"}, {"h": "#FFC93C", "name": "奶黄", "use": "次层"}, {"h": "#31456A", "name": "靛蓝", "use": "前景层"}, {"h": "#FDF6EC", "name": "米白", "use": "底纸"}]
cover: {"t": "papercut", "bg": "#FDF6EC", "fg": "#31456A", "ac": "#FF6B4A", "x2": "#FFC93C", "x3": "#FF8A5C", "x4": "#7FB069"}
gui_tier: na
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/papercut/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/papercut/mobile.html"}
---

# 剪纸风（Papercut / Layered Paper）

> 家族：postmodern-pop · 年代：2010s · 通用性：特殊

## 1 一句话

剪纸风（Papercut）：一层层彩纸叠出山谷和太阳——光影落在纸边，世界厚了起来。

## 2 家族层

- **年代**：2010s
- **来历与演化**：西方 layered paper craft（Maud Vantours、Bomboland 工作室）与东方剪纸传统（中国窗花、日本切り絵）在 2010s UI 插画合流；Google Doodles 与儿童教育 App 大量使用。扁平插画之后「厚度感」的代表。
- **vs origami**：折纸是折叠成型；剪纸是层叠剪切——一个靠折痕一个靠刀

## 3 GUI 实现层

- **结构**：景深层叠：3-5 层剪纸形（波浪山/云/人物）前后错位，层间投影 + 纸边高光；边缘可留白纸芯。
- **字体**：圆润无衬线或剪纸风手写体；文字也可「剪」出来（纸条拼字）。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#FF6B4A` | 珊瑚橘 | 主层 |
| `#FFC93C` | 奶黄 | 次层 |
| `#31456A` | 靛蓝 | 前景层 |
| `#FDF6EC` | 米白 | 底纸 |
- **动效**：各层轻浮动（视差）、新层从底部滑入、纸张翻动阴影变化。
- **不要**：不要锐利金属光、不要透明渐变（纸不透明）、不要超过 6 层（会糊）。
- **素材方针**：彩纸纹理、刀口白边、纸纤维侧面光。

**适用品类**：儿童教育、节庆活动、绘本应用、文化品牌

**避开品类**：暗黑题材、硬核科技

## 4 机器层

指纹速览：圆角 纸形 · 阴影 层间投影 · 色数 4-6 彩纸 · 渐变 禁 · 层次 3-5 层 · 质感 纸边光

## 5 血统

- 来源状态：`known`
- 血统说明：西方 layered paper craft 与东方剪纸传统合流（2010s UI 插画）；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用剪纸风（Papercut）风格设计：米白底 #FDF6EC 上 3-5 层波浪剪纸（珊瑚橘 #FF6B4A、奶黄 #FFC93C、靛蓝 #31456A）前后错开，层间投影 + 纸边白色纸芯与细纹理，剪纸太阳与云朵；各层轻浮动视差、纸张翻动阴影变化。翻开立体书的第一页——世界厚了起来。
```

**负面约束**：不要锐利金属光、不要透明渐变（纸不透明）、不要超过 6 层（会糊）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/papercut/web.html`
- 移动演示（mobile）：`demos/papercut/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/papercut-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

