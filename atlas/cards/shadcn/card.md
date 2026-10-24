---
id: shadcn
name_zh: shadcn/ui
name_en: shadcn/ui
family: reference
era: 2023
mode: both
tags: ["无阴影", "直角", "低饱和", "等宽字"]
best_for: ["React 应用", "SaaS 内部工具", "独立开发者"]
avoid_for: ["非 React 栈"]
search_terms: ["shadcn/ui", "shadcn/ui", "无阴影", "直角", "低饱和", "等宽字"]
source: ref
verified: "官方规范"
fingerprint:
  圆角: "8px"
  阴影: "无（边框为主）"
  色数: "灰阶+accent"
  代码: "复制即用"
  密度: "紧凑"
---

# shadcn/ui（shadcn/ui）

> 家族：reference · 年代：2023

## 1 一句话

shadcn/ui：设计系统变成你自己的代码——黑白灰，加一个 accent。

**观感**：

## 2 家族层

- **年代**：2023
- **来历与演化**：shadcn 2023 年 1 月发布：反 npm 模式（代码复制进项目）；基于 Radix UI + Tailwind CSS，两年 GitHub 70k+ star。

**易混淆判别**：

- **vs vercel-geist**：同黑白气质：shadcn 是代码分发模式，Geist 是品牌系统

## 3 GUI 实现层

- **结构**：Tailwind 约定：4px 基数、1px 边框、radius 8px；组件即代码可改。
- **字体**：Inter + JetBrains Mono。
- **颜色**：

| 色值 | 名称 | 用途约束 |
|---|---|---|
| `#09090B` | zinc-950 | 主字主按钮 |
| `#FFFFFF` | 白 | 底 |
| `#E4E4E7` | zinc-200 | 边框 |

Tailwind zinc 灰阶 + HSL 主题变量一键换肤。

- **排版**：14px 正文；text-sm 界面字；kbd 等宽。
- **动效**：微过渡。
- **不要**：不要重阴影、不要默认蓝。
- **素材方针**：lucide-react 图标。

**适用品类**：React 应用、SaaS 内部工具、独立开发者
**避开品类**：非 React 栈

## 4 机器层

指纹速览：圆角 8px · 阴影 无（边框为主） · 色数 灰阶+accent · 代码 复制即用 · 密度 紧凑

**可复制 AI 提示词**：

```
用 shadcn/ui 风格设计：白底 zinc 灰阶（#09090B 主字、#E4E4E7 边框），8px 圆角 1px 边框无阴影卡片按钮，Inter + JetBrains Mono kbd，accent 一键换肤；微过渡。设计系统就是你自己的代码。
```

## 5 血统

- 来源状态：`ref`（官方规范）
- 血统说明：官方 ui.shadcn.com；2023 发布。
