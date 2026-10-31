---
id: inflated-3d
zh: 充气质感
en: Inflated / Puffy 3D
family: skeuomorph
era: 2020s
mode: both
tags: ["3D 质感", "大圆角", "高饱和", "柔影"]
best_for: ["派对活动", "儿童品牌", "音乐封面", "大促视觉"]
avoid_for: ["严肃金融", "极简高奢"]
source: known
fp: {"圆角": "鼓胀", "阴影": "软近影", "色数": "单色三阶", "渐变": "橡胶光泽", "高光": "长条必需", "密度": "低"}
colors: [{"h": "#FF8FB5", "name": "气球粉", "use": "主体亮面"}, {"h": "#E8608A", "name": "橡胶深粉", "use": "暗部"}, {"h": "#FFD1DC", "name": "高光白粉", "use": "反光条"}]
cover: {"t": "inflated", "bg": "#FFF0F5", "fg": "#E8608A", "ac": "#FF8FB5", "x2": "#FFD1DC", "x3": "#E8608A"}
gui_tier: pers
heat: 4.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/inflated-3d/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/inflated-3d/mobile.html"}
---

# 充气质感（Inflated / Puffy 3D）

> 家族：skeuomorph · 年代：2020s · 通用性：个性

## 1 一句话

充气质感（Inflated / Puffy 3D）：给字母打气——每个字都胖得能弹起来。

## 2 家族层

- **年代**：2020s
- **来历与演化**：C4D/Blender 的 softbody 与 Cloth 模拟普及后，「充气字」成为 2021-2023 年 3D 排版潮（Balenciaga 气球卫衣、Spotify 年度包装同族）；「inflated type/puffy 3D」为设计社区命名。
- **vs claymorphism**：黏土是哑光磨砂的软；充气是高光泽橡胶的弹——高光是分界线
- **vs toy-3d**：玩具 3D 是硬塑料；充气是软橡胶——会凹陷的那种

## 3 GUI 实现层

- **结构**：充气形体：主体文字/图标做软体膨胀（轮廓鼓起、边缘圆化），长条高光 + 边缘环境反光；投影柔而近。
- **字体**：任意字体做「充气化」处理（3D extrude+bevel 大圆角），或选胖圆字体直接 3D 化。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#FF8FB5` | 气球粉 | 主体亮面 |
| `#E8608A` | 橡胶深粉 | 暗部 |
| `#FFD1DC` | 高光白粉 | 反光条 |
- **动效**：挤压回弹（softbody 摆动）、漂浮轻晃、按压缩扁。
- **不要**：不要锐利边缘、不要哑光（要光泽）、不要平面版本冒充（鼓胀感是灵魂）。
- **素材方针**：橡胶光泽、软体形变、气球纹理、微透明感。

**适用品类**：派对活动、儿童品牌、音乐封面、大促视觉

**避开品类**：严肃金融、极简高奢

## 4 机器层

指纹速览：圆角 鼓胀 · 阴影 软近影 · 色数 单色三阶 · 渐变 橡胶光泽 · 高光 长条必需 · 密度 低

## 5 血统

- 来源状态：`known`
- 血统说明：2021-2023 3D 排版潮（softbody 渲染普及）；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用充气质感（Inflated/Puffy 3D）风格设计：粉白底 #FFF0F5，主体文字/图形做软体膨胀——轮廓鼓起边缘圆化（气球粉 #FF8FB5 亮面、橡胶深粉 #E8608A 暗部），左上长椭圆白色高光条，软体挤压回弹漂浮动效，柔近投影。给字母打气——胖得能弹起来。
```

**负面约束**：不要锐利边缘、不要哑光（要光泽）、不要平面版本冒充（鼓胀感是灵魂）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/inflated-3d/web.html`
- 移动演示（mobile）：`demos/inflated-3d/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/inflated-3d-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

