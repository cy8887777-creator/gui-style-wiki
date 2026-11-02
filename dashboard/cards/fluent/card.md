---
id: fluent
zh: Fluent 设计
en: Microsoft Fluent
family: reference
era: 2017
mode: both
tags: ["玻璃透明", "柔影", "大圆角"]
best_for: ["Windows 应用", "跨平台微软生态", "企业桌面"]
avoid_for: ["强品牌个性产品", "儿童产品"]
source: ref
fp: ["圆角 0/4/8px 三档", "材质 Mica/Acrylic 分工", "reveal 指针高光描边", "层级 半透明层与描边", "阴影 克制低扩散", "色数 中性灰阶+系统强调色", "字体 Segoe UI Variable", "焦点 双色描边", "动效 167/250/333ms", "密度 常规"]
colors: [{"h": "#0078D4", "name": "微软蓝", "use": "主操作（生态示例强调色，官方无固定默认）"}, {"h": "#1B3A5C", "name": "Mica 暗", "use": "暗色面"}]
cover: {"t": "vista", "bg": "#1B3A5C", "fg": "#9CD6FF", "ac": "#4CC2FF", "x2": "#4CC2FF"}
gui_tier: main
heat: 6.5
demo_pages:
  - {"label": "Web 演示", "device": "web", "path": "demos/fluent/web.html"}
  - {"label": "移动演示", "device": "mobile", "path": "demos/fluent/mobile.html"}
---

# Fluent 设计（Microsoft Fluent）

> 家族：reference · 年代：2017 · 通用性：通用

## 1 一句话

Fluent：光、深度、动、材质、缩放五要素——Windows 11 的现代玻璃魂。

## 2 家族层

- **年代**：2017
- **来历与演化**：2017 Microsoft Build 发布 Fluent Design System（五要素：Light/Depth/Motion/Material/Scale），Windows 11（2021）Mica 材质定型；官方 fluent.microsoft.com。前身是 Metro/MDL2。
- **vs aero-glass**：Aero 是它的 2006 祖父：同样的玻璃直觉，Fluent 用 Mica 更克制

## 3 GUI 实现层

- **结构**：窗口层叠 + Mica/Acrylic 材质分区；圆角 8px；reveal 高光描边随指针。
- **字体**：Segoe UI Variable（可变字重）。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#0078D4` | 微软蓝 | 主操作（生态示例强调色，官方无固定默认） |
| `#1B3A5C` | Mica 暗 | 暗色面 |
- **动效**：connected animation（元素跨页连续）、reveal 高光、微视差。
- **不要**：不要滥用 Acrylic（性能与可读性）。
- **素材方针**：Mica/Acrylic 材质、Fluent 图标（细线→填充态）。

**适用品类**：Windows 应用、跨平台微软生态、企业桌面

**避开品类**：强品牌个性产品、儿童产品

## 4 机器层

指纹速览：圆角 0/4/8px 三档 · 材质 Mica/Acrylic 分工 · reveal 指针高光描边 · 层级 半透明层与描边 · 阴影 克制低扩散 · 色数 中性灰阶+系统强调色 · 字体 Segoe UI Variable · 焦点 双色描边 · 动效 167/250/333ms · 密度 常规


**可复制 AI 提示词（九段合并版）**：

```
整体风格
微软 Fluent Design（Windows 11 形态）：安静的界面底色 + 精致材质。窗口与浮层是分层体系——Mica 基材微透桌面色调，Acrylic 只给临时浮层；圆角柔和、描边极细、强调色克制点缀交互。沉稳、专业、现代。

色彩
亮暗双主题是一等公民；中性底成阶梯（暗色：窗口底 #202020、更浅面层 #282828/#2C2C2C/#333333，文字主白、次 77% 白）。层级靠半透明图层与描边而非阴影：卡片底约 5% 白叠加、描边约 10% 黑、分隔线约 8% 白（亮色反向）。强调色来自用户 Windows 个性化设置，只给主按钮、选中、焦点——官方按用户主题生成、无固定值（生态惯用示例 #0078D4）。语义色只表状态。不要大面积高饱和色块。

字体
Segoe UI Variable 一族；只用 Regular 400 与 Semibold 600，标题用 Semibold，不用 Bold 与斜体。字阶代表：Caption 12、Body 14/20、Subtitle 20/28、Title 28/36、Display 68/92，最小 12px；句首大写、左对齐，正文每行 50-60 字符。简中 UI 用 Microsoft YaHei UI。

图形与图像
Segoe Fluent Icons 线性图标（细线、几何、单色）。不规定插画与摄影风格：保持真实、克制，不加装饰插画。

材质与光影
三种官方材质各司其职：Mica 不透明、汲桌面壁纸色调做窗口基底；Acrylic 半透明磨砂只给 flyout 等临时浮层；Smoke 30% 黑遮罩压暗弹窗底层。阴影克制低扩散，层级更多靠描边与图层透明度。不要把 Acrylic 当全局背景滥用，不要重投影拟物。

布局与排版
窗口层叠思维：顶层窗口/对话框/浮层 8px 圆角，页内控件与条形件 4px，相接直边 0px；最大化/贴靠不圆角。左对齐、密度常规；导航用左侧 NavigationView 或顶部标签，留白从容。

控件与容器
控件低调：常态融入底色，悬停/按压用细微填充变化（约 6%-8% 叠加）；选中激活才上强调色；焦点是双色描边（暗色外白内黑，亮色相反）。浮层走 8px 圆角卡片；卡片用半透明白叠加+极淡描边，不靠阴影抢眼。不要彩色大按钮铺屏、渐变按钮与药丸形按钮。

动效与反馈
快、直接、克制：直入 167/250/333ms、退场 167ms 必配淡出、最简淡入淡出 83ms 线性；转场与连接动画优先用系统既有模式。不要慢速炫技转场。

限定与排除
适合 Windows 桌面应用与微软生态企业工具；强品牌个性消费品不建议照搬。不要滥用 Acrylic；不要把强调色当装饰色大面积铺；圆角只有 0/4/8px 三档。业务信息架构不限定，按项目组织。
```

## 5 血统

- 来源状态：`ref`
- 血统说明：官方 fluent.microsoft.com；Aero 传承脉络。

## 6 提示词集

### 旧版九槽提示词

```
用 Fluent Design 风格设计：Mica 材质透底、8px 圆角卡片带 reveal 高光描边（随指针点亮）、微软蓝 #0078D4 主操作；Segoe UI Variable；connected animation 跨页连续动效。光、深度、动、材质——现代玻璃魂。
```

**负面约束**：不要滥用 Acrylic（性能与可读性）。

### 九段合并版（当前主用）

```
整体风格
微软 Fluent Design（Windows 11 形态）：安静的界面底色 + 精致材质。窗口与浮层是分层体系——Mica 基材微透桌面色调，Acrylic 只给临时浮层；圆角柔和、描边极细、强调色克制点缀交互。沉稳、专业、现代。

色彩
亮暗双主题是一等公民；中性底成阶梯（暗色：窗口底 #202020、更浅面层 #282828/#2C2C2C/#333333，文字主白、次 77% 白）。层级靠半透明图层与描边而非阴影：卡片底约 5% 白叠加、描边约 10% 黑、分隔线约 8% 白（亮色反向）。强调色来自用户 Windows 个性化设置，只给主按钮、选中、焦点——官方按用户主题生成、无固定值（生态惯用示例 #0078D4）。语义色只表状态。不要大面积高饱和色块。

字体
Segoe UI Variable 一族；只用 Regular 400 与 Semibold 600，标题用 Semibold，不用 Bold 与斜体。字阶代表：Caption 12、Body 14/20、Subtitle 20/28、Title 28/36、Display 68/92，最小 12px；句首大写、左对齐，正文每行 50-60 字符。简中 UI 用 Microsoft YaHei UI。

图形与图像
Segoe Fluent Icons 线性图标（细线、几何、单色）。不规定插画与摄影风格：保持真实、克制，不加装饰插画。

材质与光影
三种官方材质各司其职：Mica 不透明、汲桌面壁纸色调做窗口基底；Acrylic 半透明磨砂只给 flyout 等临时浮层；Smoke 30% 黑遮罩压暗弹窗底层。阴影克制低扩散，层级更多靠描边与图层透明度。不要把 Acrylic 当全局背景滥用，不要重投影拟物。

布局与排版
窗口层叠思维：顶层窗口/对话框/浮层 8px 圆角，页内控件与条形件 4px，相接直边 0px；最大化/贴靠不圆角。左对齐、密度常规；导航用左侧 NavigationView 或顶部标签，留白从容。

控件与容器
控件低调：常态融入底色，悬停/按压用细微填充变化（约 6%-8% 叠加）；选中激活才上强调色；焦点是双色描边（暗色外白内黑，亮色相反）。浮层走 8px 圆角卡片；卡片用半透明白叠加+极淡描边，不靠阴影抢眼。不要彩色大按钮铺屏、渐变按钮与药丸形按钮。

动效与反馈
快、直接、克制：直入 167/250/333ms、退场 167ms 必配淡出、最简淡入淡出 83ms 线性；转场与连接动画优先用系统既有模式。不要慢速炫技转场。

限定与排除
适合 Windows 桌面应用与微软生态企业工具；强品牌个性消费品不建议照搬。不要滥用 Acrylic；不要把强调色当装饰色大面积铺；圆角只有 0/4/8px 三档。业务信息架构不限定，按项目组织。
```

## 7 演示与实例

**双端演示**：
- Web 演示（web）：`demos/fluent/web.html`
- 移动演示（mobile）：`demos/fluent/mobile.html`

**生成实例**：
- 实例1 · 仅 design.md：demos/fluent-A-v2/web.html（GLM-5.3-Flash，2026-10-27）
- 实例2 · 仅风格提示词：demos/fluent-B-v2/web.html（GLM-5.3-Flash，2026-10-27）
- 实例3 · 官方提示词：demos/fluent-C-v2/web.html（GLM-5.3-Flash，2026-10-27）
- 实例4 · 旧版九槽提示词：demos/fluent/web.html（模型未记录，）

