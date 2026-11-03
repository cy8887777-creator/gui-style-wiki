/* 域真源：neo-chinese / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["neo-chinese"]=window.DSW.card["neo-chinese"]||{};
window.DSW.card["neo-chinese"]["cases"]={
 "case_images": [
  {
   "img": "https://oss.artdesign.org.cn/Upload/article/2024/08/29/91434/91434-1990279-20240829140603.jpeg",
   "page": "https://www.artdesign.org.cn/article/view/id/91434",
   "caption": "新中式写意空间案例：宋代园林意境的现代转译（《艺术与设计》）"
  },
  {
   "img": "https://oss.artdesign.org.cn/Upload/article/2024/08/29/91434/91434-1990280-20240829140603.png",
   "page": "https://www.artdesign.org.cn/article/view/id/91434",
   "caption": "新中式空间设计案例：留白与木色格栅（《艺术与设计》）"
  },
  {
   "img": "https://oss.artdesign.org.cn/Upload/article/2024/08/29/91434/91434-1990281-20240829140603.png",
   "page": "https://www.artdesign.org.cn/article/view/id/91434",
   "caption": "“反思型怀旧”视角下的新中式设计（《艺术与设计》）"
  }
 ],
 "lineage": "靳埭强「东情西韵」方法论脉络 + 茶饮空间定型；待核验。",
 "confuse": [
  {
   "id": "japanese-minimal",
   "txt": "日式侘寂源于禅茶但气质更枯；新中式有文人画的暖与雅"
  },
  {
   "id": "guochao",
   "txt": "国潮是街头的红；新中式是书斋的茶——同一文化的两种心情"
  }
 ],
 "real_cases": [
  {
   "name": "1646m²宋代园林写意空间（《艺术与设计》专访项目）",
   "desc": "本风格来源：卡内「取意而不求形」「反思型怀旧」等关键词即出自此文语境，case_images 三图均取自该文——90后设计师对宋式园林的当代转译，「书斋的茶」而非「宫殿复古」的直接示范。",
   "url": "https://www.artdesign.org.cn/article/view/id/91434"
  },
  {
   "name": "上海养云安缦 Amanyangyun（官方页）",
   "desc": "地产/空间线的代表实物：樟树林与明清古宅迁建重建的新中式度假空间，官方页题 Luxury Resort in Shanghai, China - Amanyangyun——茶色留白语境在高端酒店里的完整落地。",
   "url": "https://www.aman.com/resorts/amanyangyun"
  },
  {
   "name": "青普 TSINGPU 文化行馆（官网）",
   "desc": "人文度假品牌官网：白墙黛瓦的人文度假行馆（住宿/非住宿双业态），茶空间与文人雅集语境的代表品牌，官方站可核。",
   "url": "https://www.tsingpu.com/"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest 实开（等效 web_fetch）。已开√：artdesign.org.cn/article/view/id/91434（200，真实标题《1646m²宋代园林写意空间，90后设计师呼吁“反思型怀旧”》，卡内 prompt_notes 引用的「取意而不求形」「反思型怀旧」均见于此文语境）；aman.com/resorts/amanyangyun（200，官方页题 Luxury Resort in Shanghai, China - Amanyangyun；/hotels/ 旧路径 302 回官网首页，已换现行路径）；tsingpu.com（200，题「青普」，含 About us/住宿业态/非住宿业态导航与公司主体信息，证书链不完整需放宽校验后可达）。references 三条逐条实开核对：光明网《“新中式”设计：从“中国元素运用”到“审美体系建构”》（200 题符，首查 DNS 抖动重试即开）；Women of China《Neo-Chinese Style Shines on International Catwalks》（WAF 拦截 .NET UA 返回 415，curl 取回 gzip 手工解包后标题逐字吻合）；artdesign（题符，并修正原条目 paraphrase 标题为文章真实标题）。放弃：teastone.cn DNS 失效、teastone.com 200 但仅 114 字节空壳（tea'stone 无法实开不录）、观夏 tosummer.com 连接失败、苏州博物馆 suzhoumuseum.cn SSL 通道失败、fuchunresort.com 连接失败、gooood.cn 与站酷搜索结果 JS 渲染无法静态提取、wensee.com（纹藏）域名已在售；artdesign 站内下钻仅最新文章列表，无新中式专题子页可补。real_cases 收 3 条，不凑数。",
 "references": [
  {
   "title": "“新中式”设计：从“中国元素运用”到“审美体系建构”（光明网）",
   "url": "https://news.gmw.cn/2025-09/21/content_38298723.htm",
   "type": "article"
  },
  {
   "title": "Neo-Chinese Style Shines on International Catwalks（Women of China）",
   "url": "https://www.womenofchina.cn/womenofchina/In-depth/blendingin/2501/1473-1.htm",
   "type": "article"
  },
  {
   "title": "1646m²宋代园林写意空间，90后设计师呼吁“反思型怀旧”（《艺术与设计》）",
   "url": "https://www.artdesign.org.cn/article/view/id/91434",
   "type": "design-media"
  }
 ]
};
