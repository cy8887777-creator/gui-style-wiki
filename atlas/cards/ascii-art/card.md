---
id: ascii-art
zh: ASCII 艺术
en: ASCII Art
family: neon-nostalgia
era: 1970s
mode: dark
tags: ["等宽字", "像素", "高对比", "禁渐变"]
best_for: ["开发者彩蛋", "代码注释", "极客签名", "复古社区"]
avoid_for: ["大众消费产品"]
source: known
fp: {"圆角": "无", "阴影": "无", "色数": "1-2", "渐变": "禁", "对齐": "等宽锁死", "密度": "字符级"}
colors: [{"h": "#050505", "name": "纯黑", "use": "底"}, {"h": "#E8E8E8", "name": "字符白", "use": "全部内容"}]
cover: {"t": "terminal", "bg": "#050505", "fg": "#E8E8E8", "ac": "#E8E8E8", "x2": "#E8E8E8"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/ascii-art/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/ascii-art/mobile.html"}
---

# ASCII 艺术（ASCII Art）

> 家族：neon-nostalgia · 年代：1970s · 通用性：个性

## 1 一句话

ASCII 艺术（ASCII Art）：用 @#$% 拼出整个世界——字符即像素的鼻祖。

## 2 家族层

- **年代**：1970s
- **来历与演化**：1960s 打印机艺术（ANDREW (?)——可靠谱系：1960s Bell Labs 与早期 hacker 文化用行打印机画乳头？——准确说：1960s-70s ARPANET 与 BBS 文化用字符画绕过无图形界面；日本 2ch AA（アスキーアート）在 2000s 把它发展成独立艺术（yaa 氏的モナー）。Unicode颜文字是它的直系后代。
- **vs pixel-art-ui**：像素用方块图形；ASCII 用字符本身做图——文字即像素

## 3 GUI 实现层

- **结构**：字符网格构图：全部元素由字符拼成（@ 密、. 疏、| 斜线）；等宽字体锁死对齐。
- **字体**：等宽是宪法：Consolas/Menlo/Courier；字号行距精确匹配字符格。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#050505` | 纯黑 | 底 |
| `#E8E8E8` | 字符白 | 全部内容 |
- **动效**：逐字符打字、字符动画帧切换（如 ASCII 猫甩尾）。
- **不要**：不要非等宽字体（画就塌了）、不要抗锯齿、不要混入矢量图形。
- **素材方针**：字符本身即素材；@#*. 疏密做灰度。

**适用品类**：开发者彩蛋、代码注释、极客签名、复古社区

**避开品类**：大众消费产品

## 4 机器层

指纹速览：圆角 无 · 阴影 无 · 色数 1-2 · 渐变 禁 · 对齐 等宽锁死 · 密度 字符级

## 5 血统

- 来源状态：`known`
- 血统说明：ARPANET/BBS 字符画传统与日本 2ch AA 文化；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用 ASCII 艺术（ASCII Art）手法设计：纯黑底 #050505 等宽白字 #E8E8E8，全部视觉元素由字符拼成（@ 密部、. 疏部、|_ 斜线结构），标题与说明也用字符框包裹；等宽字体锁死对齐，逐字符打字动效。字符即像素的鼻祖——用 @#$% 拼出整个世界。
```

**负面约束**：不要非等宽字体（画就塌了）、不要抗锯齿、不要混入矢量图形。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/ascii-art/web.html`
- 移动演示（mobile）：`demos/ascii-art/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/ascii-art-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

