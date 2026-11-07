---
id: win95-retro
zh: Win95 复古
en: Windows 95 Retro
family: neon-nostalgia
era: 1990s
mode: light
tags: ["直角", "等宽字", "高对比", "无阴影"]
best_for: ["复古项目", "独立游戏", "梗文化站点", "开发者彩蛋页"]
avoid_for: ["现代消费产品正篇"]
source: known
fp: ["面板 银灰一色铺满", "立体 双边框浮雕凸起凹陷", "圆角 全直角", "色数 16 色硬上限", "渐变 仅标题条深蓝转亮蓝", "字体 点阵 9pt 禁抗锯齿", "窗口 标题条任务栏开始钮成套", "动效 零动画按下凹陷 1px"]
colors: [{"h": "#C0C0C0", "name": "面板灰", "use": "全部控件"}, {"h": "#000080", "name": "标题蓝", "use": "标题条与选中"}, {"h": "#008080", "name": "桌面青", "use": "壁纸"}]
cover: {"t": "win95", "bg": "#008080", "fg": "#000000", "ac": "#000080"}
gui_tier: pers
heat: 3.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/win95-retro/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/win95-retro/mobile.html"}
---

# Win95 复古（Windows 95 Retro）

> 家族：neon-nostalgia · 年代：1990s · 通用性：个性

## 1 一句话

Win95 复古（Windows 95 Retro）：灰面板、凸起按钮、蓝标题条——一代人的电脑长这样。

## 2 家族层

- **年代**：1990s
- **来历与演化**：Windows 95（1995）确立的桌面范式：Chicago 字体、3D 凸起/凹陷控件语法（Light/Shadow 双边框）、16 色 tab 壁纸。它的视觉系统出自微软设计组 + Paul Bradley 等 IDEO 顾问。今天 React95/98.css 等开源库让它成为可调用的风格包。
- **vs web2-retro**：Web 2.0 圆润果冻；Win95 方正哑灰——同一个 90 年代的两个性格
- **vs classic-mac-1bit**：Mac 1-bit 是黑白像素；Win95 是灰面板拟立体

## 3 GUI 实现层

- **结构**：窗口管理范式：标题条（深蓝/渐变蓝）+ 菜单栏 + 客户区 + 状态栏；控件全部 2px 双边框造 3D（左上白右下灰）。
- **字体**：MS Sans Serif / Tahoma / 宋体点阵；9pt 是正统。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#C0C0C0` | 面板灰 | 全部控件 |
| `#000080` | 标题蓝 | 标题条与选中 |
| `#008080` | 桌面青 | 壁纸 |
- **动效**：点击下沉 1px（凸起变凹陷）；窗口瞬开瞬关。无动画是它的尊严。
- **不要**：不要圆角、不要平滑阴影（3D 全靠双边框）、不要抗锯齿字体。
- **素材方针**：16 色像素图标、马赛克壁纸、avi 沙漏光标。

**适用品类**：复古项目、独立游戏、梗文化站点、开发者彩蛋页

**避开品类**：现代消费产品正篇

## 4 机器层

指纹速览：面板 银灰一色铺满 · 立体 双边框浮雕凸起凹陷 · 圆角 全直角 · 色数 16 色硬上限 · 渐变 仅标题条深蓝转亮蓝 · 字体 点阵 9pt 禁抗锯齿 · 窗口 标题条任务栏开始钮成套 · 动效 零动画按下凹陷 1px

## 5 血统

- 来源状态：`known`
- 血统说明：Windows 95 界面史实（React95/98.css 开源库佐证）；待核验。

## 6 提示词集

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/win95-retro/web.html`
- 移动演示（mobile）：`demos/win95-retro/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/win95-retro-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

