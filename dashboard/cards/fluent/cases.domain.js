/* 域真源：fluent / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["fluent"]=window.DSW.card["fluent"]||{};
window.DSW.card["fluent"]["cases"]={
 "real_cases": [
  {
   "name": "Fluent 2 设计系统官网",
   "desc": "本风格来源。微软官方设计语言 Fluent 2 站点，Windows/Office/Teams 共用此体系：官方文档定义 Mica/Acrylic/Smoke 材质、Segoe UI Variable 字体与 8px/4px 圆角，是该风格源头。",
   "url": "https://fluent2.microsoft.design/"
  },
  {
   "name": "Windows 11",
   "desc": "微软桌面操作系统，Fluent 设计的代表载体：顶级窗口 8px 圆角、控件 4px，窗体底色随壁纸着色的 Mica 材质与磨砂 Acrylic，系统字体 Segoe UI Variable，产品页即呈现该风格。",
   "url": "https://www.microsoft.com/en-us/windows/windows-11"
  },
  {
   "name": "Microsoft 365",
   "desc": "微软订阅办公套件（Word/Excel/PowerPoint/Outlook），应用界面按 Fluent 2 统一：圆角控件、Segoe UI 字体、克制阴影与左导航加命令区布局，官网产品页呈现该风格。",
   "url": "https://www.microsoft.com/en-us/microsoft-365"
  }
 ],
 "real_cases_evidence": "共 web_fetch 6 次（web_search 未使用）。①microsoft.com/en-us/windows/windows-11（产品页，截图呈现 Fluent UI）；②learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials（文本级确认：Windows 11 的 Mica 为随桌面壁纸着色的不透明新材质、Acrylic 为磨砂半透明、Smoke 为模态遮罩，均链接 Fluent Design）；③同目录 geometry（Windows 11 圆角分级：顶级窗口/浮出/对话框 8px，Button/TextBox 等控件 4px，OverlayCornerRadius=8、ControlCornerRadius=4）；④learn.microsoft.com/en-us/windows/apps/design/style/typography（Segoe UI Variable 为 Windows 11 系统字体，含字重/字号轴）；⑤microsoft.com/en-us/microsoft-365（M365 产品页，Word/Excel/PPT/Outlook 应用截图为 Fluent 2 界面，正文为营销文案无 token 值，特征值由②③④佐证）；⑥fluent2.microsoft.design（Fluent 2 官网首页，正文截断但确认站点身份，②③④官方文档均以 Fluent Design language 指回该站 Material/Shapes/Typography 分节）。放弃项：Teams/Outlook 单品页与 fluent2 子页未抓取，不足三条可验证产品页也不凑数。",
 "case_images": [
  {
   "img": "../assets/cases/fluent/fluent-1.jpg",
   "page": "https://tech.sina.cn/2017-05-12/detail-ifyfecvz1089953.d.html?vt=4",
   "caption": "Fluent Design设计语言宣传图（新浪科技）"
  },
  {
   "img": "../assets/cases/fluent/fluent-2.jpg",
   "page": "https://www.leiphone.com/category/industrynews/xyfSVoQjUMife1n7.html",
   "caption": "Windows Fluent Design体系界面概念图（雷峰网）"
  },
  {
   "img": "../assets/cases/fluent/fluent-3.jpg",
   "page": "https://www.uxlib.net/content/resources/design-system-res.html",
   "caption": "Fluent设计系统资源封面（UXLib）"
  }
 ],
 "lineage": "官方 fluent.microsoft.com；Aero 传承脉络。",
 "confuse": [
  {
   "id": "aero-glass",
   "txt": "Aero 是它的 2006 祖父：同样的玻璃直觉，Fluent 用 Mica 更克制"
  }
 ],
 "references": [
  {
   "title": "Fluent 2 design principles（Microsoft Learn 官方）",
   "url": "https://learn.microsoft.com/en-us/windows/apps/design/design-principles",
   "type": "official"
  },
  {
   "title": "Materials used in Windows apps：Mica/Acrylic/Smoke 材质分工（官方）",
   "url": "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials",
   "type": "official"
  },
  {
   "title": "Geometry in Windows 11：8/4/0px 圆角三档（官方）",
   "url": "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/geometry",
   "type": "official"
  },
  {
   "title": "Typography in Windows：Segoe UI Variable 字阶（官方）",
   "url": "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography",
   "type": "official"
  },
  {
   "title": "Motion in Windows：167/250/333ms 动效规范（官方）",
   "url": "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion",
   "type": "official"
  }
 ]
};
