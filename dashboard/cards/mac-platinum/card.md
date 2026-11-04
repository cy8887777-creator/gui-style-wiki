---
id: mac-platinum
zh: Mac 白金时代
en: Mac Platinum
family: retrofuture
era: 1990s
mode: light
tags: ["直角", "等宽字", "低饱和", "高对比", "浮雕凸起"]
best_for: ["复古工具", "怀旧彩蛋页"]
avoid_for: ["现代消费正篇", "移动端应用", "老年向产品"]
source: known
fp: ["圆角 0-6px", "浮雕 1px 高光+暗边", "控件 凸起·按下凹陷", "色数 灰阶+系统紫蓝", "渐变 禁", "字体 Chicago 点阵+Geneva", "标题条 水平细条纹", "布局 顶部菜单条+浮动窗口", "密度 小字密排 9-12px", "动效 瞬时跟手无惯性"]
colors: [{"h": "#D6D6DE", "name": "白金灰", "use": "面板"}, {"h": "#F4F4F8", "name": "窗口白", "use": "窗口体"}, {"h": "#6E7BD9", "name": "系统紫蓝", "use": "选中与高亮"}]
cover: {"t": "platinum", "bg": "#D6D6DE", "fg": "#5A5A66", "ac": "#6E7BD9", "x2": "#E8E8EC", "x3": "#F4F4F8"}
gui_tier: pers
heat: 3.0
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/mac-platinum/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/mac-platinum/mobile.html"}
---

# Mac 白金时代（Mac Platinum）

> 家族：retrofuture · 年代：1990s · 通用性：个性

## 1 一句话

Mac 白金时代（Mac Platinum）：浅灰面板加 Chicago 字——苹果还没学会微笑时的精密。

## 2 家族层

- **年代**：1990s
- **来历与演化**：Apple System 7（1991）引入「Platinum」找到 GUI 成熟语法（1994 Copland 计划命名 Platinum），Chicago/Bitmap 字体 + 1px 双边框控件；1998-2001 Aqua 取代。它是拟物之前、扁平之前的「第三条路」：功能主义的优雅。
- **vs win95-retro**：Win95 同期更蓝更硬；白金更浅灰更柔（细阴影）
- **vs aqua**：Aqua 的水滴高光取代了白金的平面细边

## 3 GUI 实现层

- **结构**：菜单条+浮动窗口：1px 高光暗双边框控件、8px 滚动条、条纹标题条可拖拽；一切直角。
- **字体**：Chicago 点阵标题 + Geneva/monaco 正文 9-12px；中文用 Taipei 点阵。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#D6D6DE` | 白金灰 | 面板 |
| `#F4F4F8` | 窗口白 | 窗口体 |
| `#6E7BD9` | 系统紫蓝 | 选中与高亮 |
- **动效**：窗口拖拽跟手、条纹标题拖动、打开弹缩放。无惯性。
- **不要**：不要渐变彩色、不要圆角大、不要动画平滑（那个年代 60Hz 都奢侈）。
- **素材方针**：铂灰面板、1px 双边、点阵字、软盘。

**适用品类**：复古工具、怀旧彩蛋页

**避开品类**：现代消费正篇、移动端应用、老年向产品

## 4 机器层

指纹速览：圆角 0-6px · 浮雕 1px 高光+暗边 · 控件 凸起·按下凹陷 · 色数 灰阶+系统紫蓝 · 渐变 禁 · 字体 Chicago 点阵+Geneva · 标题条 水平细条纹 · 布局 顶部菜单条+浮动窗口 · 密度 小字密排 9-12px · 动效 瞬时跟手无惯性

## 5 血统

- 来源状态：`known`
- 血统说明：Apple System 7（1991）Platinum 设计语言史实；待核验。

## 6 提示词集

### 旧版九槽提示词

```
用 Mac 白金时代（Mac Platinum）风格设计：白金灰面板 #D6D6DE 顶部菜单条（Chicago 点阵 File/Edit/View/Special），浮动浅灰窗口 #F4F4F8 带 1px 高光暗双边框与条纹标题条，系统紫蓝 #6E7BD9 做选中高亮；Geneva 9-12px 正文；窗口跟手拖拽无惯性。苹果还没学会微笑时的精密。
```

**负面约束**：不要渐变彩色、不要圆角大、不要动画平滑（那个年代 60Hz 都奢侈）。

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/mac-platinum/web.html`
- 移动演示（mobile）：`demos/mac-platinum/mobile.html`

**生成实例**：
- 实例1 · 旧版提示词：demos/mac-platinum-L-v2/web.html（GLM-5.3-Flash，2026-10-29）

