/* 域真源：linear-style / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["linear-style"]=window.DSW.card["linear-style"]||{};
window.DSW.card["linear-style"]["cases"]={
 "real_cases": [
  {
   "name": "Linear",
   "desc": "项目管理工具 Linear 官网，该风格本尊，本风格来源。近黑底 #08090A、品牌紫 #5E6AD2 光晕，发丝描边 rgba(255,255,255,.08)，Inter 紧字距标题与 ⌘K 命令面板。",
   "url": "https://linear.app/"
  },
  {
   "name": "Resend",
   "desc": "开发者邮件 API 平台 Resend 官网，公认 Linear 风同源。整站近黑底暗色基调，hero 叠光晕光束背景（light ray），极简导航与克制开发者文案。",
   "url": "https://resend.com/"
  },
  {
   "name": "Raycast",
   "desc": "效率启动器 Raycast 官网，深色开发者工具代表。近黑底暗色界面，hero 渲染整排 esc/F/⌘ command 键帽直指快捷键文化，扩展以简洁卡片陈列，与 Linear 同属克制深色系。",
   "url": "https://www.raycast.com/"
  }
 ],
 "real_cases_evidence": "查证过程：1) web_search 1 次锁定候选（Linear 风相关站）。2) web_fetch https://linear.app/ 返回 HTTP 200，标题 'Linear – The system for product development' 确认产品身份；正文 JS 渲染被截断，故另抓取其设计系统整理文档（awesome-design-md linear.app/DESIGN.md）佐证令牌：#08090a 营销底、#5e6ad2 品牌靛紫、rgba(255,255,255,0.05–0.08) 发丝描边、Inter Variable 负字距、Cmd+K 命令面板，与风格定义逐项吻合。3) web_fetch https://resend.com/ HTTP 200：暗色 hero（bg-hero 深色图 + 'Light ray background' 光晕层）、极简导航、'Email for developers' 开发者定位，特征可指认。4) web_fetch https://www.raycast.com/ HTTP 200：页面直接渲染整排 esc/F1-F12/command/option 键帽（快捷键视觉确凿）、产品自述 'extendable launcher'，深色克制系定位明确。放弃说明：web_fetch https://cal.com/ 仅返回标题即被截断，暗色/描边等特征无法从实抓内容指认，宁缺毋滥不予收录。预算：web_search 1/5，web_fetch 5/5。",
 "case_images": [
  {
   "img": "../assets/cases/linear-style/linear-style-1.jpg",
   "page": "https://geekdaxue.co/read/yoyo24777@vst2c1/bdedcaec-5441-4b3d-9ca6-32f0d7563c02",
   "caption": "Linear官网“更好的产品构建方式”首页（极客文档·少数派专栏）"
  },
  {
   "img": "../assets/cases/linear-style/linear-style-2.jpg",
   "page": "https://geekdaxue.co/read/yoyo24777@vst2c1/bdedcaec-5441-4b3d-9ca6-32f0d7563c02",
   "caption": "Linear Insights产品页暗色渐变风格（极客文档·少数派专栏）"
  },
  {
   "img": "../assets/cases/linear-style/linear-style-3.jpg",
   "page": "https://geekdaxue.co/read/yoyo24777@vst2c1/bdedcaec-5441-4b3d-9ca6-32f0d7563c02",
   "caption": "Linear应用深色任务界面（极客文档·少数派专栏）"
  }
 ],
 "lineage": "linear.app（2019-）与 2020 后 SaaS 模仿潮。",
 "confuse": [
  {
   "id": "vercel-geist",
   "txt": "同为开发者工具审美的当代标杆：Geist 是黑白灰克制的极简工程面板（Inter+Geist Mono、无光晕装饰、层次全靠灰阶与描边）；Linear 风以近黑底+品牌紫光晕+发丝白描边示人，氛围感先行——一个是去装饰的工程素面，一个是暗夜里的氛围灯"
  },
  {
   "id": "dark-oled",
   "txt": "同为深色界面：dark-oled 追求纯黑 #000 的 OLED 省电极端，无渐变无光晕；Linear 风是近黑 #08090A 打底、叠品牌紫光晕与微噪点抑制色带，层次靠'发光'而非纯黑——一个物理上的黑，一个氛围上的深"
  }
 ],
 "references": [
  {
   "title": "Linear官网",
   "url": "https://linear.app/",
   "type": "official"
  },
  {
   "title": "Linear Method（产品方法论，非视觉规范）",
   "url": "https://linear.app/method",
   "type": "official"
  },
  {
   "title": "Linear Brand Guidelines（官方品牌规范页：logo/色板/暗色资产）",
   "url": "https://linear.app/brand",
   "type": "official"
  }
 ]
};
