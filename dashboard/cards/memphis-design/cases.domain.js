/* 域真源：memphis-design / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["memphis-design"]=window.DSW.card["memphis-design"]||{};
window.DSW.card["memphis-design"]["cases"]={
 "real_cases": [
  {
   "name": "Memphis Milano 官网（memphis.it）",
   "desc": "本风格来源：孟菲斯团体 1981 年由 Ettore Sottsass 等在米兰创立，本站是其官方品牌站——首屏横排 9 枚原生图案 SVG（Bacterio 斑点纹、Mucca 牛纹、Terrific、Craquele 等）与 Carlton 书架、Tahiti 台灯、Bel Air 椅等彩色家具即风格原典，主题语 MORE COLORFUL MORE JOYFUL。",
   "url": "https://memphis.it"
  },
  {
   "name": "Curio「Memphis (Sottsass 1981)」风格页",
   "desc": "设计工作室 Curio 的孟菲斯风格库页面：以孟菲斯母题（斑点/波浪/三角）实际构建的网页成品，并附该风格的设计系统与 DESIGN.md 解析，是风格语法的当代网页落地样本（实开验证 HTTP 200）。",
   "url": "https://designbycurio.com/zh/memphis-sottsass-1981"
  }
 ],
 "real_cases_evidence": "web_search 2 轮（孟菲斯风格网站案例/品牌官网、memphis milano 官网）圈定候选：memphis.it、lemonsqueezy.com、tocaboca.com、genially.com、gumroad.com。memphis.it 实抓 HTTP 200：HTML 内可见 wp-content/themes/memphis/static/img/pattern/ 下 Fantastic/Isole/Rete/Craquele/Mucca/Bacterio/Emerald/Terrific/Micidial 共 9 个图案 SVG 首屏排布，产品区为 Carlton/Casablanca/Tahiti/Bel Air 等孟菲斯标志性彩色家具，特征可指认，判定成立。放弃理由：lemonsqueezy.com 实抓正文为常规 SaaS 营销文案，无可指认母题；tocaboca.com 实抓仅导航/新闻文本，特征不可指认；genially.com 实抓见彩色插画 alt 但无斑点/波浪/细描边等孟菲斯母题；gumroad.com 两次抓取均网络错误未核实。Toca Boca、Genially 均实际访问成功后因证据不足弃用，未凑数。抓取 5 个目标，其中 2 个 301 重定向各补抓一次。2026-11-04 批2复验（Invoke-WebRequest）：首案 memphis.it 复验遇 403 反爬（非站点失效；建卡时 200 且有上述逐图案特征指认，承①证据保留并在本注注明）；新增第二案 Curio 风格页 200；gumroad.com 本环境仍无法连接，维持不录。",
 "case_images": [
  {
   "img": "../assets/cases/memphis-design/memphis-design-1.jpg",
   "page": "https://designbycurio.com/zh/memphis-sottsass-1981",
   "caption": "BAD TASTE WINS 孟菲斯风格网页界面（Curio 风格库）"
  },
  {
   "img": "../assets/cases/memphis-design/memphis-design-2.jpg",
   "page": "https://studio.swiperjs.com/templates/memphis-postmodern",
   "caption": "FESTIVAL '86 孟菲斯风格网页模板首屏（Swiper Studio 模板）"
  }
 ],
 "lineage": "styles.csv #44（Memphis Design）；Memphis Group 1981 史实为通识。",
 "confuse": [
  {
   "id": "bauhaus",
   "txt": "包豪斯几何有严格秩序与三原色规范；孟菲斯用同款形状故意犯规"
  },
  {
   "id": "maximalism",
   "txt": "极繁是「多」的通用策略；孟菲斯是 80s 特定的形状语法（波浪/碎点/三角）"
  }
 ],
 "references": [
  {
   "title": "重回80年代！为网页注入迷人的孟菲斯设计风（优设 UISDC）",
   "url": "https://www.uisdc.com/80s-trend-memphis-design",
   "type": "article"
  },
  {
   "title": "什么是孟菲斯网页制作风格？（凡科建站）",
   "url": "https://jz.fkw.com/blog/6700",
   "type": "article"
  }
 ]
};
