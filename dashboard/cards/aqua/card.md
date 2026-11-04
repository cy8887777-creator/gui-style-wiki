---
id: aqua
zh: Mac 水滴
en: Mac OS X Aqua
family: glass-gloss
era: 2000s
mode: light
tags: ["渐变", "高饱和", "大圆角", "果冻质感", "蓝白条纹"]
best_for: ["苹果主题项目", "2000s 怀旧产品", "音乐播放器界面"]
avoid_for: ["现代系统设计", "信息密集工具"]
source: known
fp: ["条纹 蓝白细条纹", "质感 果冻白弧高光", "圆角 胶囊大圆角", "渐变 上亮下深", "描边 果冻深描边2px", "窗口 红黄绿三灯", "金属 拉丝只做外壳", "色数 蓝阶加白", "字体 Lucida Grande", "密度 中", "阴影 窗口投影", "动效 按压凹陷回弹", "最小化 Genie吸入Dock"]
colors: [{"h": "#3FA9F5", "name": "水蓝", "use": "果冻按钮主色"}, {"h": "#0B6BC4", "name": "深海蓝", "use": "按钮暗部"}, {"h": "#FFFFFF", "name": "高光白", "use": "顶部弧光"}, {"h": "#EAF6FF", "name": "条纹底", "use": "细条纹背景"}]
cover: {"t": "aqua", "bg": "#EAF6FF", "fg": "#2A6EBB", "ac": "#3FA9F5"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/aqua/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/aqua/mobile.html"}
---

# Mac 水滴（Mac OS X Aqua）

> 家族：glass-gloss · 年代：2000s · 通用性：个性

## 1 一句话

Mac Aqua：条纹天幕下的果冻按钮——2000 年，界面第一次让人想舔一口。

## 2 家族层

- **年代**：2000s
- **来历与演化**：2000 年 Mac OS X 公开测试版发布，乔布斯演示时说 buttons 让人想舔（lickable）；Aqua 命名即水。条纹（pinstripes）+ 果冻按钮 + 拉丝金属三件套统治 2000-2006 苹果界面，iTunes/iPod 时代把它带向大众。
- **vs aero-glass**：Aero 是磨砂玻璃半透明；Aqua 是实心果冻+高光，不透明
- **vs liquid-glass**：液态玻璃实时折射；Aqua 的高光是画出来的静态仿真

## 3 GUI 实现层

- **结构**：条纹/渐变底 + 果冻控件：按钮是带高光帽的胶囊、窗口是圆角带拉丝金属边、滚动条是蓝色水槽。
- **字体**：Lucida Grande ——Aqua 时代系统字体；衬线仅出现在内容。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#3FA9F5` | 水蓝 | 果冻按钮主色 |
| `#0B6BC4` | 深海蓝 | 按钮暗部 |
| `#FFFFFF` | 高光白 | 顶部弧光 |
| `#EAF6FF` | 条纹底 | 细条纹背景 |
- **动效**：按钮按下果冻凹陷、窗口 genie 吸入 minimize（时代名场面）。
- **不要**：不要扁平化（那就成了别家）、不要暗色（Aqua 世界永远明亮）、不要省条纹。
- **素材方针**：水滴、拉丝金属、塑料壳白（iBook G3 的感）。

**适用品类**：苹果主题项目、2000s 怀旧产品、音乐播放器界面

**避开品类**：现代系统设计、信息密集工具

## 4 机器层

指纹速览：条纹 蓝白细条纹 · 质感 果冻白弧高光 · 圆角 胶囊大圆角 · 渐变 上亮下深 · 描边 果冻深描边2px · 窗口 红黄绿三灯 · 金属 拉丝只做外壳 · 色数 蓝阶加白 · 字体 Lucida Grande · 密度 中 · 阴影 窗口投影 · 动效 按压凹陷回弹 · 最小化 Genie吸入Dock

## 5 血统

- 来源状态：`known`
- 血统说明：Mac OS X 2000 发布史实（lickable buttons 轶事为通识）；CSV 无条目，待核验。

## 6 提示词集

### 旧版九槽提示词

```
用 Mac OS X Aqua 风格设计：蓝白细条纹底 #EAF6FF，果冻质感按钮（胶囊形，上半透亮天蓝 #3FA9F5 带 40% 高度白色弧形高光，下半深海蓝 #0B6BC4，2px 深色描边）；窗口圆角带拉丝金属边；Lucida Grande 小字；按下果冻凹陷动效。2000 年让人想舔一口的界面。
```

**负面约束**：不要扁平化（那就成了别家）、不要暗色（Aqua 世界永远明亮）、不要省条纹。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/aqua/web.html`
- 移动演示（mobile）：`demos/aqua/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/aqua-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

