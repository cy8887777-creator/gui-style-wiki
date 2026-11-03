/* 域真源：biopunk / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["biopunk"]=window.DSW.card["biopunk"]||{};
window.DSW.card["biopunk"]["cases"]={
 "case_images": [
  {
   "img": "../assets/cases/biopunk/biopunk-4.jpg",
   "page": "https://designbycurio.com/zh/learn/biopunk-wetware-lab",
   "caption": "LIFE RUNS AFTER DARK 生化湿件实验室界面：培养皿数据面板（Curio）"
  },
  {
   "img": "../assets/cases/biopunk/biopunk-5.jpg",
   "page": "https://designbycurio.com/zh/learn/biopunk-grown-material-2020",
   "caption": "Sporefield Archive 菌丝材料档案界面：有机生长式 UI（Curio）"
  }
 ],
 "lineage": "1990s 科幻命名（Di Filippo 1995）；游戏影视用例为通识；待核验。",
 "confuse": [
  {
   "id": "cyberpunk-ui",
   "txt": "赛博朋克霓虹+机械义体+都市；生化朋克培养舱+基因改造+实验室"
  },
  {
   "id": "organic-biophilic",
   "txt": "有机自然是治愈的绿；生化朋克是危险的绿——同色不同志"
  }
 ],
 "real_cases": [
  {
   "name": "Biopunk Wetware 生化湿件实验室（Curio 概念系统）",
   "desc": "本风格来源：Curio 风格学院「湿件实验室」概念 UI——卡内「光只从内容发出」「带绿调近黑=熄灯实验台」「荧光只在黑暗中成立」等规则即取自此页；培养瓶/样本读数式面板是 wetware 变体的本体。",
   "url": "https://designbycurio.com/zh/learn/biopunk-wetware-lab"
  },
  {
   "name": "Scorn《蔑视》（Ebb Software）",
   "desc": "2022 年发售的第一人称恐怖冒险游戏（发行商 Kepler Interactive）：血肉与机械共生的器官机械场景是生化朋克最完整的游戏化呈现，Steam 官方页自述「nightmarish universe of odd forms」。",
   "url": "https://store.steampowered.com/app/698670/SCORN/"
  },
  {
   "name": "Biopunk Grown 生长材料概念系统（Curio）",
   "desc": "湿件的姊妹变体：菌丝/藻类「长出来」的材料 UI，暗处生长的光——对应卡内菌丝脉络与孢子母题的另一支，同一工作室出品、风格学院配完整设计系统。",
   "url": "https://designbycurio.com/zh/learn/biopunk-grown-material-2020"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest 逐条实开（等效 web_fetch）。已开√：Curio wetware（200，页面原文「底色是带绿调的近黑色——这是一张熄灯实验台真实的颜色」与卡内 prompt_notes 逐字对应，判为本风格来源）；Curio grown（200，「Biopunk Grown（生长生物朋克）……菌丝包装材料」）；Steam Scorn appid 698670（200，Developer Ebb Software / Publisher Kepler Interactive / Released 14 Oct 2022，meta 自述 nightmarish universe of odd forms；Steam 搜索 API 先纠错：1000830 非本作）。放弃：en.wikipedia.org/wiki/Biopunk 连接失败；IMDb eXistenZ 返回 202 空壳（bot 拦截）；豆瓣 subject/1299213 返回验证桩页；residentevil.com 仅 6.6KB JS 壳无特征可指认；itch.io 连接失败；GitHub api 搜 biopunk 无 UI/素材类可用仓库。收录 3 条，不凑数。",
 "references": [
  {
   "title": "《蔑视》试玩报告：血与肉交织的生物朋克世界",
   "url": "https://www.163.com/dy/article/HHQ9KS940526D8LR.html",
   "type": "article"
  },
  {
   "title": "什么是 Biopunk Wetware：湿件实验室风格指南（Curio）",
   "url": "https://designbycurio.com/zh/learn/biopunk-wetware-lab",
   "type": "design-media"
  },
  {
   "title": "什么是 Biopunk Grown：生长材料变体风格指南（Curio）",
   "url": "https://designbycurio.com/zh/learn/biopunk-grown-material-2020",
   "type": "design-media"
  }
 ]
};
