/* 域真源：pixel-art-ui / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["pixel-art-ui"]=window.DSW.card["pixel-art-ui"]||{};
window.DSW.card["pixel-art-ui"]["gui"]={
 "visual": "深蓝夜色底上一格格亮色方块拼出的图案：青、品红、荧光绿在有限色板里跳动；边框是像素阶梯；字体像街机屏上的点阵字。",
 "colorNote": "色板限定（16-32 色模拟）；同色系至少 3 阶用于「抖动」过渡，不引渐变。",
 "structure": "一切对齐到像素网格：按钮、窗口、进度条都是像素画的矩形；信息用图标+短句，像游戏菜单。",
 "fonts": "Press Start 2P / Fusion Pixel / Zpix——点阵位图字体，中文用 12px 像素字。",
 "motion": "帧步进（无缓动）、闪烁光标、8-bit 音效配合的跳帧动画；转场硬切。",
 "donts": "不要平滑曲线、不要模糊阴影、不要抗锯齿。",
 "material": "像素画图标与角色；背景可用抖动渐变（dithering）而非真渐变。",
 "color_variants": [
  {
   "name": "冰蓝像素图标",
   "colors": [
    {
     "h": "#B8E1FF",
     "name": "冰蓝底",
     "use": "画板背景"
    },
    {
     "h": "#1A2B3D",
     "name": "藏青",
     "use": "像素边框与眼睛"
    },
    {
     "h": "#2B95FF",
     "name": "亮蓝",
     "use": "主体填充"
    },
    {
     "h": "#E3F7FE",
     "name": "浅冰白",
     "use": "主体填充亮部"
    },
    {
     "h": "#64B3FF",
     "name": "高光蓝",
     "use": "顶部高光"
    },
    {
     "h": "#E7F5FF",
     "name": "高光白",
     "use": "顶部高光亮部"
    },
    {
     "h": "#007DFA",
     "name": "深蓝",
     "use": "底部阴影"
    },
    {
     "h": "#D2F1FC",
     "name": "阴影浅青",
     "use": "底部阴影亮部"
    },
    {
     "h": "#92C7FC",
     "name": "中间调蓝",
     "use": "侧面阴影过渡"
    }
   ],
   "src": "doc"
  }
 ]
};
