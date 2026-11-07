---
id: skeuomorphism
zh: 经典拟物
en: Skeuomorphism
family: skeuomorph
era: 2000s
mode: light
tags: ["3D 质感", "渐变", "柔影", "低饱和"]
best_for: ["复古主题", "游戏界面", "音乐播放器", "概念演示"]
avoid_for: ["信息密集工具", "需动态字体/主题适配的产品", "现代 SaaS"]
source: csv
fp: ["圆角 8-16px", "阴影 多层实体接触影", "色数 材质本色+高光白", "渐变 材质塑形必需", "质感 皮/木/毛毡/金属", "文字 刻印压印在材质", "图标 高保真物件微缩", "动效 翻页抽屉·按压回弹", "密度 中"]
colors: [{"h": "#5D4037", "name": "皮革棕", "use": "容器主材质"}, {"h": "#2E7D32", "name": "台面绿", "use": "毡面游戏桌面"}, {"h": "#E8E0D0", "name": "缝线米", "use": "边饰与文字"}, {"h": "#B8B2A4", "name": "金属灰", "use": "按钮与边框"}]
cover: {"t": "skeuo", "bg": "#4A3226", "fg": "#E8E0D0", "ac": "#2E7D32"}
gui_tier: pers
heat: 5.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/skeuomorphism/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/skeuomorphism/mobile.html"}
---

# 经典拟物（Skeuomorphism）

> 家族：skeuomorph · 年代：2000s · 通用性：个性

## 1 一句话

经典拟物（Skeuomorphism）：日历有皮封面，删除像进碎纸机——界面是真实世界的精致仿真。

## 2 家族层

- **年代**：2000s
- **来历与演化**：GUI 之initial本能（1984 Macintosh 写字桌隐喻）到 2007-2012 iOS 巅峰（Scott Forstall 时期的皮质日历、Game Center 毡桌）；2013 年 iOS 7 扁平化政变后退场。Jony Ive 主导的《人类界面指南》「真实物件隐喻」是其纲领。
- **vs neumorphism**：新拟物只玩同色光影；经典拟物真给材质——木纹皮革金属一样不少
- **vs toy-3d**：玩具 3D 是可爱化的塑料渲染；经典拟物是写实化的贵重材质

## 3 GUI 实现层

- **结构**：界面 = 物件拼装：容器是皮夹/木桌/玻璃面板，控件是实体按钮/拉杆/纸页；层级用物理叠放表达。
- **字体**：Helvetica Neue / Georgia（纸面内容）+ 缝线上的压印字；字要「刻」进去而不是「印」上去。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#5D4037` | 皮革棕 | 容器主材质 |
| `#2E7D32` | 台面绿 | 毡面游戏桌面 |
| `#E8E0D0` | 缝线米 | 边饰与文字 |
| `#B8B2A4` | 金属灰 | 按钮与边框 |
- **动效**：物理动画：页面像纸一样翻、抽屉像轨道滑、按钮按下有行程。iOS 6 弹性滚动是遗产。
- **不要**：不要半途而废——拟物十件套做三件就廉价；材质要跟到底。
- **素材方针**：材质贴图（木纹/皮革/亚麻/拉丝金属）+ 高光阴影分层；拟物图标巅峰期（早期 iOS 图标工厂）。

**适用品类**：复古主题、游戏界面、音乐播放器、概念演示

**避开品类**：信息密集工具、需动态字体/主题适配的产品、现代 SaaS

## 4 机器层

指纹速览：圆角 8-16px · 阴影 多层实体接触影 · 色数 材质本色+高光白 · 渐变 材质塑形必需 · 质感 皮/木/毛毡/金属 · 文字 刻印压印在材质 · 图标 高保真物件微缩 · 动效 翻页抽屉·按压回弹 · 密度 中

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #13（Skeuomorphism）+ iOS 6 时代史实；Forstall/Ive 脉络为通识。

## 6 提示词集

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/skeuomorphism/web.html`
- 移动演示（mobile）：`demos/skeuomorphism/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/skeuomorphism-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

