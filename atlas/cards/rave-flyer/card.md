---
id: rave-flyer
zh: 锐舞传单
en: Rave Flyer
family: postmodern-pop
era: 1990s
mode: dark
tags: ["高饱和", "几何", "等宽字"]
best_for: ["电子音乐", "夜店活动", "潮流快闪", "地下文化"]
avoid_for: ["商务政务", "儿童"]
source: known
fp: {"圆角": "0", "阴影": "无", "色数": "黑+双荧光", "渐变": "禁", "字重": "900", "信息行": "等宽必需"}
colors: [{"h": "#39FF14", "name": "荧光绿", "use": "主字"}, {"h": "#FF0090", "name": "荧光粉", "use": "副字与封边"}, {"h": "#101018", "name": "午夜黑", "use": "底"}]
cover: {"t": "rave", "bg": "#101018", "fg": "#39FF14", "ac": "#FF0090"}
gui_tier: pers
heat: 2.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/rave-flyer/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/rave-flyer/mobile.html"}
---

# 锐舞传单（Rave Flyer）

> 家族：postmodern-pop · 年代：1990s · 通用性：个性

## 1 一句话

锐舞传单（Rave Flyer）：荧光大字砸下来，信息行像代码——看懂的人周五晚上自然会出现。

## 2 家族层

- **年代**：1990s
- **来历与演化**：1980s 末英国 Acid House 与 1990s 欧美锐舞场景的 flyer 文化：复印店荧光纸、Flyer 美学经 Designers Republic 等工作室提升；与酸性设计互为表里——rave flyer 是它的实体前身。
- **vs acid-graphics**：酸性是液态的炫技；锐舞传单是硬边的直给——同一夜店的两种海报
- **vs cyberpunk-ui**：赛博朋克有世界观；锐舞传单只关心周五晚上

## 3 GUI 实现层

- **结构**：信息栈构图：大字标题层（斜切/重叠）+ 等宽信息行（时间地点 LINEUP）+ 荧光封边条；留白极少。
- **字体**：特粗无衬线大写（Arial Black/Impact）斜切错位 + 等宽信息行——字体只求响不求美。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#39FF14` | 荧光绿 | 主字 |
| `#FF0090` | 荧光粉 | 副字与封边 |
| `#101018` | 午夜黑 | 底 |
- **动效**：大字闪烁跳色、横条脉冲；像信号灯一样噪。
- **不要**：不要优雅留白、不要细字重、不要图片（偶尔一张模糊的人海照）。
- **素材方针**：荧光纸、复印颗粒、印章 LINEUP 表、撕角。

**适用品类**：电子音乐、夜店活动、潮流快闪、地下文化

**避开品类**：商务政务、儿童

## 4 机器层

指纹速览：圆角 0 · 阴影 无 · 色数 黑+双荧光 · 渐变 禁 · 字重 900 · 信息行 等宽必需

## 5 血统

- 来源状态：`known`
- 血统说明：英国 Acid House 与 90s 锐舞 flyer 文化；Designers Republic 关联；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用锐舞传单（Rave Flyer）风格设计：午夜黑底 #101018，荧光绿 #39FF14 与荧光粉 #FF0090 硬边大字上下错位斜排（RAVE / NIGHT），顶底荧光封边条，等宽全大写信息行（FRI 23:00—06:00 / WAREHOUSE 7 · NO PHONES）；大字跳色闪烁横条脉冲。信息越直接越地下——看懂的人自然会出现。
```

**负面约束**：不要优雅留白、不要细字重、不要图片（偶尔一张模糊的人海照）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/rave-flyer/web.html`
- 移动演示（mobile）：`demos/rave-flyer/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/rave-flyer-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

