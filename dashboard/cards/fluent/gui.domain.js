/* 域真源：fluent / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["fluent"]=window.DSW.card["fluent"]||{};
window.DSW.card["fluent"]["gui"]={
 "visual": "微软 Fluent Design（Windows 11 形态）：安静的界面底色 + 精致材质——官方四条设计原则里最核心的是 Natural（\"adapt to the device you're on and build off the familiar\"）与 Built for focus（\"inspire action, drawing you forward, simply and seamlessly\"），落到观感就是 Windows 官方口径的 calm：界面安静得像背景，用户的注意力永远在内容上，不在界面上。窗口与浮层是分层体系——Mica 基材微透桌面色调，Acrylic 只给临时浮层；圆角柔和、描边极细、强调色克制点缀交互。它的材质是初代 Fluent 五要素（光、深度、动效、材质、比例）在 2.0 时代的收敛版：不再炫耀特效，而是用材质层次替你导航——看到磨砂就知道这是临时层，看到实底就知道这是常驻层。沉稳、专业、现代；写它的页面时，克制是默认态，材质只在需要引导认知的地方出现。",
 "colorNote": "主题色+材质透色；亮暗模式一等公民。",
 "structure": "窗口层叠 + Mica/Acrylic 材质分区；圆角 8px；reveal 高光描边随指针。",
 "fonts": "Segoe UI Variable（可变字重）。",
 "motion": "connected animation（元素跨页连续）、reveal 高光、微视差。",
 "donts": "不要滥用 Acrylic（性能与可读性）。",
 "material": "三种官方材质各司其职：Mica 不透明、汲桌面壁纸色调做窗口基底；Acrylic 半透明磨砂只给 flyout 等临时浮层；Smoke 30% 黑遮罩压暗弹窗底层。这套材质体系的叙事是\"材质即层级语言\"：Mica 是地基（常驻、安静、与环境相融），Acrylic 是浮起（临时、聚焦、与背景分离）——用户不用学习，凭质感就知道自己在哪一层。阴影克制低扩散，层级更多靠描边与图层透明度。不要把 Acrylic 当全局背景滥用，不要重投影拟物。",
 "color_variants": [
  {
   "name": "暗色主题",
   "colors": [
    {
     "h": "#202020",
     "name": "暗底",
     "use": "底（SolidBackgroundFillColorBase）"
    },
    {
     "h": "#282828",
     "name": "岩灰",
     "use": "卡面"
    },
    {
     "h": "#60CDFF",
     "name": "暗色主蓝",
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
  "content_md": "# Fluent Design（Windows 11 应用形态）设计要点（整理稿）\n\n> 从 Microsoft Learn 官方设计文档与 WinUI 官方主题资源文件忠实整理；数值逐字引用。抓取日期：2026-10-25。fluent2.microsoft.design 品牌站正文无法完整抓取，本稿以 learn.microsoft.com 为准。\n\n## 概述\nFluent Design 是微软应用于 Windows 应用的设计语言。官方运动五原则：Connected（动作元素跨状态连续）、Consistent（同入口同方式调出与收起）、Responsive（响应不同输入）、Delightful（短暂有目的的愉悦）、Resourceful（优先复用系统控件动画）。\n来源：https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion\n\n## 色彩\n亮暗双主题；强调色（accent）来自用户 Windows 个性化设置，运行时经 SystemAccentColor 资源取得，控件强调填充用 SystemAccentColorLight2 变体，官方无固定默认色值。层级用半透明图层与描边：暗色下卡片底 CardBackgroundFillColorDefault #0DFFFFFF（约 5% 白）、卡片描边 #19000000（实底 #1C1C1C）、分隔线 #15FFFFFF（约 8% 白）、控件描边 #12FFFFFF（约 7% 白）、图层叠加 LayerFillColorDefault #4C3A3A3A（30% #3A3A3A）；中性底阶梯：SolidBackgroundFillColorBase #202020、Secondary #1C1C1C、Tertiary #282828、Quaternary #2C2C2C、Quinary #333333、BaseAlt #0A0A0A。文字：暗色主 #FFFFFF、次 #C5FFFFFF（77%）、亮色主 #E4000000（90% 黑）。Smoke 遮罩 #4D000000（30% 黑）。语义色（暗色）：SystemFillColorSuccess #6CCB5F、Caution #FCE100、Critical #FF99A4。焦点描边：暗色外 #FFFFFF 内 #B3000000。\n来源：https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/color；https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/xaml-theme-resources；https://github.com/microsoft/microsoft-ui-xaml/blob/main/controls/dev/CommonStyles/Common_themeresources_any.xaml\n\n## 字体\n系统字体 Segoe UI Variable（可变字重 Thin 100 - Bold 700；光学字号轴自动 8-36pt）。Windows 11 排版属性：字重 Regular 400（正文）+ Semibold 600（标题）；最小 14px Semibold / 12px Regular；句首大写；左对齐为主。字号梯（px/行高，epx）：Caption 12/16、Body 14/20、Body Strong 14/20（600）、Body Large 18/24、Body Large Strong 18/24（600）、Subtitle 20/28、Title 28/36、Title Large 40/52、Display 68/92。Bold 与斜体不在字阶内（强调用 Semibold）；正文每行 50-60 字符；截断用省略号+裁剪策略。非拉丁语言映射：简中 Microsoft YaHei UI、日文 Yu Gothic UI、韩文 Malgun Gothic 等。\n来源：https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography\n\n## 材质\nAcrylic：半透明磨砂，仅用于临时、轻消散表面（flyout、右键菜单），亮暗自适应；Mica：Windows 11 新增不透明材质，微妙汲取用户桌面背景色，用于应用基底，自带活动/非活动窗口焦点态；Smoke：半透明黑，压暗模态底层内容，亮暗模式下均为半透明黑。\n来源：https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials\n\n## 几何（圆角）\n三档：8px——顶层容器（应用窗口、flyout、对话框）；4px——页内元素（Button、CheckBox、ComboBox、TextBox、ListView 等）与条形件（ProgressBar、ScrollBar、Slider）；0px——相互接触的直边（如 SplitButton 两半）、flyout 与唤起控件相连一侧、窗口贴靠/最大化时。全局资源：ControlCornerRadius 默认 4px、OverlayCornerRadius 默认 8px。\n来源：https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/geometry\n\n## 动效\n动画属性表：Direct Entrance cubic-bezier(0,0,0,1) 167/250/333ms（位置/缩放/旋转）；Existing Elements（点对点）cubic-bezier(0.55,0.55,0,1) 167/250/333ms；Direct Exit cubic-bezier(0,0,0,1) 167ms（必须与淡出组合）；Gentle Exit cubic-bezier(1,0,1,1) 167ms；Bare Minimum（淡入淡出）linear 83ms；Strong Entrance（弹性入场三关键帧）cubic-bezier(0.85,0,0,1) 167ms → cubic-bezier(0.85,0,0.75,1) 167ms → cubic-bezier(0.85,0,0,1) 333ms。推荐控件化动效：页面转场（page transitions）、连接动画（connected animation）、动画图标（animated icon，Lottie）。WinUI 控件动画资源：ControlFastAnimationDuration 167ms、ControlNormalAnimationDuration 250ms、ControlFasterAnimationDuration 83ms。\n来源：https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion；Common_themeresources_any.xaml\n\n## 控件基调\n强调色节制使用于交互指示；常态控件近乎融入底色，靠细微填充/描边变化表达悬停按压（ControlFillColorDefault 暗色 #0FFFFFFF 约 6% 白、Secondary #15FFFFFF 约 8%）；焦点为双色描边；内容层级靠图层与描边而非重阴影。\n来源：https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/color；Common_themeresources_any.xaml\n\n## 未获取\nFluent 2 品牌站（fluent2.microsoft.design）的 spacing/触控/色彩档位数值未能抓取；reveal 高光参数官方设计页未给数值；Mica/Acrylic 的 tint 不透明度细节未获取——均不作要求。",
  "sources": [
   "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/color",
   "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography",
   "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials",
   "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion",
   "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/geometry",
   "https://learn.microsoft.com/en-us/windows/apps/develop/platform/xaml/xaml-theme-resources",
   "https://github.com/microsoft/microsoft-ui-xaml/blob/main/controls/dev/CommonStyles/Common_themeresources_any.xaml"
  ],
  "fetched_at": "2026-10-25",
  "note": "整理稿：Fluent 无官方单一 design.md；本稿从 learn.microsoft.com 官方设计页 + WinUI 官方主题资源逐节整理，数值逐字引用。wiki 旧卡的 #0078D4『微软蓝』在官方文档中无固定默认值依据（强调色按用户设置生成），提示词中已改写为『用户主题强调色 + 生态示例 #0078D4』；旧卡暗色变体 #1B1A19 与官方 SolidBackgroundFillColorBase #202020 略有出入，本稿以官方资源文件为准。"
 }
};