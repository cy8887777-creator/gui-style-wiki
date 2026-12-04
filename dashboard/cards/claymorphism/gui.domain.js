/* 域真源：claymorphism / gui — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["claymorphism"]=window.DSW.card["claymorphism"]||{};
window.DSW.card["claymorphism"]["gui"]={
 "visual": "淡紫底上一大块圆滚滚的紫色软陶卡片（左上大高光、底下拖着一层模糊的软影），旁边挤着一颗小胶囊。 这派拟物的立场是「可捏的信任感」：圆润与柔光让界面看起来无害——没有锐角就没有威胁，能捏的形体会让人想触碰；黏土隐喻来自设计社区对 2021 年这一波风格的命名（claymorphism 由此得名），它把拟物从「仿真实物」降回到「捏一个小物件」，友好先于逼真。写它的页面时，你的品味体现在软的分寸上：鼓胀不臃肿、糖果色不刺眼、内影让形体鼓起来而不是脏下去。",
 "colorNote": "糖果色高明度中饱和；同屏 3-4 色；白色高光和深色同色系影是体积感来源。",
 "structure": "胖容器语法：圆角 16-34px、两内影＋一外影（左上浅内影＋右下深内影＋大范围柔和外影）、粗描边可选；元素之间保持软糖般的间距。",
 "fonts": "圆润无衬线：Nunito / Baloo 2 / 站酷快乐体；字重 600-800。",
 "motion": "按压压缩 8% 再回弹（软陶手感）、漂浮轻晃、果冻入场。",
 "donts": "不要锐角、不要硬阴影、不要低饱和性冷淡色。",
 "material": "3D 黏土质感图标与插画（哑光软陶+柔光）；无锐利金属。 材质立场：黏土的体积感全靠那三个影子——外影给悬浮、双向内影给鼓胀，影子一丢形体就瘪；它是少数「靠影子塑造形体」而非「靠影子分层」的风格。",
 "color_variants": [
  {
   "name": "薄荷奶油",
   "colors": [
    {
     "h": "#EAF9F1",
     "name": "薄荷底",
     "use": "底"
    },
    {
     "h": "#6FD9A8",
     "name": "薄荷",
     "use": "主色"
    },
    {
     "h": "#FFD1DC",
     "name": "樱粉",
     "use": "辅色"
    },
    {
     "h": "#44514C",
     "name": "深苔",
     "use": "文字"
    }
   ]
  }
 ],
 "design_md": {
  "status": "none",
  "content_md": "",
  "sources": [],
  "fetched_at": "2026-10-25",
  "note": "已按要求评估 clay.css 是否构成成文规范，结论：不构成。依据：它是 Adrian Bece 的第三方 micro utility CSS 库（GitHub codeAdrian/clay.css，npm 包名 claymorphism-css），仅以 5 个 CSS 变量定义背景/圆角/三影公式，覆盖材质单维度，无色彩体系、排版、布局、动效、组件等章节；其文档回链 Malewicz 文章作为风格出处，但作者与命名者无隶属关系，是该风格的事实实现库而非官方规范；hype4 定义文章本身也是文章而非规范文档。故本卡 design_md 判 none，三影默认值仅作为参考数值进入提示词并标明出处。"
 }
};