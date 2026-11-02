/* 域真源：bento-grid / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["bento-grid"]=window.DSW.card["bento-grid"]||{};
window.DSW.card["bento-grid"]["gui"]={
 "visual": "浅灰底上一组圆角矩形模块：大格放主视觉，长条放说明，小方格放数据点；格与格之间 12-16px 等距；每格底色深浅不一，hover 会轻轻放大。",
 "colorNote": "一格一主色，最多一两个彩色格做视觉锚点；格子底色深浅交替制造节奏，不要满屏同色。",
 "structure": "CSS Grid 异构拼格：先定 4-6 列骨架，跨行跨列造大小格；格间距统一 12-16px；重要内容占大格（视觉权重=面积）。",
 "fonts": "SF Pro Display / Inter / MiSans——系统无衬线；格内标题 18-22px，注释 12px。",
 "motion": "hover scale 1.02 + 阴影加深；入场时逐格淡入上浮（stagger 40ms）。不要飞入旋转。",
 "donts": "不要打破等距、不要一格塞多事、不要全部格子同大小（节奏感就没了）。",
 "material": "格内用真实截图、3D 渲染小图或抽象渐变；图标线性统一圆角风格。",
 "color_variants": [
  {
   "name": "暗色 Bento",
   "colors": [
    {
     "h": "#111214",
     "name": "墨黑",
     "use": "底"
    },
    {
     "h": "#1C1E22",
     "name": "深灰",
     "use": "卡面"
    },
    {
     "h": "#FFFFFF",
     "name": "白",
     "use": "主文字"
    }
   ]
  }
 ]
};
