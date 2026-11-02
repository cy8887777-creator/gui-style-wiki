---
id: teletext
zh: 图文电视
en: Teletext
family: neon-nostalgia
era: 1970s
mode: dark
tags: ["等宽字", "直角", "高对比", "禁渐变"]
best_for: ["复古项目", "新闻索引彩蛋", "艺术家站"]
avoid_for: ["现代产品正篇"]
source: known
fp: ["网格 40×25 字符", "色数 8 色无渐变", "字体 点阵全大写", "版式 首行页眉蓝条", "导航 三位页码瞬时翻页", "圆角 0", "阴影 无", "渲染 无抗锯齿", "密度 行密距窄"]
colors: [{"h": "#000000", "name": "显像管黑", "use": "底"}, {"h": "#3B7BE8", "name": "teletext 蓝", "use": "页眉主色"}, {"h": "#FFFF00", "name": "块黄", "use": "行块"}]
cover: {"t": "teletext", "bg": "#000000", "fg": "#3B7BE8", "ac": "#3B7BE8", "x2": "#FFFF00", "x3": "#00FF00", "x4": "#FF69B4"}
gui_tier: pers
heat: 2.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/teletext/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/teletext/mobile.html"}
---

# 图文电视（Teletext）

> 家族：neon-nostalgia · 年代：1970s · 通用性：个性

## 1 一句话

图文电视（Teletext）：在电视上输入页码看新闻——1974 年的互联网，慢得可爱。

## 2 家族层

- **年代**：1970s
- **来历与演化**：BBC Ceefax（1974，世界首个图文电视）与法国 Antiope、德国 Videotext：40×25 字符网格 + 8 色块字，通过电视信号间歇行传输；2012 年 Ceefax 关闭（数字电视替代），成为完整的数字化石。荷兰 NRW/德国还有遗产用户。
- **vs bbs**：BBS 双向通信；teletext 单向广播——只能看不能回
- **vs terminal-aesthetic**：终端是绿/琥珀单色；teletext 是 8 色块彩字

## 3 GUI 实现层

- **结构**：页码网格：页眉页码条 + 彩色行块菜单 + 信息区；一切 40 列对齐，色块即层级。
- **字体**：点阵等宽特粗（Mullard SAA5050 风格）；全大写。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#000000` | 显像管黑 | 底 |
| `#3B7BE8` | teletext 蓝 | 页眉主色 |
| `#FFFF00` | 块黄 | 行块 |
- **动效**：页码翻页瞬时、行块轮流高亮；像素级块状切换。
- **不要**：不要渐变抗锯齿（点阵是身份）、不要小写、不要图片。
- **素材方针**：块状像素、扫描线、页码数字。

**适用品类**：复古项目、新闻索引彩蛋、艺术家站

**避开品类**：现代产品正篇

## 4 机器层

指纹速览：网格 40×25 字符 · 色数 8 色无渐变 · 字体 点阵全大写 · 版式 首行页眉蓝条 · 导航 三位页码瞬时翻页 · 圆角 0 · 阴影 无 · 渲染 无抗锯齿 · 密度 行密距窄

## 5 血统

- 来源状态：`known`
- 血统说明：BBC Ceefax 1974-2012 史实；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用图文电视（Teletext）风格设计：显像管黑底 #000000，40×25 字符网格——顶部蓝条 #3B7BE8「CEEFAX 100」白字，彩色粗体菜单行（黄 Weather、绿 Sport、粉 Finance、蓝 TV Listings）逐行排，右侧灰块模拟未加载区；点阵特粗全大写无小写，翻页瞬时。1974 年的互联网。
```

**负面约束**：不要渐变抗锯齿（点阵是身份）、不要小写、不要图片。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/teletext/web.html`
- 移动演示（mobile）：`demos/teletext/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/teletext-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

