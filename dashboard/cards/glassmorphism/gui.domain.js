/* 域真源：glassmorphism / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["glassmorphism"]=window.DSW.card["glassmorphism"]||{};
window.DSW.card["glassmorphism"]["gui"]={
 "visual": "高饱和渐变打底（蓝紫粉），几块 60% 透明度的磨砂圆角面板浮在上面，边缘一圈细白高光；文字纯白，阴影极淡；景深来自模糊与透明度的叠加。 它的美学立场是「透明即诚实的层级」：玻璃不藏东西——背景彩光透过磨砂真实参与前景配色，用户凭「透多少」就知道层与层的关系；这与微软 Fluent 的材质叙事（材质即导航）不同，glassmorphism 的玻璃首先是一面被光打亮的展示柜：让底下的彩色光成为界面的一半。写它的页面时，你的品味体现在光的配比：背景光斑够艳，玻璃才有得透；面板够透，层级才读得出来。",
 "colorNote": "背景渐变越跳，玻璃越好看；但正文文字必须落纯白或深色底上保对比度（4.5:1）。",
 "structure": "多层堆叠：彩色渐变背景 → 磨砂玻璃面板（backdrop-filter: blur 10-20px）→ 内容；面板 1px 半透明白描边提亮边缘。",
 "fonts": "SF Pro / Inter / HarmonyOS Sans——系统无衬线为主，白色文字配大字重标题。",
 "motion": "面板悬浮微动、淡入 + 轻微上浮；模糊值可随滚动微调。不要大面积实时模糊（性能杀手）。",
 "donts": "不要在碎玻璃上放小字、不要超过 3 层玻璃叠、不要忘加描边（没描边的玻璃是雾）。",
 "material": "背景用抽象光斑、3D 抽象形体或高质量摄影；图标细线白色。 材质立场：玻璃是三层合奏（透、糊、亮边），缺一层就是雾；模糊只给面板背后的世界，前景文字永远清晰——透明的前提是内容可读。",
 "color_variants": [
  {
   "name": "青绿光斑",
   "colors": [
    {
     "h": "#06283D",
     "name": "深青",
     "use": "背景暗端"
    },
    {
     "h": "#00E5C0",
     "name": "荧光青",
     "use": "光斑"
    },
    {
     "h": "#38B6FF",
     "name": "湖蓝",
     "use": "光斑"
    }
   ]
  }
 ],
 "design_md": {
  "status": "none",
  "content_md": "",
  "sources": [],
  "fetched_at": "2026-10-25",
  "note": "无官方设计系统。Windows 11 Mica/Acrylic 与 macOS Big Sur 材料是操作系统平台文档，不是「玻璃拟态设计系统」；Malewicz 文章是命名者定义文章。均不构成成文规范，提示词中的具体数值（blur 10-20px、面板 10-30%、1px 白描边、4.5:1）来自卡内既有字段与通用实现常识，非官方规范引用。"
 }
};