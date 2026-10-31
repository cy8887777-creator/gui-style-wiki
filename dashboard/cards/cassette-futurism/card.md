---
id: cassette-futurism
zh: 卡带未来主义
en: Cassette Futurism
family: retrofuture
era: 1970s
mode: dark
tags: ["等宽字", "直角", "高对比", "禁渐变", "霓虹发光"]
best_for: ["开发者工具", "游戏 UI", "复古科技主题", "音乐视觉"]
avoid_for: ["医疗", "儿童", "大众消费产品"]
source: known
fp: {"圆角": "0-6px", "阴影": "硬边", "色数": "单色屏+米灰", "渐变": "禁", "字体": "等宽", "密度": "高"}
colors: [{"h": "#74FF9A", "name": "荧光绿", "use": "显像管文字与读数"}, {"h": "#FFB23E", "name": "琥珀", "use": "标签与警示条"}, {"h": "#D8CFC0", "name": "米色塑料", "use": "外壳面板"}, {"h": "#141610", "name": "屏幕黑", "use": "CRT 底色"}, {"h": "#C0392B", "name": "警示红", "use": "只给警示灯"}]
cover: {"t": "console", "bg": "#D8CFC0", "fg": "#74FF9A", "ac": "#FFB23E"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/cassette-futurism/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/cassette-futurism/mobile.html"}
---

# 卡带未来主义（Cassette Futurism）

> 家族：retrofuture · 年代：1970s · 通用性：个性

## 1 一句话

卡带未来主义（Cassette Futurism）：像老科幻片的飞船控制台——显像管绿字、米色塑料面板、一格一格的仪表。

## 2 家族层

- **年代**：1970s
- **来历与演化**：视觉母题来自 1970-80 年代科幻美术（《异形》Nostromo 号、《2001》Discovery 号），「Cassette Futurism」一词由爱好者社区命名。它是复古未来家族里最「工程」的一支：CRT 终端 + 航天面板 + 消费电子塑料壳。今天终端风、复古科技主题站的直系源头。
- **vs hud-fui**：HUD 是全息透明线框、未来已来；卡带未来是实体面板、未来还没无线化
- **vs terminal-aesthetic**：终端风只有屏幕内黑底绿字；卡带未来连外壳面板仪表一起做

## 3 GUI 实现层

- **结构**：界面拼成一块块硬件模块：屏幕区、按键区、标签区；信息按仪表盘逻辑排——全大写缩写（NAV/PWR/SYS）、编号、一格一格的条形读数。
- **字体**：VT323 / Departure Mono / IBM Plex Mono / Courier——等宽像素感字体，屏幕内必须等宽。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#74FF9A` | 荧光绿 | 显像管文字与读数 |
| `#FFB23E` | 琥珀 | 标签与警示条 |
| `#D8CFC0` | 米色塑料 | 外壳面板 |
| `#141610` | 屏幕黑 | CRT 底色 |
| `#C0392B` | 警示红 | 只给警示灯 |
- **动效**：打字机逐字输出、按帧步进刷新、开机闪烁、切换时的雪花噪点。绝对不要顺滑缓动。
- **不要**：不要霓虹粉紫、不要毛玻璃、不要渐变光晕、不要圆润扁平卡片。
- **素材方针**：扫描线、噪点、暗角、辉光；拨杆旋钮螺丝等拟物小控件可点缀（不必真拟物）。

**适用品类**：开发者工具、游戏 UI、复古科技主题、音乐视觉

**避开品类**：医疗、儿童、大众消费产品

## 4 机器层

指纹速览：圆角 0-6px · 阴影 硬边 · 色数 单色屏+米灰 · 渐变 禁 · 字体 等宽 · 密度 高

## 5 血统

- 来源状态：`known`
- 血统说明：家族层与提示词参考《设计风小课》02 期风格卡；CSV #11 Retro-Futurism 为同家族另一支（80s 霓虹合成器），已互设易混淆。

## 6 提示词集

### 旧版九槽提示词

```
用卡带未来主义（Cassette Futurism）风格设计：界面拼成七八十年代科幻片飞船控制台——米色塑料面板 #D8CFC0、黑底显像管屏幕、荧光绿 #74FF9A 等宽像素字体（VT323 / IBM Plex Mono）；信息按仪表盘排：全大写缩写 NAV/PWR/SYS、编号、时间码、条形读数；琥珀色 #FFB23E 压字标签，红色只给警示灯；加扫描线、轻微辉光、暗角；动效用打字机逐字与步进刷新，不要顺滑缓动；不要霓虹粉紫、毛玻璃、渐变光晕和圆润扁平卡片。
```

**负面约束**：不要霓虹粉紫、不要毛玻璃、不要渐变光晕、不要圆润扁平卡片。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/cassette-futurism/web.html`
- 移动演示（mobile）：`demos/cassette-futurism/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/cassette-futurism-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

