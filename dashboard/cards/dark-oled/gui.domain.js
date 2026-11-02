/* 域真源：dark-oled / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["dark-oled"]=window.DSW.card["dark-oled"]||{};
window.DSW.card["dark-oled"]["gui"]={
 "visual": "纯黑底：等宽时钟「12:47」、一条荧光绿细线、两行灰白字、右上一枚半圆月亮开关；除了内容什么都没有。",
 "colorNote": "底必须 #000（省电与 OLED 质感的关键）；强调色饱和发光；正文柔白非纯白。",
 "structure": "内容悬浮于纯黑：无卡片容器（或 #121212 一级面）；层级靠明度阶（#000→#121212→#1E1E1E）而非描边。",
 "fonts": "系统无衬线为主；数据用等宽；字色 #E4E4E7 级（别用纯白刺眼）。",
 "motion": "内容淡入快、无多余装饰动效；发光元素可呼吸式脉动。",
 "donts": "不要大面积深灰误当纯黑、不要纯白大段正文、不要彩色大底块。",
 "material": "无纹理；图表用高亮细线；图片自动降暗边缘。",
 "color_variants": [
  {
   "name": "深灰 OLED",
   "colors": [
    {
     "h": "#0A0A0C",
     "name": "碳黑",
     "use": "底"
    },
    {
     "h": "#16161A",
     "name": "石墨",
     "use": "卡面"
    },
    {
     "h": "#F5F5F7",
     "name": "白",
     "use": "主文字"
    }
   ]
  }
 ]
};
