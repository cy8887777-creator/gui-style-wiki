/* 域真源：glassmorphism / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["glassmorphism"]=window.DSW.card["glassmorphism"]||{};
window.DSW.card["glassmorphism"]["cases"]={
 "real_cases": [
  {
   "name": "Microsoft Learn「Acrylic material」材质文档页",
   "desc": "本风格来源（系统玻璃脉络的现行官方定义）：玻璃拟态的系统源头是 Windows Vista/7 的 Aero 玻璃（2006 起），微软官方亚克力材质文档是其活着的继承人——明文给出「translucency, blur, and noise」配方与五层 acrylic 图，即卡内「模糊 10-20px/透明度:面板 10-30%」指纹的官方工程定义。实测可访问。",
   "url": "https://learn.microsoft.com/en-us/windows/apps/design/style/acrylic"
  },
  {
   "name": "Apple Newsroom「全新软件设计」发布稿（Liquid Glass）",
   "desc": "苹果 WWDC25 官方新闻稿：玻璃拟态在 2025 的系统级进化载体（其独立卡为近邻 liquid-glass），发布 iOS 26 起系统级「Liquid Glass」材质，主视觉配图即 Liquid-Glass-hero 玻璃折射图，对应卡内 best_for「系统界面」与模糊/透明度指纹。官方页面，实测可访问。",
   "url": "https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/"
  }
 ],
 "real_cases_evidence": "apple.com/os/macos/、/os/ios/ 实测 200 但正文抓取截断，玻璃特征无法从文本指认；Windows 11 官网现为 Copilot 营销文案，无 Mica/玻璃可指认；css.glass 访问 200 但页面主体 JS 渲染只见 Loading，特征看不出。最终录苹果 Newsroom 发布稿（配图文件名 Liquid-Glass-hero 可指认）与微软 Acrylic 文档页（translucent+blur+noise 全文可指认）。2026-11-04 批2复验（Invoke-WebRequest）：Acrylic 文档 200、Apple 发布稿 200；来源级候选 Dribbble Plyuto 主页 404、uxdesign.cc 命名稿 Cloudflare 拦截（非 2xx）、Apple iOS7/Big Sur newsroom 路径 404，故第一案采用微软系统玻璃脉络（Vista Aero→Acrylic）官方材质定义并在 desc 注明。",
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
  },
  {
   "title": "MDN backdrop-filter（背景模糊/饱和滤镜语法：毛玻璃质感的官方依据）",
   "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter",
   "type": "official"
  }
 ]
};
