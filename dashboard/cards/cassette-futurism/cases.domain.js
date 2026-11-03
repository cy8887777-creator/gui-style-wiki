/* 域真源：cassette-futurism / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["cassette-futurism"]=window.DSW.card["cassette-futurism"]||{};
window.DSW.card["cassette-futurism"]["cases"]={
 "case_images": [
  {
   "img": "https://image.uisdc.com/wp-content/uploads/2023/03/uisdc-tk-20230312-1-2.jpg",
   "page": "https://www.uisdc.com/space-age-design",
   "caption": "《2001太空漫游》飞船控制台，卡带未来主义美学源头（优设 UISDC）"
  },
  {
   "img": "https://image.uisdc.com/wp-content/uploads/2023/03/uisdc-tk-20230312-1-36.jpg",
   "page": "https://www.uisdc.com/space-age-design",
   "caption": "千禧年电子产品广告中的复古未来界面（优设 UISDC）"
  }
 ],
 "lineage": "家族层与提示词参考《设计风小课》02 期风格卡；CSV #11 Retro-Futurism 为同家族另一支（80s 霓虹合成器），已互设易混淆。",
 "confuse": [
  {
   "id": "hud-fui",
   "txt": "HUD 是全息透明线框、未来已来；卡带未来是实体面板、未来还没无线化"
  },
  {
   "id": "terminal-aesthetic",
   "txt": "终端风只有屏幕内黑底绿字；卡带未来连外壳面板仪表一起做"
  }
 ],
 "real_cases": [
  {
   "name": "《异形》飞船计算机系统片段（1979）",
   "desc": "本风格来源：雷德利·斯科特《异形》中 Ron Cobb 设计的诺斯特罗莫号控制台，是卡内「米色塑料壳+显像管屏+实体按键」的视觉母题出处；此处为正片中飞船计算机系统片段（文本界面·自然语言输入·类 AI 对话，B 站转载 4:21 可逐帧核验）。",
   "url": "https://www.bilibili.com/video/BV1CKaPz2ELK"
  },
  {
   "name": "Cassette Futurism 风格指南（Curio）",
   "desc": "「1979 年对明天的想象」的体系化文档：《异形》诺斯特罗莫控制室（罗恩·科布操刀）逐字入典——琥珀磷光 CRT、米灰塑料控制台、拨动开关阵列、单色点阵终端，与卡内色板/控件/动效口径一一对应。",
   "url": "https://designbycurio.com/zh/learn/cassette-futurism-1979"
  },
  {
   "name": "《2001太空漫游》哈尔 9000 段落（1968）",
   "desc": "本家族另一母题源头：Discovery 号与 HAL 9000 面板（卡内 case_images 即引优设对该片的太空时代美学拆解）；此处为「哈尔之死」正片段落（B 站 8.8 万+播放），CRT 面板交互可直接核验。",
   "url": "https://www.bilibili.com/video/BV11b411m7G7"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest + bilibili 插件实查（等效 web_fetch）。已开√：Curio cassette-futurism-1979（200，「琥珀磷光 CRT、米灰塑料控制台、拨动开关阵列……雷德利·斯科特 1979 年电影《异形》中由罗恩·科布操刀的诺斯特罗莫号控制室」与卡内 origin/prompt 逐字对应）；B 站 BV1CKaPz2ELK（插件实查：标题/时长 4:21/2025 投稿，正片计算机系统片段）；B 站 BV11b411m7G7（插件实查：哈尔之死 8.87 万播放，简介含「打开舱门，哈尔」对白）；uisdc.com/space-age-design（200，《2001》发现号拆解，case_images 引用页有效）；yankodesign Walkman 文章（200，题文一致）；Imetomi/vault66/NovusGFX 三仓库经 api.github.com 权威确认（★169/★35/★57，描述与条目相符）；google/fonts ofl/vt323 经 API 确认（200，VT323-Regular.ttf 在列）。修正：TV Tropes 词条实开 403（本环境 bot 拦截，无法核对），换为 Curio 同语义指南页；Imetomi 仓库原标 type=official，实为爱好者灵感库，改 design-media。放弃：Alien: Isolation Steam 页（storesearch 与直连两次连接失败，无法实开不录；bilibili 补查渠道被风控临时禁用）；IMDb（202 空壳）。real_cases 收 3 条，不凑数。",
 "references": [
  {
   "title": "Retro-Futuristic UI Gallery（复古未来 UI 灵感库）",
   "url": "https://github.com/Imetomi/retro-futuristic-ui-design",
   "type": "design-media"
  },
  {
   "title": "Transparent Sony Walkman Concept merges Blade Runner style with Retro Cassette Nostalgia",
   "url": "https://www.yankodesign.com/2025/06/23/transparent-sony-walkman-concept-merges-blade-runner-style-with-retro-cassette-nostalgia/",
   "type": "article"
  },
  {
   "title": "什么是 Cassette Futurism？1979 复古未来风格指南（Curio）",
   "url": "https://designbycurio.com/zh/learn/cassette-futurism-1979",
   "type": "design-media"
  },
  {
   "title": "4500字干货！完整了解太空时代美学的设计演绎（优设 UISDC）",
   "url": "https://www.uisdc.com/space-age-design",
   "type": "design-media"
  }
 ]
};
