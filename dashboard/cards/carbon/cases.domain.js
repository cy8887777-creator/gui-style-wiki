/* 域真源：carbon / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["carbon"]=window.DSW.card["carbon"]||{};
window.DSW.card["carbon"]["cases"]={
 "case_images": [
  {
   "img": "../assets/cases/carbon/carbon-1.jpg",
   "page": "https://motiff.com/design-system-wiki/design-systems-overview/carbon-design-system-overview-ibm-framework-consistent-scalable-ui-ux",
   "caption": "IBM Carbon设计系统的IBM产品仪表盘集（Motiff设计系统维基）"
  },
  {
   "img": "../assets/cases/carbon/carbon-2.jpg",
   "page": "https://motiff.com/design-system-wiki/design-systems-overview/carbon-design-system-overview-ibm-framework-consistent-scalable-ui-ux",
   "caption": "Carbon Components组件概览（Motiff设计系统维基）"
  },
  {
   "img": "../assets/cases/carbon/carbon-3.jpg",
   "page": "https://design.gothe.se/category/design-portfolio/ibmdesign/",
   "caption": "Carbon风格的IBM企业数据仪表盘（DESIGN.GOTHE.SE）"
  }
 ],
 "lineage": "官方 carbon.design；IBM 2019 开源。",
 "confuse": [
  {
   "id": "ant-design",
   "txt": "同赛道：Carbon 网格纪律更严（2×2）、字重更工程"
  }
 ],
 "real_cases": [
  {
   "name": "Carbon Design System 官网（IBM）",
   "desc": "本风格来源：官网自述「Carbon is IBM's enterprise-ready, open-source design system, shaped by the IBM Design Language」——卡内 2×2 网格、8px mini unit、Plex 三档字重、每屏一颗 primary 全部出自本站规范正文。",
   "url": "https://carbondesignsystem.com/"
  },
  {
   "name": "IBM Design Language 官网",
   "desc": "Carbon 的母体文档：IBM Design Language（2012）官方站——Grid/Color/Typography 分节，「百年企业把自己重构成一套可计算的秩序」的源头页。",
   "url": "https://www.ibm.com/design/language/"
  },
  {
   "name": "IBM Plex 字体官网",
   "desc": "卡内「IBM Plex 全家桶」的本体：官方字型站（Intro/Concept/Plexness/Languages/Specs），自述 distinctly IBM，含在线 Typetester 可逐字重试排。",
   "url": "https://www.ibm.com/plex/"
  },
  {
   "name": "IBM 官网首页",
   "desc": "IBM Carbon 体系最大的应用面：IBM 全站官网即自家真实产品页，IBM 蓝 #0F62FE 主操作与 Plex 排版贯穿，点开即可核验。",
   "url": "https://www.ibm.com/"
  }
 ],
 "real_cases_evidence": "web_search/web_fetch 工具端点故障（HTTP 404），改用 PowerShell Invoke-WebRequest 实开（等效 web_fetch）。已开√：carbondesignsystem.com 根页（200，「Carbon is IBM's enterprise-ready, open-source design system, shaped by the IBM Design Language」，判为本风格来源）；ibm.com/design/language（200，IBM Design Language 官方站）；ibm.com/plex（200，「IBM Plex® is our new typeface…distinctly IBM」）；ibm.com（200，IBM 官网首页）；规范子页 typography/motion/button/2x-grid/color 全部 200——button 页原文「Each page should have only one primary button」、2x-grid 页原文「The basic unit of 2x Grid geometry is the 8-pixel square mini unit」与卡内 fp 逐字对应；uiguideline.com 与 uistore.design 条目（200，题录一致）。放弃：react.carbondesignsystem.com（200 但仅 6.9KB storybook JS 壳，特征不可指认，不入 real_cases，改录资源键作组件演示入口）；旧路径 /guidelines/* 返回 308，已换现行 /building-blocks/foundations/* 路径收录。GitHub 仓库经 api.github.com 权威确认（carbon ★9597、IBM/plex ★11741、angular ★570、vue ★650）。real_cases 收 4 条，不凑数。",
 "references": [
  {
   "title": "Carbon 官方字体规范（IBM Plex 字阶与字重）",
   "url": "https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview",
   "type": "official"
  },
  {
   "title": "Carbon 官方动效规范（缓动曲线与时长 token）",
   "url": "https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview",
   "type": "official"
  },
  {
   "title": "Carbon 官方 Button 规范（变体与主按钮纪律）",
   "url": "https://www.carbondesignsystem.com/building-blocks/core/components/button/guidelines",
   "type": "official"
  },
  {
   "title": "Carbon 官方 2x Grid 规范（8px mini unit 与间距阶梯）",
   "url": "https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid",
   "type": "official"
  },
  {
   "title": "Carbon 官方 Color 规范（色板主题与语义 token）",
   "url": "https://www.carbondesignsystem.com/building-blocks/foundations/color",
   "type": "official"
  },
  {
   "title": "Carbon Design System（UI Guideline）",
   "url": "https://www.uiguideline.com/systems/carbon-design-system",
   "type": "article"
  },
  {
   "title": "Carbon Design System UI Kit（UI Store Design）",
   "url": "https://www.uistore.design/items/carbon-design-system/",
   "type": "article"
  }
 ]
};
