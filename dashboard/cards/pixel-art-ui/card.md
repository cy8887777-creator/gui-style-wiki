---
id: pixel-art-ui
zh: 像素风
en: Pixel Art UI
family: neon-nostalgia
era: 1980s
mode: both
tags: ["像素", "直角", "高饱和", "等宽字"]
best_for: ["indie 游戏", "复古主题", "音乐游戏", "独立创作平台"]
avoid_for: ["企业服务", "长文阅读", "无障碍优先"]
source: csv
fp: ["圆角 0（锯齿）", "阴影 像素阶梯", "色数 ≤32 色板", "渐变 禁（用抖动）", "字体 点阵", "密度 中"]
colors: [{"h": "#1A1A2E", "name": "夜蓝", "use": "底色"}, {"h": "#39FF14", "name": "荧光绿", "use": "高亮与选中"}, {"h": "#FF00FF", "name": "品红", "use": "稀有与强调"}]
cover: {"t": "pixel", "bg": "#1A1A2E", "fg": "#39FF14", "ac": "#FF00FF"}
gui_tier: pers
heat: 4.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/pixel-art-ui/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/pixel-art-ui/mobile.html"}
---

# 像素风（Pixel Art UI）

> 家族：neon-nostalgia · 年代：1980s · 通用性：个性

## 1 一句话

像素风（Pixel Art UI）：把界面画在方格纸上——每个点都看得见，颜色一只手数得过来。

## 2 家族层

- **年代**：1980s
- **来历与演化**：FC/MD/SFC 时代硬件限制的直接产物：调色板 16-64 色、分辨率 256×224。90 年代 3D 化后被淘汰，2000s 起 indie 游戏复兴使其变成自觉的美学选择——今天的像素风是「精确的低清」，每颗像素都是摆好的。
- **vs cassette-futurism**：卡带未来是 CRT 屏幕上的连续荧光；像素风是方块拼图，锯齿是身份

## 3 GUI 实现层

- **结构**：一切对齐到像素网格：按钮、窗口、进度条都是像素画的矩形；信息用图标+短句，像游戏菜单。
- **字体**：Press Start 2P / Fusion Pixel / Zpix——点阵位图字体，中文用 12px 像素字。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#1A1A2E` | 夜蓝 | 底色 |
| `#39FF14` | 荧光绿 | 高亮与选中 |
| `#FF00FF` | 品红 | 稀有与强调 |
- **动效**：帧步进（无缓动）、闪烁光标、8-bit 音效配合的跳帧动画；转场硬切。
- **不要**：不要平滑曲线、不要模糊阴影、不要抗锯齿。
- **素材方针**：像素画图标与角色；背景可用抖动渐变（dithering）而非真渐变。

**适用品类**：indie 游戏、复古主题、音乐游戏、独立创作平台

**避开品类**：企业服务、长文阅读、无障碍优先

## 4 机器层

指纹速览：圆角 0（锯齿） · 阴影 像素阶梯 · 色数 ≤32 色板 · 渐变 禁（用抖动） · 字体 点阵 · 密度 中

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #52（Pixel Art）提供指纹；游戏史脉络为补写待核验。

## 6 提示词集

### 旧版九槽提示词

```
用像素风（Pixel Art UI）设计：一切元素对齐像素网格，方块拼图、锯齿边缘；限定 16-32 色复古色板（夜蓝底 #1A1A2E、荧光绿 #39FF14、品红 #FF00FF）；点阵字体（Press Start 2P / Zpix），中文 12px 像素字；渐变用抖动色块模拟而不是平滑渐变；动画按帧步进、硬切转场，配 8-bit 音效；不要平滑曲线、模糊阴影和抗锯齿。
```

**负面约束**：不要平滑曲线、不要模糊阴影、不要抗锯齿。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/pixel-art-ui/web.html`
- 移动演示（mobile）：`demos/pixel-art-ui/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/pixel-art-ui-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

