/* 域真源：netease-music / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["netease-music"]=window.DSW.card["netease-music"]||{};
window.DSW.card["netease-music"]["cases"]={
 "lineage": "2013 年上线即反命题定位（主设计师原话）；2017 乐评专列出圈；2018 logo 圆角化重设计；2019 官方减红改纯白；2023 十年首次播放器样式调整（九款样式）；'音乐的力量'。",
 "confuse": [
  {
   "id": "douyin",
   "txt": "同为音乐与内容交织的国民 App：抖音是竖屏全屏'看'的沉浸流，界面退位给视频；网易云是横版封面货架+黑胶唱机的'听'社区，UI 永远为乐评与歌单留版面"
  },
  {
   "id": "skeuomorphism",
   "txt": "同为拟物质感：拟物主义全界面材质拟真（皮革木纹金属无所不包）；网易云把拟物收进播放页一台黑胶唱机，其余界面白纸轻投影——'拟物只此一件'是排他条款"
  }
 ],
 "real_cases": [
  {
   "name": "网易云音乐 Web 版（官方站）",
   "desc": "本风格来源：白纸红印的情感化音乐社区本体——纯白底、黑字克制排版、红色只给选中态/主按钮/红心/评论计数，播放页黑胶唱机为全站记忆点；品牌卡提炼的产品本体。",
   "url": "https://music.163.com/"
  },
  {
   "name": "「乐评专列」地铁营销（人民网案例研究）",
   "desc": "营销物料层把红与乐评放到最大的标志事件：4 亿条乐评精选 85 条上杭州地铁——乐评当正文版面的实体化案例（人民网传媒频道案例分析原文）。",
   "url": "http://media.people.com.cn/n1/2018/0206/c416776-29808990.html"
  },
  {
   "name": "网易云音乐 12 周年黑胶超级符号（UISDC）",
   "desc": "品牌层「一圈圈纹理」沉淀为可复用资产：数字 12 与黑胶纹路结合的超级符号主视觉——营销物料放大红与唱片纹路的样板。",
   "url": "https://www.uisdc.com/hangye/wyy-12"
  },
  {
   "name": "十年首次播放器样式调整（极客公园）",
   "desc": "2023 年官方在经典黑胶之上推出九款样式（彩胶/金胶/青春彩胶/极简/时光模式等），「胶」的材质变体与昼夜天光叙事——播放页动效预算集中策略的官方演进。",
   "url": "https://www.geekpark.net/news/316818"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest 实开（等效 web_fetch）。已开√：music.163.com（200，官方站在线）；media.people.com.cn（200，GBK 编码标题《探究网易云音乐内容营销——以“乐评专列”营销活动为例》，与条目语义一致）；uisdc.com/hangye/wyy-12（200，题《用唱片纹路重构音乐宇宙！网易云音乐发布12周年超级符号》）；geekpark.net/news/316818（200，题《网易云音乐推出十年首次播放器样式调整，彩胶唱机与时光模式成最大亮点》，正文含「九款全新的播放器样式」）。references 三条逐条实开：music.163.com（200）；ixdc.org/?wx=958（200，页面正文内嵌栾昊访谈全文——「并没有延续传统音乐播放器的产品模式和设计风格……主推歌单的概念」与卡内引语逐字对应；URL 为 IXDC 站内嵌版，独立文章页不存在，page_id=3624 实开为无关「纪念品」页，故保留原 URL）；geekpark（同上）。修正：references 类型规范——「访谈」「媒体」非契约枚举值，统一改 article。放弃：open.music.163.com 开放平台超时；站酷「网易云音乐」搜索结果 JS 渲染无法静态提取项目页。real_cases 收 4 条，不凑数。",
 "references": [
  {
   "title": "网易云音乐官网（Web 版活样本）",
   "url": "https://music.163.com/",
   "type": "official"
  },
  {
   "title": "IXDC 访谈：网易云音乐主设计师栾昊（2014）",
   "url": "https://ixdc.org/?wx=958",
   "type": "article"
  },
  {
   "title": "极客公园：网易云十年首次播放器样式调整",
   "url": "https://www.geekpark.net/news/316818",
   "type": "article"
  }
 ]
};
