/* 域真源：3d-hyperrealism / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["3d-hyperrealism"]=window.DSW.card["3d-hyperrealism"]||{};
window.DSW.card["3d-hyperrealism"]["cases"]={
 "real_cases": [
  {
   "name": "Blender Cycles 渲染器（blender.org 官方特性页）",
   "desc": "本风格来源：卡内渲染规格（PBR 材质+HDR 环境光+光线追踪反射折射）的工艺出处——Blender 官方将 Cycles 描述为基于光线追踪的生产级渲染引擎，「玻璃折射/金属反射」的质感标准即由这类渲染器定义（页面实测 200）。",
   "url": "https://www.blender.org/features/rendering/"
  },
  {
   "name": "Apple 官网 iPhone 产品页",
   "desc": "高端硬件发布页的代表场域：深色底、大幅产品渲染主体与悬浮小字文案，卡内 best_for「硬件品牌官网/发布会页面」的原型语感（apple.com 实测 200，现重定向至 /iphone/ 总页）。",
   "url": "https://www.apple.com/iphone/"
  },
  {
   "name": "Lusion 官网",
   "desc": "获奖 3D 交互工作室，站名即自我声明「Award Winning 3D and Interactive Web Studio」（实测 200）——实时渲染的材质与光感是本风格在网页端的招牌实现。",
   "url": "https://lusion.co/"
  },
  {
   "name": "Igloo Inc 官网",
   "desc": "Pudgy Penguins 母公司站点，Awwwards Site of the Day（2024-07-23，收录页技术标签含 3D/Animation、金属冷灰配色 #b6bac5/#383e4e，两页均实测 200）——整站实时 3D 场景承载品牌，「渲染主体+中性小字」的典型标本。",
   "url": "https://www.igloo.inc/"
  },
  {
   "name": "Three.js Conference 2026 官网（Abduzeedo 报道）",
   "desc": "大会官网把社区成员渲染成实时物理驱动的 3D 球体（WebGPU+SSGI 实时渲染，报道原文可证）——渲染质感即界面主体、UI 退为注脚的活案例；官网本体在当前网络不可达，以设计媒体报道页为出处（实测 200）。",
   "url": "https://abduzeedo.com/threejs-conference-website-turns-community-living-3d-ui"
  }
 ],
 "case_images": [
  {
   "img": "../assets/cases/3d-hyperrealism/3d-hyperrealism-2.jpg",
   "page": "https://abduzeedo.com/threejs-conference-website-turns-community-living-3d-ui",
   "caption": "Three.js 大会官网的 3D 材质球测试界面，超写实 3D 渲染融入 UI（Abduzeedo）"
  },
  {
   "img": "../assets/cases/3d-hyperrealism/3d-hyperrealism-3.jpg",
   "page": "https://abduzeedo.com/threejs-conference-website-turns-community-living-3d-ui",
   "caption": "3D 官网中的立体流体渲染界面视觉（Abduzeedo）"
  }
 ],
 "lineage": "styles.csv #5（3D & Hyperrealism）；渲染工具脉络为通识。",
 "confuse": [
  {
   "id": "toy-3d",
   "txt": "玩具 3D 刻意卡通不真实；超写实追求以假乱真的材质与光"
  },
  {
   "id": "glassmorphism",
   "txt": "玻璃拟态是 UI 容器语言；超写实是渲染媒介，可以承载任何风格"
  }
 ],
 "references": [
  {
   "title": "设计风格丨3D元素UI设计风格",
   "url": "https://artdesign.org.cn/article/view/id/100152",
   "type": "article"
  },
  {
   "title": "Blender 官方渲染特性页：Cycles 光线追踪与 PBR 材质",
   "url": "https://www.blender.org/features/rendering/",
   "type": "official"
  },
  {
   "title": "MDN WebGL API 文档：浏览器端 3D 渲染与设备硬件要求",
   "url": "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API",
   "type": "official"
  },
  {
   "title": "MDN WebGL 最佳实践：性能与降级要点",
   "url": "https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices",
   "type": "official"
  }
 ]
};
