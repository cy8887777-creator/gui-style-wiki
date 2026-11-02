/* 域真源：fluent / prompt — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["fluent"]=window.DSW.card["fluent"]||{};
window.DSW.card["fluent"]["prompt"]={
 "prompt": "用 Fluent Design 风格设计：Mica 材质透底、8px 圆角卡片带 reveal 高光描边（随指针点亮）、微软蓝 #0078D4 主操作；Segoe UI Variable；connected animation 跨页连续动效。光、深度、动、材质——现代玻璃魂。",
 "prompt_v2": "整体风格\n微软 Fluent Design（Windows 11 形态）：安静的界面底色 + 精致材质。窗口与浮层是分层体系——Mica 基材微透桌面色调，Acrylic 只给临时浮层；圆角柔和、描边极细、强调色克制点缀交互。沉稳、专业、现代。\n\n色彩\n亮暗双主题是一等公民；中性底成阶梯（暗色：窗口底 #202020、更浅面层 #282828/#2C2C2C/#333333，文字主白、次 77% 白）。层级靠半透明图层与描边而非阴影：卡片底约 5% 白叠加、描边约 10% 黑、分隔线约 8% 白（亮色反向）。强调色来自用户 Windows 个性化设置，只给主按钮、选中、焦点——官方按用户主题生成、无固定值（生态惯用示例 #0078D4）。语义色只表状态。不要大面积高饱和色块。\n\n字体\nSegoe UI Variable 一族；只用 Regular 400 与 Semibold 600，标题用 Semibold，不用 Bold 与斜体。字阶代表：Caption 12、Body 14/20、Subtitle 20/28、Title 28/36、Display 68/92，最小 12px；句首大写、左对齐，正文每行 50-60 字符。简中 UI 用 Microsoft YaHei UI。\n\n图形与图像\nSegoe Fluent Icons 线性图标（细线、几何、单色）。不规定插画与摄影风格：保持真实、克制，不加装饰插画。\n\n材质与光影\n三种官方材质各司其职：Mica 不透明、汲桌面壁纸色调做窗口基底；Acrylic 半透明磨砂只给 flyout 等临时浮层；Smoke 30% 黑遮罩压暗弹窗底层。阴影克制低扩散，层级更多靠描边与图层透明度。不要把 Acrylic 当全局背景滥用，不要重投影拟物。\n\n布局与排版\n窗口层叠思维：顶层窗口/对话框/浮层 8px 圆角，页内控件与条形件 4px，相接直边 0px；最大化/贴靠不圆角。左对齐、密度常规；导航用左侧 NavigationView 或顶部标签，留白从容。\n\n控件与容器\n控件低调：常态融入底色，悬停/按压用细微填充变化（约 6%-8% 叠加）；选中激活才上强调色；焦点是双色描边（暗色外白内黑，亮色相反）。浮层走 8px 圆角卡片；卡片用半透明白叠加+极淡描边，不靠阴影抢眼。不要彩色大按钮铺屏、渐变按钮与药丸形按钮。\n\n动效与反馈\n快、直接、克制：直入 167/250/333ms、退场 167ms 必配淡出、最简淡入淡出 83ms 线性；转场与连接动画优先用系统既有模式。不要慢速炫技转场。\n\n限定与排除\n适合 Windows 桌面应用与微软生态企业工具；强品牌个性消费品不建议照搬。不要滥用 Acrylic；不要把强调色当装饰色大面积铺；圆角只有 0/4/8px 三档。业务信息架构不限定，按项目组织。",
 "prompt_negative": "不要滥用 Acrylic（性能与可读性）。",
 "prompt_notes": [
  {
   "anchor": "强调色来自用户 Windows 个性化设置",
   "note": "官方 color 页明确：强调色由系统按用户个性化设置生成，运行时经 SystemAccentColor 取得，没有固定默认值——写死一个「微软蓝」反而是错的，#0078D4 只是生态惯用示例。提示词因此只给使用边界。"
  },
  {
   "anchor": "卡片底约 5% 白叠加、描边约 10% 黑、分隔线约 8% 白",
   "note": "百分比换算自官方主题资源的精确 alpha：卡片底 #0DFFFFFF 约合 5% 白、描边 #19000000 约 10% 黑、分隔线 #15FFFFFF 约 8% 白。写「约」是因为它们是主题资源、可能随版本微调——记比例比记死值更稳。"
  },
  {
   "anchor": "三种官方材质各司其职：Mica 不透明、汲桌面壁纸色调做窗口基底",
   "note": "分工是官方 materials 页原文：Mica 不透明、汲取壁纸色调，做应用基底层；Acrylic 半透明磨砂，只给 flyout、右键菜单这类临时浮层；Smoke 30% 黑，压暗模态底层。「各司其职」防止把磨砂当全局背景滥用。"
  },
  {
   "anchor": "窗口层叠思维：顶层窗口/对话框/浮层 8px 圆角",
   "note": "三档对应官方 geometry 页：OverlayCornerRadius 8px 给窗口与浮层，ControlCornerRadius 4px 给页内控件，相接边 0px；最大化、贴靠不做圆角也是官方明文——圆角跟随层级，不随喜好。"
  },
  {
   "anchor": "只用 Regular 400 与 Semibold 600",
   "note": "Windows 11 官方排版属性就是 Regular + Semibold 两档，Bold 与斜体不在字阶内。写明这点，防 AI 顺手加粗做强调——Fluent 的层级靠字阶与 Semibold 完成。"
  },
  {
   "anchor": "直入 167/250/333ms、退场 167ms 必配淡出",
   "note": "曲线与毫秒数逐字来自官方 motion 页动画属性表：直入三档、退场 167ms 且必须叠加淡出、最简反馈 83ms 线性。「快、直接、克制」是官方动效五原则的浓缩——照抄这组数值，手感即与系统控件一致。"
  }
 ]
};
