---
id: analog-horror
zh: 模拟恐怖
en: Analog Horror
family: scifi-fui
era: 2020s
mode: dark
tags: ["等宽字", "高对比", "拼贴"]
best_for: ["ARG 游戏", "恐怖短片", "音乐视觉", "万圣节活动"]
avoid_for: ["儿童", "医疗场景", "信任敏感型品牌（金融/母婴/日用）"]
source: known
fp: {"圆角": "无", "阴影": "噪点", "色数": "黑白+红", "渐变": "禁", "质感": "VHS 劣化", "密度": "低"}
colors: [{"h": "#0A0A0A", "name": "带噪黑", "use": "底"}, {"h": "#E8E8E8", "name": "磷光白", "use": "文字与噪点"}, {"h": "#FF3B30", "name": "REC 红", "use": "录制点与警报"}]
cover: {"t": "vhs", "bg": "#0A0A0A", "fg": "#E8E8E8", "ac": "#FF3B30"}
gui_tier: pers
heat: 2.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/analog-horror/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/analog-horror/mobile.html"}
---

# 模拟恐怖（Analog Horror）

> 家族：scifi-fui · 年代：2020s · 通用性：个性

## 1 一句话

模拟恐怖（Analog Horror）：本地新闻突然变得不对劲——VHS 噪点里藏着不想让你看见的东西。

## 2 家族层

- **年代**：2020s
- **来历与演化**：2021 年 YouTube 系列《Local 58》（Kris Straub）与《The Mandela Magazine》确立的格式：伪VHS录像 + 应急广播插入 + 隐藏帧恐怖。它继承了 1990s「诅咒录像带」母题（《午夜凶铃》1998），用最低成本（扫描线+文字条）做出高浓度不安。
- **vs weirdcore**：怪核只有氛围不对劲；模拟恐怖有叙事推进与恐怖实体
- **vs vaporwave**：蒸汽波怀旧滤镜是舒适的；模拟恐怖用同样的素材做不适

## 3 GUI 实现层

- **结构**：伪录像层：REC 计时/时间戳角标 + 应急警报文字条（EAS 风格）+ 故意劣化的画面 + 偶发的单帧插入。
- **字体**：VHS OSD 字体（等宽粗体）、EAS 警报条黑字黄底、打字机报告体。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0A0A0A` | 带噪黑 | 底 |
| `#E8E8E8` | 磷光白 | 文字与噪点 |
| `#FF3B30` | REC 红 | 录制点与警报 |
- **动效**：走带噪点、跟踪抖动（画面底部滚动错位）、音频滴声；插入帧硬切。
- **不要**：不要高清、不要配现代 UI、不要解释太多——留白才瘆人。
- **素材方针**：VHS 扫描线、磁带拖影、静电噪点、90s 摄像头画质、新闻演播室截图。

**适用品类**：ARG 游戏、恐怖短片、音乐视觉、万圣节活动

**避开品类**：儿童、医疗场景、信任敏感型品牌（金融/母婴/日用）

## 4 机器层

指纹速览：圆角 无 · 阴影 噪点 · 色数 黑白+红 · 渐变 禁 · 质感 VHS 劣化 · 密度 低

## 5 血统

- 来源状态：`known`
- 血统说明：《Local 58》2021 与《曼德拉记录》确立格式；《午夜凶铃》母题关联；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用模拟恐怖（Analog Horror）风格设计：黑底 #0A0A0A 磷光白 #E8E8E8 等宽字——左上「● REC」红点闪烁 #FF3B30，右上时间戳，中央「TAPE 03」贴标，走带噪点与底部跟踪抖动；可插入黄底黑字 EAS 应急警报条与单帧隐藏信息；画面故意劣化。本地新闻突然变得不对劲了。
```

**负面约束**：不要高清、不要配现代 UI、不要解释太多——留白才瘆人。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/analog-horror/web.html`
- 移动演示（mobile）：`demos/analog-horror/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/analog-horror-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

