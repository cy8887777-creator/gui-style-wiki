---
id: metro
zh: 微软 Metro
en: Metro / MDL2
family: reference
era: 2010
mode: light
tags: ["直角", "高饱和", "网格", "无阴影"]
best_for: ["信息聚合", "工具启动器", "复古微软主题"]
avoid_for: ["拟物内容", "游戏"]
source: ref
fp: {"圆角": "0", "阴影": "无", "色数": "纯色瓦片", "渐变": "禁", "细字大字": "签名", "密度": "瓦片级"}
colors: [{"h": "#E81123", "name": "瓦片红", "use": "强调"}, {"h": "#0063B1", "name": "瓦片蓝", "use": "主瓦片"}, {"h": "#333333", "name": "文字深灰", "use": "标题"}]
cover: {"t": "metro", "bg": "#FFFFFF", "fg": "#333333", "ac": "#E81123", "x2": "#0063B1"}
gui_tier: main
heat: 4.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/metro/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/metro/mobile.html"}
---

# 微软 Metro（Metro / MDL2）

> 家族：reference · 年代：2010 · 通用性：通用

## 1 一句话

Metro：色块即界面——比扁平化潮流早了三年，可惜只有 Windows Phone 用户见过。

## 2 家族层

- **年代**：2010
- **来历与演化**：微软 2010 Windows Phone 7 发布（源自 Zune/西雅图公交标识设计语言），2012 Windows 8 全线押注；「Metro」名因商标争议改名 MDL2。iOS 7（2013）的扁平化被认为受其启发。
- **vs flat-design**：Metro 是扁平化的先声且更纯粹（零圆角零阴影零渐变）

## 3 GUI 实现层

- **结构**：瓦片网格：纯色矩形无缝拼贴 + 横滑分区；内容即色块（图片直接填充瓦片）。
- **字体**：Segoe UI Light 大标题（细字重大字号是签名）+ Segoe UI 正文。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#E81123` | 瓦片红 | 强调 |
| `#0063B1` | 瓦片蓝 | 主瓦片 |
| `#333333` | 文字深灰 | 标题 |
- **动效**：瓦片翻转、视差横滑；利落无弹。
- **不要**：不要圆角阴影渐变（三大禁忌）、不要拟物。
- **素材方针**：纯色块、Segoe MDL2 图标。

**适用品类**：信息聚合、工具启动器、复古微软主题

**避开品类**：拟物内容、游戏

## 4 机器层

指纹速览：圆角 0 · 阴影 无 · 色数 纯色瓦片 · 渐变 禁 · 细字大字 签名 · 密度 瓦片级

## 5 血统

- 来源状态：`ref`
- 血统说明：Windows Phone 7（2010）/ Windows 8（2012）史实；官方 MDL2。

## 6 提示词集

### 旧版九槽提示词

```
用 Metro 风格设计：白底纯色矩形瓦片无缝拼贴（红 #E81123、蓝 #0063B1、绿、紫、橙），无圆角无阴影无渐变；Segoe UI Light 细字重大标题全小写「start」式排版；瓦片翻转与视差横滑。比扁平化早三年的纯粹。
```

**负面约束**：不要圆角阴影渐变（三大禁忌）、不要拟物。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/metro/web.html`
- 移动演示（mobile）：`demos/metro/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/metro-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

