---
id: weirdcore
zh: 怪核
en: Weirdcore
family: neon-nostalgia
era: 2020s
mode: dark
tags: ["低饱和", "拼贴", "手绘"]
best_for: ["艺术项目", "音乐氛围视觉", "ARG 游戏", "个人表达站点"]
avoid_for: ["商业产品", "儿童", "企业"]
source: known
fp: {"圆角": "无", "阴影": "过曝", "色数": "日常色+违和色", "渐变": "曝光褪色", "构图": "单点透视", "密度": "低"}
colors: [{"h": "#B8C4D6", "name": "灰蓝天", "use": "底"}, {"h": "#3A3F4A", "name": "暗灰", "use": "结构与文字"}, {"h": "#E85D4A", "name": "异常橘红", "use": "违和点缀"}]
cover: {"t": "weirdcore", "bg": "#B8C4D6", "fg": "#3A3F4A", "ac": "#E85D4A"}
gui_tier: pers
heat: 2.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/weirdcore/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/weirdcore/mobile.html"}
---

# 怪核（Weirdcore）

> 家族：neon-nostalgia · 年代：2020s · 通用性：个性

## 1 一句话

怪核（Weirdcore）：空走廊上飘着一只眼睛——熟悉的场景错了一点点，恐怖就来了。

## 2 家族层

- **年代**：2020s
- **来历与演化**：2010s 末 Tumblr/Reddit 网络美学社区命名（与 dreamcore/liminal spaces 同族）；素材是 90s-00s 业余摄影、老式室内空间与突兀拼贴（眼睛/文字）。中文语境与「阈限空间」讨论同步传入。
- **vs analog-horror**：模拟恐怖有叙事恐怖实体；怪核只有氛围的不对劲，无剧情
- **vs **：阈限空间是空场景摄影流派；怪核在其上做超现实拼贴

## 3 GUI 实现层

- **结构**：单张照片式构图（空房间/走廊/天空）+ 超现实拼贴元素（眼睛、手、文字）+ 一句低语式文案。
- **字体**：衬线/Georgia 小字居中，像字幕；可配小孩手写体。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#B8C4D6` | 灰蓝天 | 底 |
| `#3A3F4A` | 暗灰 | 结构与文字 |
| `#E85D4A` | 异常橘红 | 违和点缀 |
- **动效**：极慢的漂移、偶尔一帧跳变；越静越瘆。
- **不要**：不要鬼脸 jump scare（那是恐怖片）、不要过度解释、不要精致构图。
- **素材方针**：90s 业余照片、老室内空间、眼睛/身体部位拼贴、过曝天空。

**适用品类**：艺术项目、音乐氛围视觉、ARG 游戏、个人表达站点

**避开品类**：商业产品、儿童、企业

## 4 机器层

指纹速览：圆角 无 · 阴影 过曝 · 色数 日常色+违和色 · 渐变 曝光褪色 · 构图 单点透视 · 密度 低

## 5 血统

- 来源状态：`known`
- 血统说明：Tumblr/Reddit 网络美学社区命名（与 dreamcore 同族）；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用怪核（Weirdcore）风格设计：单点透视的空房间/走廊（灰蓝天 #B8C4D6 过曝感），画面中央超现实拼贴（一只写实眼睛漂浮），底部衬线小字一句平静的怪话（you've been here before），一处橘红 #E85D4A 违和刻痕；极慢漂移动效偶尔跳帧。熟悉又不对劲——被删掉的童年记忆片段。
```

**负面约束**：不要鬼脸 jump scare（那是恐怖片）、不要过度解释、不要精致构图。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/weirdcore/web.html`
- 移动演示（mobile）：`demos/weirdcore/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/weirdcore-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

