/* 域真源：cyberpunk-ui / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["cyberpunk-ui"]=window.DSW.card["cyberpunk-ui"]||{};
window.DSW.card["cyberpunk-ui"]["cases"]={
 "real_cases": [
  {
   "name": "Cyberpunk 2077 官网（CD PROJEKT RED）",
   "desc": "《赛博朋克2077》系列宇宙官网：近黑暗底上以荧光黄品牌字标为主视觉（站内自带 yellow 字标资产），模块用 \"/// PRODUCT.MODULE\" 代码注释式等宽标注，HUD 终端感强、黄黑霓虹对撞，匹配暗底/荧光黄/等宽混排特征。",
   "url": "https://www.cyberpunk.net/us/en/"
  }
 ],
 "real_cases_evidence": "2026-10-26 实测。收录：web_fetch https://www.cyberpunk.net/us/en/ 返回 200，页面含 logo-franchise-yellow-en 品牌字标资产、\"/// .news.module_highlight\" 与 \"/// PRODUCT.MODULE\" 代码注释式等宽标注、暗色主题，特征可指认。放弃及理由：robertsspaceindustries.com 返回 200 但为 JS 空壳仅剩标题，特征不可指认；ghostrunner-game.com DNS 解析失败（ENOTFOUND）；blast.tv/cs 可访问且具电竞数据 HUD 结构，但抓取文本无配色/切角/扫描线等样式证据，无法指认风格特征；3drealms.com/games/ghostrunner/ 为发行商通用商店模板，非风格化页面；搜索命中的 TemplateMonster/contra 为付费模板与设计稿，非真实产品。预算：web_search 2/5、web_fetch 5/5 用尽，仅收录 1 条，不凑数。",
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
   "title": "《赛博朋克2077》UI设计有哪些值得学习和反思的地方？",
   "url": "https://www.gameres.com/893578.html",
   "type": "article"
  }
 ]
};
