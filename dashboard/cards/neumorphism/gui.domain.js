/* 域真源：neumorphism / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["neumorphism"]=window.DSW.card["neumorphism"]||{};
window.DSW.card["neumorphism"]["gui"]={
 "visual": "浅灰蓝的单一底色上，圆形和胶囊微微凸起（左上白高光+右下深影）或凹陷（反向双影）；没有边界线，没有强对比，一切靠光影的微妙差；点缀一两个低饱和强调色。",
 "colorNote": "全界面一个表面色系（明度差 ±10% 内变体）；强调色只做状态指示，不做大面积。",
 "structure": "单色表面 + 浮起层：控件与底同色，靠双向阴影（左上光 / 右下影）造体积；信息层级弱，靠位置与大小。",
 "fonts": "Inter / SF Pro——中性无衬线；文字颜色必须比表面深两档以上保可读。",
 "motion": "按压时凹陷（阴影反向）、松开回弹；轻柔 200ms；像按真实的硅胶。",
 "donts": "不要彩色大面积、不要硬边框、不要深色模式直接套（光影逻辑会崩）。",
 "material": "无纹理；控件本身即装饰；插画用同色系浮雕感。",
 "color_variants": [
  {
   "name": "暖调",
   "colors": [
    {
     "h": "#E6DFD8",
     "name": "暖米灰",
     "use": "底"
    },
    {
     "h": "#FFFDF9",
     "name": "暖高光",
     "use": "高光"
    },
    {
     "h": "#B8AFA4",
     "name": "暖影",
     "use": "影"
    },
    {
     "h": "#C08A5A",
     "name": "陶土",
     "use": "强调"
    }
   ]
  },
  {
   "name": "暗色",
   "colors": [
    {
     "h": "#2B2B31",
     "name": "碳灰",
     "use": "底"
    },
    {
     "h": "#3A3A42",
     "name": "石墨面",
     "use": "面"
    },
    {
     "h": "#1F1F24",
     "name": "深影",
     "use": "影"
    },
    {
     "h": "#7FA8D9",
     "name": "雾蓝",
     "use": "强调"
    }
   ]
  }
 ],
 "design_md": {
  "status": "none",
  "content_md": "",
  "sources": [],
  "fetched_at": "2026-10-25",
  "note": "无官方设计系统。Malewicz 文章是命名者定义文章（含双阴影配方描述，但以配图呈现、无逐字可引用的成文数值表）；neumorphism.io 为生成器工具。均不构成成文规范。"
 }
};
