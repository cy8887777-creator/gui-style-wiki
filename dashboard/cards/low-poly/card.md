---
id: low-poly
zh: 低多边形
en: Low Poly
family: ai-spatial
era: 2010s
mode: light
tags: ["几何", "渐变", "高饱和"]
best_for: ["游戏宣传", "科技品牌插画", "地产可视化", "数据艺术"]
avoid_for: ["手作感品牌", "摄影向"]
source: known
fp: {"圆角": "棱面", "阴影": "面差即影", "色数": "相邻面 2-3 档", "渐变": "禁（flat shading）", "面数": "50-300", "密度": "中"}
colors: [{"h": "#DDEBF5", "name": "冰空蓝", "use": "底"}, {"h": "#4A7BA6", "name": "山蓝", "use": "主棱面"}, {"h": "#E8734A", "name": "棱橘", "use": "受光面"}, {"h": "#8FBC5A", "name": "林绿", "use": "地面"}]
cover: {"t": "lowpoly", "bg": "#DDEBF5", "fg": "#4A7BA6", "ac": "#E8734A", "x2": "#6FA8DC", "x3": "#8FBC5A"}
gui_tier: main
heat: 4.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/low-poly/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/low-poly/mobile.html"}
---

# 低多边形（Low Poly）

> 家族：ai-spatial · 年代：2010s · 通用性：通用

## 1 一句话

低多边形（Low Poly）：用一百个三角形画一座山——少，就是立体感的全部秘密。

## 2 家族层

- **年代**：2010s
- **来历与演化**：3D 游戏硬件限制的美学遗产（PS1 时代多边形预算），2013 年独立游戏（Monument Valley 前夜）与 Behance 插画潮将其变成品牌语言；C4D/Blender 的「low poly style」教程工业化生产。它与等距风共霸 2015 科技插画。
- **vs origami**：折纸是平面折叠语言（有折线）；低多边形是 3D 网格渲染（无折痕线）
- **vs isometric**：等距锁 30° 视角；低多边形可任意相机角度

## 3 GUI 实现层

- **结构**：三角剖分构图：形体由 50-300 个三角形拼成，相邻面明度/色相差异构成立体；无平滑着色。
- **字体**：几何无衬线（Montserrat）；文字与棱面世界保持「另一个次元」的干净。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#DDEBF5` | 冰空蓝 | 底 |
| `#4A7BA6` | 山蓝 | 主棱面 |
| `#E8734A` | 棱橘 | 受光面 |
| `#8FBC5A` | 林绿 | 地面 |
- **动效**：镜头缓慢环绕、棱面随光照角度闪变、三角依次拼合入场。
- **不要**：不要平滑渐变（flat shading 是身份）、不要细分过多（失去「低」）、不要曲线。
- **素材方针**：纯色棱面、微妙环境光、无纹理。

**适用品类**：游戏宣传、科技品牌插画、地产可视化、数据艺术

**避开品类**：手作感品牌、摄影向

## 4 机器层

指纹速览：圆角 棱面 · 阴影 面差即影 · 色数 相邻面 2-3 档 · 渐变 禁（flat shading） · 面数 50-300 · 密度 中

## 5 血统

- 来源状态：`known`
- 血统说明：PS1 时代美学遗产 + 2013 插画潮；Monument Valley 同期脉络；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用低多边形（Low Poly）风格设计：冰空蓝底 #DDEBF5，100 个左右三角形拼成山脉（山蓝 #4A7BA6 主体、棱橘 #E8734A 受光面、林绿 #8FBC5A 地面），相邻棱面明度差构成立体，flat shading 禁平滑渐变；Montserrat 大字悬场景外；镜头缓慢环绕棱面闪变。一百个三角形画一座山。
```

**负面约束**：不要平滑渐变（flat shading 是身份）、不要细分过多（失去「低」）、不要曲线。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/low-poly/web.html`
- 移动演示（mobile）：`demos/low-poly/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/low-poly-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

