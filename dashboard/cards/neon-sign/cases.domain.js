/* 域真源：neon-sign / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["neon-sign"]=window.DSW.card["neon-sign"]||{};
window.DSW.card["neon-sign"]["cases"]={
 "case_images": [
  {
   "img": "../assets/cases/neon-sign/neon-sign-1.jpg",
   "page": "https://www.designrush.com/best-designs/websites/daisys-saloon-website-design",
   "caption": "Daisy's Saloon 霓虹灯牌风格酒吧官网首页（DesignRush 精选网站案例）"
  },
  {
   "img": "../assets/cases/neon-sign/neon-sign-2.jpg",
   "page": "https://www.designrush.com/best-designs/websites/daisys-saloon-website-design",
   "caption": "Daisy's Saloon 官网 Party Packages 页面，霓虹灯管招牌视觉（DesignRush）"
  },
  {
   "img": "../assets/cases/neon-sign/neon-sign-3.jpg",
   "page": "https://www.designrush.com/best-designs/websites/daisys-saloon-website-design",
   "caption": "Daisy's Saloon 官网霓虹手写体 LOGO 首屏（DesignRush）"
  }
 ],
 "lineage": "霓虹灯史（Georges Claude 1910）与港式招牌文化为通识；待核验。",
 "confuse": [
  {
   "id": "synthwave",
   "txt": "合成器是 80s 复古滤镜；霓虹灯牌是真实的市井光源，字是手写弯曲的"
  }
 ],
 "real_cases": [
  {
   "name": "Daisy's Saloon 酒吧官网（加州 San Juan Bautista）",
   "desc": "本风格来源：真实酒吧官网，卡内 case_images 三图均取自该站（经 DesignRush 收录）——夜墙暗底、手写弯管霓虹字招牌、Party Packages 灯管框小字，风格指纹逐项可指认。",
   "url": "https://www.daisyssaloon.com/"
  },
  {
   "name": "The Neon Museum 霓虹博物馆（拉斯维加斯，官方站）",
   "desc": "霓虹黄金时代的真实招牌收藏与修复馆——玻璃管弯字、灯管支架、电极与电线外露的工艺本体，1930s-60s 招牌史实体档案，官方站题 The Neon Museum - We Are The Story of Las Vegas。",
   "url": "https://www.neonmuseum.org/"
  },
  {
   "name": "Awwwards「neon」标签案例集",
   "desc": "设计社区真实霓虹风格网站榜单页：Awwwards neon 标签下的入围站点集合，夜色灯管语言的 UI 横向样本。",
   "url": "https://www.awwwards.com/websites/neon/"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest 实开（等效 web_fetch）。已开√：daisyssaloon.com（200，题 Daisy's Saloon | bar in san juan bautista | 213 Third Street——即卡内 case_images 引用的 DesignRush 案例本体官网；DesignRush 列表页本身 403 无法直开，故录官网本体）；neonmuseum.org（200，题 The Neon Museum - We Are The Story of Las Vegas）；awwwards.com/websites/neon/（200）。references 四条逐条实开核对全部 200 且题符：阿里云开发者社区霓虹灯管菜单导航、Framer neon sign 组件页、MDN text-shadow（Reference/Properties 新路径 200）、Google Fonts css2 接口（响应体确认同时托管 Neonderthaw/Pacifico/Tilt Neon 三族，标题↔目标一致，保留）。放弃：香港霓虹本体——neonsigns.hk 403、mplus.org.hk 403、artsandculture.google.com 超时（港式招牌文化在本环境无法直开，史实层不补链接）；codepen 搜索页 JS 渲染。real_cases 收 3 条，不凑数。",
 "references": [
  {
   "title": "三分钟开发一个实用小功能之：霓虹灯管菜单导航（阿里云开发者社区）",
   "url": "https://developer.aliyun.com/article/1664354",
   "type": "article"
  },
  {
   "title": "Neon Sign — Free Component for Framer（官方组件市场）",
   "url": "https://www.framer.com/marketplace/components/neon-sign/",
   "type": "official"
  },
  {
   "title": "CSS text-shadow 属性，支持逗号分隔多层阴影列表（MDN 官方文档）",
   "url": "https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-shadow",
   "type": "official"
  },
  {
   "title": "Google Fonts 托管的 Neonderthaw、Pacifico、Tilt Neon",
   "url": "https://fonts.googleapis.com/css2?family=Neonderthaw&family=Pacifico&family=Tilt+Neon&display=swap",
   "type": "official"
  },
  {
   "title": "The Neon Museum 霓虹博物馆（拉斯维加斯霓虹招牌收藏馆官方站）",
   "url": "https://www.neonmuseum.org/",
   "type": "official"
  },
  {
   "title": "Awwwards「neon」标签网站案例集",
   "url": "https://www.awwwards.com/websites/neon/",
   "type": "design-media"
  }
 ]
};
