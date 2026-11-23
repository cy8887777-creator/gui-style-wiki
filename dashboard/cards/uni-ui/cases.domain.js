/* 域真源：uni-ui / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["uni-ui"]=window.DSW.card["uni-ui"]||{};
window.DSW.card["uni-ui"]["cases"]={
 "lineage": "uni-ui 是 DCloud 官方 uni-app 组件库（npm @dcloudio/uni-ui 1.5.12，GitHub 2018-12 创建）；现行色板由官方「色彩说明」页与包内 variables.scss 双源直证；GitHub 默认分支已切 uni-ui x 新库（无写死颜色理念），本卡锚定经典 uni-ui 与 net.cn 文档；现役实现=hello uniapp 官方演示与 RuoYi-App（基于 uniapp+uniui 封装）。",
 "real_cases": [
  {
   "name": "hello uniapp 官方演示（H5 在线版）",
   "desc": "本风格来源：uni-app 框架官方演示示例（GitHub 3048 star，在线版 2026-11-23 实抓 HTTP 200）：内置组件与 uni-ui 组件的标准形态总览，打开即本风格基准库",
   "url": "https://hellouniapp.dcloud.net.cn/"
  },
  {
   "name": "RuoYi-App（若依官方移动端）",
   "desc": "基于 uniapp+uniui 封装的基础模板（Gitee 7851 star，官方简介自证）：首页工作台宫格轮播、我的页分组列表，是「uni-ui 现役实现」的代表样本，与 RuoYi-Vue/RuoYi-Cloud 后台配位",
   "url": "https://gitee.com/y_project/RuoYi-App"
  },
  {
   "name": "uni-ui 组件文档总入口",
   "desc": "45 个扩展组件的官方文档（另含色彩说明/设计资源/uni-sass 三专页）：组件族清单与色板规范的一手来源（入口为 /component/uniui/uni-ui.html，注意 /component/uniui.html 是无效路由壳）",
   "url": "https://uniapp.dcloud.net.cn/component/uniui/uni-ui.html"
  }
 ],
 "real_cases_evidence": "取证于官方源码+在线实抓（2026-11-23，PowerShell curl.exe 直连全程 HTTP 码留档）：①色板双源——官方「色彩说明」页 color.html（HTTP 200, 90844B）与 npm 包内 variables.scss（jsdelivr @dcloudio/uni-ui@1.5.12 HTTP 200）数值逐项一致（主蓝三阶/场景四色三阶/文字四级/边框四档/背景）；②组件族三源交叉——官方文档侧边栏 45 组件实抓（SSR 83071B 含正文）、npm README 45 行、插件市场页 40 项清单；③hello uniapp 在线版实抓 HTTP 200（title「hello uni-app」）、GitHub API 3048 star；④RuoYi-App Gitee API 实抓（star 7851/master 分支/pushed 2026-09）；⑤npm 下载量 api.npmjs.org 实抓（周 6798/月 27368）。",
 "confuse": [
  {
   "id": "vant",
   "txt": "同为移动端组件库基准：vant 是有赞零售系的轻定制感（主蓝另一档、圆角与组件族自成一派）；uni-ui 是 DCloud 多端默认脸（主蓝 #2979ff、小程序气质更重、多端一致优先）。主色档与组件命名空间即分界"
  },
  {
   "id": "weui",
   "txt": "同为移动端规范：weui 是微信官方合规设计系统（微信绿管确认、单列 cells 分组、胶囊语义）；uni-ui 是 DCloud 多端组件库（蓝主色、宫格/列表/弹出层通用件）。绿蓝之别与「微信内 vs 跨端」之别双重成立"
  },
  {
   "id": "element-plus",
   "txt": "同为组件系统基准卡：element-plus 是 Vue3 桌面中后台组件体系（表格表单密排）；uni-ui 是移动端多端组件族（单列流宫格列表）。端形态与密度即分界"
  }
 ],
 "references": [
  {
   "title": "uni-ui 官方文档总入口（45 组件+色彩说明/设计资源/uni-sass）",
   "url": "https://uniapp.dcloud.net.cn/component/uniui/uni-ui.html",
   "type": "official"
  },
  {
   "title": "uni-app 官方文档（框架与内置组件）",
   "url": "https://uniapp.dcloud.net.cn/",
   "type": "official"
  }
 ]
};