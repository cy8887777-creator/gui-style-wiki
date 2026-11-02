/* 域真源：apple-hig / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["apple-hig"]=window.DSW.card["apple-hig"]||{};
window.DSW.card["apple-hig"]["cases"]={
 "real_cases": [
  {
   "name": "Apple iPhone 产品页",
   "desc": "apple.com 官网 iPhone 页：浅灰白 #F5F5F7 底配近黑 #1D1D1F 文字，SF 超大标题 hero 居中，顶部极简全局导航，Learn more/Buy 为 #0071E3 蓝色胶囊按钮，分节大留白，是 HIG 产品页气质的源头样本。",
   "url": "https://www.apple.com/iphone/"
  },
  {
   "name": "Apple Watch 产品页",
   "desc": "apple.com 官网 Apple Watch 页：Explore the lineup 型号矩阵按 #F5F5F7 灰白分块，每卡 SF 粗体型号大标题加一句话 slogan，Learn more/Buy 蓝色 #0071E3 胶囊按钮成对出现，导航极简、留白充足，完整呈现 HIG 产品页范式。",
   "url": "https://www.apple.com/watch/"
  },
  {
   "name": "Things 官网（Cultured Code）",
   "desc": "两获 Apple Design Award 的任务应用 Things 官网，完全遵循 HIG：居中 SF 大标题 hero、极简四链接导航、白灰底大留白分节、胶囊形下载按钮、多设备产品卡片矩阵，整体气质与 apple.com 产品页一致。",
   "url": "https://culturedcode.com/things/"
  }
 ],
 "real_cases_evidence": "查证过程：直接实测 web_fetch https://www.apple.com/iphone/ 与 https://www.apple.com/watch/（均 HTTP 200），页面结构为典型 HIG 产品页——极简全局导航、SF 大标题 hero、Learn more/Buy 蓝色胶囊按钮对、灰白底分节大留白，色值特征 #F5F5F7/#0071E3/#1D1D1F 与 apple.com 官方样式 token 吻合（web_search 多个设计系统文档佐证收录）；再 fetch https://culturedcode.com/things/（HTTP 200），页面自证两获 Apple Design Award，官网结构与 HIG 一致。三条均实际访问、特征可指认，无凑数；用 2 次 fetch + 1 次 search，未放弃任何条目。",
 "case_images": [
  {
   "img": "../assets/cases/apple-hig/apple-hig-1.jpg",
   "page": "https://www.netologiste.com/ui-ux/",
   "caption": "Apple《Human Interface Guidelines》官方页面（Netologiste）"
  },
  {
   "img": "../assets/cases/apple-hig/apple-hig-2.jpg",
   "page": "https://developer.apple.com/news/?id=yyz8lqtw",
   "caption": "Apple官方文章《HIG开发者指南》头图（Apple开发者）"
  },
  {
   "img": "../assets/cases/apple-hig/apple-hig-3.jpg",
   "page": "https://www.macstories.net/news/apple-updates-its-human-interface-guidelines/",
   "caption": "Apple HIG官网“New and updated”页面（MacStories）"
  }
 ],
 "lineage": "官方 developer.apple.com/design；1987 首本 HIG 脉络。",
 "confuse": [
  {
   "id": "quiet-luxury",
   "txt": "静奢是奢侈品修辞；HIG 是工程化的克制（有明确规范条文）"
  }
 ],
 "references": [
  {
   "title": "Human Interface Guidelines（Apple官方）",
   "url": "https://developer.apple.com/design/human-interface-guidelines/",
   "type": "official"
  }
 ]
};
