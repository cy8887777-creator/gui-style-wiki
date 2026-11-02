/* 域真源：aurora / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["aurora"]=window.DSW.card["aurora"]||{};
window.DSW.card["aurora"]["gui"]={
 "visual": "深蓝夜空底：绿、青、紫三团大模糊光雾在流动，边缘互相渗透；几条细白光丝垂直落下，像极光的帘。",
 "colorNote": "暗底上 3-4 个高饱和光团互相渗透；文字永远落在暗区保 4.5:1。",
 "structure": "暗底 + 2-4 团大半径模糊光斑（feGaussianBlur 或 mesh gradient），文字内容浮在光雾暗区；光团 8-12s 缓慢漂移。",
 "fonts": "Inter / Space Grotesk——中性现代；白色文字压暗区。",
 "motion": "光团 8-12s 缓慢漂移互相渗透（CSS animation 移动模糊层）；核心内容静止。",
 "donts": "不要光团上直接放文字、不要超过 4 团（会花）、不要亮底配极光。",
 "material": "抽象光雾；可加极细星光粒子；不要具象物体。",
 "color_variants": [
  {
   "name": "静态 CSS 极光配方",
   "colors": [
    {
     "h": "#05010F",
     "name": "近黑底",
     "use": "极光必备深色基底"
    },
    {
     "h": "#6366F1",
     "name": "靛蓝",
     "use": "极光色块 1"
    },
    {
     "h": "#2DD4BF",
     "name": "青绿",
     "use": "极光色块 2"
    },
    {
     "h": "#EC4899",
     "name": "粉红",
     "use": "极光色块 3"
    },
    {
     "h": "#8B5CF6",
     "name": "紫罗兰",
     "use": "极光色块 4"
    }
   ],
   "src": "doc"
  },
  {
   "name": "WebGL 极光演示色带",
   "colors": [
    {
     "h": "#3A29FF",
     "name": "电光蓝",
     "use": "色带端点色"
    },
    {
     "h": "#FF94B4",
     "name": "樱粉",
     "use": "色带中间色"
    },
    {
     "h": "#FF3232",
     "name": "信号红",
     "use": "色带端点色"
    }
   ],
   "src": "doc"
  }
 ]
};
