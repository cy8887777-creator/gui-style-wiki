/* 域真源：liquid-glass / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["liquid-glass"]=window.DSW.card["liquid-glass"]||{};
window.DSW.card["liquid-glass"]["gui"]={
 "visual": "多彩底上一块边缘流动的玻璃：轮廓不是规矩的圆角矩形而是有机的形变，顶部一圈极亮的高光弧，光在边缘发生色散折射。",
 "colorNote": "玻璃本体近乎无色，颜色来自折射的底层世界；高光弧与边缘色散是身份特征。",
 "structure": "界面分「内容层」与「玻璃层」：玻璃控件像液滴浮在内容上，边缘折射、随滚动流动；控件外形可随内容自适应形变。",
 "fonts": "SF Pro 系（苹果语境）；玻璃上的文字加微妙外发光或描边保读性。",
 "motion": "玻璃随滚动/倾斜实时折射流动（需要实时渲染）；控件的形变用弹性曲线。",
 "donts": "不要满屏都是玻璃层（读性崩坏）、不要静态贴图假装折射、不要在低性能设备硬跑。",
 "material": "实时折射渲染（refraction/transmission 材质）；色散 RGB 分离边缘。"
};
