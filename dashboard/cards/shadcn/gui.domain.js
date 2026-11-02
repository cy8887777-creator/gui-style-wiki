/* 域真源：shadcn / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["shadcn"]=window.DSW.card["shadcn"]||{};
window.DSW.card["shadcn"]["gui"]={
 "visual": "纯白底：黑字黑按钮（8px 圆角）、细边框卡片（14px xl 圆角）、等宽 kbd 键帽——Tailwind 默认灰阶的一切。",
 "colorNote": "Tailwind zinc 灰阶 + HSL 主题变量一键换肤。",
 "structure": "Tailwind 约定：4px 基数、1px 边框、radius 8px；组件即代码可改。",
 "fonts": "Inter（等宽字族不作锁定）。",
 "motion": "微过渡。",
 "donts": "不要重阴影、不要默认蓝。",
 "material": "lucide-react 图标。",
 "color_variants": [
  {
   "name": "暗色 zinc",
   "colors": [
    {
     "h": "#09090B",
     "name": "zinc-950",
     "use": "底"
    },
    {
     "h": "#18181B",
     "name": "zinc-900",
     "use": "卡面"
    },
    {
     "h": "#FAFAFA",
     "name": "zinc-50",
     "use": "主文字"
    }
   ]
  }
 ],
 "design_md": {
  "status": "compiled",
  "content_md": "# shadcn/ui 设计规范（整理稿）\n\n> 从 ui.shadcn.com 官方文档与官方 registry 忠实整理，抓取日期 2026-10-25；数值逐字引用官方来源；官方未定义处标\"未获取\"。无官方 design.md 文件。\n\n## 概述（来源：/llms.txt 自述、/docs）\n官方自述：\"a collection of beautifully-designed, accessible components and a code distribution platform\"，基于 TypeScript + Tailwind CSS + Radix UI，支持 Next.js/Vite/Remix/Astro 等；核心原则 Open Code、Composition、Distribution、Beautiful Defaults、AI-Ready。组件代码复制进项目，视觉规范 = 主题变量 + Tailwind 约定。\n\n## 主题变量与色彩（来源：/docs/theming、/r/colors/zinc.json）\n默认主题 zinc，全部以 CSS 变量提供（oklch），明暗两套。\n\nlight：\n- --background: oklch(1 0 0)（白）；--foreground: oklch(0.141 0.005 285.823)（zinc-950 #09090B）\n- --primary: oklch(0.21 0.006 285.885)（zinc-900 #18181B）；--primary-foreground: oklch(0.985 0 0)\n- --secondary / --muted / --accent: oklch(0.967 0.001 286.375)（zinc-100 #F4F4F5）\n- --muted-foreground: oklch(0.552 0.016 285.938)（zinc-500 #71717A）\n- --destructive: oklch(0.577 0.245 27.325)（red-600 #DC2626）\n- --border / --input: oklch(0.92 0.004 286.32)（zinc-200 #E4E4E7）；--ring: oklch(0.705 0.015 286.067)\n- --radius: 0.625rem\n\ndark：\n- --background: oklch(0.141 0.005 285.823)（#09090B）；--card / --popover: oklch(0.21 0.006 285.885)（#18181B）\n- --primary: oklch(0.92 0.004 286.32)（#E4E4E7）；--muted / --accent / --secondary: oklch(0.274 0.006 286.033)\n- --border: oklch(1 0 0 / 10%)；--input: oklch(1 0 0 / 15%)\n\n变量用途（theming 页原文归纳）：muted/muted-foreground 用于弱表面与低强调内容（描述、占位、空状态、帮助文本）；accent 用于交互 hover/focus/active 表面（幽灵按钮、菜单高亮、悬停行、选中项）；destructive 用于破坏性操作与错误强调。\n\n## 圆角（来源：/docs/theming）\n--radius 是主题圆角基准 token，官方由此派生刻度（docs 示例原文）：--radius-sm: calc(var(--radius) * 0.6)；--radius-md: calc(var(--radius) * 0.8)；--radius-lg: var(--radius)；--radius-xl: calc(var(--radius) * 1.4)；--radius-2xl: calc(var(--radius) * 1.8)。默认 --radius 0.625rem（10px）→ sm 6px / md 8px / lg 10px / xl 14px。\n\n## 字体（来源：/docs/theming 页提及 Inter；Typeset 页客户端渲染未获取正文）\n官方文档站与主题示例使用 Inter 作为界面字体；代码用等宽字体展示。官方未在主题文档中固定等宽字族——未获取。\n\n## 布局与密度\n间距遵循 Tailwind 4px 基数惯例；官方未发布专门的间距/布局/密度规范——未获取。\n\n## 组件形态\n组件以 1px 边框 + 圆角刻度 + 语义变量着色为统一形态；按钮/输入走 md 档、卡片走 xl 档（按官方刻度换算）。组件代码即规范，复制后项目内可改。官方未发布全局动效时长规范——未获取。\n\n## Do / Don't（按官方文档归纳）\nDo：用语义变量着色与整体换肤；层次靠边框与灰阶；保持圆角刻度一致。\nDon't：逐元素硬编码色值破坏变量体系；在默认 zinc 主题上叠加无关彩色装饰。",
  "sources": [
   "https://ui.shadcn.com/docs/theming",
   "https://ui.shadcn.com/r/colors/zinc.json",
   "https://ui.shadcn.com/themes",
   "https://ui.shadcn.com/llms.txt"
  ],
  "fetched_at": "2026-10-25",
  "note": "compiled：无官方 design.md 文件；从官方 theming 文档与官方 registry JSON（/r/colors/zinc.json）忠实整理，全部数值逐字引用。Typeset 页与组件文档页为客户端渲染，正文未抓取，已标未获取。旧稿 prompt-v2/shadcn.md 不存在（目录缺失），其'官方 AI 提示词'分类按任务书重新判定为 none。"
 }
};
