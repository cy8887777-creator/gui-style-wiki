/* 域真源：shadcn / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["shadcn"]=window.DSW.card["shadcn"]||{};
window.DSW.card["shadcn"]["gui"]={
 "visual": "中性克制的开发者界面风格：白底黑字（暗色模式近黑底浅字），层次靠 zinc 中性灰阶与 1px 细边框表达，几乎不用阴影与彩色装饰。官方自述原话——'shadcn/ui is a set of beautifully-designed, accessible components and a code distribution platform'，并声明 'This is not a component library. It is how you build your component library'——它不是装进项目就完事的黑盒，而是复制进你代码库的起点；官方原则 'Beautiful Defaults'（'Carefully chosen default styles, so you get great design out-of-the-box'）说得更直白：美是出厂预调好的，且归你所有。朴素紧凑、工程感强——像一套「代码即规范」的现代 SaaS 界面，而非品牌展示页。它的美学立场是「可拥有的美」：美不锁在黑盒组件里，长在你自己的代码里——黑白灰默认主题是底稿不是成品，改变量、改圆角、改灰阶，改完仍是同一套骨骼。写它的页面时，你的品味体现在把默认值当自己的代码对待：该换肤整组换、该收紧就收紧，守住「边框分层、灰阶说话、黑白灰打底」的骨架——照抄默认而不知其所以然，才是对这个风格最大的辜负。",
 "colorNote": "Tailwind zinc 灰阶 + HSL 主题变量一键换肤。",
 "structure": "Tailwind 约定：4px 基数、1px 边框、radius 8px；组件即代码可改。",
 "fonts": "Inter（等宽字族不作锁定）。",
 "motion": "微过渡。",
 "donts": "不要重阴影、不要默认蓝。",
 "material": "页面元素基本无阴影：层次靠 1px 边框加底色深浅表达；浮层可用轻阴影与遮罩辅助分层，整体保持边框为主的平面感；不用玻璃拟态、渐变、噪点等重材质。材质的立场是代码感的实体化：界面长得像它来自的那段代码——平、直、清爽，每层边界都能用一条 1px 边框指认；阴影只授予浮层作功能件，不参与气氛——美在骨架里，不在光效里。",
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
