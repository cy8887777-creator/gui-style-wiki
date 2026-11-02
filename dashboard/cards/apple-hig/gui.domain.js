/* 域真源：apple-hig / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["apple-hig"]=window.DSW.card["apple-hig"]||{};
window.DSW.card["apple-hig"]["gui"]={
 "visual": "苹果灰白底：一枚蓝色胶囊按钮（官网按钮蓝 #0071E3）、一行 SF 排版大标题、极简导航——没有第四个元素。",
 "colorNote": "系统语义色（systemBlue 等）+ Dynamic Type + 暗色模式自动适配。",
 "structure": "安全区+导航层级（nav bar/tab bar）；iOS 大标题模式；动态字阶。",
 "fonts": "SF Pro / SF Compact / PingFang SC（简中官配）；Dynamic Type 无障碍字阶。",
 "motion": "spring 物理曲线、转场空间连续性；120Hz 流畅。",
 "donts": "不要抢内容的装饰、不要非系统弹窗、不要破坏手势语义。",
 "material": "毛玻璃 nav bar、SF Symbols 图标。",
 "color_variants": [
  {
   "name": "暗色模式",
   "colors": [
    {
     "h": "#000000",
     "name": "纯黑",
     "use": "底"
    },
    {
     "h": "#1C1C1E",
     "name": "系统深灰",
     "use": "卡面"
    },
    {
     "h": "#0A84FF",
     "name": "暗色 systemBlue",
     "use": "主色"
    },
    {
     "h": "#FFFFFF",
     "name": "白",
     "use": "主文字"
    }
   ]
  }
 ],
 "design_md": {
  "status": "compiled",
  "content_md": "# Apple HIG 设计规范（整理稿）\n\n> 从 developer.apple.com/design 官方页面忠实整理，抓取日期 2026-10-25（正文经官方数据端点 /tutorials/data/design/human-interface-guidelines/*.json 获取）。HIG 是多平台指南，本文聚焦可迁移到 Web/移动界面的视觉语言。无官方 design.md 单文件。\n\n## 概述（来源：HIG landing、Designing for iOS）\nHIG 是 Apple 全平台人机界面指南。iOS 特征：多点触控为主输入、支持竖横屏切换、观看距离多在一两英尺内、多任务频繁切换；设计应让平台能力与内容本身做主角。\n\n## 色彩（来源：Color 页）\n- 系统色是\"按用途定义的动态语义色\"：blue / red / orange / yellow / green / mint / teal / cyan / indigo / purple / pink / brown 等，另有 iOS 灰阶 systemGray 1-6；每色提供 Default (light) / Default (dark) / Increased contrast (light / dark) 变体。\n- 官方原文要求：避免在应用中写死系统色值——文档色值仅供设计参考，实际值会随版本与环境浮动；用语义 API/变量取色；不要重定义语义色用途（分隔线色不当文字色用）。\n- 同一颜色不得含义重复；不得仅靠颜色传达信息（色觉无障碍）；自定义色必须提供亮/暗变体与增对比变体；即使应用只有单一外观，也要为 Liquid Glass 适应性提供两套色。\n- Liquid Glass 上色：材料默认无色、透出底下内容；确需上色仅用于强调——主按钮等 prominent button 用 accent 色做底，不要给多个控件的底上色；工具栏/标签栏上的符号默认单色，随底下内容明暗自适应。\n- 对比度（Dark Mode 页）：前景背景对比至少 4.5:1；自定义前景/背景色（尤其小字）力争 7:1。\n\n## 字体与排版（来源：Typography 页、Fonts 页）\n- 字族：San Francisco 家族（SF Pro / SF Compact / SF Mono / SF Arabic 等，含 rounded 变体）与衬线 New York。SF Pro 是 iOS/iPadOS/macOS/tvOS/visionOS 系统字体（watchOS 用 SF Compact）；官方字体页：SF Pro 有 9 个字重、可变光学字号、4 种宽度、rounded 变体、支持 150+ 语言；SF Mono 6 字重用于 Xcode 等代码环境；New York 6 字重。\n- 默认字号（Typography 页表格原文）：iOS/iPadOS 正文 17pt（最小 11pt）；macOS 13pt（最小 10pt）；tvOS 29pt；visionOS 17pt；watchOS 16pt。\n- 字重：一般避免 Ultralight / Thin / Light；常用 Regular / Medium / Semibold / Bold。\n- text styles（Large Title / Title 1-3 / Headline / Body / Callout / Subheadline / Footnote / Caption 1-2）定义字重+字号+行高组合，构成层级并随 Dynamic Type 缩放。macOS 内置字阶表原文示例：Large Title Regular 26/32（加粗强调 Bold）、Title 1 22/26、Headline Bold 13/16、Body 13/16。iOS 完整 Dynamic Type 字阶表与更大无障碍字号表在官方页以图表提供——文本未获取。\n- SF Symbols：官方图标库约 7,000 个符号，与文字字重精确匹配、随 Dynamic Type 缩放（SF Symbols 页）。\n\n## 材质（来源：Materials 页；2025-12-16 更新）\n- 现行官方材料语言为 Liquid Glass：为控制与导航（tab bar、工具栏、侧栏）构成独立功能层，悬浮于内容层之上，内容可从其下滚动透过，兼顾可读性。\n- 两变体：regular（模糊并调整底下内容亮度保可读，大多数组件使用；配 scroll edge effect 增强边缘可读）与 clear（高度通透，仅用于浮于照片/视频等丰富媒体背景之上的组件）。\n- 使用边界：不要把 Liquid Glass 用于内容层；克制使用，只给最重要的功能元素；大元素（如侧栏）上的 Liquid Glass 更不透明以保可读。\n- 内容层用标准材料：iOS 四档 ultraThin / thin / regular（默认）/ thick；配合 vibrancy（标签与填充多级、分隔线一级）保证前景可读；按语义用途而非表观颜色选择材料。\n\n## 布局（来源：Layout 页）\n- 视觉层级：按阅读顺序放置（重要内容靠上、靠 leading 侧）；对齐帮助扫读、缩进表达从属；用留白/容器/分隔线给相关内容成组；渐进披露控制初始信息量。\n- 控制层与内容层分离：控件借助 Liquid Glass 与 scroll edge effect 抬升；全屏背景内容延伸到侧栏/工具栏/标签栏之下。\n- 适应：以 size classes（compact/regular）而非设备类型/方向做布局决策；尊重 safe area 与 layout guides；为 Dynamic Type 让位（文字换行、容器增高、相邻改堆叠）。\n- 平台补充：macOS 避免把关键控件放窗口底部；tvOS/visionOS/watchOS 有各自条目（见官方页）。\n\n## 暗色模式（来源：Dark Mode 页）\n- 系统级外观设置；避免在应用内另设外观开关；暗色调色板不是亮色的简单反转。\n- iOS 背景分 base（更暗、退后）与 elevated（更亮、前进）两组，随弹层自动切换；优先使用系统背景色。\n- 语义色（label / separator 等）自动适配外观；自定义色在资产目录提供亮/暗变体。\n\n## 动效（来源：Motion 页）\n- 有目的地添加动效，支持体验而不抢戏；动效必须是可选的信息通道（辅以触感/声音）。\n- 反馈动效：真实、跟随手势与预期（从顶部滑出的面板应向滑出方向收回）；短促精确；频繁交互避免加动画；尽量允许打断。\n- 系统组件自带一致动效并响应辅助功能设置；Liquid Glass 的运动对直接触摸响应更强（对比触控板更含蓄）。\n\n## Do / Don't（官方各页 Best Practices 原文归纳）\nDo：语义色+成对亮暗变体；系统字阶与字重匹配；材料按语义选择、用最低够用档；内容优先、控制层分离。\nDon't：写死系统色 hex；细字重配小字号；把 Liquid Glass 铺进内容层；只做单一外观；动效当唯一反馈；应用内另设外观开关。\n\n## 未获取项\n- 系统色具体 hex 值（官方页以色块图片提供，且官方声明其随版本浮动）。\n- iOS/iPadOS Dynamic Type 完整字阶数值表与增对比字号表（官方页以图片呈现）。\n- 控件具体尺寸/圆角 token（HIG 不以数值形式统一规定）。\n- 卡内既有\"苹果蓝 #0071E3\"为苹果官网商店按钮用色的既有记录，不在本次抓取核实范围内，本稿不引用。",
  "sources": [
   "https://developer.apple.com/design/human-interface-guidelines/typography",
   "https://developer.apple.com/design/human-interface-guidelines/color",
   "https://developer.apple.com/design/human-interface-guidelines/materials",
   "https://developer.apple.com/design/human-interface-guidelines/motion",
   "https://developer.apple.com/design/human-interface-guidelines/layout",
   "https://developer.apple.com/design/human-interface-guidelines/dark-mode",
   "https://developer.apple.com/design/human-interface-guidelines/designing-for-ios",
   "https://developer.apple.com/fonts/",
   "https://developer.apple.com/sf-symbols/"
  ],
  "fetched_at": "2026-10-25",
  "note": "compiled：HIG 本身即官方规范站（经其 DocC 数据端点获取正文）。系统色 hex 与 iOS 完整字阶表官方以图片提供且声明浮动，列为未获取；卡内 #0071E3 为苹果官网商店按钮既有记录，本稿未引用；卡内'Clarity/Deference/Depth'三原则表述未出现在本次抓取的官方页面文本中，提示词改以官方现行各页指导表述。三原则为历史版 HIG 表述（沿用甚广），现行官方页面文本已不出现。"
 }
};
