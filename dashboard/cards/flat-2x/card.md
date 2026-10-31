---
id: flat-2x
zh: 扁平 2.0
en: Flat 2.0 / Flat Design 2.0
family: swiss-minimal
era: 2010s
mode: both
tags: ["柔影", "渐变", "高饱和"]
best_for: ["内容平台", "电商", "企业工具", "教育产品"]
avoid_for: ["暗黑风品牌", "重度沉浸式游戏"]
source: csv
fp: {"圆角": "2-6px", "阴影": "长影 45°", "色数": "3-5", "渐变": "微", "密度": "中"}
colors: [{"h": "#E8734A", "name": "陶橘", "use": "主色"}, {"h": "#F7B267", "name": "杏黄", "use": "辅色"}, {"h": "#C0562F", "name": "深赭", "use": "文字"}]
cover: {"t": "flat", "bg": "#FDF2E9", "fg": "#C0562F", "ac": "#E8734A", "x2": "#F7B267"}
gui_tier: main
heat: 7.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/flat-2x/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/flat-2x/mobile.html"}
---

# 扁平 2.0（Flat 2.0 / Flat Design 2.0）

> 家族：swiss-minimal · 年代：2010s · 通用性：通用

## 1 一句话

扁平 2.0（Flat 2.0）：还是扁平，但允许一点点影子和渐变——为了让你知道这是能按的。

## 2 家族层

- **年代**：2010s
- **来历与演化**：2014 年前后 Google Material Design（纸质隐喻+层级阴影）是集大成者；「Flat 2.0」「Semi-flat」由设计媒体命名。长阴影（Long Shadow）是它的标志性技法。
- **vs flat-design**：初代禁一切影渐；2.0 允许长阴影与微渐变
- **vs material-design**：Material 是 2.0 思想的规范化产品，层级规则更严格

## 3 GUI 实现层

- **结构**：卡片出现但很轻：1px 边或极淡影；色块分区依旧主力。
- **字体**：Roboto / 思源黑体；与初代扁平一致。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#E8734A` | 陶橘 | 主色 |
| `#F7B267` | 杏黄 | 辅色 |
| `#C0562F` | 深赭 | 文字 |
- **动效**：按压下浮 2px、长阴影随动；Material 式 ripple 可用。
- **不要**：不要厚重投影、不要拟物纹理——影子只是提示，不是舞台灯光。
- **素材方针**：扁平插画+微立体小图标；长阴影是标志性装饰。

**适用品类**：内容平台、电商、企业工具、教育产品

**避开品类**：暗黑风品牌、重度沉浸式游戏

## 4 机器层

指纹速览：圆角 2-6px · 阴影 长影 45° · 色数 3-5 · 渐变 微 · 密度 中

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #12 衍生面 + Material Design 史实；「Flat 2.0」命名为设计媒体用语。

## 6 提示词集

### 旧版九槽提示词

```
用扁平 2.0 风格设计：以扁平几何色块为主体，允许克制的修饰——元素带 45° 长阴影、按钮带同色系微渐变与按压反馈；主色陶橘 #E8734A 配杏黄 #F7B267；圆角 2-6px；Roboto/思源黑体；动效为下浮与波纹。扁平的清爽加上一点点体积感。
```

**负面约束**：不要厚重投影、不要拟物纹理——影子只是提示，不是舞台灯光。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/flat-2x/web.html`
- 移动演示（mobile）：`demos/flat-2x/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/flat-2x-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

