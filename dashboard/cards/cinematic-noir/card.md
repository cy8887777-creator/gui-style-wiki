---
id: cinematic-noir
zh: 黑色电影
en: Film Noir / Cinematic
family: postmodern-pop
era: 1940s
mode: dark
tags: ["高对比", "渐变", "等宽字", "百叶窗光影", "黑白灰"]
best_for: ["侦探游戏", "爵士酒吧", "纪录片开场", "手表男士品牌"]
avoid_for: ["儿童", "医疗健康"]
source: known
fp: ["色数 黑白灰＋一点红符号", "光影 百叶窗光条", "阴影 单源硬光硬切", "剪影 帽檐下一点反光", "渐变 烟雾过渡", "字体 衬线斜体旁白", "标题 Art Deco 展示体", "构图 对角倾斜切分", "密度 低留黑多", "圆角 0 锐利切边"]
colors: [{"h": "#0A0A0A", "name": "胶片黑", "use": "底与剪影"}, {"h": "#D8D8D8", "name": "银盐白", "use": "光带"}, {"h": "#CFCFCF", "name": "烟雾灰", "use": "过渡"}]
cover: {"t": "noir", "bg": "#0A0A0A", "fg": "#D8D8D8", "ac": "#D8D8D8", "x2": "#D8D8D8"}
gui_tier: pers
heat: 2.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/cinematic-noir/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/cinematic-noir/mobile.html"}
---

# 黑色电影（Film Noir / Cinematic）

> 家族：postmodern-pop · 年代：1940s · 通用性：个性

## 1 一句话

黑色电影（Film Noir）：百叶窗把光切成刀——侦探的脸藏在阴影里，只露一只眼睛。

## 2 家族层

- **年代**：1940s
- **来历与演化**：1940-50s 好莱坞黑色电影（The Big Sleep、《马耳他之鹰》）：德国表现主义灯光 + 雷蒙德·钱德勒叙事；法语评论家 Nino Frank 1946 年命名「film noir」。当代引用：Sin City、《爱死机》各集、无数侦探游戏。
- **vs monochrome**：黑白单色是配色纪律；noir 是叙事光影语法——必须有心怀不轨的光
- **vs analog-horror**：模拟恐怖用劣质录像；noir 用胶片高对比

## 3 GUI 实现层

- **结构**：光影切分：百叶窗/窗棂的条状光投影在人物与墙上；主体剪影化（只露轮廓与一点高光）；烟雾做介质。
- **字体**：衬线斜体旁白（像小说开场白）+ Art Deco 标题；字距正常优雅。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0A0A0A` | 胶片黑 | 底与剪影 |
| `#D8D8D8` | 银盐白 | 光带 |
| `#CFCFCF` | 烟雾灰 | 过渡 |
- **动效**：百叶窗光条缓慢移动（风/人走过）、烟雾飘散、雨落窗上。
- **不要**：不要平光（无影不成 noir）、不要彩色大面积、不要明亮情绪。
- **素材方针**：百叶窗、雨、烟雾、老式轿车、威士忌杯。

**适用品类**：侦探游戏、爵士酒吧、纪录片开场、手表男士品牌

**避开品类**：儿童、医疗健康

## 4 机器层

指纹速览：色数 黑白灰＋一点红符号 · 光影 百叶窗光条 · 阴影 单源硬光硬切 · 剪影 帽檐下一点反光 · 渐变 烟雾过渡 · 字体 衬线斜体旁白 · 标题 Art Deco 展示体 · 构图 对角倾斜切分 · 密度 低留黑多 · 圆角 0 锐利切边

## 5 血统

- 来源状态：`known`
- 血统说明：1940s 好莱坞黑色电影与表现主义灯光；Nino Frank 1946 命名；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用黑色电影（Film Noir）风格设计：胶片黑底 #0A0A0A，五道银盐白 #D8D8D8 百叶窗斜光切开画面，中央费多拉帽侦探剪影帽檐压眼只留一点反光，烟雾介质飘散，左下衬线斜体旁白「it was a dark night」；光条随人影缓慢移动。那是个黑暗的夜晚——光是唯一的主角。
```

**负面约束**：不要平光（无影不成 noir）、不要彩色大面积、不要明亮情绪。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/cinematic-noir/web.html`
- 移动演示（mobile）：`demos/cinematic-noir/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/cinematic-noir-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

