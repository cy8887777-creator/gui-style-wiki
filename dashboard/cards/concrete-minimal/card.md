---
id: concrete-minimal
zh: 混凝土极简
en: Concrete Minimalism
family: brutalist
era: 2020s
mode: both
tags: ["低饱和", "直角", "无阴影"]
best_for: ["建筑事务所", "家居品牌", "美术馆", "摄影集"]
avoid_for: ["儿童", "促销内容"]
source: known
fp: {"圆角": "0", "阴影": "板材明暗", "色数": "灰阶", "渐变": "禁", "分割": "板材缝", "密度": "极低"}
colors: [{"h": "#D5D2CB", "name": "水泥浅灰", "use": "底板"}, {"h": "#55524C", "name": "深板灰", "use": "次板"}, {"h": "#B8B4AC", "name": "缝影灰", "use": "分割缝"}]
cover: {"t": "concrete", "bg": "#D5D2CB", "fg": "#55524C", "ac": "#55524C", "x2": "#55524C"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/concrete-minimal/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/concrete-minimal/mobile.html"}
---

# 混凝土极简（Concrete Minimalism）

> 家族：brutalist · 年代：2020s · 通用性：个性

## 1 一句话

混凝土极简（Concrete Minimalism）：清水混凝土的灰，安静得能听见回声。

## 2 家族层

- **年代**：2020s
- **来历与演化**：清水混凝土（béton brut）从粗野主义建筑（柯布西耶马赛公寓）到安藤忠雄的诗性极简（光之教堂 1989）完成了气质蜕变；UI/品牌界 2019 后把「水泥灰+分割缝」做成高级极简的材质语言（Zara Home、COS 类视觉）。
- **vs web-brutalism**：网页粗野糙而吵闹；混凝土极简是同一材质的禅意静音版
- **vs swiss-style**：瑞士靠排版网格；这里靠材质接缝与骨料颗粒

## 3 GUI 实现层

- **结构**：板材分割：大块面被分割缝（8px 凹缝）切成不规则矩形；骨料颗粒肌理；光影斜切制造时间感。
- **字体**：细无衬线大写字距拉开（Inter Light/思源黑体 Light）或衬线；字像刻在墙上。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#D5D2CB` | 水泥浅灰 | 底板 |
| `#55524C` | 深板灰 | 次板 |
| `#B8B4AC` | 缝影灰 | 分割缝 |
- **动效**：光斑随时间斜移（日晷感）、板材不动——动的是光。
- **不要**：不要彩色、不要圆润、不要密集信息（一屏一深刻短句）。
- **素材方针**：混凝土肌理、骨料孔、模板缝、苔痕。

**适用品类**：建筑事务所、家居品牌、美术馆、摄影集

**避开品类**：儿童、促销内容

## 4 机器层

指纹速览：圆角 0 · 阴影 板材明暗 · 色数 灰阶 · 渐变 禁 · 分割 板材缝 · 密度 极低

## 5 血统

- 来源状态：`known`
- 血统说明：粗野主义建筑到安藤忠雄的诗性化脉络；快时尚家居视觉引用；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用混凝土极简（Concrete Minimalism）风格设计：水泥浅灰底 #D5D2CB，深浅板材 #55524C 以凹分割缝拼接成不规则块面，骨料颗粒肌理，光斑斜移如日晷；Inter Light 大写字距排版如建筑编号，一屏一句深刻短句。清水混凝土的禅——安静得能听见回声。
```

**负面约束**：不要彩色、不要圆润、不要密集信息（一屏一深刻短句）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/concrete-minimal/web.html`
- 移动演示（mobile）：`demos/concrete-minimal/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/concrete-minimal-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

