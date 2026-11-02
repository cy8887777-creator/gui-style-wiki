/* 域真源：glassmorphism / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["glassmorphism"]=window.DSW.card["glassmorphism"]||{};
window.DSW.card["glassmorphism"]["cases"]={
 "real_cases": [
  {
   "name": "Apple Newsroom「全新软件设计」发布稿（Liquid Glass）",
   "desc": "苹果 WWDC25 官方新闻稿，发布 iOS 26 起系统级「Liquid Glass」玻璃材质，主视觉配图即 Liquid-Glass-hero 玻璃折射图。半透明玻璃浮层是玻璃拟态的系统级进化，对应卡内 best_for「系统界面」与模糊/透明度指纹。官方页面，实测可访问。",
   "url": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/"
  },
  {
   "name": "Microsoft Learn「Acrylic material」材质文档页",
   "desc": "微软 Windows 11/WinUI 官方亚克力材质文档页。明文给出配方「translucency, blur, and noise」与五层 acrylic recipe 图——半透明+背景模糊正是卡内 fp「模糊 10-20px/透明度:面板 10-30%」的系统实现（官方文档页性质）。实测可访问。",
   "url": "https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic"
  }
 ],
 "real_cases_evidence": "apple.com/os/macos/、/os/ios/ 实测 200 但正文抓取截断，玻璃特征无法从文本指认；Windows 11 官网现为 Copilot 营销文案，无 Mica/玻璃可指认；css.glass 访问 200 但页面主体 JS 渲染只见 Loading，特征看不出。最终录苹果 Newsroom 发布稿（配图文件名 Liquid-Glass-hero 可指认）与微软 Acrylic 文档页（translucent+blur+noise 全文可指认）。",
 "case_images": [
  {
   "img": "https://js.design/special/img/frosted-glass-styles/1695804163870.png",
   "page": "https://js.design/special/article/frosted-glass-styles.html",
   "caption": "Windows Vista 毛玻璃桌面界面（即时设计 js.design）"
  },
  {
   "img": "https://js.design/special/img/frosted-glass-styles/1695804164530.png",
   "page": "https://js.design/special/article/frosted-glass-styles.html",
   "caption": "iOS 7 磨砂玻璃 Dock 与控制中心（即时设计 js.design）"
  },
  {
   "img": "https://js.design/special/img/frosted-glass-styles/1695804165125.png",
   "page": "https://js.design/special/article/frosted-glass-styles.html",
   "caption": "Apple Vision Pro 玻璃拟态空间界面（即时设计 js.design）"
  }
 ],
 "lineage": "styles.csv #3（Glassmorphism）提供指纹与色值；系统版本脉络（Big Sur / Win11）为补写待核验。",
 "confuse": [
  {
   "id": "liquid-glass",
   "txt": "液态玻璃是它的 2025 进化：玻璃会流动形变、折射光斑，不止静态磨砂"
  },
  {
   "id": "neumorphism",
   "txt": "新拟物靠光影凸起、同色系；玻璃拟态靠透明与模糊、彩色背景是必需品"
  }
 ],
 "references": [
  {
   "title": "如何快速做出玻璃拟态风格设计？来看这篇超全面的教程！",
   "url": "https://pixso.cn/designskills/kuaisuzuobolinitai/",
   "type": "article"
  }
 ]
};
