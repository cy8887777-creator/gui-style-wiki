---
id: big-typography
zh: 大字排版
en: Big Typography / Oversized Type
family: swiss-minimal
era: 2020s
mode: both
tags: ["高对比", "大量留白", "超大字号", "特粗字重", "出血裁切"]
best_for: ["活动页", "作品集", "品牌宣言", "海报式落地页"]
avoid_for: ["表单工具", "数据后台"]
source: known
fp: ["字号 12vw 级", "行高 0.95-1.05", "字重 ≥700", "层级两级 禁中字号", "出血裁切", "色数 2-3", "渐变 填字慎用", "阴影 无", "密度 低", "动效 逐字入场+滚动缩放"]
colors: [{"h": "#141414", "name": "黑", "use": "主字"}, {"h": "#F0EEE9", "name": "暖白", "use": "底"}, {"h": "#1B7F4D", "name": "苔绿", "use": "点缀（可选）"}]
cover: {"t": "bigtype", "bg": "#F0EEE9", "fg": "#141414", "ac": "#1B7F4D", "ch": "字"}
gui_tier: pers
heat: 4.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/big-typography/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/big-typography/mobile.html"}
---

# 大字排版（Big Typography / Oversized Type）

> 家族：swiss-minimal · 年代：2020s · 通用性：个性

## 1 一句话

大字排版（Big Typography）：字大到变成图——标题不是用来读的，是用来撞的。

## 2 家族层

- **年代**：2020s
- **来历与演化**：可移动 type 时代海报传统的延续；2020s 因可变字体与 clamp() 普及，网页终于能优雅做出海报级字号，迅速成为作品集与活动页标配。
- **vs exaggerated-minimalism**：夸张极简是完整方案（少+大+白）；大字排版只是字号策略，可配任何风格
- **vs neubrutalism**：新粗野的大字配粗边与硬影；这里的大字只靠字本身

## 3 GUI 实现层

- **结构**：标题区占 60-80% 视觉面积；正文缩极小；文字可与图形重叠、被裁切。
- **字体**：可变字体最优（字号跨 16-240px 仍优雅）：Inter / Space Grotesk / 思源黑体 Heavy。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#141414` | 黑 | 主字 |
| `#F0EEE9` | 暖白 | 底 |
| `#1B7F4D` | 苔绿 | 点缀（可选） |
- **动效**：字符级入场（逐字上浮）、滚动驱动的字号缩放；hover 变色或描边。
- **不要**：不要中等字号——大字排版里 32px 的标题等于没有标题。
- **素材方针**：文字即装饰；辅助图形至多几何一两件。

**适用品类**：活动页、作品集、品牌宣言、海报式落地页

**避开品类**：表单工具、数据后台

## 4 机器层

指纹速览：字号 12vw 级 · 行高 0.95-1.05 · 字重 ≥700 · 层级两级 禁中字号 · 出血裁切 · 色数 2-3 · 渐变 填字慎用 · 阴影 无 · 密度 低 · 动效 逐字入场+滚动缩放

## 5 血统

- 来源状态：`known`
- 血统说明：CSV #47/#48 相邻条目佐证；作为独立策略的命名为设计媒体通识，待核验。

## 6 提示词集

### 旧版九槽提示词

```
用大字排版（Big Typography）策略设计：标题作为视觉主角，字号 clamp(4rem,12vw,15rem)、行高 0.95，允许出血裁切；正文与注释极小形成对比；可变字体（Inter/思源黑体 Heavy）；色彩 2-3 个，字即图形。画面像一张会呼吸的海报。
```

**负面约束**：不要中等字号——大字排版里 32px 的标题等于没有标题。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/big-typography/web.html`
- 移动演示（mobile）：`demos/big-typography/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/big-typography-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

