---
id: japanese-minimal
zh: 日式极简
en: Japanese Minimalism / Wabi-Sabi
family: swiss-minimal
era: 1990s
mode: light
tags: ["大量留白", "低饱和", "禁渐变", "无阴影"]
best_for: ["生活方式品牌", "茶饮香氛", "文具", "冥想应用"]
avoid_for: ["游戏", "大促电商"]
source: known
fp: ["圆角 0-4px", "阴影 无", "色数 2-3 暖灰", "朱红 印章式 至多一处", "渐变 禁", "留白 ≥50% 非对称", "字体 宋体 行距2.0 字距宽", "母题 円相枯墨圆 缺口", "质感 和纸纹理", "动效 500ms 缓慢淡入"]
colors: [{"h": "#F6F3EC", "name": "和纸白", "use": "底"}, {"h": "#3A3733", "name": "墨色", "use": "文字"}, {"h": "#B3402E", "name": "朱印红", "use": "唯一点缀"}]
cover: {"t": "zen", "bg": "#F6F3EC", "fg": "#3A3733", "ac": "#B3402E"}
gui_tier: pers
heat: 4.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/japanese-minimal/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/japanese-minimal/mobile.html"}
---

# 日式极简（Japanese Minimalism / Wabi-Sabi）

> 家族：swiss-minimal · 年代：1990s · 通用性：个性

## 1 一句话

日式极简（Japanese Minimalism）：留白不是空，是呼吸——MUJI 式的朴素，安静到能听见纸的声音。

## 2 家族层

- **年代**：1990s
- **来历与演化**：侘寂（わびさび）美学——接受不完美与无常——经由柳宗理、原研哉、深泽直人译解为现代设计语言，MUJI（1980）使其全球化。GUI 里的体现是：超大自然留白、低饱和暖灰、垂直排版的偶尔引用。
- **vs minimalism**：西式极简谈功能减法；日式极简谈「余白」与物性，允许手作不完美
- **vs japandi**：Japandi 是日式与北欧的混血：更暖更家居；日式极简更素更克制

## 3 GUI 实现层

- **结构**：不对称构图；留白 50%+；垂直排版可做点缀；分区用「间」（空间本身）而非线。
- **字体**：Mincho/宋体系（Noto Serif JP/SC）为主，配极简黑体注释；字距放宽。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#F6F3EC` | 和纸白 | 底 |
| `#3A3733` | 墨色 | 文字 |
| `#B3402E` | 朱印红 | 唯一点缀 |
- **动效**：缓慢淡入（500ms+），像呼吸；滚动柔和。
- **不要**：不要高饱和、不要硬阴影、不要把留白填满。
- **素材方针**：和纸纹理、手作感摄影（亚麻、陶、木）；留白摄影（negative space）。

**适用品类**：生活方式品牌、茶饮香氛、文具、冥想应用

**避开品类**：游戏、大促电商

## 4 机器层

指纹速览：圆角 0-4px · 阴影 无 · 色数 2-3 暖灰 · 朱红 印章式 至多一处 · 渐变 禁 · 留白 ≥50% 非对称 · 字体 宋体 行距2.0 字距宽 · 母题 円相枯墨圆 缺口 · 质感 和纸纹理 · 动效 500ms 缓慢淡入

## 5 血统

- 来源状态：`known`
- 血统说明：侘寂美学与 MUJI 脉络为设计通识；《设计风小课》未覆盖，待核验。

## 6 提示词集

### 旧版九槽提示词

```
用日式极简（侘寂）风格设计：和纸白 #F6F3EC 底，留白占一半以上，构图不对称；墨色 #3A3733 文字，宋体（Noto Serif SC）行距 2.0 字距放宽；朱红 #B3402E 仅作印章式点缀；和纸纹理与手作感摄影；动效 500ms 缓慢淡入如呼吸。素净温润，不完美即美。
```

**负面约束**：不要高饱和、不要硬阴影、不要把留白填满。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/japanese-minimal/web.html`
- 移动演示（mobile）：`demos/japanese-minimal/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/japanese-minimal-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

