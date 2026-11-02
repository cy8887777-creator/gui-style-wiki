---
id: terminal-aesthetic
zh: 终端风
en: Terminal Aesthetics
family: retrofuture
era: 1980s
mode: dark
tags: ["等宽字", "霓虹发光", "直角", "高对比", "禁渐变"]
best_for: ["开发者工具", "技术品牌", "黑客主题", "数据管道展示"]
avoid_for: ["大众消费产品", "长文阅读", "儿童"]
source: known
fp: ["色数 单色磷光", "渐变 禁", "字体 等宽全站唯一", "图形 ASCII框线提示符", "状态 反色高亮", "圆角 0", "阴影 同色辉光", "渲染 扫描线暗角", "动效 打字机光标闪", "密度 高（行）"]
colors: [{"h": "#0C1A0C", "name": "磷光黑绿", "use": "底"}, {"h": "#39FF14", "name": "荧光绿", "use": "主文字"}, {"h": "#FFB23E", "name": "琥珀", "use": "提示与警告"}]
cover: {"t": "terminal", "bg": "#0C1A0C", "fg": "#39FF14", "ac": "#FFB23E"}
gui_tier: pers
heat: 3.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/terminal-aesthetic/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/terminal-aesthetic/mobile.html"}
---

# 终端风（Terminal Aesthetics）

> 家族：retrofuture · 年代：1980s · 通用性：个性

## 1 一句话

终端风（Terminal Aesthetics）：黑底绿字加闪烁光标——人类与计算机最早的爱情语言。

## 2 家族层

- **年代**：1980s
- **来历与演化**：命令行界面（1960s-80s VT 终端、DOS）的审美遗产；《黑客帝国》《WarGames》把它浪漫化，开发者文化（hacker aesthetic）让它永生。今天它活在无数代码编辑器深色主题与开发者工具官网里。
- **vs cassette-futurism**：卡带未来连外壳仪表一起做；终端风只有屏幕内的文字世界
- **vs hud-fui**：HUD 是图形化全息；终端是纯文本行——字符即界面

## 3 GUI 实现层

- **结构**：纯文本流：提示符 + 命令 + 输出逐行排；无图形元素，层次靠缩进、空行与颜色；状态栏一行。
- **字体**：等宽是宪法：JetBrains Mono / IBM Plex Mono / VT323；中文用等宽像素字。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0C1A0C` | 磷光黑绿 | 底 |
| `#39FF14` | 荧光绿 | 主文字 |
| `#FFB23E` | 琥珀 | 提示与警告 |
- **动效**：打字机逐字、光标闪烁（1Hz）、输出滚动；响应要快如本地。
- **不要**：不要图形按钮图标（要用就画成 ASCII/方块字符）、不要平滑缓动、不要非等宽字体。
- **素材方针**：扫描线、辉光、CRT 弧面暗角；ASCII 艺术可做横幅。

**适用品类**：开发者工具、技术品牌、黑客主题、数据管道展示

**避开品类**：大众消费产品、长文阅读、儿童

## 4 机器层

指纹速览：色数 单色磷光 · 渐变 禁 · 字体 等宽全站唯一 · 图形 ASCII框线提示符 · 状态 反色高亮 · 圆角 0 · 阴影 同色辉光 · 渲染 扫描线暗角 · 动效 打字机光标闪 · 密度 高（行）

## 5 血统

- 来源状态：`known`
- 血统说明：CLI 历史与黑客文化通识；《设计风小课》02 期部分覆盖；CSV 无独立条目，待核验。

## 6 提示词集

### 旧版九槽提示词

```
【定位】用终端美学（Terminal Aesthetic）设计：整页就是一台 CRT 终端——字符即界面，光标即呼吸。
【结构】单栏命令行流，分区用 ASCII 框线与注释分隔（// ----），每段以路径提示符开头。
【字体】JetBrains Mono / IBM Plex Mono 等宽，全站唯一字体，13-15px。
【颜色】黑底 #0A0E0A、磷绿 #33FF66 主文字、琥珀 #FFB000 做警告强调，再加一个暗灰注释色即止。
【排版】等宽对齐、行距 1.6、全小写为主，用 > 与 $ 做视觉锚点。
【质感】扫描线 overlay、轻微辉光、闪烁光标。
【动效】打字机逐字输出与光标闪烁；不要平滑缓动、不要照片大图（可 ASCII 化）、不要非等宽字体混入。
【边界】适合开发者工具、黑客松、加密品牌；不适合大众消费与儿童。
```

**负面约束**：不要非等宽字体；不要圆角卡片与阴影；不要彩色照片（可 ASCII 化）；不要蓝紫渐变；不要平滑缓动动画；不要大字号标题（层级用大小写与颜色表达）；不要圆角输入框。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/terminal-aesthetic/web.html`
- 移动演示（mobile）：`demos/terminal-aesthetic/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/terminal-aesthetic-L-v2/web.html（GLM-5.3-Flash，2026-10-28）

