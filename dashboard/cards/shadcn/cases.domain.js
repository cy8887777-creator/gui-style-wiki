/* 域真源：shadcn / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["shadcn"]=window.DSW.card["shadcn"]||{};
window.DSW.card["shadcn"]["cases"]={
 "real_cases": [
  {
   "name": "shadcn/ui 官网与组件集",
   "desc": "本风格来源：shadcn 2023 年 1 月发布的复制粘贴制组件集官网，默认 zinc 主题（#09090B 近黑主按钮、#E4E4E7 1px 边框、Inter+等宽 kbd、8px 控件圆角）即本卡风格的定义本体（实开验证 HTTP 200）。",
   "url": "https://ui.shadcn.com/"
  },
  {
   "name": "Dub",
   "desc": "短链接与联盟归因平台，shadcn 生态默认 zinc 主题代表站：白底黑字，#18181B 近黑主按钮，#E4E4E7 1px 细边框卡片，#71717A 次级灰文字，Inter 字体、8px 按钮圆角，几乎无阴影无彩色。",
   "url": "https://dub.co"
  },
  {
   "name": "Papermark",
   "desc": "开源文档共享与融资数据房（Data Room）产品：白底黑字营销页，#18181B 近黑「Start for free」主按钮，1px 浅灰描边导航与卡片，zinc 灰阶次级文字，Inter 字体、8px 圆角，无彩色重阴影。",
   "url": "https://www.papermark.com"
  }
 ],
 "real_cases_evidence": "流程：web_search×2（shadcn 收录/榜单多为模板站，据此锁定真实在线产品候选）；web_fetch×5：dub.co 返回 200 且正文完整，www.papermark.com 首访因跨域重定向失败、直连重试后 200 且正文完整；两站页面均可指认 shadcn 默认 zinc 主题特征（白底、近黑主按钮 CTA、浅灰细描边、灰阶次级文字、Inter）。佐证：shadcn.io/design/dub 与 designmd.cc/benchmarks/dub 收录 Dub 的 zinc/Inter 设计令牌。放弃：cal.com 与 documenso.com 虽 HTTP 200 但抓取仅返回页面标题、正文被截断，特征不可指认，按『收不满就空着』弃收；midday.ai、unkey.com 为深色底不符白底定义未尝试；v0.dev/vercel 为深色或自有 Geist 体系，不属本风格案例。",
 "case_images": [
  {
   "img": "../assets/cases/shadcn/shadcn-1.jpg",
   "page": "https://next.jqueryscript.net/shadcn-ui/admin-dashboard-shadcn-ui/",
   "caption": "shadcn/ui深色管理后台仪表盘（jQueryScript，外链403仅存本地）"
  },
  {
   "img": "../assets/cases/shadcn/shadcn-2.jpg",
   "page": "https://next.jqueryscript.net/shadcn-ui/dashboard-template-components-pages/",
   "caption": "shadcn/ui组件仪表盘模板（jQueryScript，外链403仅存本地）"
  },
  {
   "img": "../assets/cases/shadcn/shadcn-3.jpg",
   "page": "https://www.creative-tim.com/templates/shadcn-ui",
   "caption": "Material shadcn/vue仪表盘模板（Creative Tim）"
  }
 ],
 "lineage": "官方 ui.shadcn.com；2023 发布。",
 "confuse": [
  {
   "id": "vercel-geist",
   "txt": "同黑白气质：shadcn 是代码分发模式，Geist 是品牌系统"
  },
  {
   "id": "ant-design",
   "txt": "同为 React 中后台常用：Ant Design 是开箱 npm 组件库（拂晓蓝品牌主色、主题 token 换肤、官方发制服）；shadcn/ui 是复制进项目源码的组件集（黑白灰 zinc、Tailwind 原子类直接改、自己裁衣）——所有权与品牌色的立场即分"
  }
 ],
 "references": [
  {
   "title": "shadcn/ui 官方文档",
   "url": "https://ui.shadcn.com/",
   "type": "official"
  },
  {
   "title": "shadcn-ui/ui 官方仓库（组件源码+官方 skill）",
   "url": "https://github.com/shadcn-ui/ui",
   "type": "official"
  }
 ]
};
