/* 域真源：cyberpunk-ui / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["cyberpunk-ui"]=window.DSW.card["cyberpunk-ui"]||{};
window.DSW.card["cyberpunk-ui"]["cases"]={
 "real_cases": [
  {
   "name": "Cyberpunk 2077 官网（CD PROJEKT RED）",
   "desc": "本风格来源（当代代表载体）：赛博朋克类型的命名虽早于游戏（1980s 文学运动），但当代「赛博朋克 UI」的视觉语法——近黑暗底、荧光黄品牌字标、\"/// PRODUCT.MODULE\" 代码注释式等宽标注与 HUD 终端感——由《赛博朋克2077》官方界面定义并成为行业参照（CDPR 官方站实开 200）。",
   "url": "https://www.cyberpunk.net/us/en/"
  },
  {
   "name": "GOG《赛博朋克 2077》官方产品页",
   "desc": "CD PROJEKT RED 自家 GOG 商店的发行产品页：以游戏实机界面截图直接呈现夜之城霓虹与黄黑 HUD 风格，是风格特征的官方可核验页面（实开 200）。",
   "url": "https://www.gog.com/en/game/cyberpunk_2077"
  }
 ],
 "real_cases_evidence": "2026-10-26 实测。收录：web_fetch https://www.cyberpunk.net/us/en/ 返回 200，页面含 logo-franchise-yellow-en 品牌字标资产、\"/// .news.module_highlight\" 与 \"/// PRODUCT.MODULE\" 代码注释式等宽标注、暗色主题，特征可指认。放弃及理由：robertsspaceindustries.com 返回 200 但为 JS 空壳仅剩标题，特征不可指认；ghostrunner-game.com DNS 解析失败（ENOTFOUND）；blast.tv/cs 可访问且具电竞数据 HUD 结构，但抓取文本无配色/切角/扫描线等样式证据，无法指认风格特征；3drealms.com/games/ghostrunner/ 为发行商通用商店模板，非风格化页面；搜索命中的 TemplateMonster/contra 为付费模板与设计稿，非真实产品。预算：web_search 2/5、web_fetch 5/5 用尽，仅收录 1 条，不凑数。2026-11-04 批2复验：cyberpunk.net 与新增 GOG《赛博朋克2077》产品页、Curio 拆解页均实开 200（Invoke-WebRequest）；Steam 与 ghostrunner 双域本环境仍不可达，维持不录。",
 "case_images": [
  {
   "img": "../assets/cases/cyberpunk-ui/cyberpunk-ui-1.jpg",
   "page": "https://designbycurio.com/zh/learn/cyberpunk-2077-screen",
   "caption": "GRID//LOCK 赛博界面：2077 式黄黑警示与数据骷髅面板（Curio）"
  },
  {
   "img": "../assets/cases/cyberpunk-ui/cyberpunk-ui-2.jpg",
   "page": "https://designbycurio.com/zh/learn/cyberpunk-2077-night-city-yellow",
   "caption": "COMBAT CHROME 夜之城黄：义体锁定的 HUD 界面（Curio）"
  }
 ],
 "lineage": "styles.csv #41（Cyberpunk UI）；文学影视脉络为通识。",
 "confuse": [
  {
   "id": "synthwave",
   "txt": "合成器是怀旧蜜糖；赛博朋克是反乌托邦警告——同用霓虹，志向相反"
  },
  {
   "id": "acid-graphics",
   "txt": "酸性设计无世界观纯视觉；赛博朋克必有霓虹都市叙事"
  }
 ],
 "references": [
  {
   "title": "GRID//LOCK：赛博朋克2077 屏幕界面设计拆解（Curio 设计教学）",
   "url": "https://designbycurio.com/zh/learn/cyberpunk-2077-screen",
   "type": "article"
  },
  {
   "title": "《赛博朋克2077》UI设计有哪些值得学习和反思的地方？",
   "url": "https://www.gameres.com/893578.html",
   "type": "article"
  }
 ]
};
