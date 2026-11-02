---
id: wireframe-lineart
zh: 线框透视
en: Wireframe / Line Art
family: ai-spatial
era: 2020s
mode: dark
tags: ["等宽字", "直角", "禁渐变", "霓虹发光"]
best_for: ["科技品牌", "CAD 工具", "加密项目", "3D 产品展示"]
avoid_for: ["温暖生活方式品牌"]
source: known
fp: ["线条 棱边全画含背面线", "填面 无·线即形体", "色数 深底 1-2 线色", "线宽 1-2px 分层级", "辅助 虚线轨道与轴线", "标注 等宽引线工程小字", "渐变 禁", "阴影 无·辉光仅线体极轻", "密度 线周留白疏朗", "动效 缓旋+描边生长"]
colors: [{"h": "#0B1220", "name": "CAD 深蓝", "use": "底"}, {"h": "#6EE7F9", "name": "结构青", "use": "主线条"}, {"h": "#F0ABFC", "name": "测量粉", "use": "辅助线"}]
cover: {"t": "wireframe", "bg": "#0B1220", "fg": "#6EE7F9", "ac": "#F0ABFC", "x2": "#F0ABFC"}
gui_tier: main
heat: 4.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/wireframe-lineart/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/wireframe-lineart/mobile.html"}
---

# 线框透视（Wireframe / Line Art）

> 家族：ai-spatial · 年代：2020s · 通用性：通用

## 1 一句话

线框透视（Wireframe）：只留骨架的 3D——看不见皮肤，才看得见结构。

## 2 家族层

- **年代**：2020s
- **来历与演化**：线框显示是 3D 图形的原始形态（1960s Sketchpad 即线框）；《Tron》（1982）与《战争游戏》把它浪漫化；当代 UI 引用在 CAD、加密货币官网（polygon 线框地球）与 Figma 类工具的空状态。
- **vs hud-fui**：HUD 有全息辉光与数据；线框只有结构线——克制得多
- **vs blueprint**：蓝图是二维制图；线框是三维形体的骨架显示

## 3 GUI 实现层

- **结构**：结构线构图：形体的边线与关键环线全画（含背面线），辅助虚线做轨道/轴线；标注点用小圆+等宽字。
- **字体**：等宽小注（JetBrains Mono）像 CAD 标注；标题可用宽体大写。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0B1220` | CAD 深蓝 | 底 |
| `#6EE7F9` | 结构青 | 主线条 |
| `#F0ABFC` | 测量粉 | 辅助线 |
- **动效**：线框缓慢旋转、线段描边生长（stroke-dashoffset）、顶点闪烁。
- **不要**：不要填色、不要阴影、不要曲线粗糙（线要精准）。
- **素材方针**：结构线、虚线、节点圆点、标注引线。

**适用品类**：科技品牌、CAD 工具、加密项目、3D 产品展示

**避开品类**：温暖生活方式品牌

## 4 机器层

指纹速览：线条 棱边全画含背面线 · 填面 无·线即形体 · 色数 深底 1-2 线色 · 线宽 1-2px 分层级 · 辅助 虚线轨道与轴线 · 标注 等宽引线工程小字 · 渐变 禁 · 阴影 无·辉光仅线体极轻 · 密度 线周留白疏朗 · 动效 缓旋+描边生长

## 5 血统

- 来源状态：`known`
- 血统说明：1960s Sketchpad 起源 +《Tron》1982 浪漫化 + CAD/加密官网引用；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用线框透视（Wireframe/Line Art）风格设计：CAD 深蓝底 #0B1220，青色 #6EE7F9 结构线勾出球体全部经纬（含背面线），虚线轨道与粉色 #F0ABFC 观测轴线小点标注，等宽小字（Ø、角度）像 CAD 图；线框缓慢旋转、描边生长动效。只留骨架的 3D——看不见皮肤，才看得见结构。
```

**负面约束**：不要填色、不要阴影、不要曲线粗糙（线要精准）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/wireframe-lineart/web.html`
- 移动演示（mobile）：`demos/wireframe-lineart/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/wireframe-lineart-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

