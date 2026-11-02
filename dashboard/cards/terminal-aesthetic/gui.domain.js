/* 域真源：terminal-aesthetic / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["terminal-aesthetic"]=window.DSW.card["terminal-aesthetic"]||{};
window.DSW.card["terminal-aesthetic"]["gui"]={
 "visual": "近黑屏幕上荧光绿等宽字逐行打出启动日志，琥珀色「READY_」提示符后跟着一块闪烁的块状光标；屏幕有微弱扫描线。",
 "colorNote": "单色磷光纪律：绿（或琥珀/白）一色为体；红只给错误，黄给警告——像真实终端的 ANSI 色。",
 "structure": "纯文本流：提示符 + 命令 + 输出逐行排；无图形元素，层次靠缩进、空行与颜色；状态栏一行。",
 "fonts": "等宽是宪法：JetBrains Mono / IBM Plex Mono / VT323；中文用等宽像素字。",
 "motion": "打字机逐字、光标闪烁（1Hz）、输出滚动；响应要快如本地。",
 "donts": "不要图形按钮图标（要用就画成 ASCII/方块字符）、不要平滑缓动、不要非等宽字体。",
 "material": "扫描线、辉光、CRT 弧面暗角；ASCII 艺术可做横幅。",
 "color_variants": [
  {
   "name": "琥珀终端",
   "colors": [
    {
     "h": "#0F0A02",
     "name": "暖黑",
     "use": "底"
    },
    {
     "h": "#FFB000",
     "name": "琥珀",
     "use": "主文字"
    },
    {
     "h": "#8A7A5C",
     "name": "暗金灰",
     "use": "注释"
    }
   ]
  }
 ]
};
