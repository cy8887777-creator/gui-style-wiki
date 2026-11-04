/* 域真源：neubrutalism / cases — 由 build 维护，页面按需 script 加载；人工可编辑（对象字面量） */
window.DSW=window.DSW||{};window.DSW.card=window.DSW.card||{};window.DSW.card["neubrutalism"]=window.DSW.card["neubrutalism"]||{};
window.DSW.card["neubrutalism"]["cases"]={
 "real_cases": [
  {
   "name": "NN/g《Neobrutalism: Definition and Best Practices》",
   "desc": "本风格来源（权威定义稿）：尼尔森诺曼集团（NN/g）对新粗野主义的官方定义文章——给出判定特征（高饱和撞色、粗黑描边、实心错位硬影、直角）与最佳实践边界，是「neubrutalism」命名与判定的权威文本（实开验证 HTTP 200，标题吻合）。",
   "url": "https://www.nngroup.com/articles/neobrutalism/"
  },
  {
   "name": "Neobrutalism components (neobrutalism.dev)",
   "desc": "开源 React + Tailwind v4 组件库（shadcn/ui 基座，64 个组件），站名即新粗野主义宣言。实测 Button 默认自带实心错位硬投影，另设 No Shadow 变体作反证；Styling 页支持高饱和配色方案一键切换，色块组件如贴纸堆叠——风格的规范实现本体（实开验证 HTTP 200）。",
   "url": "https://www.neobrutalism.dev/"
  }
 ],
 "real_cases_evidence": "查证过程：web_search 1 次锁定候选（Gumroad、Figma Config、neubrutalism.dev）。① Gumroad：gumroad.com 与 www.gumroad.com 共 3 次 web_fetch 均在网络层失败（TypeError: fetch failed，未取回任何字节），无法实测当前版本，放弃。② Figma Config：config.figma.com 实测在线（HTTP 200，标题 \"Figma Config 2027 | May 25–27 in San Francisco\"），但为客户端渲染，抓取文本仅剩导航壳，描边/硬投影/直角等特征无法从返回内容指认，抓取限额内换路径取证未果，按\"特征可指认\"标准放弃，未收录。③ neobrutalism.dev：实测 4 页均 200（首页、/styling、/docs/button 等）；首页自述 \"Build bold neobrutalism layouts in minutes… 64 components… Tailwind v4\"（站名与自我描述直接指认风格）；/docs/button 提供 \"No Shadow\" 变体，反证默认 Button 自带投影；/styling 明示 \"Choose a color scheme with other styling options\"（高饱和调色板切换）。计 1 条，不凑数。计数说明：web_fetch 成功取回页面 5 次（另 3 次 Gumroad 请求网络失败未取回内容）；web_search 1 次。",
 "case_images": [
  {
   "img": "https://image.uisdc.com/wp-content/uploads/2025/06/uisdc-cy-20250626-2.webp",
   "page": "https://www.uisdc.com/neo-brutalism",
   "caption": "neobrutalism.dev 开源新粗野主义组件库（优设 UISDC）"
  },
  {
   "img": "https://image.uisdc.com/wp-content/uploads/2025/06/uisdc-cy-20250626-3.webp",
   "page": "https://www.uisdc.com/neo-brutalism",
   "caption": "Sepideh Yazdi 新粗野主义风格 UI 设计作品（优设 UISDC）"
  },
  {
   "img": "https://image.uisdc.com/wp-content/uploads/2025/06/uisdc-cy-20250626-5.webp",
   "page": "https://www.uisdc.com/neo-brutalism",
   "caption": "mux.com 新粗野主义风格官网设计（优设 UISDC）"
  }
 ],
 "lineage": "styles.csv #38（Neubrutalism）与 #54（糖果变体）合并；家族层与判别为补写待核验。",
 "confuse": [
  {
   "id": "web-brutalism",
   "txt": "网页粗野主义更乱更原生（默认样式、错位、反排版）；新粗野有工整描边与统一影"
  },
  {
   "id": "memphis-design",
   "txt": "孟菲斯全是曲线碎点故意不守秩序；新粗野全是直线直角"
  }
 ],
 "references": [
  {
   "title": "Neobrutalism: Definition and Best Practices",
   "url": "https://www.nngroup.com/articles/neobrutalism/",
   "type": "article"
  },
  {
   "title": "Neobrutalism 社区组件指南（非官方）",
   "url": "https://neobrutalism.com/",
   "type": "article"
  },
  {
   "title": "网页设计新趋势：叛逆粗犷的“新粗野主义”正流行",
   "url": "https://www.uweb.net.cn/zhishiku/jianzhanqushiyusheji/24726.html",
   "type": "article"
  }
 ]
};
