/* 域真源：minimalism / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["minimalism"]=window.DSW.card["minimalism"]||{};
window.DSW.card["minimalism"]["cases"]={
 "real_cases": [
  {
   "name": "Vitsœ「Good design」官方页（Dieter Rams 十项原则）",
   "desc": "本风格来源（思想原典）：极简设计的定义性表述「Weniger, aber besser（少，却更好）」出自 Dieter Rams，其十项好设计原则的权威发布载体即 Rams 长期合作厂商 Vitsœ 的官方页面——极简方法论从家具设计进入 UI 的源头文本（实开验证 HTTP 200）。",
   "url": "https://www.vitsoe.com/us/about/good-design"
  },
  {
   "name": "无印良品中国官网 MUJI",
   "desc": "无印良品中国官网，「这样就好」的减法美学落地页。纯白底、黑字细线导航、产品摄影直陈，无阴影无渐变无多余装饰色，匹配卡内 colors(白/黑/中灰)与 fp「留白:极大/渐变:禁」。实测可访问。",
   "url": "https://www.muji.com.cn/"
  },
  {
   "name": "Notion",
   "desc": "AI 工作空间与协作文档工具官网。白底 #FFFFFF、黑字 #141414 的黑白主色，单一无衬线字族靠字号层级，大量留白无渐变装饰，匹配卡内 fp「阴影:无/渐变:禁/密度:极低」。实测可访问。",
   "url": "https://www.notion.com/"
  }
 ],
 "real_cases_evidence": "两条均实测 HTTP 200：notion.com（白底黑字、层级靠字号与留白）；muji.com.cn（纯白官网、黑字、无渐变阴影装饰）。muji.com 全球站与 google.com 抓取失败（TypeError），放弃改用中国官网。2026-11-04 批2复验（Invoke-WebRequest）：vitsoe.com/us/about/good-design 200（标题 Good design | About us | Vitsœ）、muji.com.cn 200；首案调序为 Rams 十原则官方页（极简方法论的定义性文本，desc 注明），Notion 降为当代载体。",
 "case_images": [
  {
   "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/24/99310/99310-2248931-20260624104541.png",
   "page": "https://artdesign.org.cn/article/view/id/99310",
   "caption": "谷歌首页的极致留白极简设计（艺术与设计 artdesign.org.cn）"
  },
  {
   "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/24/99310/99310-2248933-20260624104541.png",
   "page": "https://artdesign.org.cn/article/view/id/99310",
   "caption": "Airbnb 大留白极简界面（艺术与设计 artdesign.org.cn）"
  },
  {
   "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/24/99310/99310-2248940-20260624104541.png",
   "page": "https://artdesign.org.cn/article/view/id/99310",
   "caption": "Insulin Pen 极简医疗设备界面概念（艺术与设计 artdesign.org.cn）"
  }
 ],
 "lineage": "styles.csv #1 之极简侧面 + #23（Minimal & Direct）参考；思想脉络为设计史通识。",
 "confuse": [
  {
   "id": "swiss-style",
   "txt": "瑞士靠网格与秩序成立；极简只靠减法成立，可以无网格"
  },
  {
   "id": "monochrome",
   "txt": "黑白单色是一种配色策略；极简是一种减法方法论，可以有色"
  }
 ],
 "references": [
  {
   "title": "简约风格网站设计指南（附案例分析）",
   "url": "https://www.shopify.com/zh/blog/simple-website-design",
   "type": "article"
  },
  {
   "title": "The Characteristics of Minimalism in Web Design（NN/g）",
   "url": "https://www.nngroup.com/articles/characteristics-minimalism/",
   "type": "article"
  },
  {
   "title": "The Roots of Minimalism in Web Design（NN/g）",
   "url": "https://www.nngroup.com/articles/roots-minimalism-web-design/",
   "type": "article"
  }
 ]
};
