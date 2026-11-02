/* 域真源：arco / prompt — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["arco"]=window.DSW.card["arco"]||{};
window.DSW.card["arco"]["prompt"]={
 "prompt": "用 Arco Design 风格设计：#F2F3F5 底白卡片、字节蓝 #165DFF 主操作、轻字重标题（regular 不 bold）+ 2/4/8px 圆角梯，暗色模式一等公民；匀速利落动效。字节系中后台口音——轻、松、年轻。",
 "prompt_v2": "整体风格\n字节跳动的企业级中后台体系：轻、松、克制，比同类年轻一档而不花哨。识别靠三处手感——标题字重只到 500、控件圆角收到 2px、间距比同类松一档；中性灰打底，主色只给操作与选中，暗色是一等公民。色彩与控件语法是主体，页面结构不强行风格化。\n\n色彩\n中性灰阶打底 + 单一字节蓝。主色 #165DFF 只给实底主按钮、链接、选中与焦点；hover 走 primary-5 提亮、active 走 primary-7 压深，色相不变。文字四阶 #1D2129 / #4E5969 / #86909C / #C9CDD4，填充与描边取 #F7F8FA / #F2F3F5 / #E5E6EB；页面底取填充色 #F2F3F5、卡片 #FFFFFF。状态色只表状态：成功 #00B42A、警告 #FF7D00、错误 #F53F3F。图表另走 20 色 data 序列，从 arcoblue 低阶起排。暗色（body[arco-theme=dark]）：底 #17171A、容器 #232324，文字为白 90/70/50/30%。\n\n字体\n字体栈以 Inter 起头，接系统与中文字体（-apple-system、PingFang SC、Microsoft YaHei）。正文 14px、行高 1.5715；标题 16/20/24px。字重只用 400 与 500：正文 400、标题 500，界面不出现 600/700 的粗标题。\n\n图形与图像\n图标统一取 Arco 图标库的线性风格，一页内线宽一致，不混面性、彩色与拟物图标。不用装饰插画与 3D；确需配图按容器裁切、圆角随容器。\n\n材质与光影\n扁平优先：分层靠 1px 边框与灰阶差。阴影只有官方三档浅影：0 2px 5px / 0 4px 10px / 0 8px 20px rgba(0,0,0,.1)，悬停卡片取第二档；弹窗反而无边框无投影，靠遮罩分层。不用渐变、玻璃与彩色光晕；暗色更靠容器色阶分层。\n\n布局与排版\n间距走 2/4/6/8/10/12/16/20/24/32 阶梯，控件高 24/28/32/36（默认 32）。典型页 = 左菜单 + 顶栏 + 白色卡片区；卡片内边距 16px、标题条 46px。左对齐、密度中偏松，表格是主角；不要居中营销式排版。\n\n控件与容器\n圆角只四档：0/2/4/8px，另加 50% 圆形。按钮与输入框 2px，卡片 2px，面板 4px，大浮层 8px，头像圆形。按钮高 32px、字重 400；类型齐全：实底 primary、浅灰底 secondary、描边 outline、文字 text——次级动作降为 secondary 或 text，同屏只留一个实底主按钮。输入框 1px #E5E6EB 边框，聚焦转主色描边。\n\n动效与反馈\n三档时长：0.1s 状态与颜色、0.2s 组件内展开、0.3s 弹窗抽屉下拉进出场。标准曲线 cubic-bezier(0.34,0.69,0.1,1)；颜色与阴影的 hover 过渡用 linear（cubic-bezier(0,0,1,1)）。反馈靠即时状态，不做回弹与大幅位移。\n\n限定与排除\n桌面中后台体系：不套用品牌官网、营销落地页与儿童产品；移动端另换组件方案。不要 600/700 粗标题，不要超过 8px 的容器圆角（头像除外），不要渐变、玻璃、彩色投影与装饰插画，不要把 data 色板当主色铺满界面，不要自创缓动曲线；暗色按语义阶换值。不限定业务信息架构。",
 "prompt_negative": "不要粗字重标题。",
 "prompt_notes": [
  {
   "anchor": "标题字重只到 500、控件圆角收到 2px",
   "note": "两个数字都是官方 token 实测：Card 标题取 @font-weight-500，Button 圆角取 @radius-small（2px），所以轻与小是硬约束，不是感觉描述。两者并置，防 AI 只学到一半。"
  },
  {
   "anchor": "primary-5 提亮、active 走 primary-7 压深",
   "note": "官方 Button token 把实底主按钮的 hover/active 直接指向 primary-5 与 primary-7，不是叠黑透明或加阴影。写明白这点，按下态就只会是同色阶明暗移动，不会被做成滤镜或投影变化。"
  },
  {
   "anchor": "暗色（body[arco-theme=dark]）",
   "note": "这是官方发布的暗色入口：在 theme 上设 arco-theme=dark。点出它，实现才会把暗色当成一套语义阶换值，而不是给整页叠 CSS filter；后面的表面色与白字透明度都取自官方 dark token。"
  },
  {
   "anchor": "图表另走 20 色 data 序列，从 arcoblue 低阶起排",
   "note": "Arco 把可视化色单独定义成 data-1…data-20（arcoblue-5、arcoblue-2、orange-6 等），与界面操作色分离；起点取低阶色而非饱和档，因为图表面积大、要压住浓度。"
  },
  {
   "anchor": "同屏只留一个实底主按钮",
   "note": "主按钮的语义是每屏唯一主动作，Arco 又同时给出 secondary、outline、text 三档降级样式，层级才落得下来。这句是取舍规则而非配色规则，防的是整屏蓝按钮、重点全失。"
  },
  {
   "anchor": "颜色与阴影的 hover 过渡用 linear",
   "note": "官方 Card 的 box-shadow 与 actions 颜色过渡就是用 @transition-duration-2 配 linear，而不是标准曲线。这条区分了容器自身的悬停与浮层进出场，解释了一套界面里为何两种曲线并存。"
  }
 ]
};
