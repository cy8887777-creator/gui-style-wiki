---
id: letterpress
zh: 活版印刷
en: Letterpress
family: postmodern-pop
era: 2010s
mode: light
tags: ["低饱和", "高对比", "手绘"]
best_for: ["婚礼请柬", "精品包装", "名片", "高端菜单"]
avoid_for: ["屏幕动效主导的产品"]
source: known
fp: {"圆角": "0", "阴影": "反向压痕", "色数": "1-2 专色", "渐变": "禁", "纸纹": "必需", "密度": "低"}
colors: [{"h": "#F1EDE2", "name": "棉纸米", "use": "底"}, {"h": "#3E3A32", "name": "油墨黑褐", "use": "文字"}, {"h": "#B3402E", "name": "朱砂印", "use": "可选第二色"}]
cover: {"t": "press", "bg": "#F1EDE2", "fg": "#3E3A32", "ac": "#3E3A32", "x2": "#3E3A32"}
gui_tier: pers
heat: 2.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/letterpress/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/letterpress/mobile.html"}
---

# 活版印刷（Letterpress）

> 家族：postmodern-pop · 年代：2010s · 通用性：个性

## 1 一句话

活版印刷（Letterpress）：铅字深深压进棉纸——字是有重量的，摸得到。

## 2 家族层

- **年代**：2010s
- **来历与演化**：铅活字印刷 1450 年古腾堡起家，1960s 被胶印淘汰后 1990s 末在精品印刷工作室复活（ NA 工作室与婚礼市场带动）；数字模拟靠压痕阴影+纸纹滤镜。中文语境的「letterpress 文创」同期兴起。
- **vs risograph**：riso 是速印机的荧光误差；letterpress 是慢印机的凹痕质感
- **vs victorian**：维多利亚是装饰风格；letterpress 是印刷工艺

## 3 GUI 实现层

- **结构**：纸品排版：大字居中 + 细线分隔 + 小注；一切元素带压痕（内阴影模拟凹陷）。
- **字体**：古典衬线（Georgia/Caslon）特粗 + 意体；字重越重压痕越深。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#F1EDE2` | 棉纸米 | 底 |
| `#3E3A32` | 油墨黑褐 | 文字 |
| `#B3402E` | 朱砂印 | 可选第二色 |
- **动效**：按压式入场（元素凹进再回弹）；纸纹静止。
- **不要**：不要亮色荧光、不要数码渐变、不要发光。
- **素材方针**：棉纸纹理、压痕、油墨不匀边缘、老铅字磨损。

**适用品类**：婚礼请柬、精品包装、名片、高端菜单

**避开品类**：屏幕动效主导的产品

## 4 机器层

指纹速览：圆角 0 · 阴影 反向压痕 · 色数 1-2 专色 · 渐变 禁 · 纸纹 必需 · 密度 低

## 5 血统

- 来源状态：`known`
- 血统说明：1990s 末 letterpress 复兴（婚礼/精品市场）；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用活版印刷（Letterpress）风格设计：棉纸米底 #F1EDE2 带纸纹噪点，油墨黑褐 #3E3A32 衬线特粗大字「PRESS」带边缘洇墨与凹槽压痕感（内阴影反向），斜体小注与细线同质感；一两色专色、按压回弹入场动效。铅字压进棉纸——字是有重量的。
```

**负面约束**：不要亮色荧光、不要数码渐变、不要发光。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/letterpress/web.html`
- 移动演示（mobile）：`demos/letterpress/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/letterpress-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

