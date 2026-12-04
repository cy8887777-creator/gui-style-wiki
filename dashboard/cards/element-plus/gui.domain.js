/* 域真源：element-plus / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["element-plus"]=window.DSW.card["element-plus"]||{};
window.DSW.card["element-plus"]["gui"]={
 "visual": "Vue 生态中后台组件体系 Element Plus 的默认气质：白底灰框、规整、工业、可预期——官方给自己的定位是帮人\"搭建逻辑清晰、结构合理且高效易用的产品\"，这句话翻译成视觉语言就是：页面的美不在任何单点，在秩序本身。表单与表格是绝对主角，密度高但秩序井然——高密度不靠挤，靠对齐纪律：每一列都在栅格线上，每一行等高呼吸，标签、控件、说明各占自己的槽位，眼睛扫过去不用找。视觉焦点只落在主操作与状态上。图标与插画在它的体系里有明确位置：Element Plus Icons 线性图标一套贯穿，插画可配少量扁平小件——它们是页面留白处的\"气口\"：空态、引导、说明位用得上，日常表格与表单里不出现。它的\"零装饰\"不是没设计，是把设计全部藏进了一致性里：同样的控件在全站任何位置长一个样，用户学到一次就到处可用（官方设计原则\"一致\"），这种可预期性本身构成它的工业美感。写它的页面时，你的品味体现在纪律上：不发明新样式、图标插画只用官方体系与既有形态，把一致性执行到近乎偏执，页面自然长出中后台该有的可靠感。",
 "colorNote": "语义色四件套（success/warning/danger/info）是体系招牌；主蓝只给主按钮与链接，出现第二次即贬值。",
 "structure": "左侧导航 + 顶栏 + 标签页缓存 + 内容卡片区；表单用栅格分栏，列表页=筛选区+表格+分页三段式。",
 "fonts": "Helvetica Neue / Arial / PingFang SC / Microsoft YaHei——系统字体栈，正文 14px，标题加粗不加族。",
 "motion": "0.2-0.3s 缓入缓出；下拉/弹层 fade+scale；不要花哨转场。",
 "donts": "不要超过一个主色；不要自定义圆角；不要在表格里塞装饰插画；不要移动端布局。",
 "material": "浅灰分隔线 + 极浅阴影表达层级；弹层用官方轻投影档，静态页面几乎无投影；弹窗遮罩黑色 50%。这套材质的立场是\"平面即诚实\"：层级不用厚重阴影装出来，只交给浅灰线和几乎看不见的投影——因为中后台的信任感来自\"内容清晰可扫读\"，任何装饰性投影都在和表格抢注意力。不要重投影、渐变与玻璃拟态。",
 "color_variants": [
  {
   "name": "暗色主题",
   "src": "doc",
   "colors": [
    {
     "h": "#0A0A0A",
     "name": "页面底",
     "use": "暗色页面底（bg-color page）"
    },
    {
     "h": "#141414",
     "name": "碳黑",
     "use": "容器底（bg base）"
    },
    {
     "h": "#1D1E1F",
     "name": "深灰",
     "use": "卡面"
    },
    {
     "h": "#409EFF",
     "name": "品牌蓝",
     "use": "主色"
    },
    {
     "h": "#E5EAF3",
     "name": "暗色文字",
     "use": "主文字"
    }
   ]
  }
 ],
 "design_md": {
  "status": "compiled",
  "content_md": "# Element Plus 设计体系（整理稿）\n\n> 从 Element Plus 官方文档与官方主题源码忠实整理；数值逐字引用。抓取日期：2026-10-25。\n\n## 概述\nElement Plus 是 Element UI 的 Vue 3 重制版（当前文档版本 2.14.6），面向中后台管理系统。官方设计原则四条：一致 Consistency（与现实生活一致、界面内一致）、反馈 Feedback（控制反馈、页面反馈）、效率 Efficiency（简化流程、清晰明确、帮助识别）、可控 Controllability（用户决策、结果可控）。\n来源：https://element-plus.org/zh-CN/guide/design.html\n\n## 色彩（亮色默认）\n主色与语义色（官方 $colors map）：white #ffffff、black #000000、primary #409eff、success #67c23a、warning #e6a23c、danger #f56c6c、error #f56c6c、info #909399。主色淡化阶由主色与白色按比例混合生成，官方注释给出 primary 示例：light-3 #79bbff、light-5 #a0cfff、light-7 #c6e2ff、light-8 #d9ecff、light-9 #ecf5ff；dark-2 与黑色混合。\n文字色：primary #303133、regular #606266、secondary #909399、placeholder #a8abb2、disabled #c0c4cc。\n描边色：base #dcdfe6、light #e4e7ed、lighter #ebeef5、extra-light #f2f6fc。\n填充色：base #f0f2f5、light #f5f7fa、lighter #fafafa、blank #ffffff。\n背景色：base #ffffff、page #f2f3f5、overlay #ffffff。\n来源：https://github.com/element-plus/element-plus/blob/dev/packages/theme-chalk/src/common/var.scss（官方主题页 https://element-plus.org/zh-CN/guide/theming.html 引用同一 map）\n\n## 暗色主题\n背景：page #0a0a0a、base #141414、overlay #1d1e1f（卡片暗色用 overlay）；文字基色 #f0f5ff，按透明度 95%/85%/65%/55%/40% 分级；描边以 #f5f8ff 调透明度再混底色；阴影加重。\n来源：https://github.com/element-plus/element-plus/blob/dev/packages/theme-chalk/src/dark/var.scss\n\n## 字体\n字体栈：'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', '微软雅黑', Arial, sans-serif。字号：extra-large 20px、large 18px、medium 16px、base 14px、small 13px、extra-small 12px。\n来源：同上 common/var.scss\n\n## 圆角与描边\n圆角：base 4px、small 2px、round 20px、circle 100%；边框 1px solid。\n来源：同上 common/var.scss\n\n## 阴影\n默认档：0px 12px 32px 4px rgba(0, 0, 0, 0.04), 0px 8px 20px rgba(0, 0, 0, 0.08)；light 档：0px 0px 12px rgba(0, 0, 0, 0.12)；lighter 档：0px 0px 6px rgba(0, 0, 0, 0.12)。\n来源：同上 common/var.scss\n\n## 布局与密度\n顶栏：高 60px、左右内边距 20px；内容区：内边距 20px；页脚：高 60px。菜单项高 56px；表格行内边距 8px 0（默认档）、单元格左右 12px；下拉选项高 34px；控件尺寸：large 40px、default 32px、small 24px；断点：sm 768px、md 992px、lg 1200px、xl 1920px。\n来源：同上 common/var.scss\n\n## 动效\n过渡时长：默认 0.3s、fast 0.2s；缓动：ease-in-out-bezier cubic-bezier(0.645, 0.045, 0.355, 1)、fast-bezier cubic-bezier(0.23, 1, 0.32, 1)；内置过渡含 fade、md-fade（位移+透明度）、fade-linear 等。\n来源：同上 common/var.scss；https://element-plus.org/zh-CN/guide/transitions\n\n## 未获取\n插画/摄影/图像风格官方未规定；触控目标尺寸未规定（桌面体系）；弹窗遮罩透明度取 popup modal-opacity 0.5，其他遮罩档（0.8/0.7/0.5）见 overlay 色阶。",
  "sources": [
   "https://element-plus.org/zh-CN/guide/design.html",
   "https://element-plus.org/zh-CN/guide/theming.html",
   "https://github.com/element-plus/element-plus/blob/dev/packages/theme-chalk/src/common/var.scss",
   "https://github.com/element-plus/element-plus/blob/dev/packages/theme-chalk/src/dark/var.scss"
  ],
  "fetched_at": "2026-10-25",
  "note": "整理稿：Element Plus 无官方单一 design.md，本稿从官方设计指南页 + 官方主题文档 + 官方 theme-chalk 源码（dev 分支）逐节整理，数值逐字引用。旧卡 #F5F7FA 系 fill-color light 误作页面底，本稿以 bg-color.page #F2F3F5 为准。"
 }
};