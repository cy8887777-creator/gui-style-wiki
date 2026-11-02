---
id: spatial-ui
zh: 空间计算界面
en: Spatial UI / VisionOS
family: ai-spatial
era: 2020s
mode: both
tags: ["玻璃透明", "大圆角", "柔影", "渐变"]
best_for: ["VR/AR 应用", "visionOS 开发", "AR 展览导览", "未来概念演示"]
avoid_for: ["传统平面产品照搬", "信息密集工具"]
source: csv
fp: ["圆角 20px+", "阴影 真实空间投影", "面板 磨砂白 15-30%", "色数 玻璃中性随环境", "层级 近亮远暗分景深", "交互 注视悬停·捏合确认", "图标 圆形三层注视展开", "文字 大字号远距可读", "动效 头部视差随动", "密度 刻意低"]
colors: [{"h": "#2B3A55", "name": "空间暮蓝", "use": "环境底"}, {"h": "#8FA8C8", "name": "远景灰蓝", "use": "远层面板"}, {"h": "#D8E4F0", "name": "近景冰白", "use": "近层面板"}]
cover: {"t": "spatial", "bg": "#2B3A55", "fg": "#8FA8C8", "ac": "#D8E4F0", "x2": "#D8E4F0"}
gui_tier: main
heat: 5.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/spatial-ui/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/spatial-ui/mobile.html"}
---

# 空间计算界面（Spatial UI / VisionOS）

> 家族：ai-spatial · 年代：2020s · 通用性：通用

## 1 一句话

空间计算界面（Spatial UI）：玻璃板悬浮在房间里——界面有了景深，你的目光就是光标。

## 2 家族层

- **年代**：2020s
- **来历与演化**：2023 年 6 月 Apple Vision Pro 与 visionOS 发布：Ornament/Glass 材质、眼球注视+捏合交互、窗口有真实空间投影。CSV #55（Spatial UI VisionOS）记录其指纹（frosted glass 15-30%、gaze-hover、depth）。Meta Quest 的 Horizon 界面同赛道。
- **vs glassmorphism**：玻璃拟态是平面上的玻璃贴图；空间 UI 的玻璃真的有景深与投影
- **vs liquid-glass**：液态玻璃是 2D 系统的折射进化；空间 UI 是三维放置

## 3 GUI 实现层

- **结构**：深度层级：背景环境 → 中景玻璃面板 → 前景控件；窗口可缩放远近；注视态高亮（hover=gaze）。
- **字体**：SF Pro 动态字阶（随距离缩放）；文字永在面板上不在空间里飘。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#2B3A55` | 空间暮蓝 | 环境底 |
| `#8FA8C8` | 远景灰蓝 | 远层面板 |
| `#D8E4F0` | 近景冰白 | 近层面板 |
- **动效**：面板随头部微视差、目光注视高亮、捏合缩放弹性；一切动效需「物理可信」。
- **不要**：不要小字（阅读距离远）、不要平面思维排布、不要无深度的贴图玻璃。
- **素材方针**：磨砂玻璃、微光粒子、环境光反射。

**适用品类**：VR/AR 应用、visionOS 开发、AR 展览导览、未来概念演示

**避开品类**：传统平面产品照搬、信息密集工具

## 4 机器层

指纹速览：圆角 20px+ · 阴影 真实空间投影 · 面板 磨砂白 15-30% · 色数 玻璃中性随环境 · 层级 近亮远暗分景深 · 交互 注视悬停·捏合确认 · 图标 圆形三层注视展开 · 文字 大字号远距可读 · 动效 头部视差随动 · 密度 刻意低

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #55（Spatial UI VisionOS）；Apple WWDC 2023 发布为通识。

## 6 提示词集

### 旧版九槽提示词

```
用空间计算界面（Spatial UI / visionOS）风格设计：暮蓝环境 #2B3A55 中三块磨砂玻璃面板错落悬浮（15-30% 白透明、20px+ 圆角、不同深度带真实投影），近层亮远层暗，微光粒子漂浮；面板随头部视差、目光注视高亮、捏合缩放弹性；大字低密度——3 米外可读。界面是悬浮在房间里的玻璃板。
```

**负面约束**：不要小字（阅读距离远）、不要平面思维排布、不要无深度的贴图玻璃。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/spatial-ui/web.html`
- 移动演示（mobile）：`demos/spatial-ui/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/spatial-ui-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

