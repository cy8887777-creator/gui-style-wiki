---
id: gen-z-chaos
zh: Gen Z 混乱美学
en: Gen Z Chaos / Internet Core
family: brutalist
era: 2020s
mode: both
tags: ["拼贴", "极繁", "高饱和", "贴纸"]
best_for: ["Gen Z 品牌", "音乐人主页", "潮流电商", "个人站"]
avoid_for: ["企业工具", "金融医疗", "无障碍场景"]
source: csv
fp: ["阴影 硬边贴纸", "描边 粗黑全屏统一", "色数 4-6 高饱和", "母题 贴纸截图表情拼贴", "字体 混排忽大忽小", "对齐 无栅格", "密度 极高", "动效 漂移弹跳视差"]
colors: [{"h": "#FF5DA2", "name": "泡泡糖粉", "use": "主贴纸"}, {"h": "#00E5FF", "name": "电光青", "use": "次贴纸"}, {"h": "#FFE14D", "name": "荧光黄", "use": "高亮"}, {"h": "#B39DFF", "name": "香芋紫", "use": "填充"}]
cover: {"t": "chaos", "bg": "#FFF6E8", "fg": "#141414", "ac": "#FF5DA2", "x2": "#00E5FF", "x3": "#B39DFF", "x4": "#FFE14D"}
gui_tier: pers
heat: 2.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/gen-z-chaos/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/gen-z-chaos/mobile.html"}
---

# Gen Z 混乱美学（Gen Z Chaos / Internet Core）

> 家族：brutalist · 年代：2020s · 通用性：个性

## 1 一句话

Gen Z 混乱美学（Gen Z Chaos）：贴纸弹幕截图糊满一屏——乱，但乱得像我今晚刷到的信息流。

## 2 家族层

- **年代**：2020s
- **来历与演化**：CSV #57（Gen Z Chaos / Maximalism, 2023+）记录：从 Gucci 与 Vaporland 的联名页到Gen Z 创作者的个人站——拼贴表情、弹幕式文字、故意的「素材过载」。是网络文化对极简精英审美的正面造反。
- **vs maximalism**：极繁主义有装饰传统（织物/花纹）；混乱美学堆的是互联网素材
- **vs anti-design**：反设计以破坏为修辞；混乱美学以过量为修辞——东西是好的，就是多

## 3 GUI 实现层

- **结构**：无栅格堆叠：贴纸、卡片、文字块自由旋转层叠；滚动时元素以不同速度漂移增加混乱层次。
- **字体**：混排：Impact + 手写 + 弹幕体 + 系统字——切换比统一重要。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#FF5DA2` | 泡泡糖粉 | 主贴纸 |
| `#00E5FF` | 电光青 | 次贴纸 |
| `#FFE14D` | 荧光黄 | 高亮 |
| `#B39DFF` | 香芋紫 | 填充 |
- **动效**：元素各自漂移、hover 弹跳、滚动视差层层叠叠；gif 感。
- **不要**：不要留白（呼吸感是给老登的）、不要统一字族、不要对齐。
- **素材方针**：贴纸、表情包、截图、blink 素材、彩虹分格线。

**适用品类**：Gen Z 品牌、音乐人主页、潮流电商、个人站

**避开品类**：企业工具、金融医疗、无障碍场景

## 4 机器层

指纹速览：阴影 硬边贴纸 · 描边 粗黑全屏统一 · 色数 4-6 高饱和 · 母题 贴纸截图表情拼贴 · 字体 混排忽大忽小 · 对齐 无栅格 · 密度 极高 · 动效 漂移弹跳视差

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #57（Gen Z Chaos / Maximalism）；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用 Gen Z 混乱美学（Gen Z Chaos）设计：奶油底 #FFF6E8 上贴满旋转层叠的贴纸块（泡泡糖粉 #FF5DA2、电光青 #00E5FF、荧光黄 #FFE14D、香芋紫 #B39DFF，粗黑描边像剪出来的）；字体混排（Impact+手写+弹幕体），文字短促口语化；元素各自漂移弹跳，信息密度拉满不留白。乱得欢天喜地，像一屏信息流爆炸。
```

**负面约束**：不要留白（呼吸感是给老登的）、不要统一字族、不要对齐。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/gen-z-chaos/web.html`
- 移动演示（mobile）：`demos/gen-z-chaos/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/gen-z-chaos-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

