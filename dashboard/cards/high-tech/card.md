---
id: high-tech
zh: 高科技风
en: High-Tech Industrial
family: retrofuture
era: 1980s
mode: dark
tags: ["直角", "等宽字", "低饱和", "高对比"]
best_for: ["音频设备", "工业品牌", "开发者硬件", "车库工作台主题"]
avoid_for: ["婴童产品", "轻食餐饮"]
source: known
fp: ["圆角 2-4px 直角硬边", "阴影 屏窗下凹内阴影", "色数 金属灰+双LED", "LED只作指示不做主色", "渐变 拉丝纹理", "字体 数码管数字丝印大写", "数据右对齐单位不省", "零件 LED电平条散热孔", "面板 嵌入屏窗螺丝收尾", "结构外露即全部装饰", "密度 中等对齐严格", "动效 LED呼吸电平步进"]
colors: [{"h": "#9AA1AA", "name": "铝板灰", "use": "面板"}, {"h": "#1A1D22", "name": "屏窗黑", "use": "凹槽屏"}, {"h": "#FF9E3D", "name": "琥珀 LED", "use": "指示灯"}, {"h": "#7FE3D4", "name": "数码青绿", "use": "读数"}]
cover: {"t": "hitech", "bg": "#9AA1AA", "fg": "#2A2E34", "ac": "#FF9E3D", "x2": "#7FE3D4", "x3": "#FF9E3D"}
gui_tier: pers
heat: 2.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/high-tech/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/high-tech/mobile.html"}
---

# 高科技风（High-Tech Industrial）

> 家族：retrofuture · 年代：1980s · 通用性：个性

## 1 一句话

高科技风（High-Tech Industrial）：拉丝铝板加琥珀数码管——不装饰，工业本身就是风格。

## 2 家族层

- **年代**：1980s
- **来历与演化**：1970-80s 工业设计（Braun/Dieter Rams 的工具理性 + 日本音响面板）与科幻电影船舱（Alien 号的「用旧的未来」）合流；「industrial design aesthetic」在 UI 里常指这种面板语法。Rams 的「Less but better」是其精神宣言。
- **vs nasa-punk**：NASA 朋克是航天白+涂装；高科技是铝板黑屏+LED——同期不同材质
- **vs terminal-aesthetic**：终端是屏幕内的文字；高科技连面板螺丝一起做

## 3 GUI 实现层

- **结构**：面板嵌入：拉丝金属底 + 凹槽黑屏模块 + LED 阵列 + 电平条 + 铭牌丝印；四角螺丝收尾。
- **字体**：等宽数码字（DSEG 七段管风格）+ 工业丝印大写标签。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#9AA1AA` | 铝板灰 | 面板 |
| `#1A1D22` | 屏窗黑 | 凹槽屏 |
| `#FF9E3D` | 琥珀 LED | 指示灯 |
| `#7FE3D4` | 数码青绿 | 读数 |
- **动效**：LED 呼吸闪烁、电平条步进跳动、读数刷新；指示灯偶尔故障闪。
- **不要**：不要圆角有机形、不要鲜艳多彩（LED 只两色）、不要塑料感。
- **素材方针**：拉丝铝、沉头螺丝、亚克力屏窗、贴膜丝印。

**适用品类**：音频设备、工业品牌、开发者硬件、车库工作台主题

**避开品类**：婴童产品、轻食餐饮

## 4 机器层

指纹速览：圆角 2-4px 直角硬边 · 阴影 屏窗下凹内阴影 · 色数 金属灰+双LED · LED只作指示不做主色 · 渐变 拉丝纹理 · 字体 数码管数字丝印大写 · 数据右对齐单位不省 · 零件 LED电平条散热孔 · 面板 嵌入屏窗螺丝收尾 · 结构外露即全部装饰 · 密度 中等对齐严格 · 动效 LED呼吸电平步进

## 5 血统

- 来源状态：`known`
- 血统说明：Dieter Rams 工具理性 + 80s 音响面板 + Alien 船舱美学；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用高科技风（High-Tech Industrial）风格设计：拉丝铝面板 #9AA1AA（垂直细丝纹）嵌入黑屏模块 #1A1D22——三颗琥珀 LED #FF9E3D 从亮到暗、青绿数码管字 #7FE3D4「SYS 87%」、橙色电平条步进、四角沉头螺丝丝印标签；LED 呼吸闪烁读数刷新。不装饰——工业本身就是风格。
```

**负面约束**：不要圆角有机形、不要鲜艳多彩（LED 只两色）、不要塑料感。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/high-tech/web.html`
- 移动演示（mobile）：`demos/high-tech/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/high-tech-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

