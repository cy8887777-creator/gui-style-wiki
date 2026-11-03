/* 域真源：blue-porcelain / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["blue-porcelain"]=window.DSW.card["blue-porcelain"]||{};
window.DSW.card["blue-porcelain"]["cases"]={
 "case_images": [
  {
   "img": "https://i-blog.csdnimg.cn/direct/3b4e66fd120746288882aad4470f1a57.png",
   "page": "https://blog.csdn.net/2501_94669463/article/details/156136301",
   "caption": "青花瓷风 UI 个人中心页面：青白配色瓷纹装饰（CSDN）"
  },
  {
   "img": "https://i-blog.csdnimg.cn/direct/237deebdc853422db3f7570943627eeb.png",
   "page": "https://blog.csdn.net/2501_94669463/article/details/156136301",
   "caption": "青花瓷韵界面组件设计案例（CSDN）"
  }
 ],
 "lineage": "元代青花纹样体系 + 2008《青花瓷》与 2014 APEC 新中装脉络；待核验。",
 "confuse": [
  {
   "id": "",
   "txt": "荷兰代尔夫特蓝陶源自对青花瓷的模仿（17 世纪）；判断在纹样语法与器形"
  },
  {
   "id": "neo-chinese",
   "txt": "新中式是文人留白；青花是匠人满工缠枝——一空一满"
  }
 ],
 "real_cases": [
  {
   "name": "明宣德青花缠枝纹碗（大都会博物馆藏 · 景德镇窑）",
   "desc": "本风格来源：风格定义所引的本体器物——大都会官方藏品记录：Porcelain painted in underglaze cobalt blue (Jingdezhen ware)，Xuande mark and period (1426–35)，釉下钴蓝与缠枝莲纹（lotus scrolls）逐字对应卡内分水/缠枝规则；objectURL 人看页（www.metmuseum.org）本环境 429 限流，此处录 API 官方记录。",
   "url": "https://collectionapi.metmuseum.org/public/collection/v1/objects/44745"
  },
  {
   "name": "周杰伦《青花瓷》MV（2008，B 站 4K 修复版）",
   "desc": "让「青花」成为国民审美词的源头（卡内 lineage 明引 2008《青花瓷》）；此处为 B 站 2160P 修复转载（1047 万+播放，UP 自述转载修复），词境「天青色等烟雨」即本卡的审美叙事。",
   "url": "https://www.bilibili.com/video/BV1r7411p7R4"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest 实开（等效 web_fetch）。已开√：Met API objects/44745（200，title=Bowl with pomegranates, lotus scrolls, and chrysanthemum petals，medium=Porcelain painted in underglaze cobalt blue (Jingdezhen ware)，period=Xuande mark and period——与卡内 prompt_notes「medium 逐字记作 underglaze blue」吻合，判为本风格来源）；B 站 BV1r7411p7R4 经 bilibili 插件实查（标题、1047 万播放、2020 投稿、UP 自述转载修复）。参考键修正：CNKI webvpn 镜像实开为「统一身份认证中心」登录墙（标题↔目标错配），删去，保留同文同题的 opaj 平台条目（实开 200，题录作者一致）；新增故宫数字文物库条目（实开 200）。放弃：metmuseum.org 人看页与 royaldelft.com 两次重试均 429 限流、jdzmuseum.com SSL 信任失败、dpm.org.cn 猜测深链 404、故宫数字库分类树 JS 渲染无法静态直链到青花分类。real_cases 收 2 条，不凑数。",
 "references": [
  {
   "title": "传统文化理念下青花瓷元素在UI设计中的应用研究（OA 期刊平台）",
   "url": "https://opaj.napstic.cn/periodicalArticle/0120230402984814",
   "type": "article"
  },
  {
   "title": "大都会博物馆藏明宣德青花缠枝纹碗（景德镇窑釉下钴蓝）",
   "url": "https://collectionapi.metmuseum.org/public/collection/v1/objects/44745",
   "type": "official"
  },
  {
   "title": "故宫博物院数字文物库（高清瓷器藏品检索）",
   "url": "https://digicol.dpm.org.cn/",
   "type": "official"
  }
 ]
};
