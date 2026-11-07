---
id: 3d-hyperrealism
zh: 3D 超写实
en: 3D & Hyperrealism
family: skeuomorph
era: 2020s
mode: dark
tags: ["3D 质感", "渐变", "柔影", "光线追踪", "景深虚化"]
best_for: ["高端电商", "发布会页面", "奢侈品数字展厅", "硬件品牌"]
avoid_for: ["性能敏感场景", "内容阅读", "无障碍优先"]
source: csv
fp: ["材质 PBR 玻璃金属磨砂", "光影 光线追踪 HDR 环境光", "倒影 地面反射随距离衰减", "氛围 体积光 微粒子光尘", "渐变 材质受光 非装饰色带", "色数 材质光照决定", "构图 深底摄影棚 景深虚化", "密度 极低 UI 悬浮其上", "字体 中性无衬线小注脚", "控件 中性不风格化", "动效 缓慢自转 镜头视差", "性能 WebGL 重 需降级静帧"]
colors: [{"h": "#101322", "name": "深空蓝黑", "use": "场景底"}, {"h": "#8FA0FF", "name": "冷光紫蓝", "use": "主体色"}, {"h": "#FFFFFF", "name": "棚白", "use": "高光"}]
cover: {"t": "hyper3d", "bg": "#101322", "fg": "#5B6BD5", "ac": "#8FA0FF"}
gui_tier: pers
heat: 3.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/3d-hyperrealism/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/3d-hyperrealism/mobile.html"}
---

# 3D 超写实（3D & Hyperrealism）

> 家族：skeuomorph · 年代：2020s · 通用性：个性

## 1 一句话

3D 超写实（3D & Hyperrealism）：物理引擎级的光影——玻璃会折射，金属会映出环境，假得像真的。

## 2 家族层

- **年代**：2020s
- **来历与演化**：游戏引擎与渲染器（C4D/Redshift/Blender Cycles）能力外溢到平面设计；2018-2024 年高端品牌官网与手机发布会的标准装备。CSV #5 记录其高成本指纹（WebGL、复杂渐变、 Poor 性能评级）。
- **vs toy-3d**：玩具 3D 刻意卡通不真实；超写实追求以假乱真的材质与光
- **vs glassmorphism**：玻璃拟态是 UI 容器语言；超写实是渲染媒介，可以承载任何风格

## 3 GUI 实现层

- **结构**：3D 主体占 60%+ 画面，UI 元素悬浮其上；景深、地面反射、体积光营造摄影棚感。
- **字体**：中性无衬线小字退后（Inter）；让渲染体说话。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#101322` | 深空蓝黑 | 场景底 |
| `#8FA0FF` | 冷光紫蓝 | 主体色 |
| `#FFFFFF` | 棚白 | 高光 |
- **动效**：缓慢自转、镜头微移（parallax）、粒子光尘；30-60fps WebGL，移动端降级静帧。
- **不要**：不要平面化处理、不要省掉反射与阴影（真实感全靠它们）、不要在低端设备硬跑高模。
- **素材方针**：渲染材质库：磨砂玻璃、拉丝金属、软橡胶、流体；HDR 环境贴图。

**适用品类**：高端电商、发布会页面、奢侈品数字展厅、硬件品牌

**避开品类**：性能敏感场景、内容阅读、无障碍优先

## 4 机器层

指纹速览：材质 PBR 玻璃金属磨砂 · 光影 光线追踪 HDR 环境光 · 倒影 地面反射随距离衰减 · 氛围 体积光 微粒子光尘 · 渐变 材质受光 非装饰色带 · 色数 材质光照决定 · 构图 深底摄影棚 景深虚化 · 密度 极低 UI 悬浮其上 · 字体 中性无衬线小注脚 · 控件 中性不风格化 · 动效 缓慢自转 镜头视差 · 性能 WebGL 重 需降级静帧

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #5（3D & Hyperrealism）；渲染工具脉络为通识。

## 6 提示词集

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/3d-hyperrealism/web.html`
- 移动演示（mobile）：`demos/3d-hyperrealism/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/3d-hyperrealism-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

