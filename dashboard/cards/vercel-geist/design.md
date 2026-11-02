---

status: "compiled"

sources: ["https://vercel.com/geist/introduction", "https://vercel.com/geist/colors", "https://vercel.com/geist/typography", "https://vercel.com/geist/materials", "https://vercel.com/geist/grid"]

fetched_at: "2026-10-25"

note: "compiled：无官方 design.md 文件；从 Geist 官方站 Foundations 四章与官网 CSS token 忠实整理。卡内既有色板（blue-700 #0070F7 等）经官网 CSS --ds-* 变量核实无误；灰阶实色档与动效规范官方未以文本提供，标未获取。旧版卡'无阴影'表述已按官方 Materials 页修正为'页面平面、浮层按档位带阴影'。"

---


# Geist 设计系统（整理稿）

> 从 vercel.com/geist 官方页面忠实整理，抓取日期 2026-10-25；数值逐字引用；未获取处如实标注。无官方 design.md 文件。

## 概述（来源：/geist/introduction）
Geist 是 Vercel 设计系统（"Vercel design system for building consistent web experiences"）。官方站点分 Foundations（Introduction / Colors / Typography / Materials）、Brands（Vercel / Next.js / Turbo / v0 / eve / AI SDK）、组件文档与 Grid。字体为 Geist Sans 与 Geist Mono。站点提供 system / light / dark 三种显示主题。

## 色彩（来源：/geist/colors）
- 10 个色阶：Gray、Gray alpha、Blue、Red、Amber、Green、Teal、Purple、Pink（另有 Backgrounds 两档）。支持的浏览器与显示器上使用 P3 色值。
- Background 1：默认元素背景，多数场景用它；Background 2：次级背景，仅用于需要轻微底色差时。
- Colors 1-3：组件背景（默认 / hover / active）。若组件默认底是 Background 1，则用 Color 1 做 hover、Color 2 做 active；小元素（如徽章）可直接用 Color 2/3 做底。
- Colors 4-6：边框（默认 / hover / active）。默认用实灰；仅当边缘需要与表面融合时用对应 gray-alpha 档。官方实践：每条边只画一次（避免 alpha 边框叠加使交线突出）。
- Colors 7-8：高对比背景（及 hover）。
- Colors 9-10：文字与图标（Color 9 用于次级文字与图标）。
- Gray 用于文字/图标/填充/边框/分隔线；Gray alpha 仅用于需要透底的阴影与遮罩；材质阴影保持半透明（不透明阴影会留灰晕）。
- 官方 token 实值（取自官网 CSS 构建产物 --ds-* 变量）：--ds-blue-700: #0070F7（light；dark 为 oklch(57.61% .2321 258.23)）；--ds-blue-800: #005EDC；--ds-blue-900: #0064E2（dark #50A8FF）；--ds-amber-700: #FFB200；gray-alpha（dark）100-1000：#FFFFFF0F / 17 / 21 / 24 / 3D / 82 / 8A / 78 / 9C / EB；（light）#0000000D / 14 / 1A / 14 / 36 / 57 / 70 / 82 / B3 / E8。灰阶实色各档数值未逐一抓取——未获取。

## 字体（来源：/geist/typography）
字阶以 Tailwind 类预设（字号/行高/字距/字重组合，源自 Geist Core Figma 系统）：
- Heading：text-heading-72 / 64 / 56 / 48 / 40 / 32 / 24 / 20 / 16 / 14。
- Button：text-button-16（最大按钮）/ 14（默认按钮）/ 12（输入框内小按钮专用）。
- Label：text-label-20 / 18 / 16 / 14 / 13 / 12；label-14 为最常用样式（菜单等）；label-13 配 tabular 数字用于次级行；label-12 用于三级文本与全大写场景；另有 label-14-mono / 13-mono / 12-mono。
- Copy：text-copy-24 / 20 / 18（营销/大引用）/ 16（弹窗等宽松视图）/ 14（最常用文本样式）/ 13（次级与紧凑视图）；copy-13-mono 用于行内代码。
- Strong / Subtle 修饰：在字阶类内嵌套 <strong> 获得；数字对齐用 tabular。

## 材质（来源：/geist/materials）
材质 = 圆角 + 填充 + 描边 + 阴影的预设，按层级选型：
- 页面上（Surface）：material-base（日常，圆角 6px）、material-small（略升起，6px）、material-medium / material-large（12px）。
- 浮动（Floating）：material-tooltip（最轻阴影，6px，唯一带三角柄）、material-menu（12px）、material-modal（12px）、material-fullscreen（16px，最大抬升）。
- 最佳实践：按元素所在层级选"能表达抬升的最低一档"；同一元素不叠两层材质；材质是装饰层，语义放在带 role 的包装元素上；不依赖阴影单独传达层级，焦点态配 focus ring；阴影对比在暗色下更弱，两主题都要验证。

## 网格（来源：/geist/grid）
Grid 组件以可见格线与单元格呈现（官方称其为新 Vercel 审美的重要部分），用于营销页、文档首页与功能拆解；普通 n 列内容直接用 Tailwind grid 工具类；格线是装饰，需 aria-hidden；嵌套不超过一层；三档断点设置 columns/rows 保证回流可预测。

## 动效
官方 Foundations 四章（Introduction/Colors/Typography/Materials）未包含动效规范——未获取。组件状态体系（背景 1-3 档、边框 4-6 档）表明反馈以即时状态变化表达。

## Do / Don't（官方 Best Practices 原文归纳）
Do：默认用 Gray 承担文字/图标/填充/边框/分隔线；边框只画一次；阴影保持半透明；材质选最低够用档；两主题下都验证。
Don't：alpha 边框叠加（交线突出）；不透明阴影（灰晕）；同一元素叠两层材质；过度抬升（视觉噪音）。
