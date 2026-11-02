---
id: scifi-panel
zh: CRT 战术屏
en: Sci-fi CRT Panel
family: scifi-fui
era: 1970s
mode: dark
tags: ["等宽字", "直角", "高对比", "禁渐变"]
best_for: ["复古科幻游戏", "飞船主题站", "复古终端彩蛋", "恐怖氛围界面"]
avoid_for: ["日常产品", "儿童"]
source: known
fp: ["圆角 0（屏弧除外）", "阴影 磷光辉光", "色数 单色", "渐变 禁", "质感 CRT", "密度 中"]
colors: [{"h": "#0E0B02", "name": "熄屏黑", "use": "底"}, {"h": "#FFB23E", "name": "琥珀磷光", "use": "全部图形文字（或绿 #39FF14）"}, {"h": "#E8542A", "name": "警报橘红", "use": "锁定/警报（可有可无）"}]
cover: {"t": "crt", "bg": "#0E0B02", "fg": "#FFB23E", "ac": "#E8542A"}
gui_tier: pers
heat: 2.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/scifi-panel/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/scifi-panel/mobile.html"}
---

# CRT 战术屏（Sci-fi CRT Panel）

> 家族：scifi-fui · 年代：1970s · 通用性：个性

## 1 一句话

CRT 战术屏（Sci-fi CRT Panel）：琥珀色矢量线画的星图——1979 年的电脑，坏消息也用单色告诉你。

## 2 家族层

- **年代**：1970s
- **来历与演化**：《异形》（1979）的 MU/TH/UR 6000 主机与《2001》HAL 9000 确立「单色 CRT = 飞船电脑」的银幕语法；它其实是当时真实矢量雷达与终端（Amber/Green phosphor）的直搬。游戏《异形：孤立》（2014）做了 1:1 复刻致敬。
- **vs terminal-aesthetic**：终端是文本行；CRT 屏有矢量图形（雷达/地图/波形），但仍单色
- **vs hud-fui**：HUD 是多层全息彩光；CRT 是单色平面屏——时代差二十年

## 3 GUI 实现层

- **结构**：单色栅格画布：虚线选择框 + 矢量折线 + 实心目标点 + 等宽标签；四角留 CRT 暗角，网格线作底。
- **字体**：磷光等宽（VT323/IBM Plex Mono）；标签全大写、双斜杠分隔（SECTOR 7 // LOCK）。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0E0B02` | 熄屏黑 | 底 |
| `#FFB23E` | 琥珀磷光 | 全部图形文字（或绿 #39FF14） |
| `#E8542A` | 警报橘红 | 锁定/警报（可有可无） |
- **动效**：扫描线滚动（1-2px 暗带）、目标点闪烁、图形逐段矢量描画；刷新有轻微抖动。
- **不要**：不要多色、不要平滑渐变、不要现代圆角；残影（phosphor trail）可以有。
- **素材方针**：CRT 弧面、扫描线、辉光、玻璃反光；偶尔的信号干扰横条。

**适用品类**：复古科幻游戏、飞船主题站、复古终端彩蛋、恐怖氛围界面

**避开品类**：日常产品、儿童

## 4 机器层

指纹速览：圆角 0（屏弧除外） · 阴影 磷光辉光 · 色数 单色 · 渐变 禁 · 质感 CRT · 密度 中

## 5 血统

- 来源状态：`known`
- 血统说明：《异形》1979 MU/TH/UR 与矢量雷达史实；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用 CRT 战术屏风格设计：熄屏黑 #0E0B02，琥珀磷光单色 #FFB23E（或荧光绿）画全部内容——虚线扇区框、矢量折线航线、实心目标点闪烁、等宽全大写标签（SECTOR 7 // TGT LOCK）；淡网格线打底，扫描线滚动、图形逐段描画、轻微刷新抖动，四角 CRT 暗角。1979 年的飞船电脑，坏消息也用单色说。
```

**负面约束**：不要多色、不要平滑渐变、不要现代圆角；残影（phosphor trail）可以有。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/scifi-panel/web.html`
- 移动演示（mobile）：`demos/scifi-panel/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/scifi-panel-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

