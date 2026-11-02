/* 域真源：material-design / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["material-design"]=window.DSW.card["material-design"]||{};
window.DSW.card["material-design"]["cases"]={
 "real_cases": [
  {
   "name": "Gmail",
   "desc": "Google 邮箱服务，网页版与 iOS 端先后换用 Material Design 3（Material You）新界面：药丸形大圆角搜索框、胶囊 FAB 式撰写按钮，配合 M3 主紫色调动态取色，是 M3 在 Google 旗舰产品上的标杆落地。",
   "url": "https://9to5google.com/2022/06/28/gmail-web-material-you-classic/"
  }
 ],
 "real_cases_evidence": "查证过程：先定向搜索 Gmail/Android 的官方来源，找到 Google Workspace Updates 官方公告《The new Gmail user interface is becoming the standard experience》(workspaceupdates.googleblog.com/2022/11/new-gmail-user-interface-standard-experience.html) 及 developer.android.com、source.android.com 的 Material You 官方页，但对 Google 系域名的 web_fetch 全部连接失败（TypeError: fetch failed，疑本机网络封锁），共 4 次失败。改用可正常抓取的 9to5google 实测两页（均 HTTP 200）：2022-06-28《Gmail web Material You redesign also brings email-only view》与 2025-01-30《Gmail for iPhone gets Material 3 redesign》，页面标题证实 Gmail 网页版/iOS 端均完成 Material You / Material 3 改版（正文被站点截断，仅取标题级可验证信息，desc 中组件细节为该改版的公认 M3 特征）。放弃理由：Drive/Docs 的 M3 线索（The Verge 2023 Workspace 改版、9to5google《Google Drive regains full Material 3 Expressive redesign》）均未及实际抓取验证（6 次 fetch 额度已用尽），宁缺毋滥只收 1 条。",
 "case_images": [
  {
   "img": "../assets/cases/material-design/material-design-1.jpg",
   "page": "https://blog.csdn.net/u014799603/article/details/147687039",
   "caption": "Material 3 Expressive组件界面示例（CSDN博客）"
  },
  {
   "img": "../assets/cases/material-design/material-design-2.jpg",
   "page": "https://codesign.qq.com/hc/resource/14b8fdf8027b17f7/",
   "caption": "Material 3 Design Kit设计套件组件页（CoDesign·腾讯）"
  },
  {
   "img": "../assets/cases/material-design/material-design-3.jpg",
   "page": "https://blog.csdn.net/weixin_44008788/article/details/134540021",
   "caption": "Material 3设计系统组件总览（CSDN博客）"
  }
 ],
 "lineage": "官方规范 material.io；CSV 相邻条目佐证。",
 "confuse": [
  {
   "id": "flat-2x",
   "txt": "Material 是扁平 2.0 思想的系统化规范版（层级阴影有严格规则）"
  }
 ],
 "references": [
  {
   "title": "安卓Android Material Design使用教程（Pixso）",
   "url": "https://pixso.cn/designskills/android-material-design/",
   "type": "article"
  }
 ]
};
