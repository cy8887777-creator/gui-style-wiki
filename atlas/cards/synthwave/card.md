---
id: synthwave
zh: 合成器浪潮
en: Synthwave / Outrun
family: neon-nostalgia
era: 2010s
mode: dark
tags: ["霓虹发光", "渐变", "网格", "高饱和"]
best_for: ["音乐视觉", "游戏标题页", "夜生活品牌", "复古活动"]
avoid_for: ["医疗教育", "阅读产品"]
source: csv
fp: {"圆角": "无", "阴影": "霓虹辉光", "色数": "紫粉青橙", "渐变": "天空必需", "字体": "斜体霓虹", "网格": "地平线必需"}
colors: [{"h": "#1A0B3D", "name": "午夜紫", "use": "天空底"}, {"h": "#FF2E97", "name": "霓虹粉", "use": "落日与描边"}, {"h": "#01CDFE", "name": "电光青", "use": "网格线"}, {"h": "#FFB13D", "name": "落日橙", "use": "太阳条纹"}]
cover: {"t": "vapor", "bg": "#1A0B3D", "fg": "#01CDFE", "ac": "#FF2E97", "x2": "#FFB13D"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/synthwave/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/synthwave/mobile.html"}
---

# 合成器浪潮（Synthwave / Outrun）

> 家族：neon-nostalgia · 年代：2010s · 通用性：个性

## 1 一句话

合成器浪潮（Synthwave）：霓虹地平线上开一台看不见的跑车——80 年代的夜被做成了界面。

## 2 家族层

- **年代**：2010s
- **来历与演化**：2000s 中法国 house 与 2010s 合成器复兴音乐（Kavinsky、Carpenter Brut）的配套视觉，名字由音乐场景命名；CSV #11（Retro-Futurism）记录的即是这一支。影视推手是《怪奇物语》（2016）与《亡命驾驶》（2011）。
- **vs vaporwave**：蒸汽波粉紫青+雕像+丧；合成器浪潮蓝粉+跑车+燥，速度感是分界线
- **vs cyberpunk-ui**：赛博朋克是反乌托邦世界观；合成器是纯怀旧的蜜色滤镜

## 3 GUI 实现层

- **结构**：水平分层：天空渐变 + 条纹落日 + 透视网格地平线 + 前景剪影（棕榈/跑车/山）；文字用霓虹管描边。
- **字体**：斜体铬字/霓虹管字（倾斜 10°）：Monoton / Edge Racer / 意大利体衬线；配等宽副字。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#1A0B3D` | 午夜紫 | 天空底 |
| `#FF2E97` | 霓虹粉 | 落日与描边 |
| `#01CDFE` | 电光青 | 网格线 |
| `#FFB13D` | 落日橙 | 太阳条纹 |
- **动效**：网格向前滚动（无限公路）、落日脉冲、霓虹闪断；扫描线缓慢上移。
- **不要**：不要白天场景、不要柔和低饱和、不要没有网格地平线（那是普通渐变）。
- **素材方针**：镀铬字、棕榈剪影、跑车轮廓、scanline 叠层。

**适用品类**：音乐视觉、游戏标题页、夜生活品牌、复古活动

**避开品类**：医疗教育、阅读产品

## 4 机器层

指纹速览：圆角 无 · 阴影 霓虹辉光 · 色数 紫粉青橙 · 渐变 天空必需 · 字体 斜体霓虹 · 网格 地平线必需

## 5 血统

- 来源状态：`csv`
- 血统说明：styles.csv #11（Retro-Futurism，1980s Retro）即本条；《怪奇物语》推手为通识。

## 6 提示词集

### 旧版九槽提示词

```
用合成器浪潮（Synthwave/Outrun）风格设计：午夜紫天空 #1A0B3D，条纹落日（橙 #FFB13D 渐变到霓虹粉 #FF2E97），青色 #01CDFE 透视网格地平线无限滚动；标题用斜体 10° 霓虹管字多层发光，棕榈与跑车剪影；scanline 叠层；整体 80 年代夜驰的燥热浪漫。
```

**负面约束**：不要白天场景、不要柔和低饱和、不要没有网格地平线（那是普通渐变）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/synthwave/web.html`
- 移动演示（mobile）：`demos/synthwave/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/synthwave-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

