---
id: carbon
zh: IBM Carbon
en: IBM Carbon
family: reference
era: 2019
mode: both
tags: ["网格", "直角", "低饱和"]
best_for: ["企业级 IBM 生态", "大型 B 端", "数据平台"]
avoid_for: ["轻快 C 端", "儿童产品"]
source: ref
fp: ["网格 2×2 纪律", "最小单位 8px", "字体 IBM Plex 全家桶", "字重 300/400/600 三档", "色数 灰阶主导，蓝只给主动作", "色板 64 色板，语义 token 取色", "圆角 0", "阴影 极轻，灰阶边框分层", "密度 表格第一主角，中高密度", "按钮 每屏一颗 primary", "动效 生产性动效·时长 70-700ms"]
colors: [{"h": "#0F62FE", "name": "IBM 蓝", "use": "主操作"}, {"h": "#F4F4F4", "name": "Gray 10", "use": "底"}, {"h": "#161616", "name": "Gray 100", "use": "文字"}]
cover: {"t": "dash", "bg": "#F4F4F4", "fg": "#161616", "ac": "#0F62FE", "x2": "#FFFFFF"}
gui_tier: main
heat: 6.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/carbon/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/carbon/mobile.html"}
---

# IBM Carbon（IBM Carbon）

> 家族：reference · 年代：2019 · 通用性：通用

## 1 一句话

IBM Carbon：2×2 网格是圣经——百年 IBM 的可计算秩序。

## 2 家族层

- **年代**：2019
- **来历与演化**：IBM Design Language（2012）→ Carbon Design System（2019 开源 carbon.design）；IBM Plex 字体（2017）专属；64 色板网格化色彩系统是行业参考。
- **vs ant-design**：同赛道：Carbon 网格纪律更严（2×2）、字重更工程

## 3 GUI 实现层

- **结构**：2×2 网格（间距 8 倍数纪律）；直角容器；图标 32px 网格。
- **字体**：IBM Plex Sans/Serif/Mono 全家桶。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0F62FE` | IBM 蓝 | 主操作 |
| `#F4F4F4` | Gray 10 | 底 |
| `#161616` | Gray 100 | 文字 |
- **动效**：生产性动效（不做装饰）。
- **不要**：不要脱离 2×2 网格。
- **素材方针**：Carbon 图标。

**适用品类**：企业级 IBM 生态、大型 B 端、数据平台

**避开品类**：轻快 C 端、儿童产品

## 4 机器层

指纹速览：网格 2×2 纪律 · 最小单位 8px · 字体 IBM Plex 全家桶 · 字重 300/400/600 三档 · 色数 灰阶主导，蓝只给主动作 · 色板 64 色板，语义 token 取色 · 圆角 0 · 阴影 极轻，灰阶边框分层 · 密度 表格第一主角，中高密度 · 按钮 每屏一颗 primary · 动效 生产性动效·时长 70-700ms

## 5 血统

- 来源状态：`ref`
- 血统说明：官方 carbon.design；IBM 2019 开源。

## 6 提示词集

### 旧版九槽提示词

```
用 IBM Carbon 风格设计：#F4F4F4 底直角容器、IBM 蓝 #0F62FE 主操作、IBM Plex 全家桶、2×2 网格纪律；64 色板语义 token；生产性动效不装饰。百年企业的可计算秩序。
```

**负面约束**：不要脱离 2×2 网格。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/carbon/web.html`
- 移动演示（mobile）：`demos/carbon/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/carbon-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

