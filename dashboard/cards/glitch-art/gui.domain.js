/* 域真源：glitch-art / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["glitch-art"]=window.DSW.card["glitch-art"]||{};
window.DSW.card["glitch-art"]["gui"]={
 "visual": "白底上「ERR」三个字母做了三通道分离（青、原黑、品红各偏移几像素），下方两条横条被横向撕开错位，角上几个色块干扰条。",
 "colorNote": "原色 + 青品红分离对；故障区域之外保持正常，全屏花屏是灾难不是风格。",
 "structure": "宿主版式 + 故障层：任意干净版式上叠加通道分离、横条撕裂、像素排序、扫描错行；故障集中在视觉焦点。",
 "fonts": "等宽/系统字加 RGB split 双色重影；文字可被横条切断错位。",
 "motion": "随机故障抖动（每 2-4s 一次脉冲）、撕裂条滑动、通道漂移；间歇性，不持续。",
 "donts": "不要持续狂闪（光敏风险）、不要全屏不可读、不要忘记原版式——故障要有宿主。",
 "material": "datamosh 视频帧、像素排序图、CRT 拍屏、损坏文件缩略图。",
 "color_variants": [
  {
   "name": "AI 助手 CSS 故障文字演示配色",
   "colors": [
    {
     "h": "#00fffc",
     "name": "通道青",
     "use": "text-shadow 正向错位与 ::before 裁切层"
    },
    {
     "h": "#fc00ff",
     "name": "通道品红",
     "use": "text-shadow 负向错位与 ::after 裁切层"
    },
    {
     "h": "#ffb6c1",
     "name": "浅粉红",
     "use": "页面背景渐变起点"
    },
    {
     "h": "#d8bfd8",
     "name": "蓟紫",
     "use": "页面背景渐变终点"
    },
    {
     "h": "#ffffff",
     "name": "纯白",
     "use": "主体文字色"
    }
   ],
   "src": "doc"
  }
 ]
};
