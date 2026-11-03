/* 域真源：nasa-punk / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["nasa-punk"]=window.DSW.card["nasa-punk"]||{};
window.DSW.card["nasa-punk"]["cases"]={
 "case_images": [
  {
   "img": "../assets/cases/nasa-punk/nasa-punk-1.jpg",
   "page": "https://designbycurio.com/zh/learn/nasa-blueprint-dark-mode",
   "caption": "NASA 蓝图风暗色界面：Every System Drawn Exact 火箭结构图 UI（Curio）"
  },
  {
   "img": "../assets/cases/nasa-punk/nasa-punk-2.jpg",
   "page": "https://designbycurio.com/zh/learn/apollo-flight-plan-checklist-1969",
   "caption": "阿波罗飞行计划清单式界面，任务表格与打孔卡排版（Curio）"
  },
  {
   "img": "../assets/cases/nasa-punk/nasa-punk-3.jpg",
   "page": "https://designbycurio.com/zh/learn/nasa-blueprint-dark-mode",
   "caption": "BUILT FOR THE VACUUM 登月任务仪表界面（Curio）"
  }
 ],
 "lineage": "《设计风小课》04 期风格卡 + NASA 1976 图形标准手册史实；影视命名脉络为社区用语，待核验。",
 "confuse": [
  {
   "id": "cassette-futurism",
   "txt": "卡带未来重 CRT 屏幕与消费电子；NASA 朋克重航天白机身与任务涂装"
  },
  {
   "id": "dieselpunk",
   "txt": "柴油朋克是 40s 铆钉重工业；NASA 朋克是 70s 洁净轻工业"
  }
 ],
 "real_cases": [
  {
   "name": "阿波罗飞行计划（Apollo Flight Plan，1969）",
   "desc": "本风格来源：卡内「阿波罗时代任务控制的工程美学」的纸面母体——任务日程住在打字的栏位、刻出的线与一只从升空开始走的钟里；等宽对列、编号栏位与清单式排版即卡内「等宽读数/黑底白字功能标签」的史实出处（Curio 专文，可逐段核验）。",
   "url": "https://designbycurio.com/zh/learn/apollo-flight-plan-checklist-1969"
  },
  {
   "name": "NASA 蓝图暗色界面（Spacecraft Schematic 风格指南）",
   "desc": "同族暗色工程图 UI：「青色细线在炭青底色上发光」，把阿波罗工程蓝图翻成暗色仪表面板——与卡内「单色 CRT 遥测读数」的屏幕观感同源；卡内 case_images 三图即取自该专文。",
   "url": "https://designbycurio.com/zh/learn/nasa-blueprint-dark-mode"
  },
  {
   "name": "NASA-Punk_Observatory 太空观测站（Three.js 项目）",
   "desc": "设计社区自述「NASA-punk styled」的真实项目：仓库描述逐字为 A retro-futuristic, NASA-punk styled 3D interactive solar system observatory built with Three.js——白机身任务涂装语言的当代界面转译实例。",
   "url": "https://github.com/ZZY-STACK/NASA-Punk_Observatory"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest 实开（等效 web_fetch）。已开√：designbycurio.com/zh/learn/apollo-flight-plan-checklist-1969（200，专文原句「任务日程住进软件之前，它住在打字的栏位、刻出来的线和一只从升空那一刻开始走的钟里」，判为本风格纸面母体）；designbycurio.com/zh/learn/nasa-blueprint-dark-mode（200，题为「什么是 Spacecraft Schematic」，与卡内单色 CRT 口径同源）；github.com/ZZY-STACK/NASA-Punk_Observatory（200，仓库描述自证 NASA-punk styled，api.github.com 另证 ★1）。放弃：nasa.gov 全域持续 429（首页与品牌中心多次重试均拒）、standardsmanual.com（1976 图形标准手册再版官方页）持续 429、en.wikipedia.org NASA Insignia 超时、fonts.google.com 全站超时——NASA 1976《图形标准手册》原始文档页在本环境不可直开，故以 Curio 两篇专文+真实仓库承载来源，不编造 nasa.gov 链接；starfieldgame.com 403、store.steampowered.com 超时（Starfield 无法实开不录）；tv.apple.com For All Mankind 猜测 ID 404；Curio 无 nasa-punk 专页（404）。real_cases 收 3 条，不凑数。",
 "references": [
  {
   "title": "NASA-Punk_Observatory：NASA 朋克风 Three.js 太空观测站项目",
   "url": "https://github.com/ZZY-STACK/NASA-Punk_Observatory",
   "type": "design-media"
  },
  {
   "title": "什么是 Spacecraft Schematic？航天器示意图风格指南（Curio）",
   "url": "https://designbycurio.com/zh/learn/nasa-blueprint-dark-mode",
   "type": "design-media"
  },
  {
   "title": "什么是 Apollo Flight Plan？阿波罗飞行计划与清单式排版（Curio）",
   "url": "https://designbycurio.com/zh/learn/apollo-flight-plan-checklist-1969",
   "type": "design-media"
  }
 ]
};
