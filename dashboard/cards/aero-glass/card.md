---
id: aero-glass
zh: Windows Aero 玻璃
en: Windows Aero Glass
family: glass-gloss
era: 2000s
mode: light
tags: ["玻璃透明", "渐变", "柔影", "毛玻璃", "发光描边"]
best_for: ["复古系统主题", "怀旧概念页", "Windows 主题项目"]
avoid_for: ["现代极简产品", "性能受限场景"]
source: known
fp: ["圆角 8-10px 窗体", "玻璃 背后模糊 半透白填充", "描边 2px 冰蓝发光", "高光 顶部高光弧", "阴影 短软投影 冷辉光", "色数 蓝青主调 暖色点缀", "字体 Segoe UI 无衬线", "内容区 不透明 玻璃只做框", "图标 高光立体 玻璃反光", "密度 中 窗内常规排版", "动效 短促扫光 无弹跳", "动效 Flip 3D 立体切换"]
colors: [{"h": "#0A3D62", "name": "深海蓝", "use": "默认玻璃色调"}, {"h": "#9CD6FF", "name": "冰蓝", "use": "发光描边"}, {"h": "#FFFFFF", "name": "高光白", "use": "顶部弧光"}]
cover: {"t": "vista", "bg": "#0A3D62", "fg": "#9CD6FF", "ac": "#5DADE2"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/aero-glass/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/aero-glass/mobile.html"}
---

# Windows Aero 玻璃（Windows Aero Glass）

> 家族：glass-gloss · 年代：2000s · 通用性：个性

## 1 一句话

Windows Aero：半透明玻璃窗框带发光描边——2006 年，毛玻璃第一次统治整个操作系统。

## 2 家族层

- **年代**：2000s
- **来历与演化**：Windows Vista（2006）引入、Windows 7（2009）巅峰的 Aero 玻璃界面语言；名字官方释义为 Authentic/Energetic/Reflective/Open。2012 年 Windows 8 转向 Metro 扁平后谢幕，2020 年被 Fluent 的 Mica 材质隔代致敬。
- **vs frutiger-aero**：Frutiger Aero 是含自然元素的整体美学；Aero Glass 特指窗体玻璃语言
- **vs glassmorphism**：玻璃拟态是其精神后代：同样的磨砂+描边，牺牲了发光边框的浮夸

## 3 GUI 实现层

- **结构**：窗口化布局：玻璃边框（8px 级）包裹不透明内容区；任务栏、开始菜单同样玻璃化；打开的窗口有反光动画。
- **字体**：Segoe UI——为 Aero 而生的字体，ClearType 调校。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0A3D62` | 深海蓝 | 默认玻璃色调 |
| `#9CD6FF` | 冰蓝 | 发光描边 |
| `#FFFFFF` | 高光白 | 顶部弧光 |
- **动效**：窗口开启时的玻璃反光扫过、Flip 3D 立体切换、最大化时的水波。2006 年的炫技。
- **不要**：不要全屏磨砂（当年性能爆炸）、不要无高光弧的玻璃（那就是普通半透明）。
- **素材方针**：玻璃反射贴图、极光壁纸（Aero 默认壁纸是时代记忆）、光斑。

**适用品类**：复古系统主题、怀旧概念页、Windows 主题项目

**避开品类**：现代极简产品、性能受限场景

## 4 机器层

指纹速览：圆角 8-10px 窗体 · 玻璃 背后模糊 半透白填充 · 描边 2px 冰蓝发光 · 高光 顶部高光弧 · 阴影 短软投影 冷辉光 · 色数 蓝青主调 暖色点缀 · 字体 Segoe UI 无衬线 · 内容区 不透明 玻璃只做框 · 图标 高光立体 玻璃反光 · 密度 中 窗内常规排版 · 动效 短促扫光 无弹跳 · 动效 Flip 3D 立体切换

## 5 血统

- 来源状态：`known`
- 血统说明：Windows Vista/7 系统史实；CARI 追认命名关联 Frutiger Aero；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用 Windows Aero 玻璃风格设计：深蓝场景 #0A3D62 上悬浮半透明玻璃窗体——填充 18% 白、边缘 2px 冰蓝发光描边 #9CD6FF、顶部一条极亮白色高光弧线；内容区不透明保读性；Segoe UI 字体；开启时玻璃反光扫过。2006 年毛玻璃的第一次胜利。
```

**负面约束**：不要全屏磨砂（当年性能爆炸）、不要无高光弧的玻璃（那就是普通半透明）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/aero-glass/web.html`
- 移动演示（mobile）：`demos/aero-glass/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/aero-glass-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

