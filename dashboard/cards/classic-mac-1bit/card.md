---
id: classic-mac-1bit
zh: 初代 Mac 黑白
en: Classic Macintosh 1-bit
family: retrofuture
era: 1980s
mode: dark
tags: ["像素", "等宽字", "高对比", "禁渐变"]
best_for: ["复古彩蛋", "开发者致敬", "极客品牌"]
avoid_for: ["大众消费主界面", "影像密集场景", "金融数据看板"]
source: known
fp: ["色数 严格两色 1-bit", "灰度 棋盘抖动模拟", "字体 点阵位图字", "图标 32px 手工点绘", "网格 1px 对齐", "窗口 双线框标题条", "按钮 白底黑框小圆角", "选中 反白", "动效 瞬时闪烁无缓动", "渐变 禁"]
colors: [{"h": "#F6F6F2", "name": "荧光白", "use": "亮部"}, {"h": "#000000", "name": "像素黑", "use": "暗部"}]
cover: {"t": "mac1bit", "bg": "#F6F6F2", "fg": "#000000", "ac": "#000000", "x2": "#000000"}
gui_tier: pers
heat: 2.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/classic-mac-1bit/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/classic-mac-1bit/mobile.html"}
---

# 初代 Mac 黑白（Classic Macintosh 1-bit）

> 家族：retrofuture · 年代：1980s · 通用性：个性

## 1 一句话

初代 Mac 黑白（Classic Macintosh 1-bit）：512×342 个像素点——计算机第一次对你微笑。

## 2 家族层

- **年代**：1980s
- **来历与演化**：1984 年 Macintosh 512×342 1-bit 屏幕 + Susan Kare 的图标系统（Happy Mac、垃圾篓、Command 键花形——从瑞典地图上的营地符号找来）；字体 Chicago、Geneva、Monaco 同期诞生。《1984》广告导演 Ridley Scott。它是 GUI 民主化的创世章。
- **vs win95-retro**：Win95 有 16 色灰面板；初代 Mac 纯黑白且更早（1984 vs 1995）
- **vs ascii-art**：ASCII 用字符拼；1-bit Mac 用像素点阵（有图标系统）

## 3 GUI 实现层

- **结构**：点阵构图：1px 网格对齐、黑白棋盘抖动做灰、图标 16/32px 网格手工设计；窗口直角双线框。
- **字体**：Chicago（标题/菜单）+ Geneva/Monaco（正文）+ Cairo（花体彩蛋）——全部点阵。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#F6F6F2` | 荧光白 | 亮部 |
| `#000000` | 像素黑 | 暗部 |
- **动效**：光标眨眼、Happy Mac 眨眼、逐字打出；磁带咔哒。
- **不要**：不要灰度抗锯齿（1bit 无中间色）、不要曲线平滑、不要彩色。
- **素材方针**：点阵、棋盘抖动、米色外壳想象、软盘。

**适用品类**：复古彩蛋、开发者致敬、极客品牌

**避开品类**：大众消费主界面、影像密集场景、金融数据看板

## 4 机器层

指纹速览：色数 严格两色 1-bit · 灰度 棋盘抖动模拟 · 字体 点阵位图字 · 图标 32px 手工点绘 · 网格 1px 对齐 · 窗口 双线框标题条 · 按钮 白底黑框小圆角 · 选中 反白 · 动效 瞬时闪烁无缓动 · 渐变 禁

## 5 血统

- 来源状态：`known`
- 血统说明：Macintosh 1984 + Susan Kare 图标系统史实；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用初代 Mac 黑白（Classic Macintosh 1-bit）风格设计：荧光白底 #F6F6F2 像素黑 #000000，严格 1-bit 两色——Happy Mac 方脸图标（点眼微笑）、虚线点阵边框、等宽字「HELLO. I AM MACINTOSH.」逐字打出，白底黑框 OK 按钮；棋盘抖动模拟灰度，光标眨眼。512×342 个像素点——计算机第一次微笑。
```

**负面约束**：不要灰度抗锯齿（1bit 无中间色）、不要曲线平滑、不要彩色。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/classic-mac-1bit/web.html`
- 移动演示（mobile）：`demos/classic-mac-1bit/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/classic-mac-1bit-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

