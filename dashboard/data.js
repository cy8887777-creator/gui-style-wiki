window.DSW_DATA = {
 "styles": [
  {
   "id": "swiss-style",
   "zh": "瑞士风格",
   "en": "Swiss Style / International Typographic Style",
   "family": "swiss-minimal",
   "era": "1950s",
   "mode": "both",
   "tags": [
    "网格",
    "大量留白",
    "禁渐变",
    "无阴影",
    "直角",
    "高对比"
   ],
   "summary": "源自 1950 年代瑞士的国际主义排版风格，是现代平面设计的基石。客观、秩序、数学般精确——网格是骨骼，留白是呼吸，信息自己说话。今天的企业官网、文档站和后台，审美源头基本都在这里。",
   "one": "瑞士风格（Swiss Style）：用看不见的网格统治一切的秩序美学——像一张 1950 年代的瑞士海报，冷静到极致。",
   "feel": "冷静、克制、一切对齐到看不见的网格上——像博物馆的展签，多一分装饰都是打扰。",
   "cover": {
    "t": "swiss",
    "bg": "#F7F5F0",
    "fg": "#141414",
    "ac": "#DA291C"
   },
   "visual": "一页白纸，几条黑字，一个红点。照片是黑白的，字号差距悬殊，所有元素咬合在 12 栏网格上，右缘故意不齐。没有阴影、没有渐变、没有圆角，只有版式本身的力度。",
   "origin": "1920 年代包豪斯与「新排版」运动的后代，1950 年代在瑞士巴塞尔与苏黎世成形（Müller-Brockmann、Ruder 确立网格系统），后成为全球企业与信息设计的默认语言。进入 GUI 时代后，它是文档站、企业官网与现代后台审美的直系祖先。",
   "confuse": [
    {
     "id": "minimalism",
     "txt": "极简做减法可以没有网格；瑞士必须有栏式网格与模块化结构"
    },
    {
     "id": "swiss-modernism-2",
     "txt": "2.0 是它的网页时代变体：字号更大、留白更狠，本质同源"
    }
   ],
   "structure": "12 栏网格统摄全页，模块化排版；大量留白；不对称但平衡；信息层级用位置与字号表达，不用装饰。",
   "fonts": "Helvetica Neue / Inter / 思源黑体——单一无衬线字族走天下，靠字重（400/700）与字号拉开层级；数字与正文同族。",
   "colors": [
    {
     "h": "#111111",
     "name": "墨黑",
     "use": "标题与正文"
    },
    {
     "h": "#FFFFFF",
     "name": "纸白",
     "use": "大面积底色"
    },
    {
     "h": "#DA291C",
     "name": "瑞士红",
     "use": "唯一强调色"
    }
   ],
   "colorNote": "整页只允许一个强调色：红色只给最重要的 5% 内容（关键动作、当前态、一个视觉锚点），出现第二次就贬值。",
   "type": "左对齐、右缘不齐（ragged right）；超大标题与极小注释的字号对比；禁居中排版。",
   "motion": "克制：150-250ms 的淡入与色彩过渡。页面如纸，不滑、不弹、不视差。",
   "donts": "不要装饰性图形、渐变、大圆角、居中排版、多于一个的强调色。",
   "material": "摄影用客观纪实风或几何抽象；图标细线统一；插画克制到近乎没有。",
   "best_for": [
    "企业官网",
    "文档站",
    "后台系统",
    "博物馆",
    "咨询报告"
   ],
   "avoid_for": [
    "儿童产品",
    "娱乐应用",
    "情感化品牌"
   ],
   "fp": {
    "圆角": "0-4px",
    "阴影": "无",
    "色数": "2-3",
    "渐变": "禁",
    "密度": "中低",
    "对齐": "左对齐"
   },
   "prompt": "【定位】用瑞士国际主义排版风格（Swiss Style）设计：一切对齐到 12 栏网格，如 1950 年代瑞士海报般冷静克制。\n【结构】严格网格分区、模块化排版、大量留白。\n【字体】Helvetica Neue / Inter 单一无衬线家族，仅靠字重（400/700）与字号拉层级。\n【颜色】白底 #FFFFFF、黑字 #111111、唯一强调红 #DA291C 只给最重要元素——出现第二次即贬值。\n【排版】左对齐、右缘不齐；超大标题与极小注释对比；禁居中。\n【质感】无质感——无纹理、无阴影、无装饰图形。\n【动效】克制，150-250ms 淡入；不要视差、不要弹跳、不要装饰性运动。\n【边界】适合文化机构、档案馆、设计感品牌；不适合儿童产品与娱乐应用。",
   "source": "csv",
   "lineage": "ui-ux-pro-max styles.csv #1（Minimalism & Swiss Style）提供机器层数据；家族层与判别参考设计史通识及《设计风小课》01 期。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "prompt_negative": "不要居中对齐；不要第二种字体；不要渐变与阴影；不要装饰性图标与插画；不要第三种颜色；不要圆角超过 2px；不要描边边框；不要动态背景；不要衬线字体。",
   "evolves_from": "bauhaus",
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/swiss-style/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/swiss-style/mobile.html",
     "device": "mobile"
    }
   ],
   "references": [
    {
     "title": "审美积累-No83 国际主义风格海报设计整理",
     "url": "https://www.xiaohongshu.com/discovery/item/680da731000000001d023e35",
     "type": "article"
    },
    {
     "title": "Geometric Sans / Swiss Airport 风格指南",
     "url": "https://designbycurio.com/zh/learn/geometric-sans-swiss-airport",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Inter 字体（瑞士风新怪诞体）",
     "url": "https://github.com/rsms/inter",
     "type": "字体"
    },
    {
     "name": "Swiss International Style 海报网页改编",
     "url": "https://github.com/teotimepacreau/Swiss-International-Style-Responsive/",
     "type": "模板"
    },
    {
     "name": "dsh-swiss-grid 瑞士网格排版工具",
     "url": "https://github.com/summersummer-liu/dsh-swiss-grid",
     "type": "工具"
    }
   ]
  },
  {
   "id": "neubrutalism",
   "zh": "新粗野主义",
   "en": "Neubrutalism",
   "family": "brutalist",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "直角",
    "实心影",
    "禁渐变",
    "高饱和",
    "高对比"
   ],
   "summary": "故意的「糙」：粗黑描边、实心硬阴影、生猛原色，像街头海报直接贴进了界面。它是反设计浪潮里长出的规则版——糙得有章法，丑得理直气壮，Gen Z 品牌和设计工具圈最爱的当代面孔。",
   "one": "新粗野主义（Neubrutalism）：把街头海报的糙劲搬进界面——描边像马克笔勾的，影子是一块错位的黑纸片。",
   "feel": "生猛、直给、玩世不恭——按钮看起来能「按进纸里」，颜色敢用三原色硬碰。",
   "cover": {
    "t": "brutal",
    "bg": "#FFF8E7",
    "fg": "#111111",
    "ac": "#FFDE59",
    "x2": "#FF5757"
   },
   "visual": "奶油底上贴满粗黑边框的色块：亮黄、正红、湖蓝互不相让；每个元素拖着一块不模糊的实心阴影，像贴纸没贴平；全直角，字重全部 700 起步。",
   "origin": "承自 1990s 网页粗野主义（反设计、原生 HTML 味），2020 年代初在 Gumroad、Figma 社区等设计圈变成有规则的潮流版：保留糙的态度，加上工整的描边与影。CSV 数据集中 #38 经典版与 #54 糖果变体两条并存。",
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
   "structure": "卡片化但去圆角：所有容器 3-4px 实线黑描边；元素之间用错位实心影制造层叠，间距反而规整。",
   "fonts": "Archivo Black / Space Grotesk / 站酷高端黑——几何粗黑体，字重 ≥700，大标题可以挤满格。",
   "colors": [
    {
     "h": "#FFDE59",
     "name": "亮黄",
     "use": "大块底色"
    },
    {
     "h": "#FF5757",
     "name": "正红",
     "use": "强调块与标签"
    },
    {
     "h": "#2196F3",
     "name": "湖蓝",
     "use": "次强调块"
    },
    {
     "h": "#111111",
     "name": "纯黑",
     "use": "描边与文字"
    }
   ],
   "colorNote": "平涂禁渐变；三原色互为邻居不打架靠黑描边分隔；黑色只做描边和文字，不做底。",
   "type": "左对齐为主，标题可以超大挤版；标签全大写或加粗短词；行距可以紧，留白不必多。",
   "motion": "hover 位移 4px + 投影同步变大（按钮按进纸里的手感）；弹窗可以硬切出场。不要缓动滑移、模糊渐显。",
   "donts": "不要渐变、不要模糊阴影、不要圆角超过 2px、不要柔和过渡。",
   "material": "扁平几何插画、粗描边图标、贴纸感小元素；照片可做双色调处理。",
   "best_for": [
    "Gen Z 品牌",
    "设计工具",
    "创意电商",
    "技术博客",
    "个人站"
   ],
   "avoid_for": [
    "奢侈品",
    "金融",
    "医疗",
    "政企"
   ],
   "fp": {
    "圆角": "0-2px",
    "阴影": "实心错位 4px",
    "色数": "3-4",
    "渐变": "禁",
    "字重": "≥700",
    "密度": "中高"
   },
   "prompt": "【定位】用新粗野主义（Neubrutalism）设计：像街头海报直接糊进屏幕——拒绝圆滑，拥抱生猛。\n【结构】硬边网格卡片裸露堆叠，3px 纯黑描边，元素互不融合、边界分明。\n【字体】Archivo Black / Space Grotesk 超粗标题配 Regular 正文，字重对比拉满，标题可溢出格子。\n【颜色】奶白底 #F5F0E8、纯黑 #000000 描边与文字、荧光点缀一色（柠黄 #FFD02F 或亮红 #FF4D00）只给主按钮与高亮块。\n【排版】左对齐硬边、行距紧凑、标签大写，不做对称。\n【质感】纯色块＋硬阴影（6px 6px 0 #000，零模糊）；按钮直角实心，徽章可做贴纸感。\n【动效】悬停时元素位移吃掉阴影即可；不要优雅缓动、不要渐变、不要发光。\n【边界】适合态度型品牌、活动页、作品集；不适合银行、医疗、企业后台。",
   "source": "csv",
   "lineage": "styles.csv #38（Neubrutalism）与 #54（糖果变体）合并；家族层与判别为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "prompt_negative": "不要渐变；不要圆角超过 4px；不要柔和模糊阴影（投影必须 0 模糊硬切）；不要玻璃拟态毛玻璃；不要细线弱对比描边；不要优雅过渡动画；不要莫兰迪低饱和色；不要真实照片大图；不要大量留白的性冷淡排版。",
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/neubrutalism/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/neubrutalism/mobile.html",
     "device": "mobile"
    }
   ],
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
   "references": [
    {
     "title": "Neobrutalism: Definition and Best Practices",
     "url": "https://www.nngroup.com/articles/neobrutalism/",
     "type": "article"
    },
    {
     "title": "Neobrutalism 官方组件库文档",
     "url": "https://neobrutalism.com/",
     "type": "official"
    },
    {
     "title": "网页设计新趋势：叛逆粗犷的“新粗野主义”正流行",
     "url": "https://www.uweb.net.cn/zhishiku/jianzhanqushiyusheji/24726.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Neubrutalism.dev 组件库（开源）",
     "url": "https://www.neubrutalism.dev/",
     "type": "组件库"
    },
    {
     "name": "neobrutalism-components（shadcn/ui 版组件）",
     "url": "https://github.com/ekmas/neobrutalism-components",
     "type": "组件库"
    },
    {
     "name": "Neo Brutalism UI Library（Figma）",
     "url": "https://www.figma.com/community/file/161394570823060953",
     "type": "Figma Kit"
    }
   ]
  },
  {
   "id": "glassmorphism",
   "zh": "玻璃拟态",
   "en": "Glassmorphism",
   "family": "glass-gloss",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "玻璃透明",
    "大圆角",
    "柔影",
    "渐变"
   ],
   "summary": "毛玻璃浮在彩色光之上：半透明磨砂面板、细白描边、背景大片高饱和渐变。层级靠「透」来表达——越重要越靠前越清晰。macOS 与 Windows 系统界面把它带成全球潮流。",
   "one": "玻璃拟态（Glassmorphism）：把界面做成一叠磨砂玻璃片——内容隔着玻璃看世界，光从后面透出来。",
   "feel": "轻盈、高级、水润——像起雾的玻璃上呵出一口气，后面藏着霓虹。",
   "cover": {
    "t": "glass",
    "bg": "#0A2540",
    "fg": "#7C3AED",
    "ac": "#FF1493"
   },
   "visual": "高饱和渐变打底（蓝紫粉），几块 60% 透明度的磨砂圆角面板浮在上面，边缘一圈细白高光；文字纯白，阴影极淡；景深来自模糊与透明度的叠加。",
   "origin": "苹果 2020 年 macOS Big Sur 与之后 Windows 11 Mica 把系统级毛玻璃普及；设计圈由 GlassUI 社区命名成派。物理隐喻是「多层玻璃板」，与拟物时代的仿真皮革不同，它模拟的是光学而非材质。",
   "confuse": [
    {
     "id": "liquid-glass",
     "txt": "液态玻璃是它的 2025 进化：玻璃会流动形变、折射光斑，不止静态磨砂"
    },
    {
     "id": "neumorphism",
     "txt": "新拟物靠光影凸起、同色系；玻璃拟态靠透明与模糊、彩色背景是必需品"
    }
   ],
   "structure": "多层堆叠：彩色渐变背景 → 磨砂玻璃面板（backdrop-filter: blur 10-20px）→ 内容；面板 1px 半透明白描边提亮边缘。",
   "fonts": "SF Pro / Inter / HarmonyOS Sans——系统无衬线为主，白色文字配大字重标题。",
   "colors": [
    {
     "h": "#0A2540",
     "name": "深海军蓝",
     "use": "渐变暗端"
    },
    {
     "h": "#7C3AED",
     "name": "电紫",
     "use": "渐变中段"
    },
    {
     "h": "#FF1493",
     "name": "桃粉",
     "use": "渐变亮端与光斑"
    },
    {
     "h": "#FFFFFF",
     "name": "白",
     "use": "玻璃描边与文字"
    }
   ],
   "colorNote": "背景渐变越跳，玻璃越好看；但正文文字必须落纯白或深色底上保对比度（4.5:1）。",
   "type": "居中与左对齐混用；标题大字重，正文 15px 上下；玻璃上的文字要加轻微投影防糊。",
   "motion": "面板悬浮微动、淡入 + 轻微上浮；模糊值可随滚动微调。不要大面积实时模糊（性能杀手）。",
   "donts": "不要在碎玻璃上放小字、不要超过 3 层玻璃叠、不要忘加描边（没描边的玻璃是雾）。",
   "material": "背景用抽象光斑、3D 抽象形体或高质量摄影；图标细线白色。",
   "best_for": [
    "现代 SaaS",
    "金融面板",
    "音乐播放器",
    "系统界面"
   ],
   "avoid_for": [
    "长文阅读",
    "性能敏感场景",
    "无障碍优先产品"
   ],
   "fp": {
    "圆角": "12-24px",
    "阴影": "柔影",
    "色数": "3+渐变",
    "模糊": "10-20px",
    "密度": "低",
    "透明度": "面板 10-30%"
   },
   "prompt": "【定位】用玻璃拟态（Glassmorphism）设计：界面浮在彩色光斑之上，元素是磨砂玻璃卡片。\n【结构】大圆角（24px）半透明卡片层叠，背景必须先铺高饱和渐变光斑（紫/蓝/粉）供玻璃折射。\n【字体】SF Pro / Inter，Semibold 标题配 Regular 正文，白色为主。\n【颜色】玻璃面 rgba(255,255,255,.15)＋1px 白 30% 描边＋背景模糊 20px；文字 #FFFFFF、辅文 rgba(255,255,255,.72)；点缀靠背景光斑，不新增色。\n【排版】左对齐为主，层级靠透明度与模糊差，留白充足。\n【质感】毛玻璃、折射高光、细白描边；图标线性白。\n【动效】悬浮上浮＋模糊增强 200ms；不要生硬切换、不要纯色不透明面板、不要重投影。\n【边界】适合音乐、天气、钱包等氛围型界面；不适合高密度数据表格与打印物料。",
   "source": "csv",
   "lineage": "styles.csv #3（Glassmorphism）提供指纹与色值；系统版本脉络（Big Sur / Win11）为补写待核验。",
   "gui_tier": "main",
   "platforms": [
    "web"
   ],
   "prompt_negative": "不要不透明白色面板；不要低饱和灰底；不要细小密集文字；不要深色沉重背景（背景必须是亮彩光斑）；不要直角；不要无背景模糊的假玻璃；不要大面积纯黑；不要黑色重阴影。",
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/glassmorphism/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/glassmorphism/mobile.html",
     "device": "mobile"
    }
   ],
   "case_images": [
    {
     "img": "https://js.design/special/img/frosted-glass-styles/1695804163870.png",
     "page": "https://js.design/special/article/frosted-glass-styles.html",
     "caption": "Windows Vista 毛玻璃桌面界面（即时设计 js.design）"
    },
    {
     "img": "https://js.design/special/img/frosted-glass-styles/1695804164530.png",
     "page": "https://js.design/special/article/frosted-glass-styles.html",
     "caption": "iOS 7 磨砂玻璃 Dock 与控制中心（即时设计 js.design）"
    },
    {
     "img": "https://js.design/special/img/frosted-glass-styles/1695804165125.png",
     "page": "https://js.design/special/article/frosted-glass-styles.html",
     "caption": "Apple Vision Pro 玻璃拟态空间界面（即时设计 js.design）"
    }
   ],
   "references": [
    {
     "title": "如何快速做出玻璃拟态风格设计？来看这篇超全面的教程！",
     "url": "https://pixso.cn/designskills/kuaisuzuobolinitai/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "CSS Glass 生成器",
     "url": "https://css.glass/",
     "type": "工具"
    },
    {
     "name": "Glass UI Generator",
     "url": "https://ui.glass/generator/",
     "type": "工具"
    }
   ],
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
   ]
  },
  {
   "id": "bento-grid",
   "zh": "Bento 网格",
   "en": "Bento Grid",
   "family": "grid-module",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "大圆角",
    "网格",
    "柔影",
    "大量留白"
   ],
   "summary": "像便当盒一样把内容分格装好：大小不一的圆角卡片拼成一张信息地图。苹果发布会页面把它推向全球——每格自成一格，合起来是一个产品故事。",
   "one": "Bento 网格（Bento Grid）：把界面装进便当盒——大格装主角，小格放佐料，一格一事。",
   "feel": "工整、饱满、一目了然——每格都圆头圆脑，信息再多也不乱。",
   "cover": {
    "t": "bento",
    "bg": "#F5F5F3",
    "fg": "#1D1D1F",
    "ac": "#0A84FF"
   },
   "visual": "浅灰底上一组圆角矩形模块：大格放主视觉，长条放说明，小方格放数据点；格与格之间 12-16px 等距；每格底色深浅不一，hover 会轻轻放大。",
   "origin": "名字来自日语便当盒的分区隐喻；2022-2023 年由 Apple 官网页面与 Linear 等产品页带火，CSV 中 #39/#53 两条同族变体并为一卡。它是网格系统在卡片时代的圆角化后代。",
   "confuse": [
    {
     "id": "swiss-style",
     "txt": "瑞士网格是排版骨架不装卡片；Bento 每格都是独立圆角容器"
    }
   ],
   "structure": "CSS Grid 异构拼格：先定 4-6 列骨架，跨行跨列造大小格；格间距统一 12-16px；重要内容占大格（视觉权重=面积）。",
   "fonts": "SF Pro Display / Inter / MiSans——系统无衬线；格内标题 18-22px，注释 12px。",
   "colors": [
    {
     "h": "#F5F5F3",
     "name": "暖灰白",
     "use": "页面底"
    },
    {
     "h": "#1D1D1F",
     "name": "近黑",
     "use": "文字与深色格"
    },
    {
     "h": "#0A84FF",
     "name": "苹果蓝",
     "use": "重点格与数据高亮"
    }
   ],
   "colorNote": "一格一主色，最多一两个彩色格做视觉锚点；格子底色深浅交替制造节奏，不要满屏同色。",
   "type": "格内左对齐；标题短句化；每格文字极简，超出就是挤。",
   "motion": "hover scale 1.02 + 阴影加深；入场时逐格淡入上浮（stagger 40ms）。不要飞入旋转。",
   "donts": "不要打破等距、不要一格塞多事、不要全部格子同大小（节奏感就没了）。",
   "material": "格内用真实截图、3D 渲染小图或抽象渐变；图标线性统一圆角风格。",
   "best_for": [
    "产品营销页",
    "个人主页",
    "功能总览",
    "数据摘要"
   ],
   "avoid_for": [
    "长文阅读",
    "复杂数据表格"
   ],
   "fp": {
    "圆角": "14-20px",
    "阴影": "柔影",
    "色数": "低饱和+1 强调",
    "密度": "中",
    "间距": "12-16px 等距",
    "对齐": "网格"
   },
   "prompt": "用 Bento 网格风格设计：CSS Grid 异构拼格布局，圆角 16px 的模块卡片，格间距统一 16px；大格放核心卖点、小格放辅助数据，一格一事；浅灰底 #F5F5F3，格子底色深浅交替，最多一个彩色强调格；hover 轻微放大 1.02 加柔影；入场逐格淡入。整体像 Apple 产品页的便当盒，工整饱满、信息地图一目了然。",
   "source": "csv",
   "lineage": "styles.csv #39 与 #53 合并（同族两变体）；Apple 官网脉络为补写待核验。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/03/98961/98961-2237022-20260603104241.jpeg",
     "page": "https://artdesign.org.cn/article/view/id/98961",
     "caption": "Apple Events 发布会 Bento 卡片式幻灯片（艺术与设计 artdesign.org.cn）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/03/98961/98961-2237027-20260603104241.jpeg",
     "page": "https://artdesign.org.cn/article/view/id/98961",
     "caption": "Diagram 官网 Bento 网格布局（艺术与设计 artdesign.org.cn）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/03/98961/98961-2237031-20260603104241.jpeg",
     "page": "https://artdesign.org.cn/article/view/id/98961",
     "caption": "Iconwerk 图标站 Bento 网格排版（艺术与设计 artdesign.org.cn）"
    }
   ],
   "references": [
    {
     "title": "Web Design Trends 2026: Glassmorphism, Bento Grids & More",
     "url": "https://theplusaddons.com/blog/web-design-trends-2026/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "BentoGrids 灵感库",
     "url": "https://bentogrids.com/",
     "type": "模板"
    }
   ],
   "color_variants": [
    {
     "name": "暗色 Bento",
     "colors": [
      {
       "h": "#111214",
       "name": "墨黑",
       "use": "底"
      },
      {
       "h": "#1C1E22",
       "name": "深灰",
       "use": "卡面"
      },
      {
       "h": "#FFFFFF",
       "name": "白",
       "use": "主文字"
      }
     ]
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/bento-grid/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/bento-grid/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "cassette-futurism",
   "zh": "卡带未来主义",
   "en": "Cassette Futurism",
   "family": "retrofuture",
   "era": "1970s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "直角",
    "高对比",
    "禁渐变",
    "霓虹发光"
   ],
   "summary": "七八十年代科幻片想象出来的未来：绿字显像管、米色塑料壳、拨杆旋钮、压字标签。它不是「那时的未来」，而是「那时的人眼中的未来」——Alien 号飞船的控制台，今天终端美学的直系祖先。",
   "one": "卡带未来主义（Cassette Futurism）：像老科幻片的飞船控制台——显像管绿字、米色塑料面板、一格一格的仪表。",
   "feel": "笨重、可靠、按钮按下去会咔哒响——未来感来自磁带和显像管，而不是触摸屏。",
   "cover": {
    "t": "console",
    "bg": "#D8CFC0",
    "fg": "#74FF9A",
    "ac": "#FFB23E"
   },
   "visual": "米色塑料外壳拼成的控制台，黑底显像管屏幕上荧光绿等宽字一行行滚出；琥珀色与铁锈色的条纹标签压在面板上；全大写缩写、编号、时间码；红色只出现在警示灯上。",
   "origin": "视觉母题来自 1970-80 年代科幻美术（《异形》Nostromo 号、《2001》Discovery 号），「Cassette Futurism」一词由爱好者社区命名。它是复古未来家族里最「工程」的一支：CRT 终端 + 航天面板 + 消费电子塑料壳。今天终端风、复古科技主题站的直系源头。",
   "confuse": [
    {
     "id": "hud-fui",
     "txt": "HUD 是全息透明线框、未来已来；卡带未来是实体面板、未来还没无线化"
    },
    {
     "id": "terminal-aesthetic",
     "txt": "终端风只有屏幕内黑底绿字；卡带未来连外壳面板仪表一起做"
    }
   ],
   "structure": "界面拼成一块块硬件模块：屏幕区、按键区、标签区；信息按仪表盘逻辑排——全大写缩写（NAV/PWR/SYS）、编号、一格一格的条形读数。",
   "fonts": "VT323 / Departure Mono / IBM Plex Mono / Courier——等宽像素感字体，屏幕内必须等宽。",
   "colors": [
    {
     "h": "#74FF9A",
     "name": "荧光绿",
     "use": "显像管文字与读数"
    },
    {
     "h": "#FFB23E",
     "name": "琥珀",
     "use": "标签与警示条"
    },
    {
     "h": "#D8CFC0",
     "name": "米色塑料",
     "use": "外壳面板"
    },
    {
     "h": "#141610",
     "name": "屏幕黑",
     "use": "CRT 底色"
    },
    {
     "h": "#C0392B",
     "name": "警示红",
     "use": "只给警示灯"
    }
   ],
   "colorNote": "屏幕内只有荧光绿（或琥珀单色）+ 黑底；外壳米灰中性；红色是警示专用色，绝不装饰。",
   "type": "屏幕内全大写、等宽、行距紧凑像逐行打印；标签压字（凸版感）配小编号。",
   "motion": "打字机逐字输出、按帧步进刷新、开机闪烁、切换时的雪花噪点。绝对不要顺滑缓动。",
   "donts": "不要霓虹粉紫、不要毛玻璃、不要渐变光晕、不要圆润扁平卡片。",
   "material": "扫描线、噪点、暗角、辉光；拨杆旋钮螺丝等拟物小控件可点缀（不必真拟物）。",
   "best_for": [
    "开发者工具",
    "游戏 UI",
    "复古科技主题",
    "音乐视觉"
   ],
   "avoid_for": [
    "医疗",
    "儿童",
    "大众消费产品"
   ],
   "fp": {
    "圆角": "0-6px",
    "阴影": "硬边",
    "色数": "单色屏+米灰",
    "渐变": "禁",
    "字体": "等宽",
    "密度": "高"
   },
   "prompt": "用卡带未来主义（Cassette Futurism）风格设计：界面拼成七八十年代科幻片飞船控制台——米色塑料面板 #D8CFC0、黑底显像管屏幕、荧光绿 #74FF9A 等宽像素字体（VT323 / IBM Plex Mono）；信息按仪表盘排：全大写缩写 NAV/PWR/SYS、编号、时间码、条形读数；琥珀色 #FFB23E 压字标签，红色只给警示灯；加扫描线、轻微辉光、暗角；动效用打字机逐字与步进刷新，不要顺滑缓动；不要霓虹粉紫、毛玻璃、渐变光晕和圆润扁平卡片。",
   "source": "known",
   "lineage": "家族层与提示词参考《设计风小课》02 期风格卡；CSV #11 Retro-Futurism 为同家族另一支（80s 霓虹合成器），已互设易混淆。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2023/03/uisdc-tk-20230312-1-2.jpg",
     "page": "https://www.uisdc.com/space-age-design",
     "caption": "《2001太空漫游》飞船控制台，卡带未来主义美学源头（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2023/03/uisdc-tk-20230312-1-36.jpg",
     "page": "https://www.uisdc.com/space-age-design",
     "caption": "千禧年电子产品广告中的复古未来界面（优设 UISDC）"
    }
   ],
   "references": [
    {
     "title": "Retro-Futuristic UI Gallery（复古未来 UI 灵感库）",
     "url": "https://github.com/Imetomi/retro-futuristic-ui-design",
     "type": "official"
    },
    {
     "title": "Transparent Sony Walkman Concept merges Blade Runner style with Retro Cassette Nostalgia",
     "url": "https://www.yankodesign.com/2025/06/23/transparent-sony-walkman-concept-merges-blade-runner-style-with-retro-cassette-nostalgia/",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "琥珀磷光 CRT 终端",
     "colors": [
      {
       "h": "#FF6A00",
       "name": "主琥珀",
       "use": "磷光文字与发光主色"
      },
      {
       "h": "#994400",
       "name": "暗琥珀",
       "use": "次级文字"
      },
      {
       "h": "#331A00",
       "name": "深棕",
       "use": "边框与分隔线"
      }
     ],
     "src": "doc"
    },
    {
     "name": "LCD 绿灰监视屏",
     "colors": [
      {
       "h": "#4A5A3A",
       "name": "LCD 灰绿",
       "use": "屏幕背景渐变浅端"
      },
      {
       "h": "#354525",
       "name": "LCD 深绿",
       "use": "屏幕背景渐变深端"
      },
      {
       "h": "#1A2A10",
       "name": "墨绿",
       "use": "LCD 文字"
      },
      {
       "h": "#E8E8E8",
       "name": "外壳浅灰",
       "use": "机身塑料高光"
      },
      {
       "h": "#A0A0A0",
       "name": "外壳中灰",
       "use": "机身塑料暗部"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "Retro-Futuristic UI Gallery",
     "url": "https://github.com/Imetomi/retro-futuristic-ui-design",
     "type": "素材"
    },
    {
     "name": "VT323 CRT 终端字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/vt323",
     "type": "字体"
    },
    {
     "name": "vault66-crt-effect",
     "url": "https://github.com/mdombrov-33/vault66-crt-effect",
     "type": "组件库"
    },
    {
     "name": "Retro Design System（53 套复古 HTML/CSS 主题）",
     "url": "https://github.com/NovusGFX/retro-design-system",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "y2k",
   "zh": "Y2K 千禧风",
   "en": "Y2K Aesthetic",
   "family": "neon-nostalgia",
   "era": "2000s",
   "mode": "both",
   "tags": [
    "渐变",
    "玻璃透明",
    "高饱和",
    "大圆角",
    "铬金属"
   ],
   "summary": "千禧年前后对未来数字生活的想象：铬金属、气泡、糖果色渐变、亮晶晶的一切。手机屏幕还是单色的，人们对 2000 年的想象却已经闪着银光——今天它成了 Gen Z 的复古滤镜。",
   "one": "Y2K 千禧风（Y2K Aesthetic）：1999 年想象出的 2000 年——铬金属气泡、糖果渐变，什么都亮晶晶。",
   "feel": "甜、闪、乐观到冒泡——像新拆封的翻盖手机和第一台 iMac 的糖壳。",
   "cover": {
    "t": "y2k",
    "bg": "#B7C9E8",
    "fg": "#C0C0C0",
    "ac": "#FF69B4",
    "x2": "#00FFFF"
   },
   "visual": "银蓝到粉的金属渐变打底，气泡按钮鼓鼓发亮，星星闪光贴纸散落；字形圆润带高光边；一切都在反光——塑料、铬、果冻。",
   "origin": "1997-2004 年间科技乐观主义的产物：iMac G3 糖壳、诺基亚气泡界面、 MTV 铬金属 logo。Y2K 本指千年虫，后变成整套美学标签，2010s 末由时尚圈与 Gen Z 网络文化复兴。它是「乐观的复古未来」：不怀旧机械，怀旧的是对数字时代的憧憬。",
   "confuse": [
    {
     "id": "vaporwave",
     "txt": "蒸汽波怀旧且丧、低保真、有疏离感；Y2K 乐观且闪、高光泽、糖分足"
    },
    {
     "id": "synthwave",
     "txt": "合成器浪潮是 80s 夜与霓虹直线；Y2K 是 00s 昼与糖果气泡曲线"
    }
   ],
   "structure": "自由布局为主：圆形与胶囊容器、浮动气泡、闪光贴纸层；不做严格网格，怎么甜怎么来。",
   "fonts": " round型无衬线（VAG Rounded / 站酷快乐体）配铬金属渐变字效；数字用 LED 风格。",
   "colors": [
    {
     "h": "#FF69B4",
     "name": "泡泡粉",
     "use": "主情绪色"
    },
    {
     "h": "#00FFFF",
     "name": "电子青",
     "use": "高光与描边"
    },
    {
     "h": "#C0C0C0",
     "name": "铬银",
     "use": "金属质感与字面"
    },
    {
     "h": "#9400D3",
     "name": "深紫",
     "use": "渐变收尾"
    }
   ],
   "colorNote": "糖果色 + 金属色两套并行：底色走粉青渐变，字与按钮走铬金属；饱和度全线拉高不调低。",
   "type": "圆润、可以微倾斜；重要文字加白色高光边或铬渐变填充。",
   "motion": "气泡浮动、闪光闪烁、按钮按下回弹（果冻感）；光泽扫过效果。",
   "donts": "不要暗沉色、不要直角硬边、不要性冷淡灰。",
   "material": "3D 泡泡、星星贴纸、透明果冻块；照片加偏光闪光滤镜。",
   "best_for": [
    "Gen Z 品牌",
    "时尚美妆",
    "音乐娱乐",
    "派对活动"
   ],
   "avoid_for": [
    "企业服务",
    "医疗金融",
    "严肃内容"
   ],
   "fp": {
    "圆角": "全圆",
    "阴影": "柔光晕",
    "色数": "4+ 渐变",
    "渐变": "必需",
    "质感": "铬+果冻",
    "密度": "中"
   },
   "prompt": "【定位】用 Y2K 千禧美学设计：科技乌托邦梦醒前的乐观——铬金属、气泡、半透明科技壳。\n【结构】圆形与胶囊容器、弧形分区、贴纸式元素自由叠放。\n【字体】银灰立体字或 Poppins / Baloo 圆几何体，标题可上铬渐变。\n【颜色】电光蓝 #4D7FFF、糖果粉 #FF7BCA、银白金属渐变 #E8ECF2→#B8C4D4；高光要金属反光感。\n【排版】居中或大字弧排，允许字距夸张。\n【质感】铬金属渐变、透明塑料、气泡、闪光星标、液态高光。\n【动效】闪光划过、气泡漂浮；不要暗黑赛博的脏旧感、不要阴森恐怖。\n【边界】适合潮流品牌、音乐活动、美妆 youth 线；不适合政务与严肃金融。",
   "source": "csv",
   "lineage": "styles.csv #40（Y2K Aesthetic）提供色值与关键词；iMac/诺基亚脉络为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "prompt_negative": "不要暗色主背景；不要哥特恐怖元素；不要纯扁平无质感；不要等宽终端字体；不要低对比灰字；不要极简性冷淡排版；不要做旧真实老照片当主视觉。",
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2025/11/fd67cbd554cc88e2363f5cf6924ea30b.webp",
     "page": "https://www.uisdc.com/y2k-ai-design",
     "caption": "1998 年苹果官网的线框风格与高纯度配色（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2025/11/905afd04e9c25024304ca954fee6b4a8.webp",
     "page": "https://www.uisdc.com/y2k-ai-design",
     "caption": "微软与苹果千禧年图标的仿生透明质感（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2025/11/b5bfc8bb4228810d42be79472817e8ac.webp",
     "page": "https://www.uisdc.com/y2k-ai-design",
     "caption": "千禧年 App 图标与当代 AI 仿生图标对比（优设 UISDC）"
    }
   ],
   "references": [
    {
     "title": "Y2K aesthetic for web design projects: Everything you need to know",
     "url": "https://webflow.com/blog/y2k-aesthetic",
     "type": "article"
    },
    {
     "title": "Y2K Web Design: Chrome, Pixels and Sparkles in CSS",
     "url": "https://theplusaddons.com/blog/y2k-web-design/",
     "type": "article"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/y2k/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/y2k/mobile.html",
     "device": "mobile"
    }
   ],
   "color_variants": [
    {
     "name": "银紫",
     "colors": [
      {
       "h": "#E8ECF2",
       "name": "银白",
       "use": "底与金属"
      },
      {
       "h": "#9D4EDD",
       "name": "电紫",
       "use": "主色"
      },
      {
       "h": "#FF7BCA",
       "name": "糖果粉",
       "use": "点缀"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "Y2K 复古未来登录页模板（retro-future form）",
     "url": "https://github.com/puikinsh/login-forms",
     "type": "模板"
    },
    {
     "name": "Michroma 千禧科技显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/michroma",
     "type": "字体"
    }
   ]
  },
  {
   "id": "pixel-art-ui",
   "zh": "像素风",
   "en": "Pixel Art UI",
   "family": "neon-nostalgia",
   "era": "1980s",
   "mode": "both",
   "tags": [
    "像素",
    "直角",
    "高饱和",
    "等宽字"
   ],
   "summary": "8-bit 游戏机留下的视觉语言：一切由看得见的方块拼成，颜色数得清，边缘是锯齿。它把「低清」做成一种骄傲——indie 游戏和复古主题站永远的第一选择。",
   "one": "像素风（Pixel Art UI）：把界面画在方格纸上——每个点都看得见，颜色一只手数得过来。",
   "feel": "酥脆、复古、机器 pudding——像小时候攥着手柄的马达声和雪花屏。",
   "cover": {
    "t": "pixel",
    "bg": "#1A1A2E",
    "fg": "#39FF14",
    "ac": "#FF00FF"
   },
   "visual": "深蓝夜色底上一格格亮色方块拼出的图案：青、品红、荧光绿在有限色板里跳动；边框是像素阶梯；字体像街机屏上的点阵字。",
   "origin": "FC/MD/SFC 时代硬件限制的直接产物：调色板 16-64 色、分辨率 256×224。90 年代 3D 化后被淘汰，2000s 起 indie 游戏复兴使其变成自觉的美学选择——今天的像素风是「精确的低清」，每颗像素都是摆好的。",
   "confuse": [
    {
     "id": "cassette-futurism",
     "txt": "卡带未来是 CRT 屏幕上的连续荧光；像素风是方块拼图，锯齿是身份"
    }
   ],
   "structure": "一切对齐到像素网格：按钮、窗口、进度条都是像素画的矩形；信息用图标+短句，像游戏菜单。",
   "fonts": "Press Start 2P / Fusion Pixel / Zpix——点阵位图字体，中文用 12px 像素字。",
   "colors": [
    {
     "h": "#1A1A2E",
     "name": "夜蓝",
     "use": "底色"
    },
    {
     "h": "#39FF14",
     "name": "荧光绿",
     "use": "高亮与选中"
    },
    {
     "h": "#FF00FF",
     "name": "品红",
     "use": "稀有与强调"
    }
   ],
   "colorNote": "色板限定（16-32 色模拟）；同色系至少 3 阶用于「抖动」过渡，不引渐变。",
   "type": "点阵字体禁平滑缩放；行距紧凑；关键信息全大写+闪烁光标。",
   "motion": "帧步进（无缓动）、闪烁光标、8-bit 音效配合的跳帧动画；转场硬切。",
   "donts": "不要平滑曲线、不要模糊阴影、不要抗锯齿。",
   "material": "像素画图标与角色；背景可用抖动渐变（dithering）而非真渐变。",
   "best_for": [
    "indie 游戏",
    "复古主题",
    "音乐游戏",
    "创意市集"
   ],
   "avoid_for": [
    "企业服务",
    "长文阅读",
    "无障碍优先"
   ],
   "fp": {
    "圆角": "0（锯齿）",
    "阴影": "像素阶梯",
    "色数": "≤32 色板",
    "渐变": "禁（用抖动）",
    "字体": "点阵",
    "密度": "中"
   },
   "prompt": "用像素风（Pixel Art UI）设计：一切元素对齐像素网格，方块拼图、锯齿边缘；限定 16-32 色复古色板（夜蓝底 #1A1A2E、荧光绿 #39FF14、品红 #FF00FF）；点阵字体（Press Start 2P / Zpix），中文 12px 像素字；渐变用抖动色块模拟而不是平滑渐变；动画按帧步进、硬切转场，配 8-bit 音效；不要平滑曲线、模糊阴影和抗锯齿。",
   "source": "csv",
   "lineage": "styles.csv #52（Pixel Art）提供指纹；游戏史脉络为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://js.design/special/img/pixelated-style/C04591C8.png",
     "page": "https://js.design/special/article/pixelated-style.html",
     "caption": "像素风界面示例（即时设计 js.design）"
    },
    {
     "img": "https://js.design/special/img/pixelated-style/ED0E1A78.png",
     "page": "https://js.design/special/article/pixelated-style.html",
     "caption": "插画像素化后的复古游戏质感（即时设计 js.design）"
    },
    {
     "img": "https://js.design/special/img/pixelated-style/75B49035.png",
     "page": "https://js.design/special/article/pixelated-style.html",
     "caption": "像素画绘制与调色板案例（即时设计 js.design）"
    }
   ],
   "references": [
    {
     "title": "像素风图标如何设计？3个步骤即可掌握！",
     "url": "https://js.design/special/article/pixel-wind-icon-design.html",
     "type": "article"
    },
    {
     "title": "Pixel Portfolio（像素风个人网站开源项目）",
     "url": "https://github.com/jonbrown66/pixel-portfolio",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Lospec 像素调色板库",
     "url": "https://lospec.com/palette-list",
     "type": "素材"
    }
   ],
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
  },
  {
   "id": "neumorphism",
   "zh": "新拟物",
   "en": "Neumorphism / Soft UI",
   "family": "skeuomorph",
   "era": "2020s",
   "mode": "light",
   "tags": [
    "柔影",
    "小圆角",
    "低饱和"
   ],
   "summary": "从同色表面里「挤」出来的凸起与凹陷：整个界面像一块软橡皮泥，控件不是贴上去的，是从材质里长出来的。2020 年度现象级风格——美得惊人，也把可访问性争议摆上台面。",
   "one": "新拟物（Neumorphism）：界面是一块软橡皮泥——按钮不是画上去的，是从表面里轻轻挤出来的。",
   "feel": "安静、软糯、摸得到的安静——像肥皂盒上嵌着的开关。",
   "cover": {
    "t": "neu",
    "bg": "#E8EBF0",
    "fg": "#5B6472",
    "ac": "#4A90D9"
   },
   "visual": "浅灰蓝的单一底色上，圆形和胶囊微微凸起（左上白高光+右下深影）或凹陷（反向双影）；没有边界线，没有强对比，一切靠光影的微妙差；点缀一两个低饱和强调色。",
   "origin": "2020 年由乌克兰设计师 Alexander Plyuto 的 dribbble 作品引爆，名字是「新拟物主义」——继承拟物的材质隐喻，但抛弃了皮革木纹的仿真，只保留「光影塑造形体」这一件事。因对比度普遍达不到 WCAG，逐渐退潮为局部点缀，CSV #19 Soft UI Evolution 是它的改良分支。",
   "confuse": [
    {
     "id": "glassmorphism",
     "txt": "新拟物同色系靠光影；玻璃拟态彩色背景靠透明模糊"
    },
    {
     "id": "skeuomorphism",
     "txt": "经典拟物仿真材质纹理；新拟物只有一种材质——同色软表面"
    }
   ],
   "structure": "单色表面 + 浮起层：控件与底同色，靠双向阴影（左上光 / 右下影）造体积；信息层级弱，靠位置与大小。",
   "fonts": "Inter / SF Pro——中性无衬线；文字颜色必须比表面深两档以上保可读。",
   "colors": [
    {
     "h": "#E8EBF0",
     "name": "雾灰蓝",
     "use": "唯一表面色"
    },
    {
     "h": "#FFFFFF",
     "name": "高光白",
     "use": "左上光源"
    },
    {
     "h": "#A3ADC2",
     "name": "影灰",
     "use": "右下投影"
    },
    {
     "h": "#4A90D9",
     "name": "雾蓝",
     "use": "选中态点缀"
    }
   ],
   "colorNote": "全界面一个表面色系（明度差 ±10% 内变体）；强调色只做状态指示，不做大面积。",
   "type": "居中构图常见；字号偏小是这个流派的通病——执行时自觉放大一档。",
   "motion": "按压时凹陷（阴影反向）、松开回弹；轻柔 200ms；像按真实的硅胶。",
   "donts": "不要彩色大面积、不要硬边框、不要深色模式直接套（光影逻辑会崩）。",
   "material": "无纹理；控件本身即装饰；插画用同色系浮雕感。",
   "best_for": [
    "健康冥想",
    "智能家居面板",
    "音乐播放器",
    "概念演示"
   ],
   "avoid_for": [
    "数据密集后台",
    "无障碍优先",
    "深色模式"
   ],
   "fp": {
    "圆角": "12-20px",
    "阴影": "双向柔影",
    "色数": "1 色系+1 强调",
    "对比": "低于 WCAG（慎用）",
    "密度": "低",
    "边界": "无边框"
   },
   "prompt": "用新拟物（Neumorphism）风格设计：整体单一浅灰蓝表面 #E8EBF0，所有控件与底同色，靠双向阴影造体积——左上白色高光、右下深灰投影（box-shadow: -5px -5px 12px #fff, 5px 5px 12px #A3ADC2）；圆角 14px，无边框；按压时阴影反向制造凹陷感；低饱和点缀色 #4A90D9 只做选中态；文字加深两档保可读；不要彩色大面积、硬边框与深色模式。",
   "source": "csv",
   "lineage": "styles.csv #2（Neumorphism）与 #19（Soft UI Evolution）合并参考；起源脉络为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2020/03/uisdc-nw-20200317-1.jpg",
     "page": "https://www.uisdc.com/neumorphism-landing",
     "caption": "Alexander Plyuto 新拟物手机银行原作（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2020/03/uisdc-nw-20200317-3.jpg",
     "page": "https://www.uisdc.com/neumorphism-landing",
     "caption": "轻拟物与新拟物卡片对比（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2020/03/uisdc-nw-20200317-4.jpg",
     "page": "https://www.uisdc.com/neumorphism-landing",
     "caption": "新拟物化浅色版控件规范（优设 UISDC）"
    }
   ],
   "references": [
    {
     "title": "2020 年最火的新拟物化设计趋势，快来了解下！",
     "url": "https://www.uisdc.com/2020-neumorphism",
     "type": "article"
    }
   ],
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
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/neumorphism/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/neumorphism/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Neumorphism.io 软阴影生成器",
     "url": "https://neumorphism.io/",
     "type": "工具"
    },
    {
     "name": "Neumorphism UI（Themesberg）",
     "url": "https://github.com/themesberg/neumorphism-ui",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "vaporwave",
   "zh": "蒸汽波",
   "en": "Vaporwave",
   "family": "neon-nostalgia",
   "era": "2010s",
   "mode": "dark",
   "tags": [
    "渐变",
    "霓虹发光",
    "拼贴",
    "高饱和"
   ],
   "summary": "对 80-90 年代消费主义的隔雾回望：粉青日落、罗马雕像、日文假名、VHS 噪点。它不复古任何具体年代，复古的是「记忆失真的感觉」——网络亚文化里长出的第一套完整美学。",
   "one": "蒸汽波（Vaporwave）：像午夜里记不清的旧广告——粉青日落里立着罗马雕像，一切都有雪花的噪点。",
   "feel": "迷离、疏离、又甜又丧——深夜商场打烊后的喷泉池底。",
   "cover": {
    "t": "vapor",
    "bg": "#2B1055",
    "fg": "#01CDFE",
    "ac": "#FF71CE",
    "x2": "#FFDE59"
   },
   "visual": "粉紫到青的日落渐变，一轮条纹太阳沉向透视网格地平线；罗马柱或雕像剪影，希腊式半身像配上 Windows 95 弹窗；日文片假名飘在雾里；整体蒙着一层 VHS 色散。",
   "origin": "2010 年代初从 Network Music / chillwave 分化出的网络亚文化，音乐上减速 80s 欧陆舞曲，视觉上拼贴 80-90 年代 mall 文化、日系电脑广告与古典雕塑。它与 Synthwave 同源不同志：Synthwave 致敬 80s 动作片，Vaporwave 解构消费主义。CSV #45 记录了它的 GUI 变体。",
   "confuse": [
    {
     "id": "synthwave",
     "txt": "合成器浪潮是 80s 夜街与跑车，直线霓虹、有速度感；蒸汽波是雾中记忆，雕像网格、有失重感"
    },
    {
     "id": "y2k",
     "txt": "Y2K 闪且乐观；蒸汽波蒙尘且疏离"
    }
   ],
   "structure": "拼贴式自由布局：雕像、网格地平线、弹窗、假名各占一层，前后景叠出梦境空间感；不守栅格。",
   "fonts": "未来感衬线（Times 斜体）+ 日文假名 + 90s 系统字混排——字体本身就是拼贴素材。",
   "colors": [
    {
     "h": "#FF71CE",
     "name": "蒸汽粉",
     "use": "天空与光晕"
    },
    {
     "h": "#01CDFE",
     "name": "-electric青",
     "use": "网格线与描边"
    },
    {
     "h": "#B967FF",
     "name": "雾紫",
     "use": "渐变过渡"
    },
    {
     "h": "#05FFA1",
     "name": "薄荷绿",
     "use": "点缀文字"
    }
   ],
   "colorNote": "粉-紫-青三色渐变是身份证；黑底版本保留同样色相但压暗明度；金色只给雕像。",
   "type": "可斜排、可镜像、可描边发光；日文假名做装饰性排布。",
   "motion": "缓慢漂移、色相偏移（hue-rotate）、VHS 色散抖动；一切动效都该像信号不好。",
   "donts": "不要高清锐利、不要高对比小字、不要现代圆角卡片。",
   "material": "罗马雕像、棕榈树剪影、旧电脑 GUI 截图、海底或夕阳照片——全部蒙雾处理。",
   "best_for": [
    "音乐厂牌",
    "夜店活动",
    "潮流服饰",
    "艺术项目"
   ],
   "avoid_for": [
    "企业工具",
    "电商转化页",
    "无障碍场景"
   ],
   "fp": {
    "圆角": "无规则",
    "阴影": "辉光",
    "色数": "3-4 渐变",
    "渐变": "必需",
    "质感": "VHS 噪点",
    "密度": "中"
   },
   "prompt": "【定位】用蒸汽波（Vaporwave）设计：80/90 年代商场与早期电脑的迷幻标本——石膏像、霓虹网格、VHS 噪点。\n【结构】中心对称构图，分区用 Win98 式窗口框或渐变天空带，元素可自由叠贴。\n【字体】日文假名/汉字混排＋Times 拉丁斜体＋大写衬线，标题可拉伸变形。\n【颜色】霓虹粉 #FF71CE、青 #01CDCD、紫 #B967FF 配深紫夜空底 #210124；饱和度拉满，不做调和。\n【排版】居中为主，字距拉开，允许 90° 竖排与镜像。\n【质感】VHS 扫描线、色差故障、大理石雕像、棕榈剪影、早期 3D 网格地面。\n【动效】缓慢滚动与 glitch 抖动；不要干净的扁平化、不要现代圆角卡片、不要柔和马卡龙色。\n【边界】适合音乐活动、潮流快闪、艺术项目；不适合企业官网与生产力工具。",
   "source": "csv",
   "lineage": "styles.csv #45（Vaporwave）提供色值；亚文化脉络为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "prompt_negative": "不要白色干净底；不要现代圆角卡片与阴影；不要马卡龙低饱和色；不要现代无衬线做主标题；不要商务真实照片；不要克制留白排版；不要漏掉网格/雕像/石膏像等标志物。",
   "evolves_from": "synthwave",
   "references": [
    {
     "title": "4G初代网民用蒸汽波来怀旧的“丑设计”，凭什么火了10年？",
     "url": "https://www.zhisheji.com/toutiao/1597882.html",
     "type": "article"
    },
    {
     "title": "蒸汽波风格画板（案例合集）",
     "url": "https://huaban.com/boards/76682974",
     "type": "article"
    },
    {
     "title": "Mallwave 模态窗 · 蒸汽波 UI 组件资源",
     "url": "https://www.colorosse.com/zh-hans/assets/2d/ui/mallwave-modals",
     "type": "article"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/vaporwave/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/vaporwave/mobile.html",
     "device": "mobile"
    }
   ],
   "color_variants": [
    {
     "name": "日落",
     "colors": [
      {
       "h": "#1A1B41",
       "name": "深蓝夜",
       "use": "底"
      },
      {
       "h": "#FF9E64",
       "name": "落日橙",
       "use": "渐变上"
      },
      {
       "h": "#FF5E8A",
       "name": "霞粉",
       "use": "渐变下"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "aesthetic-css 蒸汽波 CSS 框架",
     "url": "https://github.com/torch2424/aesthetic-css",
     "type": "组件库"
    },
    {
     "name": "98.css",
     "url": "https://github.com/jdan/98.css",
     "type": "组件库"
    },
    {
     "name": "Windows 98 图标库",
     "url": "https://win98icons.alexmeub.com/",
     "type": "图标"
    }
   ],
   "case_images": [
    {
     "img": "../assets/cases/vaporwave/vaporwave-5.jpg",
     "page": "https://poolsuite.net/",
     "caption": "Poolsuite 网页音乐播放器：粉色底上的复古拟物窗体、像素图标 Dock 与系统栏，90s 蒸汽波度假感"
    },
    {
     "img": "../assets/cases/vaporwave/vaporwave-6.jpg",
     "page": "https://luckymaomi.github.io/ui/styles/vaporwave/",
     "caption": "霓虹复古风格页 Hero 卡：粉紫青落日渐变、网格地平线与高饱和霓虹色板"
    }
   ]
  },
  {
   "id": "hud-fui",
   "zh": "HUD / 科幻 FUI",
   "en": "HUD / Sci-Fi FUI",
   "family": "scifi-fui",
   "era": "2010s",
   "mode": "dark",
   "tags": [
    "霓虹发光",
    "等宽字",
    "直角",
    "高对比",
    "禁渐变"
   ],
   "summary": "钢铁侠面罩里的那层光：全息线框、战术标注、旋转的环形菜单。FUI（Fantasy/Fictional UI）是电影概念设计师的行当——它是「看起来最未来」的未来，专管让数据像魔法一样转起来。",
   "one": "HUD / 科幻 FUI：全息投影出来的操作界面——发光的线框环、飞快刷新的战术数据，像戴上了钢铁侠的面罩。",
   "feel": "精密、紧张、未来已来——每一道光线都是数据在流动。",
   "cover": {
    "t": "hud",
    "bg": "#04121C",
    "fg": "#00E5FF",
    "ac": "#FF3D00"
   },
   "visual": "深空黑底上发光的青色细线：同心圆环、十字准星、弧形进度、细密的刻度与括号标注；数据快速跳动，白色小字注释；一点橙红做威胁色。一切是线，没有面。",
   "origin": "影视概念设计的专门分支（Territory Studio 为《银翼杀手 2049》《异形：契约》做的屏幕图形是行业标杆），「FUI」由 FUI 电影 UI 社区命名。2010 年代起漫威电影把它变成大众视觉常识，随后接管了电竞 HUD、智能家居面板和概念网站的审美。",
   "confuse": [
    {
     "id": "cassette-futurism",
     "txt": "卡带未来是实体面板+CRT，未来还没无线化；HUD 是全息无线投影，没有壳"
    },
    {
     "id": "terminal-aesthetic",
     "txt": "终端风是文本行；HUD 是图形化的光——环、弧、准星"
    }
   ],
   "structure": "环形与弧线为主视觉语法：中心对焦环 + 环绕弧形仪表 + 边角括号取景框；数据沿着环排布；留黑多，线密度高但不糊。",
   "fonts": "Eurostile / Bank Gothic / Orbitron + 等宽小字——几何宽体做大标签，等宽做数据。",
   "colors": [
    {
     "h": "#00E5FF",
     "name": "全息青",
     "use": "主线条与图形"
    },
    {
     "h": "#04121C",
     "name": "深空黑",
     "use": "底色"
    },
    {
     "h": "#FFFFFF",
     "name": "白",
     "use": "数据小字"
    },
    {
     "h": "#FF3D00",
     "name": "威胁橙红",
     "use": "警报与敌方标识"
    }
   ],
   "colorNote": "单色全息（青）为体，白字做数据，橙红只做警报；三种光以外不再加色。",
   "type": "数据等宽、标签宽体大写、字距拉开；数字右对齐像仪表读数。",
   "motion": "扫描线旋转、数据高速刷新、环呼吸；出现时「充电点亮」，消失时闪断。要快、脆、准。",
   "donts": "不要柔和圆润、不要慢速缓动、不要写实材质；细线在浅底上会死——保持深底。",
   "material": "全息光效、粒子、镜头光晕；底层可垫星云或城市夜景。",
   "best_for": [
    "电竞 HUD",
    "概念网站",
    "智能家居",
    "开发者工具"
   ],
   "avoid_for": [
    "阅读类",
    "儿童",
    "医疗"
   ],
   "fp": {
    "圆角": "直线/环",
    "阴影": "辉光",
    "色数": "单色+警报色",
    "渐变": "禁",
    "字体": "宽体+等宽",
    "密度": "高（线）"
   },
   "prompt": "用 HUD / 科幻 FUI 风格设计：深空黑底 #04121C，全息青 #00E5FF 发光细线构成环形仪表、十字准星、弧形进度与括号取景框；数据用等宽字快速刷新，标签用 Eurostile 风宽体大写拉开字距；警报与敌方标识专用橙红 #FF3D00；动效快速精准——扫描旋转、数据跳动、充电点亮；不要圆润慢速、写实材质和浅色背景。",
   "source": "csv",
   "lineage": "styles.csv #51（HUD / Sci-Fi FUI）提供指纹；影视脉络（Territory Studio 等）为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2022/07/uisdc-hs-20220718-3.jpg",
     "page": "https://www.uisdc.com/science-and-technology-design-inspiration",
     "caption": "Andrei Dzemidzenka 的 HUD/FUI 界面元素设计（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2022/07/uisdc-hs-20220718-4.jpg",
     "page": "https://www.uisdc.com/science-and-technology-design-inspiration",
     "caption": "Evgeny Rodygin 为影视游戏打造的 FUI 界面（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2022/07/uisdc-hs-20220718-5.jpg",
     "page": "https://www.uisdc.com/science-and-technology-design-inspiration",
     "caption": "Shoaib Khan 的科幻 HUD 屏幕特效模板（优设 UISDC）"
    }
   ],
   "references": [
    {
     "title": "Territory Studio《Atlas》电影 FUI 项目",
     "url": "https://territorystudio.com/project/atlas/",
     "type": "official"
    },
    {
     "title": "Cantina Creative《Bumblebee》影视 FUI 项目",
     "url": "https://www.cantinacreative.com/film/bumblebee",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Kit FUI 影视界面画廊",
     "url": "https://saji8k.github.io/kit-fui/",
     "type": "素材"
    },
    {
     "name": "mui-fui-theme 科幻 FUI 主题",
     "url": "https://www.npmjs.com/package/@suwa-sh/mui-fui-theme",
     "type": "组件库"
    },
    {
     "name": "Orbitron 科幻显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/orbitron",
     "type": "字体"
    }
   ]
  },
  {
   "id": "minimalism",
   "zh": "极简主义",
   "en": "Minimalism",
   "family": "swiss-minimal",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "大量留白",
    "无阴影",
    "低饱和",
    "禁渐变"
   ],
   "summary": "「少即是多」的极致执行：每个元素都要为留下而辩护。极简不等于空——是把注意力全部让给内容与功能。它是过去十年互联网默认审美的最大公约数。",
   "one": "极简主义（Minimalism）：能删的都删掉，剩下的每个像素都有存在的理由。",
   "feel": "安静、透气、克制——像一间只有一把椅子却刚刚好的空房间。",
   "cover": {
    "t": "minimal",
    "bg": "#FBFBF9",
    "fg": "#141414",
    "ac": "#141414"
   },
   "visual": "大片留白里只有一两个元素：一个小圆、一行字、一条细线。没有多余装饰，层级靠位置和大小，颜色近乎黑白。",
   "origin": "思想上承密斯的「少即是多」与日本禅意，2010 年代被 Google Material、Medium、Dropbox 等产品推向互联网主流。与瑞士风的差别在于：极简可以没有网格，核心是减法而非秩序。",
   "confuse": [
    {
     "id": "swiss-style",
     "txt": "瑞士靠网格与秩序成立；极简只靠减法成立，可以无网格"
    },
    {
     "id": "monochrome",
     "txt": "黑白单色是一种配色策略；极简是一种减法方法论，可以有色"
    }
   ],
   "structure": "移除一切非必需容器；层级用间距（大间距=高层级）与字号表达；一屏一个焦点。",
   "fonts": "Inter / SF Pro / 思源黑体，一到两个字重（400/600）；标题 600、正文 400，绝不加粗到压迫。",
   "colors": [
    {
     "h": "#FFFFFF",
     "name": "白",
     "use": "底"
    },
    {
     "h": "#141414",
     "name": "黑",
     "use": "文字"
    },
    {
     "h": "#8A8A8A",
     "name": "中灰",
     "use": "次级信息"
    }
   ],
   "colorNote": "允许一个极克制的强调色做交互态；装饰性颜色为零。",
   "type": "左对齐；行宽控制在 35-45 字；行高 1.7 以上，让文字自己呼吸。",
   "motion": "淡入与位移 200-300ms，缓动轻；能不动的都不动。",
   "donts": "不要装饰图形、不要多色、不要把「空」做成「没做完」。",
   "material": "高质量摄影或干脆无图；图标细线；插画几乎禁用。",
   "best_for": [
    "内容产品",
    "工具应用",
    "高级品牌",
    "摄影画廊"
   ],
   "avoid_for": [
    "需要氛围感的营销页",
    "儿童产品"
   ],
   "fp": {
    "圆角": "4-10px",
    "阴影": "无",
    "色数": "2-3",
    "渐变": "禁",
    "密度": "极低",
    "留白": "极大"
   },
   "prompt": "用极简主义（Minimalism）风格设计：只保留必需元素，删掉一切装饰；大量留白，一屏一个焦点；黑白灰为主，至多一个克制强调色；Inter/思源黑体，1-2 个字重；细线图标；动效仅 250ms 内淡入。每个元素都要能回答「为什么留下」。",
   "source": "csv",
   "lineage": "styles.csv #1 之极简侧面 + #23（Minimal & Direct）参考；思想脉络为设计史通识。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "evolves_from": "swiss-style",
   "case_images": [
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/24/99310/99310-2248931-20260624104541.png",
     "page": "https://artdesign.org.cn/article/view/id/99310",
     "caption": "谷歌首页的极致留白极简设计（艺术与设计 artdesign.org.cn）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/24/99310/99310-2248933-20260624104541.png",
     "page": "https://artdesign.org.cn/article/view/id/99310",
     "caption": "Airbnb 大留白极简界面（艺术与设计 artdesign.org.cn）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/06/24/99310/99310-2248940-20260624104541.png",
     "page": "https://artdesign.org.cn/article/view/id/99310",
     "caption": "Insulin Pen 极简医疗设备界面概念（艺术与设计 artdesign.org.cn）"
    }
   ],
   "references": [
    {
     "title": "简约风格网站设计指南（附案例分析）",
     "url": "https://www.shopify.com/zh/blog/simple-website-design",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Water.css 无类名极简样式库",
     "url": "https://github.com/kognise/water.css",
     "type": "组件库"
    },
    {
     "name": "Pico CSS 极简无类框架",
     "url": "https://github.com/picocss/pico",
     "type": "组件库"
    },
    {
     "name": "Tufte CSS 极简排版样式",
     "url": "https://github.com/edwardtufte/tufte-css",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "swiss-modernism-2",
   "zh": "瑞士现代主义 2.0",
   "en": "Swiss Modernism 2.0",
   "family": "swiss-minimal",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "网格",
    "大量留白",
    "禁渐变",
    "高对比"
   ],
   "summary": "经典瑞士网格的网页时代重制版：保留 12 栏骨架与数学间距，把字号放大、留白加狠、黑白推向极端。Linear、Vercel 一类开发者产品的页面语法。",
   "one": "瑞士现代主义 2.0（Swiss Modernism 2.0）：瑞士海报的当代网页版——网格还是那个网格，胆子更大了。",
   "feel": "理性、锋利、工程师的美学——每条线都像用尺子画的。",
   "cover": {
    "t": "swiss",
    "bg": "#111111",
    "fg": "#F5F5F3",
    "ac": "#DA291C"
   },
   "visual": "深底白字版本的老瑞士：巨大标题压在严格网格上，红色只在关键处闪现；细线分隔代替卡片容器。",
   "origin": "CSV #50 记录的当代变体：2010s 末起在开发者工具与加密产品官网流行——把 1950s 的网格语法与超大 display 字号、暗色模式结合。",
   "confuse": [
    {
     "id": "swiss-style",
     "txt": "同族祖孙：2.0 字号更大、留白更极端、常见暗色；老瑞士以纸白为正统"
    },
    {
     "id": "big-typography",
     "txt": "大字排版只管字大；2.0 的字大必须同时咬合网格"
    }
   ],
   "structure": "12 栏网格 + 数学比率间距（8 的倍数）；用细规则线与留白分区，不用卡片容器。",
   "fonts": "Neue Haas / Inter / Space Grotesk，标题可到 96px+；字距收紧。",
   "colors": [
    {
     "h": "#111111",
     "name": "碳黑",
     "use": "底或文字"
    },
    {
     "h": "#F5F5F3",
     "name": "冷白",
     "use": "文字或底"
    },
    {
     "h": "#DA291C",
     "name": "信号红",
     "use": "唯一强调"
    }
   ],
   "colorNote": "黑白占 95% 以上，红是仅有的心跳。",
   "type": "左对齐、右缘不齐；超大标题配极小等宽注释，对比越狠越对味。",
   "motion": "几乎不动；至多细线展开与文字淡入。",
   "donts": "不要卡片阴影、不要圆角容器、不要第二强调色。",
   "material": "技术线稿、抽象几何、等宽注释文字。",
   "best_for": [
    "开发者产品",
    "技术品牌",
    "设计工作室",
    "作品集"
   ],
   "avoid_for": [
    "亲子内容",
    "休闲消费"
   ],
   "fp": {
    "圆角": "0-4px",
    "阴影": "无",
    "色数": "2-3",
    "渐变": "禁",
    "字号对比": "极大",
    "密度": "低"
   },
   "prompt": "用瑞士现代主义 2.0 风格设计：严格网格与数学间距，深底白字或纸白底黑字，唯一强调色红 #DA291C；超大 display 标题（96px 级）配等宽小注释，细规则线分区，不用卡片容器；Inter/Neue Haas，字距收紧；几乎无动效。锋利、理性、工程师气质。",
   "source": "csv",
   "lineage": "styles.csv #50（Swiss Modernism 2.0）；「开发者产品流行」脉络为补写待核验。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/10/19/101719/101719-2314380-20261019125329.jpeg",
     "page": "https://artdesign.org.cn/article/view/id/101719",
     "caption": "瑞士网格在当代界面中的应用图例（艺术与设计 artdesign.org.cn）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/10/19/101719/101719-2314390-20261019125329.jpeg",
     "page": "https://artdesign.org.cn/article/view/id/101719",
     "caption": "当代无衬线字体排印应用图例（艺术与设计 artdesign.org.cn）"
    }
   ],
   "references": [
    {
     "title": "HAUS—NORD：Swiss Modernist Landing Page Kit（Figma 资源）",
     "url": "https://www.figma.com/community/file/1646542017723148917/hausnord-swiss-modernist-landing-page-kit",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "HAUS—NORD Swiss Modernist Landing Page Kit",
     "url": "https://www.figma.com/community/file/1646542017723148917/hausnord-swiss-modernist-landing-page-kit",
     "type": "Figma Kit"
    },
    {
     "name": "Space Grotesk 现代怪诞显示字体",
     "url": "https://github.com/floriankarsten/space-grotesk",
     "type": "字体"
    },
    {
     "name": "Layoutit! Grid 网格排版生成器",
     "url": "https://github.com/Leniolabs/layoutit-grid",
     "type": "工具"
    }
   ]
  },
  {
   "id": "flat-design",
   "zh": "扁平设计",
   "en": "Flat Design",
   "family": "swiss-minimal",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "无阴影",
    "高饱和",
    "直角",
    "禁渐变"
   ],
   "summary": "把拟物的高光和阴影一口气抹掉：纯色块、简单形状、清晰图标。iOS 7 与 Windows Metro 引爆的全球大转向——界面第一次承认自己是「屏」不是「物」。",
   "one": "扁平设计（Flat Design）：把所有高光阴影擦掉——界面不再假装自己是桌子上的物件。",
   "feel": "清爽、直接、轻快——色块像剪纸一样干净。",
   "cover": {
    "t": "flat",
    "bg": "#EAF4FB",
    "fg": "#2C6E8F",
    "ac": "#2FA3C7",
    "x2": "#FFD54F"
   },
   "visual": "亮色天空底上几块纯色形状：圆太阳、波浪山丘、简单树——无描边无渐变无影，色块与色块直接对话。",
   "origin": "微软 Metro（2010）与苹果 iOS 7（2013）两场革命把拟物时代送终；源头可追瑞士风格与包豪斯的几何传统。名字源自「扁平化设计」的直译，2013 年后成为移动端默认语言。",
   "confuse": [
    {
     "id": "flat-2x",
     "txt": "扁平 2.0 补回了细阴影与渐变的克制使用；初代扁平绝对禁止"
    },
    {
     "id": "swiss-style",
     "txt": "瑞士是排版驱动的秩序；扁平是形状驱动的清爽，不要求网格"
    }
   ],
   "structure": "简单形状拼装：色块分区、圆或方图标、大按钮；层级靠色块明度与大小。",
   "fonts": "Roboto / San Francisco / 思源黑体——配套系统字体，干净利落。",
   "colors": [
    {
     "h": "#2FA3C7",
     "name": "湖蓝",
     "use": "主色块"
    },
    {
     "h": "#FFD54F",
     "name": "明黄",
     "use": "点缀形状"
    },
    {
     "h": "#FFFFFF",
     "name": "白",
     "use": "文字与底"
    }
   ],
   "colorNote": "4-6 个高饱和纯色为上限；同屏主色一个、辅色两个，白底承托。",
   "type": "居中与左对齐皆常见；图标表意优先，文字短句。",
   "motion": "淡入淡出、色彩过渡 150-200ms；按压可轻微变色。不做物理弹性。",
   "donts": "不要渐变、阴影、高光、纹理、斜面——一切拟物残留。",
   "material": "几何图标与插画（扁平人物、场景）；照片不加工直接用会突兀。",
   "best_for": [
    "移动应用",
    "工具类产品",
    "企业官网",
    "信息图表"
   ],
   "avoid_for": [
    "奢侈品牌",
    "沉浸式叙事"
   ],
   "fp": {
    "圆角": "0-4px",
    "阴影": "无",
    "色数": "4-6",
    "渐变": "禁",
    "密度": "中",
    "形状": "几何"
   },
   "prompt": "用扁平设计（Flat Design）风格设计：纯色几何形状拼装界面，完全去掉渐变、阴影、高光和纹理；4-6 个高饱和主色（湖蓝 #2FA3C7、明黄 #FFD54F 配白底）；简洁几何图标，Roboto/思源黑体；动效仅快速淡入与颜色过渡。干净、直接，像剪纸拼贴。",
   "source": "csv",
   "lineage": "styles.csv #12（Flat Design）；Metro/iOS 7 史实为通识。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "evolves_from": "minimalism",
   "case_images": [
    {
     "img": "https://js.design/special/img/what-is-flat-design-style/1679554681901.png",
     "page": "https://js.design/special/article/what-is-flat-design-style.html",
     "caption": "扁平化设计风格插画案例（即时设计 js.design）"
    },
    {
     "img": "https://js.design/special/img/what-is-flat-design-style/1679554681921.png",
     "page": "https://js.design/special/article/what-is-flat-design-style.html",
     "caption": "扁平化设计在产品界面中的应用（即时设计 js.design）"
    },
    {
     "img": "https://js.design/special/img/what-is-flat-design-style/1679554681945.png",
     "page": "https://js.design/special/article/what-is-flat-design-style.html",
     "caption": "扁平化设计风格图标（即时设计 js.design）"
    }
   ],
   "references": [
    {
     "title": "iOS界面风格有哪些？苹果设计风格变迁史",
     "url": "https://js.design/special/article/ios-interface-styles.html",
     "type": "article"
    },
    {
     "title": "Flat Illustration Style: What It Is and When to Use It",
     "url": "https://pixels.market/blog/flat-illustration-style",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Flat UI Colors 调色板",
     "url": "https://flatuicolors.com/",
     "type": "工具"
    },
    {
     "name": "Flat UI Free（Designmodo）",
     "url": "https://github.com/designmodo/Flat-UI",
     "type": "组件库"
    },
    {
     "name": "unDraw 免费扁平插画库",
     "url": "https://undraw.co/",
     "type": "素材"
    }
   ]
  },
  {
   "id": "flat-2x",
   "zh": "扁平 2.0",
   "en": "Flat 2.0 / Flat Design 2.0",
   "family": "swiss-minimal",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "柔影",
    "渐变",
    "高饱和"
   ],
   "summary": "扁平做了一年，大家发现纯平会失去可点击感——于是把阴影和渐变「克制地」请了回来。长阴影、微渐变、半扁图标，是扁平与拟物的和解条款。",
   "one": "扁平 2.0（Flat 2.0）：还是扁平，但允许一点点影子和渐变——为了让你知道这是能按的。",
   "feel": "扁平的清爽 + 一点点体积感，像加了细盐的清汤。",
   "cover": {
    "t": "flat",
    "bg": "#FDF2E9",
    "fg": "#C0562F",
    "ac": "#E8734A",
    "x2": "#F7B267"
   },
   "visual": "暖底上的扁平场景：形状依旧几何纯色，但元素带了 45° 的长阴影，按钮有了极轻的渐变与按压层。",
   "origin": "2014 年前后 Google Material Design（纸质隐喻+层级阴影）是集大成者；「Flat 2.0」「Semi-flat」由设计媒体命名。长阴影（Long Shadow）是它的标志性技法。",
   "confuse": [
    {
     "id": "flat-design",
     "txt": "初代禁一切影渐；2.0 允许长阴影与微渐变"
    },
    {
     "id": "material-design",
     "txt": "Material 是 2.0 思想的规范化产品，层级规则更严格"
    }
   ],
   "structure": "卡片出现但很轻：1px 边或极淡影；色块分区依旧主力。",
   "fonts": "Roboto / 思源黑体；与初代扁平一致。",
   "colors": [
    {
     "h": "#E8734A",
     "name": "陶橘",
     "use": "主色"
    },
    {
     "h": "#F7B267",
     "name": "杏黄",
     "use": "辅色"
    },
    {
     "h": "#C0562F",
     "name": "深赭",
     "use": "文字"
    }
   ],
   "colorNote": "高饱和保留，但同屏不超过一个主色+两个辅色；渐变只做同色系明度过渡。",
   "type": "同扁平：居中或左对齐，短句优先。",
   "motion": "按压下浮 2px、长阴影随动；Material 式 ripple 可用。",
   "donts": "不要厚重投影、不要拟物纹理——影子只是提示，不是舞台灯光。",
   "material": "扁平插画+微立体小图标；长阴影是标志性装饰。",
   "best_for": [
    "内容平台",
    "电商",
    "企业工具",
    "教育产品"
   ],
   "avoid_for": [
    "暗黑风品牌",
    "游戏"
   ],
   "fp": {
    "圆角": "2-6px",
    "阴影": "长影 45°",
    "色数": "3-5",
    "渐变": "微",
    "密度": "中"
   },
   "prompt": "用扁平 2.0 风格设计：以扁平几何色块为主体，允许克制的修饰——元素带 45° 长阴影、按钮带同色系微渐变与按压反馈；主色陶橘 #E8734A 配杏黄 #F7B267；圆角 2-6px；Roboto/思源黑体；动效为下浮与波纹。扁平的清爽加上一点点体积感。",
   "source": "csv",
   "lineage": "styles.csv #12 衍生面 + Material Design 史实；「Flat 2.0」命名为设计媒体用语。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "evolves_from": "flat-design",
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/08/image15.jpg",
     "page": "https://www.uisdc.com/flat-design-2-examples",
     "caption": "Cybeer Bar 扁平化2.0 网页案例（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/08/image00.jpg",
     "page": "https://www.uisdc.com/flat-design-2-examples",
     "caption": "Dropbox 使用指南扁平化2.0 插画（优设 UISDC）"
    }
   ],
   "references": [
    {
     "title": "Flat Design 2.0 Examples（原文）",
     "url": "http://designmodo.com/flat-design-2-examples/",
     "type": "article"
    }
   ]
  },
  {
   "id": "exaggerated-minimalism",
   "zh": "夸张极简",
   "en": "Exaggerated Minimalism",
   "family": "swiss-minimal",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "大量留白",
    "高对比",
    "禁渐变"
   ],
   "summary": "极简的戏剧版：字要大到出血，留白要大到奢侈，一屏只说一句话。时装与建筑网站把它做成了态度宣言——安静，但是吼出来的安静。",
   "one": "夸张极简（Exaggerated Minimalism）：极简主义喝了浓缩咖啡——元素更少，字更大，气势更凶。",
   "feel": "奢侈、笃定、有压迫感的留白——像美术馆里挂在 6 米白墙上的唯一一幅画。",
   "cover": {
    "t": "bigtype",
    "bg": "#F4F2ED",
    "fg": "#141414",
    "ac": "#DA291C",
    "ch": "静"
   },
   "visual": "一屏几乎全空，一个 300px 级的词压住画面，角上一行 11px 小字注释。黑白为体，偶尔一抹红。",
   "origin": "CSV #47（Exaggerated Minimalism）记录；2010s 末起由时装屋（Balenciaga 类）与建筑事务所网站定型——把极简的「少」和瑞士的「大字对比」推到生理极限。",
   "confuse": [
    {
     "id": "minimalism",
     "txt": "极简追求舒服的空；夸张极简追求有张力的空"
    },
    {
     "id": "big-typography",
     "txt": "大字排版是技法；夸张极简是「大字+极少元素+奢侈留白」的整套方案"
    }
   ],
   "structure": "一屏一信息；字号 clamp(3rem,10vw,12rem)；导航缩到极小或藏起。",
   "fonts": "衬线或几何无衬线皆可，字重 900 与 400 两个极端；禁中间态。",
   "colors": [
    {
     "h": "#141414",
     "name": "黑",
     "use": "大字"
    },
    {
     "h": "#F4F2ED",
     "name": "米白",
     "use": "底"
    },
    {
     "h": "#DA291C",
     "name": "红",
     "use": "可选点缀"
    }
   ],
   "colorNote": "黑与米白即可成立；红色是可选项且至多一处。",
   "type": "字距收紧 -0.05em；标题可裁切出血；正文极少且小。",
   "motion": "文字淡入 + 视差级微移；切换干脆。",
   "donts": "不要卡片、图标堆砌、第二屏话痨——克制垮了全盘垮。",
   "material": "单张高质量图或纯文字；图形元素至多一个。",
   "best_for": [
    "时装品牌",
    "建筑事务所",
    "艺术项目",
    "宣言页"
   ],
   "avoid_for": [
    "信息密集工具",
    "电商列表页"
   ],
   "fp": {
    "圆角": "无关",
    "阴影": "无",
    "色数": "2",
    "渐变": "禁",
    "字号": "10vw 级",
    "密度": "极低"
   },
   "prompt": "用夸张极简（Exaggerated Minimalism）风格设计：一屏只传达一个信息，标题字号 clamp(3rem,10vw,12rem)、字重 900、字距收紧；米白底 #F4F2ED 黑字，至多一处红点缀；导航极小化；大量奢侈留白；无卡片无阴影无渐变。安静，但有压迫感。",
   "source": "csv",
   "lineage": "styles.csv #47（Exaggerated Minimalism）；时装网站脉络为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "minimalism",
   "references": [
    {
     "title": "Numinous Agency: The Power of Ultra-Minimalist Brand Identity",
     "url": "https://abduzeedo.com/numinous-agency-power-ultra-minimalist-brand-identity",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "蓝黑",
     "colors": [
      {
       "h": "#0A1F44",
       "name": "深蓝",
       "use": "底"
      },
      {
       "h": "#F4F2ED",
       "name": "米白",
       "use": "文字与留白"
      },
      {
       "h": "#2F6BFF",
       "name": "钴蓝",
       "use": "唯一强调"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "Bebas Neue 超大显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/bebasneue",
     "type": "字体"
    },
    {
     "name": "Min CSS 1KB 极简框架",
     "url": "https://github.com/owenversteeg/min",
     "type": "组件库"
    },
    {
     "name": "Simplefolio 极简作品集模板",
     "url": "https://github.com/cobidev/simplefolio",
     "type": "模板"
    }
   ]
  },
  {
   "id": "editorial",
   "zh": "编辑排版风",
   "en": "Editorial",
   "family": "swiss-minimal",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "网格",
    "高对比",
    "大量留白"
   ],
   "summary": "把杂志版面搬上网页：衬线大标题、多栏正文、首字下沉、图注编号。它证明屏幕也可以有纸的教养——内容站的最高礼遇。",
   "one": "编辑排版风（Editorial）：像一本认真排过版的杂志——衬线大标题领着多栏正文走，连图注都有编号。",
   "feel": "知性、从容、有文气——每个字都被排版师尊重过。",
   "cover": {
    "t": "editorial",
    "bg": "#FBF9F4",
    "fg": "#1A1712",
    "ac": "#B3261E",
    "ch": "读"
   },
   "visual": "米纸底上，衬线大字标题压顶，双栏正文里嵌着首字下沉和一张带图注的图；细规则线切分栏目，页眉有期刊号感的小字。",
   "origin": "承自 20 世纪杂志排版传统（纽约客、Monocle 一脉），2010s 起 Medium、NYT 等把编辑排版系统化搬上屏幕；中文语境下与「数字杂志」共同成长。",
   "confuse": [
    {
     "id": "newspaper",
     "txt": "报纸风信息密集、栏目森严、当日感；编辑排版更松弛优雅、长文导向"
    },
    {
     "id": "swiss-style",
     "txt": "瑞士用无衬线和网格做客观；编辑用衬线和栏式做叙事"
    }
   ],
   "structure": "12 栏网格上的杂志版式：标题区 / 双栏正文 / 跨栏大图 / 边栏注释；首字下沉、引文拉栏。",
   "fonts": "标题衬线：Songti SC / Noto Serif SC / Playfair Display；正文衬线或思源宋；注释等宽或小号无衬线。",
   "colors": [
    {
     "h": "#1A1712",
     "name": "墨褐",
     "use": "标题正文"
    },
    {
     "h": "#FBF9F4",
     "name": "米纸",
     "use": "底"
    },
    {
     "h": "#B3261E",
     "name": "朱红",
     "use": "强调与章节数字"
    }
   ],
   "colorNote": "纸色与墨色为体，红色像编辑笔——只批注，不装修。",
   "type": "正文 16-18px、行高 1.9、栏宽 30-40 字；标题衬线 600-700；图注 11px 编号体。",
   "motion": "几乎静态；图片可轻微视差。翻页感优先于动效感。",
   "donts": "不要花哨悬停、不要无衬线大标题（会变成科技公司）、不要破坏栏式。",
   "material": "摄影需有报道质感；插图统一画种；引文用大号衬线斜体。",
   "best_for": [
    "深度内容",
    "数字杂志",
    "品牌刊物",
    "年报"
   ],
   "avoid_for": [
    "工具后台",
    "游戏娱乐"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "2-3",
    "渐变": "禁",
    "栏式": "1-2 栏",
    "正文字号": "16-18px"
   },
   "prompt": "用编辑排版风（Editorial）设计：杂志式版面——衬线大标题（Noto Serif SC / Playfair）、双栏正文、首字下沉、带编号图注与边栏引文；米纸底 #FBF9F4、墨褐字 #1A1712、朱红 #B3261E 只做批注强调；细规则线分区；正文 16-18px 行高 1.9 栏宽 30-40 字；整体像一本认真排版的杂志。",
   "source": "known",
   "lineage": "杂志排版传统转译；CSV 无直接条目，全量补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "newspaper",
   "references": [
    {
     "title": "看起来很高级，却没人读完——是排版的问题",
     "url": "https://www.artdesign.org.cn/article/view/id/94623",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Playfair Display 编辑排版衬线",
     "url": "https://github.com/google/fonts/tree/main/ofl/playfairdisplay",
     "type": "字体"
    },
    {
     "name": "Newsreader 长文阅读衬线",
     "url": "https://github.com/google/fonts/tree/main/ofl/newsreader",
     "type": "字体"
    },
    {
     "name": "Tailwind Typography 排版插件",
     "url": "https://github.com/tailwindlabs/tailwindcss-typography",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "monochrome",
   "zh": "黑白单色",
   "en": "Monochrome",
   "family": "swiss-minimal",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "高对比",
    "禁渐变",
    "大量留白"
   ],
   "summary": "把色彩整个删掉的勇气：只用黑、白与它们之间的灰。摄影、建筑师与高级时装品牌的通用语言——没有颜色的干扰，质感与构图被逼到台前。",
   "one": "黑白单色（Monochrome）：把调色盘扔掉——只剩黑、白、灰，构图和质感被迫营业。",
   "feel": "冷静、高级、有距离感——像黑白摄影里的一张侧脸。",
   "cover": {
    "t": "mono",
    "bg": "#F2F2F0",
    "fg": "#141414",
    "ac": "#141414"
   },
   "visual": "纯黑白画面：一个白圆压在黑场上，两道斜白杠切过；没有第三种颜色出现。",
   "origin": "黑白是摄影与现代主义的母语；作为 UI 策略在 2010s 被时尚与摄影类站点反复确立——它常常不是独立流派而是被并发使用的配色纪律，但CSV与各大风格库都将其独立收录。",
   "confuse": [
    {
     "id": "minimalism",
     "txt": "极简是减法方法论；单色是配色纪律，画面可以很满"
    },
    {
     "id": "swiss-style",
     "txt": "瑞士允许一个强调色；单色连这个也不要"
    }
   ],
   "structure": "不限结构——网格、满版、拼贴皆可；唯一规则是色彩纪律。",
   "fonts": "任何字族，黑或白；灰阶做层级。",
   "colors": [
    {
     "h": "#141414",
     "name": "黑",
     "use": "全部深色"
    },
    {
     "h": "#F2F2F0",
     "name": "白",
     "use": "全部浅色"
    },
    {
     "h": "#9A9A9A",
     "name": "中灰",
     "use": "过渡"
    }
   ],
   "colorNote": "禁止彩色入场；用灰阶 5 档以内做全部层级。",
   "type": "不限；反差排版（巨大黑字/细小白字）效果最好。",
   "motion": "黑白切换的硬朗过渡；可做反色 hover。",
   "donts": "不要偷偷塞一个彩色的「例外」——破功即翻车。",
   "material": "黑白摄影最搭；位图（1-bit）图形也可。",
   "best_for": [
    "摄影集",
    "时装品牌",
    "建筑师作品",
    "概念项目"
   ],
   "avoid_for": [
    "儿童",
    " needing 色彩编码的场景（如数据可视化密集）"
   ],
   "fp": {
    "圆角": "不限",
    "阴影": "可选",
    "色数": "1（灰阶）",
    "渐变": "禁",
    "密度": "不限"
   },
   "prompt": "用黑白单色（Monochrome）风格设计：全站只用黑 #141414、白 #F2F2F0 与 ≤5 档灰阶，禁止任何彩色；黑白摄影或 1-bit 图形；层级全部靠明度与字号；反差排版（巨大黑字配细小白字）。冷静、高级、有距离感。",
   "source": "csv",
   "lineage": "styles.csv #1 之单色面；独立收录依据为各风格库通例，判断为通识补写。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/04/ifeiwulog150425-01.png",
     "page": "https://www.uisdc.com/black-white-magnificent-websites",
     "caption": "Aristo 建筑机构黑白灰官网（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/04/ifeiwulog150425-13.png",
     "page": "https://www.uisdc.com/black-white-magnificent-websites",
     "caption": "vincefrost 黑白满屏大字官网（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/04/ifeiwulog150425-11.png",
     "page": "https://www.uisdc.com/black-white-magnificent-websites",
     "caption": "readcereal 灰调雅致杂志官网（优设 UISDC）"
    }
   ],
   "references": [
    {
     "title": "教父级色彩1.0！一组黑白灰的低调大气范网站设计（数英转载）",
     "url": "https://www.digitaling.com/articles/18487.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "MonoSlate 黑白作品集模板",
     "url": "https://github.com/biswajit-k/MonoSlate",
     "type": "模板"
    },
    {
     "name": "Monochrome 11ty 博客主题",
     "url": "https://github.com/mesinkasir/monochrome11ty",
     "type": "模板"
    },
    {
     "name": "Radix Colors 灰阶色板",
     "url": "https://www.radix-ui.com/colors",
     "type": "工具"
    }
   ]
  },
  {
   "id": "big-typography",
   "zh": "大字排版",
   "en": "Big Typography / Oversized Type",
   "family": "swiss-minimal",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "高对比",
    "大量留白"
   ],
   "summary": "把文字当成画面主角的排版策略：标题大到成为图形，内容退居字幕。它不是独立审美而是一套「字就是图」的胆量，常与极简、瑞士、粗野搭配出货。",
   "one": "大字排版（Big Typography）：字大到变成图——标题不是用来读的，是用来撞的。",
   "feel": "直接、响亮、占满——像海报 shouting。",
   "cover": {
    "t": "bigtype",
    "bg": "#F0EEE9",
    "fg": "#141414",
    "ac": "#1B7F4D",
    "ch": "字"
   },
   "visual": "一个 240px 的「字」占掉 70% 画面，边缘被裁切；右上角一行 10px 英文小注；绿点缩进配色却极克制。",
   "origin": "可移动 type 时代海报传统的延续；2020s 因可变字体与 clamp() 普及，网页终于能优雅做出海报级字号，迅速成为作品集与活动页标配。",
   "confuse": [
    {
     "id": "exaggerated-minimalism",
     "txt": "夸张极简是完整方案（少+大+白）；大字排版只是字号策略，可配任何风格"
    },
    {
     "id": "neubrutalism",
     "txt": "新粗野的大字配粗边与硬影；这里的大字只靠字本身"
    }
   ],
   "structure": "标题区占 60-80% 视觉面积；正文缩极小；文字可与图形重叠、被裁切。",
   "fonts": "可变字体最优（字号跨 16-240px 仍优雅）：Inter / Space Grotesk / 思源黑体 Heavy。",
   "colors": [
    {
     "h": "#141414",
     "name": "黑",
     "use": "主字"
    },
    {
     "h": "#F0EEE9",
     "name": "暖白",
     "use": "底"
    },
    {
     "h": "#1B7F4D",
     "name": "苔绿",
     "use": "点缀（可选）"
    }
   ],
   "colorNote": "字即图形，颜色最多两主一辅；渐变填充字面可用但慎。",
   "type": "标题 clamp(4rem,12vw,15rem)；行高 0.95-1.05；中文大字注意字重 ≥700 才压得住。",
   "motion": "字符级入场（逐字上浮）、滚动驱动的字号缩放；hover 变色或描边。",
   "donts": "不要中等字号——大字排版里 32px 的标题等于没有标题。",
   "material": "文字即装饰；辅助图形至多几何一两件。",
   "best_for": [
    "活动页",
    "作品集",
    "品牌宣言",
    "海报式落地页"
   ],
   "avoid_for": [
    "表单工具",
    "数据后台"
   ],
   "fp": {
    "圆角": "无关",
    "阴影": "无",
    "色数": "2-3",
    "渐变": "可选",
    "字号": "12vw 级",
    "密度": "低"
   },
   "prompt": "用大字排版（Big Typography）策略设计：标题作为视觉主角，字号 clamp(4rem,12vw,15rem)、行高 0.95，允许出血裁切；正文与注释极小形成对比；可变字体（Inter/思源黑体 Heavy）；色彩 2-3 个，字即图形。画面像一张会呼吸的海报。",
   "source": "known",
   "lineage": "CSV #47/#48 相邻条目佐证；作为独立策略的命名为设计媒体通识，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "swiss-punk",
   "resources": [
    {
     "name": "Anton 超粗显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/anton",
     "type": "字体"
    },
    {
     "name": "Clash Display 显示字体",
     "url": "https://www.fontshare.com/fonts/clash-display",
     "type": "字体"
    }
   ],
   "case_images": [
    {
     "img": "../assets/cases/big-typography/big-typography-4.jpg",
     "page": "https://styles.refero.design/style/7f6799d9-0733-4523-9a94-036b9ad3bf28",
     "caption": "Charlie Phipps 作品集官网：超大标题字横向贯穿首屏，与角落小字导航形成极端字号对比"
    },
    {
     "img": "../assets/cases/big-typography/big-typography-5.jpg",
     "page": "https://styles.refero.design/style/7f6799d9-0733-4523-9a94-036b9ad3bf28",
     "caption": "Tom Parkes 个人站：整段自我介绍以特大号灰字铺满首屏，文字本身即界面主体"
    },
    {
     "img": "../assets/cases/big-typography/big-typography-6.jpg",
     "page": "https://styles.refero.design/style/7f6799d9-0733-4523-9a94-036b9ad3bf28",
     "caption": "Ragged Edge 品牌官网：全屏渐变背景上铺一行超宽字标，用巨型文字直接当 Hero"
    }
   ]
  },
  {
   "id": "newspaper",
   "zh": "报纸风",
   "en": "Newspaper / Print-inspired",
   "family": "swiss-minimal",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "网格",
    "高对比",
    "禁渐变"
   ],
   "summary": "把日报头版的信息密度与权威感搬上屏幕：多栏正文、粗细标题分级、栏线切分、日期刊号。信息越密越有报纸味——它是「很多字但很可信」的排版方案。",
   "one": "报纸风（Newspaper）：像打开一份严肃日报——密密麻麻的栏，粗黑标题，读起来就觉得自己在获取重要信息。",
   "feel": "密集、权威、油墨香——信息像早点摊的豆浆一样扎实管饱。",
   "cover": {
    "t": "news",
    "bg": "#FDFDFB",
    "fg": "#141414",
    "ac": "#B3261E"
   },
   "visual": "白纸底上六栏小字密排，报头粗黑大字压顶，一条朱红题花点在要闻区；栏与栏之间细线分明。",
   "origin": "报纸版式三百年的惯例（栏式、题花、字级 hierarchy）在网页上被 The New York Times、诸多独立刊物复兴；中文语境里的「数字报刊」同源。",
   "confuse": [
    {
     "id": "editorial",
     "txt": "杂志更松弛优雅重图文节奏；报纸更密更正更「当日」"
    },
    {
     "id": "swiss-style",
     "txt": "瑞士疏朗客观；报纸密排、层级靠字号粗细而非留白"
    }
   ],
   "structure": "4-6 栏密排网格；粗报头 + 细栏线 + 栏间分隔；标题字号差大（报头 48px vs 栏题 15px）。",
   "fonts": "报头衬线特粗（Songti/Noto Serif 900）或黑体特粗；正文衬线小号；注释小型大写。",
   "colors": [
    {
     "h": "#141414",
     "name": "油墨黑",
     "use": "全部文字"
    },
    {
     "h": "#FDFDFB",
     "name": "新闻纸",
     "use": "底"
    },
    {
     "h": "#B3261E",
     "name": "题花红",
     "use": "要闻标引"
    }
   ],
   "colorNote": "黑纸白三色；红只做题花与「要闻」角标。",
   "type": "两端对齐的栏排；字距正常；标题可下加双细线（报纸惯例）。",
   "motion": "不要动。报纸不动是尊严。（至多 hover 下划线）",
   "donts": "不要圆角卡片、不要彩色底块、不要稀疏留白——密是它的美德。",
   "material": "新闻摄影、黑白或单色处理；图表做成印刷风。",
   "best_for": [
    "新闻聚合",
    "期刊档案",
    "个人日报",
    "长文索引"
   ],
   "avoid_for": [
    "移动端浅阅读",
    "儿童"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "2-3",
    "渐变": "禁",
    "密度": "极高",
    "栏式": "4-6 栏"
   },
   "prompt": "用报纸风（Newspaper）排版设计：4-6 栏密排网格，粗黑报头、细栏线、字号分级严格的标题体系；新闻纸白 #FDFDFB、油墨黑 #141414、题花红 #B3261E 只标要闻；正文衬线两端对齐，信息密度高、留白极省；无动效无圆角。像一份严肃日报的头版。",
   "source": "known",
   "lineage": "报纸版式惯例转译；CSV 无直接条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "https://colorlib.com/wp/wp-content/uploads/sites/2/nytimes-newspaper-website-design-1.jpg",
     "page": "https://colorlib.com/wp/newspaper-website-design/",
     "caption": "纽约时报官网：印刷头版的数字化转译（Colorlib）"
    },
    {
     "img": "https://colorlib.com/wp/wp-content/uploads/sites/2/washington-post-newspaper-website-design-1.jpg",
     "page": "https://colorlib.com/wp/newspaper-website-design/",
     "caption": "华盛顿邮报官网三栏报纸式网格（Colorlib）"
    },
    {
     "img": "https://colorlib.com/wp/wp-content/uploads/sites/2/ft-newspaper-website-design.jpg",
     "page": "https://colorlib.com/wp/newspaper-website-design/",
     "caption": "金融时报官网鲑鱼粉报纸风版面（Colorlib）"
    }
   ],
   "resources": [
    {
     "name": "NewsPaper-Template 报纸版式模板",
     "url": "https://github.com/mmehrab-pz/NewsPaper-Template",
     "type": "模板"
    },
    {
     "name": "The Warrior 新闻杂志模板",
     "url": "https://github.com/mah-shamim/the-warrior-html-template",
     "type": "模板"
    },
    {
     "name": "Old Standard TT 老式报纸衬线字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/oldstandardtt",
     "type": "字体"
    },
    {
     "name": "UnifrakturMaguntia 报头哥特体",
     "url": "https://github.com/google/fonts/tree/main/ofl/unifrakturmaguntia",
     "type": "字体"
    }
   ]
  },
  {
   "id": "bauhaus",
   "zh": "包豪斯风",
   "en": "Bauhaus",
   "family": "swiss-minimal",
   "era": "1920s",
   "mode": "light",
   "tags": [
    "高饱和",
    "直角",
    "几何",
    "禁渐变"
   ],
   "summary": "圆、方、三角 + 红黄蓝：现代设计教育的起点。它教会世界「形式 follow 功能」，也让三原色几何成为百年不衰的视觉母语——今天的 flat 图标、色块海报都是它的徒孙。",
   "one": "包豪斯（Bauhaus）：圆、方、三角配红黄蓝——一百年前定下的现代设计语法，至今没过时。",
   "feel": "天真、坚定、理性又活泼——像积木搭出的一座学校。",
   "cover": {
    "t": "bauhaus",
    "bg": "#F3EDE0",
    "fg": "#141414",
    "ac": "#C5392E",
    "x2": "#F2B705"
   },
   "visual": "米底上：一个红圆、一个黄三角、一个蓝方块互相轻叠，一条黑横线压住构图，黑细线标出网格骨架。",
   "origin": "1919 年格罗皮乌斯创立包豪斯学校，康定斯基与伊顿确立圆形=蓝、方=红、三角=黄的形态色彩语法；1950s 乌尔姆学院把它带进工业设计。注意：「包豪斯风」是当代对这套语法的引用，而非学校真实出品（祛魅见《设计风小课》05 期）。",
   "confuse": [
    {
     "id": "swiss-style",
     "txt": "包豪斯用三原色与几何形玩耍；瑞士几乎只用黑白加一红"
    },
    {
     "id": "mid-century",
     "txt": "中古现代是包豪斯到美国的圆润商业后代；包豪斯更几何更硬"
    }
   ],
   "structure": "几何形分区：圆形、矩形、三角做色块容器；黑细线勾骨架；构图允许不对称的平衡。",
   "fonts": "几何无衬线（Futura / ITC Bauhaus / 思源黑体 Heavy）；标题可全大写。",
   "colors": [
    {
     "h": "#C5392E",
     "name": "砖红",
     "use": "主几何色"
    },
    {
     "h": "#F2B705",
     "name": "铭黄",
     "use": "次几何色"
    },
    {
     "h": "#1D4E89",
     "name": "钴蓝",
     "use": "第三几何色"
    },
    {
     "h": "#141414",
     "name": "黑",
     "use": "线条与文字"
    }
   ],
   "colorNote": "红黄蓝三原色+黑线白底是经典配方；三色面积不必均分，一大两小更现代。",
   "type": "居中或错位叠压；标题可沿几何形排布；全大写短词。",
   "motion": "几何形旋转、滑入拼合（像积木搭好）；克制使用。",
   "donts": "不要渐变、不要拟物、不要超过三原色的第三艳色。",
   "material": "几何插画、粗线图标；照片做几何裁切（圆/方/三角框）。",
   "best_for": [
    "设计教育",
    "文创品牌",
    "展览活动",
    "创意工具"
   ],
   "avoid_for": [
    "严肃金融",
    "医疗"
   ],
   "fp": {
    "圆角": "0（圆除外）",
    "阴影": "无",
    "色数": "3 原色+黑",
    "渐变": "禁",
    "形状": "圆方三角",
    "密度": "中"
   },
   "prompt": "用包豪斯风格设计：米白底 #F3EDE0 上以红圆 #C5392E、黄三角 #F2B705、蓝方块 #1D4E89 做几何色块构图，黑细线勾出网格骨架与分隔；Futura/思源黑体 Heavy 全大写标题；无渐变无阴影；几何形可做旋转拼合动效。理性又活泼，像一百年前定下现代设计的那个学校。",
   "source": "known",
   "lineage": "《设计风小课》05 期风格卡（含祛魅：无「包豪斯色彩/形状」的正统，只有两个时代的引用语法）；CSV 无直接条目。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "references": [
    {
     "title": "百年包豪斯 (Bauhaus) 对当今 UX 设计的启发与影响",
     "url": "https://m.sohu.com/a/364433411_670669/",
     "type": "article"
    },
    {
     "title": "Bauhaus 100 years: how relevant is it today?",
     "url": "https://davidtrubridge.com/blogs/journal/bauhaus-100-years-how-relevant-is-it-today",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Baumans 包豪斯几何显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/baumans",
     "type": "字体"
    },
    {
     "name": "Josefin Sans 1920s 几何装饰字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/josefinsans",
     "type": "字体"
    }
   ],
   "case_images": [
    {
     "img": "../assets/cases/bauhaus/bauhaus-3.jpg",
     "page": "https://xhu96.github.io/bauhaus-ui-library/",
     "caption": "Bauhaus UI 组件库官网首屏：红黄蓝原色几何拼贴配粗描边按钮，形式追随功能"
    },
    {
     "img": "../assets/cases/bauhaus/bauhaus-4.jpg",
     "page": "https://xhu96.github.io/bauhaus-ui-library/",
     "caption": "Bauhaus UI 表单反馈组件区：硬边框输入框、原色进度条与警示条，网格严整"
    },
    {
     "img": "../assets/cases/bauhaus/bauhaus-5.jpg",
     "page": "https://luckymaomi.github.io/ui/styles/bauhaus/",
     "caption": "包豪斯风格页 Hero 卡：原色几何图形与 BAUHAUS 大字标、原色色板一行排开"
    }
   ]
  },
  {
   "id": "mid-century",
   "zh": "中古现代",
   "en": "Mid-Century Modern",
   "family": "swiss-minimal",
   "era": "1950s",
   "mode": "light",
   "tags": [
    "低饱和",
    "几何",
    "有机形状"
   ],
   "summary": "1950s 美国的乐观主义设计：有机曲线、芥末黄与橄榄绿、原子时代的俏皮几何。它把包豪斯的理性焐热了——今天咖啡馆、家居品牌与「复古插画」的温床。",
   "one": "中古现代（Mid-Century Modern）：包豪斯搬去了加州晒太阳——曲线更软，颜色更暖，处处是原子时代的俏皮。",
   "feel": "温暖、复古、松弛乐观——像 1959 年的下午，冰咖啡和爵士乐。",
   "cover": {
    "t": "midcentury",
    "bg": "#F5EBDC",
    "fg": "#3E5C50",
    "ac": "#E0912F",
    "x2": "#2E5E4E"
   },
   "visual": "奶油纸上：芥末黄的有机色块、深绿的三角山、一叠半圆太阳纹；形状边缘手绘感，颜色像晒旧了的海报。",
   "origin": "1945-1969 年美国现代主义（Eames、Nelson 为代表）覆盖家具、平面与建筑；GUI 时代以「复古插画」身份回魂——duolingo 之前的语言类、咖啡类品牌几乎都用过它。",
   "confuse": [
    {
     "id": "bauhaus",
     "txt": "包豪斯硬几何三原色；中古现代软曲线暖色系"
    },
    {
     "id": "organic-biophilic",
     "txt": "有机自然讲环保质感；中古现代讲原子时代的复古俏皮"
    }
   ],
   "structure": "有机形状分区（卵石形、弧形、放射线）；不对称但温馨；留白中等。",
   "fonts": "几何与人文过渡期字体：Futura 圆变体 / Poppins / 思源黑体；可配手写体点缀。",
   "colors": [
    {
     "h": "#E0912F",
     "name": "芥末黄",
     "use": "主暖色"
    },
    {
     "h": "#3E5C50",
     "name": "橄榄绿",
     "use": "主冷色"
    },
    {
     "h": "#C8553D",
     "name": "赭红",
     "use": "点缀"
    },
    {
     "h": "#F5EBDC",
     "name": "奶油纸",
     "use": "底"
    }
   ],
   "colorNote": "暖色系低饱和：芥末、橄榄、赭、陶土；像晒旧的海报，不许荧光色。",
   "type": "居中构图友好；标题可用几何无衬线大写；正文短句。",
   "motion": "形状轻弹跳、太阳纹旋转；节奏慵懒。",
   "donts": "不要高饱和荧光、不要锐利金属感、不要极暗色。",
   "material": "手绘感扁平插画（植物、抽象人形）、纹理纸底。",
   "best_for": [
    "咖啡餐饮",
    "家居生活",
    "播客电台",
    "文创市集"
   ],
   "avoid_for": [
    "硬科技",
    "金融"
   ],
   "fp": {
    "圆角": "有机曲线",
    "阴影": "无或纸纹",
    "色数": "4 暖调",
    "渐变": "禁",
    "形状": "有机几何",
    "密度": "中"
   },
   "prompt": "用中古现代（Mid-Century Modern）风格设计：奶油纸底 #F5EBDC，芥末黄 #E0912F、橄榄绿 #3E5C50、赭红 #C8553D 的有机几何形状（卵石、弧形、放射太阳纹）构图；手绘感扁平插画；Poppins/思源黑体，可配手写点缀；颜色像晒旧的海报，低饱和暖调；动效慵懒轻弹。1950 年代加州的松弛乐观。",
   "source": "known",
   "lineage": "设计史（Eames 时代）转译；CSV 无直接条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "art-deco",
   "case_images": [
    {
     "img": "https://s3-us-west-2.amazonaws.com/idesignawards/uploads/34837/9-16821-18/full/e261ebbf4b0f2b86d8e6a546abd0825e.jpg",
     "page": "https://www.idesignawards.com/winners/zoom.php?eid=9-16821-18&count=2&mode=",
     "caption": "Eames 中古现代主义主题概念网站（IDA 国际设计奖）"
    },
    {
     "img": "https://s3-us-west-2.amazonaws.com/idesignawards/uploads/34837/9-16821-18/full/5a01fcdeda55030b407b1d5d6937f82b.jpg",
     "page": "https://www.idesignawards.com/winners/zoom.php?eid=9-16821-18&count=2&mode=",
     "caption": "Eames 概念网站内页：中古家具配色与曲线形态（IDA 国际设计奖）"
    },
    {
     "img": "https://s3-us-west-2.amazonaws.com/idesignawards/uploads/34837/9-16821-18/full/4ca40f59e621069e670070b253712bf8.jpg",
     "page": "https://www.idesignawards.com/winners/zoom.php?eid=9-16821-18&count=2&mode=",
     "caption": "Eames 概念网站设计细节（IDA 国际设计奖）"
    }
   ],
   "resources": [
    {
     "name": "Jost Futura 风格几何无衬线",
     "url": "https://github.com/google/fonts/tree/main/ofl/jost",
     "type": "字体"
    },
    {
     "name": "Color Leap 时代色板工具（含1950-70年代）",
     "url": "https://colorleap.app",
     "type": "工具"
    }
   ]
  },
  {
   "id": "japanese-minimal",
   "zh": "日式极简",
   "en": "Japanese Minimalism / Wabi-Sabi",
   "family": "swiss-minimal",
   "era": "1990s",
   "mode": "light",
   "tags": [
    "大量留白",
    "低饱和",
    "禁渐变",
    "无阴影"
   ],
   "summary": "侘寂美学与现代零售的结合体：留白即内容，朴素即高级，不完美即美。MUJI 把它做成了全球生意——比极简更静，比瑞士更柔。",
   "one": "日式极简（Japanese Minimalism）：留白不是空，是呼吸——MUJI 式的朴素，安静到能听见纸的声音。",
   "feel": "素净、温润、有禅意——像一间榻榻米房间里的白瓷杯。",
   "cover": {
    "t": "zen",
    "bg": "#F6F3EC",
    "fg": "#3A3733",
    "ac": "#B3402E"
   },
   "visual": "和纸底上一个大的枯墨圆（不全封口），右下角一枚朱印，一条细墨线；留白占 70%。",
   "origin": "侘寂（わびさび）美学——接受不完美与无常——经由柳宗理、原研哉、深泽直人译解为现代设计语言，MUJI（1980）使其全球化。GUI 里的体现是：超大自然留白、低饱和暖灰、垂直排版的偶尔引用。",
   "confuse": [
    {
     "id": "minimalism",
     "txt": "西式极简谈功能减法；日式极简谈「余白」与物性，允许手作不完美"
    },
    {
     "id": "japandi",
     "txt": "Japandi 是日式与北欧的混血：更暖更家居；日式极简更素更克制"
    }
   ],
   "structure": "不对称构图；留白 50%+；垂直排版可做点缀；分区用「间」（空间本身）而非线。",
   "fonts": "Mincho/宋体系（Noto Serif JP/SC）为主，配极简黑体注释；字距放宽。",
   "colors": [
    {
     "h": "#F6F3EC",
     "name": "和纸白",
     "use": "底"
    },
    {
     "h": "#3A3733",
     "name": "墨色",
     "use": "文字"
    },
    {
     "h": "#B3402E",
     "name": "朱印红",
     "use": "唯一点缀"
    }
   ],
   "colorNote": "暖白、墨、一抹朱红——三色止步；材质感（纸纹）允许，光鲜禁止。",
   "type": "行距宽松 2.0+；字距放宽；标题小而精（不如西式大字派张扬）。",
   "motion": "缓慢淡入（500ms+），像呼吸；滚动柔和。",
   "donts": "不要高饱和、不要硬阴影、不要把留白填满。",
   "material": "和纸纹理、手作感摄影（亚麻、陶、木）；留白摄影（negative space）。",
   "best_for": [
    "生活方式品牌",
    "茶饮香氛",
    "文具",
    "冥想应用"
   ],
   "avoid_for": [
    "游戏",
    "大促电商"
   ],
   "fp": {
    "圆角": "0-4px",
    "阴影": "无",
    "色数": "2-3 暖灰",
    "渐变": "禁",
    "留白": "≥50%",
    "质感": "纸"
   },
   "prompt": "用日式极简（侘寂）风格设计：和纸白 #F6F3EC 底，留白占一半以上，构图不对称；墨色 #3A3733 文字，宋体（Noto Serif SC）行距 2.0 字距放宽；朱红 #B3402E 仅作印章式点缀；和纸纹理与手作感摄影；动效 500ms 缓慢淡入如呼吸。素净温润，不完美即美。",
   "source": "known",
   "lineage": "侘寂美学与 MUJI 脉络为设计通识；《设计风小课》未覆盖，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "references": [
    {
     "title": "向简而繁，至臻至禅——由现代产品设计看日本侘寂美学",
     "url": "https://www.artdesign.org.cn/article/view/id/66021",
     "type": "article"
    },
    {
     "title": "无印良品 MUJI 官网",
     "url": "https://www.muji.com.cn/",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Shippori Mincho 明朝体",
     "url": "https://github.com/google/fonts/tree/main/ofl/shipporimincho",
     "type": "字体"
    },
    {
     "name": "Zen Old Mincho 和风明朝体",
     "url": "https://github.com/google/fonts/tree/main/ofl/zenoldmincho",
     "type": "字体"
    },
    {
     "name": "minimalistJapanDesign 日式极简模板",
     "url": "https://github.com/PaidYusuf/minimalistJapanDesign",
     "type": "模板"
    }
   ]
  },
  {
   "id": "japandi",
   "zh": "Japandi",
   "en": "Japandi",
   "family": "swiss-minimal",
   "era": "2020s",
   "mode": "light",
   "tags": [
    "低饱和",
    "大量留白",
    "柔影"
   ],
   "summary": "日式侘寂 × 北欧 hygge 的混血：比日式多一分圆润暖意，比北欧多一分东方克制。家居与生活方式内容的流量密码。",
   "one": "Japandi：日式的静，加上北欧的暖——两拨爱干净的人碰了个杯。",
   "feel": "温润、圆熟、刚刚好的舒服——亚麻沙发上一只粗陶杯。",
   "cover": {
    "t": "scandi",
    "bg": "#F1EBE2",
    "fg": "#5A5248",
    "ac": "#A8756A",
    "x2": "#C9BCA8"
   },
   "visual": "亚麻米底上：一个陶色拱形、一个浅木色圆弧、一枚亚麻圆点；边缘圆润，颜色像没吃饱的暖。",
   "origin": "「Japandi」一词 2010s 末由家居媒体定型（日式 wabi-sabi + 斯堪的纳维亚 functionalism），2020 疫情居家潮中成为家居/生活方式设计第一大词。",
   "confuse": [
    {
     "id": "japanese-minimal",
     "txt": "日式极简更素更空更严肃；Japandi 更暖更圆更居家"
    },
    {
     "id": "scandinavian",
     "txt": "北欧明快功能性；Japandi 压暗一档、材质感更重"
    }
   ],
   "structure": "圆润卡片与拱形元素；材质分区（亚麻/木/陶）；留白 35-45%。",
   "fonts": "圆润人文无衬线（Nunito Sans / 思源黑体）配宋体标题亦可；字重轻。",
   "colors": [
    {
     "h": "#F1EBE2",
     "name": "亚麻米",
     "use": "底"
    },
    {
     "h": "#5A5248",
     "name": "暖灰褐",
     "use": "文字"
    },
    {
     "h": "#A8756A",
     "name": "陶粉",
     "use": "主点缀"
    },
    {
     "h": "#7D8B6F",
     "name": "鼠尾草绿",
     "use": "次点缀"
    }
   ],
   "colorNote": "大地色系全家桶：米、陶、鼠尾草、浅木；饱和度全线 ≤30%。",
   "type": "左对齐；行高 1.8；标题轻字重 500-600，不压迫。",
   "motion": "缓慢淡入与轻浮（300-400ms）；像织物垂坠。",
   "donts": "不要高饱和、不要冷蓝紫、不要锐利直角大色块。",
   "material": "实物质感摄影（亚麻、陶器、原木、干花）；水彩或色块插画。",
   "best_for": [
    "家居生活",
    "生活方式内容",
    "疗愈应用",
    "民宿品牌"
   ],
   "avoid_for": [
    "电竞",
    "科技发布会"
   ],
   "fp": {
    "圆角": "12-20px",
    "阴影": "极柔",
    "色数": "4 大地色",
    "渐变": "禁",
    "质感": "织物",
    "密度": "低"
   },
   "prompt": "用 Japandi 风格设计：亚麻米底 #F1EBE2，大地色系（陶粉 #A8756A、鼠尾草绿 #7D8B6F、浅木色）圆角卡片与拱形元素；圆润人文无衬线配宋体标题，字重轻、行高 1.8；实物质感摄影（亚麻陶器原木）；柔影缓动。日式的静加北欧的暖，居家刚刚好。",
   "source": "known",
   "lineage": "家居媒体命名（2010s 末）为通识记录；CSV 无条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "references": [
    {
     "title": "160平日式、北欧、中古两室装修案例：Japandi 的双重底色",
     "url": "https://m.pchouse.com.cn/dingzhi/case/604275",
     "type": "article"
    },
    {
     "title": "向简而繁，至臻至禅——由现代产品设计看日本侘寂美学",
     "url": "https://www.artdesign.org.cn/article/view/id/66021",
     "type": "article"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/japandi/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/japandi/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Noto Serif JP 日式明朝体",
     "url": "https://github.com/google/fonts/tree/main/ofl/notoserifjp",
     "type": "字体"
    },
    {
     "name": "Zen Kaku Gothic New 和风黑体",
     "url": "https://github.com/google/fonts/tree/main/ofl/zenkakugothicnew",
     "type": "字体"
    }
   ],
   "case_images": [
    {
     "img": "../assets/cases/japandi/japandi-4.jpg",
     "page": "https://timekairos.com/project/koan",
     "caption": "KOAN 咖啡烘焙品牌网页设计：木作材质、衬线字与大留白的日式侘寂多端版式"
    },
    {
     "img": "../assets/cases/japandi/japandi-5.jpg",
     "page": "https://www.kinfolk.com/",
     "caption": "Kinfolk 杂志官网：白底衬线字标与大面积留白的斯堪的纳维亚式极简界面"
    }
   ]
  },
  {
   "id": "scandinavian",
   "zh": "北欧风",
   "en": "Scandinavian",
   "family": "swiss-minimal",
   "era": "1950s",
   "mode": "light",
   "tags": [
    "大量留白",
    "低饱和",
    "柔影",
    "小圆角"
   ],
   "summary": "功能主义 + 自然光 + 「hygge 舒服」：白墙木地板上一抹鼠尾草绿。它把极简做得让人想住进去——IKEA 把它做成了全世界家里都有的样子。",
   "one": "北欧风（Scandinavian）：极简里加了一束自然光和一杯咖啡——干净，但不冷。",
   "feel": "明亮、干净、窝心——白墙上有一格阳光斜过来。",
   "cover": {
    "t": "scandi",
    "bg": "#F4F2EE",
    "fg": "#4A4A45",
    "ac": "#8FA98F",
    "x2": "#D9C7B2"
   },
   "visual": "暖白底上：一个鼠尾草绿的拱门、一个浅木色圆柱、一颗亚麻色圆点；细黑线当踢脚线。",
   "origin": "1930-60 年代北欧功能主义（ Scandinavian Design：IKEA、Alvar Aalto 脉络）主张「日常之美」；UI 语境里是 2010s 「clean design」的暖色分支——比纯极许多一分木色与圆角。",
   "confuse": [
    {
     "id": "minimalism",
     "txt": "极简可以冷；北欧必须暖——木色、织物、自然光缺一不可"
    },
    {
     "id": "japandi",
     "txt": "Japandi 更暗更东方；北欧更亮更轻快"
    }
   ],
   "structure": "清晰栅格 + 圆角容器；功能分区直白（厨房是厨房，客厅是客厅）；留白 40%。",
   "fonts": "圆润人文无衬线（Nunito / Source Sans / 思源黑体）；自然大写不刻意。",
   "colors": [
    {
     "h": "#F4F2EE",
     "name": "暖白",
     "use": "墙面底"
    },
    {
     "h": "#8FA98F",
     "name": "鼠尾草绿",
     "use": "主点缀"
    },
    {
     "h": "#D9C7B2",
     "name": "浅木",
     "use": "次点缀"
    },
    {
     "h": "#4A4A45",
     "name": "炭灰",
     "use": "文字"
    }
   ],
   "colorNote": "白 70% + 木色 20% + 一个自然色点缀（绿/蓝灰/赭）；永远像有自然光。",
   "type": "左对齐；行高 1.7-1.8；标题 600 字重不压迫。",
   "motion": "轻快淡入、轻浮动；冬天里的一点点活泼。",
   "donts": "不要深色背景、不要荧光色、不要大红色块。",
   "material": "自然材质摄影（木、棉麻、绿植）、手作感插画。",
   "best_for": [
    "家居电商",
    "生活方式内容",
    "SaaS 营销页",
    "亲子"
   ],
   "avoid_for": [
    "暗黑美学",
    "夜店娱乐"
   ],
   "fp": {
    "圆角": "8-16px",
    "阴影": "极柔",
    "色数": "3-4 自然色",
    "渐变": "禁",
    "明度": "高",
    "密度": "低"
   },
   "prompt": "用北欧风（Scandinavian）风格设计：暖白底 #F4F2EE，木色与一个自然点缀色（鼠尾草绿 #8FA98F），圆角 12px 容器加极柔阴影；Nunito/思源黑体，明亮行高宽松；自然材质摄影（原木棉麻绿植）；整体像洒进自然光的干净房间——干净但不冷。",
   "source": "known",
   "lineage": "北欧功能主义设计史转译；CSV 无直接条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/08/image17.jpg",
     "page": "https://www.uisdc.com/flat-design-2-examples",
     "caption": "Helbak 丹麦陶艺品牌官网，斯堪的纳维亚式极简（优设 UISDC）"
    }
   ],
   "references": [
    {
     "title": "向简而繁，至臻至禅——由现代产品设计看日本侘寂美学（含斯堪的纳维亚设计对照）",
     "url": "https://www.artdesign.org.cn/article/view/id/66021",
     "type": "article"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/scandinavian/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/scandinavian/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Designsystemet 挪威公共部门设计系统",
     "url": "https://designsystemet.no/en/",
     "type": "组件库"
    },
    {
     "name": "hugo-nordpol 北欧配色极简博客主题",
     "url": "https://github.com/christian-korneck/hugo-nordpol",
     "type": "模板"
    },
    {
     "name": "Nordic Store Tailwind 商城模板",
     "url": "https://github.com/Le000000000000/Nordic-Store",
     "type": "模板"
    }
   ]
  },
  {
   "id": "e-ink-paper",
   "zh": "E-Ink 纸感",
   "en": "E-Ink / Paper",
   "family": "swiss-minimal",
   "era": "2020s",
   "mode": "light",
   "tags": [
    "大量留白",
    "高对比",
    "禁渐变",
    "等宽字"
   ],
   "summary": "把屏幕当成一张安静的纸：米白底、墨黑字、颗粒纹理、没有一丝动画余晖。数字极简主义运动的视觉旗帜——阅读应用的慢生活宣言。",
   "one": "E-Ink 纸感（E-Ink / Paper）：把屏幕做回一张纸——没有反光、没有余晖，只有墨和留白。",
   "feel": "安静、专注、慢下来——像在 Kindle 上读一本旧书。",
   "cover": {
    "t": "paper",
    "bg": "#F5F1E6",
    "fg": "#2B2620",
    "ac": "#B4690E",
    "x2": "#FFE082"
   },
   "visual": "米黄纸底：粗黑标题、灰墨段落行、一道荧光黄划线；轻微纸纹颗粒，边缘略暗。",
   "origin": "电子墨水屏（Kindle、ReMarkable）的美学反哺软件：2020s 「digital wellbeing / slow tech」运动把它变成刻意的设计选择——CSV #56 记录其指纹（无运动模糊、颗粒质感、翻页式切换）。",
   "confuse": [
    {
     "id": "newspaper",
     "txt": "报纸密排讲当日信息量；纸感讲阅读舒适与静，密度可以很低"
    },
    {
     "id": "japanese-minimal",
     "txt": "日式留白讲禅意构图；纸感讲墨水与纸张的物质仿真"
    }
   ],
   "structure": "单栏阅读流为主；分区用纸的物理逻辑（折叠、撕边、装订线）而非 UI 卡片。",
   "fonts": "衬线正文（Noto Serif / 思源宋）+ 等宽注释；墨色黑而非纯黑（#1A1A1A 级）。",
   "colors": [
    {
     "h": "#F5F1E6",
     "name": "米纸",
     "use": "底"
    },
    {
     "h": "#2B2620",
     "name": "墨黑",
     "use": "文字"
    },
    {
     "h": "#B4690E",
     "name": "荧光橘黄",
     "use": "划线标记（可选）"
    }
   ],
   "colorNote": "墨与纸为全部；荧光划线是唯一的「现代污染」，用即点题。",
   "type": "正文 17-19px、行高 2.0；两端对齐可选；标题衬线粗。",
   "motion": "翻页式切换（无余晖的硬切换）、墨水刷新感抖动；禁平滑滚动光晕。",
   "donts": "不要渐变、不要发光、不要彩色照片（做旧成单色）。",
   "material": "纸纹颗粒 overlay、手写批注、单色图像。",
   "best_for": [
    "阅读应用",
    "笔记工具",
    "专注写作",
    "数字戒断产品"
   ],
   "avoid_for": [
    "视频娱乐",
    "实时数据"
   ],
   "fp": {
    "圆角": "0-2px",
    "阴影": "无",
    "色数": "2",
    "渐变": "禁",
    "动效": "翻页硬切",
    "质感": "纸纹"
   },
   "prompt": "用 E-Ink 纸感风格设计：米纸底 #F5F1E6、墨黑 #2B2620 文字，衬线正文 18px 行高 2.0；纸纹颗粒质感覆盖，切换用无余晖的翻页硬切（像电子墨水刷新）；荧光橘黄划线为唯一强调；无渐变无发光无彩色照片。把屏幕做回一张安静的纸。",
   "source": "csv",
   "lineage": "styles.csv #56（E-Ink / Paper）；slow tech 运动脉络为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "references": [
    {
     "title": "「小又废」的墨水屏，为什么人人抢着买？",
     "url": "https://www.pconline.com.cn/focus/2088/20880932.html",
     "type": "article"
    },
    {
     "title": "海信Hi Reader（百科条目）",
     "url": "https://baike.baidu.com/item/%E6%B5%B7%E4%BF%A1Hi%20Reader",
     "type": "wiki"
    },
    {
     "title": "inkflux：为墨水屏设计的极简阅读前端（开源项目）",
     "url": "https://github.com/corderop/inkflux",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "inkflux 墨水屏极简阅读前端",
     "url": "https://github.com/corderop/inkflux",
     "type": "脚手架"
    },
    {
     "name": "PaperCSS 纸感手绘风 CSS",
     "url": "https://github.com/papercss/papercss",
     "type": "组件库"
    },
    {
     "name": "Literata 电子书阅读衬线字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/literata",
     "type": "字体"
    }
   ],
   "case_images": [
    {
     "img": "../assets/cases/e-ink-paper/e-ink-paper-4.jpg",
     "page": "https://www.zdnet.com/article/boox-go-10-3-gen-2-lumi-review/",
     "caption": "BOOX Go 10.3 墨水平板的电子书阅读界面，手写笔直接在书页上圈画批注"
    },
    {
     "img": "../assets/cases/e-ink-paper/e-ink-paper-5.jpg",
     "page": "https://remarkable.com/products/remarkable-2",
     "caption": "reMarkable 2 官方场景图：墨水屏手写笔记界面呈现纸感 UI"
    },
    {
     "img": "../assets/cases/e-ink-paper/e-ink-paper-6.jpg",
     "page": "https://www.zdnet.com/article/boox-go-10-3-gen-2-lumi-review/",
     "caption": "BOOX 墨水平板文档界面：划词弹出复制/翻译等操作菜单，页面带手写批注"
    }
   ]
  },
  {
   "id": "notion-style",
   "zh": "Notion 文档风",
   "en": "Notion-style",
   "family": "grid-module",
   "era": "2020s",
   "mode": "light",
   "tags": [
    "小圆角",
    "无阴影",
    "低饱和",
    "网格"
   ],
   "summary": "「一张白纸 + 积木块」的文档美学：黑白为主、块状内容随手拖拽、斜杠命令、插上一个小图标就开张。它定义了这一代笔记与协作工具的长相。",
   "one": "Notion 文档风（Notion-style）：一块白纸，内容是随手拖动的积木——文档工具的当代默认长相。",
   "feel": "轻快、随性、干事的样子——像一张刚摊开的白纸，写着写着就有了结构。",
   "cover": {
    "t": "doc",
    "bg": "#F7F6F3",
    "fg": "#37352F",
    "ac": "#2EAADC"
   },
   "visual": "暖白纸面上：粗标题、灰正文行、两个方块勾选任务、一排三色小块像拖拽中的积木；无边框无阴影，结构全靠缩进。",
   "origin": "Notion（2016-2020 爆发）确立的块编辑器范式衍生出的视觉语言：文字黑 #37352F、纸白 #FFFFFF、点睛蓝、随手 emoji、slash 命令。被 Obsidian、飞书文档等一众工具跟随，成为「文档工具审美」的代名词。",
   "confuse": [
    {
     "id": "editorial",
     "txt": "编辑排版重版式礼仪；Notion 风反礼仪——怎么快怎么来"
    }
   ],
   "structure": "单栏流式块堆叠：H1/H2/正文/列表/勾选/引用/数据库视图皆为「块」；缩进即层级。",
   "fonts": "ui-sans（系统默认感）：Inter / 苹方；标题 600 黑、正文 400；刻意「不像设计过」。",
   "colors": [
    {
     "h": "#FFFFFF",
     "name": "纸白",
     "use": "底"
    },
    {
     "h": "#37352F",
     "name": "暖黑",
     "use": "文字"
    },
    {
     "h": "#2EAADC",
     "name": "点睛蓝",
     "use": "链接与选中"
    }
   ],
   "colorNote": "几乎黑白；彩色只出现在用户自选的块色与少量链接蓝；灰阶做全部层级。",
   "type": "左对齐单栏（栏宽 720px 级）；标题 700、正文 400；行内代码用等宽灰底。",
   "motion": "块拖拽的吸附、勾选打勾动效、弹层淡入——功能性微动效，无装饰动效。",
   "donts": "不要重容器（卡片海/大阴影）、不要品牌大色块、不要居中排版。",
   "material": "行内 emoji 与小贴图是合法装饰（内容的一部分）；配图少而小。",
   "best_for": [
    "文档工具",
    "知识库",
    "协作产品",
    "个人主页"
   ],
   "avoid_for": [
    "营销首页",
    "游戏娱乐"
   ],
   "fp": {
    "圆角": "3-6px",
    "阴影": "无",
    "色数": "黑白+点睛",
    "渐变": "禁",
    "容器": "弱",
    "密度": "中"
   },
   "prompt": "用 Notion 文档风设计：暖白纸面 #FFFFFF、暖黑文字 #37352F，单栏流式「块」结构（标题/正文/待办勾选/引用/简单表格），缩进表达层级；几乎无边框阴影，系统感无衬线字体；蓝色 #2EAADC 只给链接与选中；轻微的拖拽与打勾微动效。像一张聪明的白纸，轻快随性。",
   "source": "known",
   "lineage": "Notion 产品语言提炼；styles.csv #38 提及 Notion-style interfaces 佐证；待核验。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "evolves_from": "minimalism",
   "references": [
    {
     "title": "深度使用 Notion 七年，这是我的经验、技巧与建议",
     "url": "https://sspai.com/post/102031",
     "type": "article"
    },
    {
     "title": "Notion 10 年发展史",
     "url": "https://sspai.com/post/80474",
     "type": "article"
    },
    {
     "title": "Notion 官网",
     "url": "https://www.notion.com/",
     "type": "official"
    }
   ],
   "color_variants": [
    {
     "name": "暗色",
     "colors": [
      {
       "h": "#191919",
       "name": "炭黑",
       "use": "底"
      },
      {
       "h": "#252525",
       "name": "深灰",
       "use": "卡面"
      },
      {
       "h": "#D4D4D4",
       "name": "浅灰",
       "use": "主文字"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "react-notion-x Notion 风格页面渲染器",
     "url": "https://github.com/NotionX/react-notion-x",
     "type": "组件库"
    },
    {
     "name": "Notion Avatar Maker 风格头像生成器",
     "url": "https://github.com/Mayandev/notion-avatar",
     "type": "工具"
    },
    {
     "name": "nextjs-notion-starter-kit Notion 博客模板",
     "url": "https://github.com/Transitive-Bullshit/nextjs-notion-starter-kit",
     "type": "模板"
    }
   ],
   "case_images": [
    {
     "img": "../assets/cases/notion-style/notion-style-4.jpg",
     "page": "https://www.notion.com/product/docs",
     "caption": "Notion 企业 Wiki 主页：黑白灰界面配 emoji 图标、分栏数据库，文档即界面"
    },
    {
     "img": "../assets/cases/notion-style/notion-style-5.jpg",
     "page": "https://www.notion.com/product/docs",
     "caption": "Notion Roadmap 看板视图：状态分组卡片数据库与顶部面包屑导航"
    },
    {
     "img": "../assets/cases/notion-style/notion-style-6.jpg",
     "page": "https://www.notion.com/product/docs",
     "caption": "Notion 文档页与行内评论：极简排版、emoji 页标和协作高亮"
    }
   ]
  },
  {
   "id": "skeuomorphism",
   "zh": "经典拟物",
   "en": "Skeuomorphism",
   "family": "skeuomorph",
   "era": "2000s",
   "mode": "light",
   "tags": [
    "3D 质感",
    "渐变",
    "柔影",
    "低饱和"
   ],
   "summary": "界面仿真物件的黄金时代：皮革缝线的日历、毡面牌桌、拉丝金属的播放器。乔布斯时代的 iOS 把它推向巅峰——界面必须让你一眼认出「这来自哪个真实物件」。",
   "one": "经典拟物（Skeuomorphism）：日历有皮封面，删除像进碎纸机——界面是真实世界的精致仿真。",
   "feel": "华丽、厚重、-touch 得到——像一台镶了金属边的老式收音机。",
   "cover": {
    "t": "skeuo",
    "bg": "#4A3226",
    "fg": "#E8E0D0",
    "ac": "#2E7D32"
   },
   "visual": "深木纹台面上：一颗带缝线的绿色毛毡圆垫、一颗拉丝金属胶囊按钮顶着白色高光、四角露着半颗螺丝。",
   "origin": "GUI 之initial本能（1984 Macintosh 写字桌隐喻）到 2007-2012 iOS 巅峰（Scott Forstall 时期的皮质日历、Game Center 毡桌）；2013 年 iOS 7 扁平化政变后退场。Jony Ive 主导的《人类界面指南》「真实物件隐喻」是其纲领。",
   "confuse": [
    {
     "id": "neumorphism",
     "txt": "新拟物只玩同色光影；经典拟物真给材质——木纹皮革金属一样不少"
    },
    {
     "id": "toy-3d",
     "txt": "玩具 3D 是可爱化的塑料渲染；经典拟物是写实化的贵重材质"
    }
   ],
   "structure": "界面 = 物件拼装：容器是皮夹/木桌/玻璃面板，控件是实体按钮/拉杆/纸页；层级用物理叠放表达。",
   "fonts": "Helvetica Neue / Georgia（纸面内容）+ 缝线上的压印字；字要「刻」进去而不是「印」上去。",
   "colors": [
    {
     "h": "#5D4037",
     "name": "皮革棕",
     "use": "容器主材质"
    },
    {
     "h": "#2E7D32",
     "name": "台面绿",
     "use": "毡面游戏桌面"
    },
    {
     "h": "#E8E0D0",
     "name": "缝线米",
     "use": "边饰与文字"
    },
    {
     "h": "#B8B2A4",
     "name": "金属灰",
     "use": "按钮与边框"
    }
   ],
   "colorNote": "材质色 = 界面色：木、皮、毡、金属的真实色相；渐变是塑造材质的手段而非装饰。",
   "type": "内容按「印在物件上」处理：纸面上的衬线字、压印标签、刻度盘数字。",
   "motion": "物理动画：页面像纸一样翻、抽屉像轨道滑、按钮按下有行程。iOS 6 弹性滚动是遗产。",
   "donts": "不要半途而废——拟物十件套做三件就廉价；材质要跟到底。",
   "material": "材质贴图（木纹/皮革/亚麻/拉丝金属）+ 高光阴影分层；拟物图标巅峰期（早期 iOS 图标工厂）。",
   "best_for": [
    "复古主题",
    "游戏界面",
    "音乐播放器",
    "概念演示"
   ],
   "avoid_for": [
    "信息密集工具",
    "无障碍优先",
    "现代 SaaS"
   ],
   "fp": {
    "圆角": "8-16px",
    "阴影": "多层实体影",
    "色数": "材质色系",
    "渐变": "材质必需",
    "质感": "木/皮/金属",
    "密度": "中"
   },
   "prompt": "用经典拟物（Skeuomorphism）风格设计：界面仿真真实物件——深木纹台面 #4A3226、皮革容器带缝线 #E8E0D0、绿色毛毡台面 #2E7D32、拉丝金属按钮配白色高光；文字像刻印在材质上；动效物理化（翻页/抽屉/按钮行程）；材质渐变与多层阴影是塑造手段。华丽的仿真，像一台老式收音机。注意全套材质做满，做三件就廉价。",
   "source": "csv",
   "lineage": "styles.csv #13（Skeuomorphism）+ iOS 6 时代史实；Forstall/Ive 脉络为通识。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "flat-design",
   "references": [
    {
     "title": "扁平化已死？从Airbnb改版看拟物化设计的第3次文艺复兴",
     "url": "https://www.uisdc.com/design-trend-3",
     "type": "article"
    },
    {
     "title": "拟物化设计要从Game Center说起：苹果设计的口述历史 (5)",
     "url": "https://www.36kr.com/p/1641777741825",
     "type": "article"
    },
    {
     "title": "拟真（skeuomorphism）百科条目",
     "url": "https://baike.baidu.com/item/%E6%8B%9F%E7%9C%9F/7799745",
     "type": "wiki"
    }
   ],
   "resources": [
    {
     "name": "skeuomorphic-ios-css iOS7 前拟物 CSS 复刻",
     "url": "https://github.com/naipofo/skeuomorphic-ios-css",
     "type": "组件库"
    },
    {
     "name": "Legacy iOS UI Kit 拟物 iOS 界面套件",
     "url": "https://www.figma.com/community/file/1405594264448489514/legacy-ios-ui-kit",
     "type": "Figma Kit"
    },
    {
     "name": "SKEUOMORPHIC ELEMENTS 拟物元件包",
     "url": "https://www.figma.com/community/file/1334574172327134491/skeuomorphic-elements",
     "type": "Figma Kit"
    }
   ]
  },
  {
   "id": "claymorphism",
   "zh": "黏土拟态",
   "en": "Claymorphism",
   "family": "skeuomorph",
   "era": "2020s",
   "mode": "light",
   "tags": [
    "大圆角",
    "柔影",
    "高饱和",
    "3D 质感"
   ],
   "summary": "把界面捏成软软的黏土：胖乎乎的圆角、双层软影、糖果色配大高光。2021 年从 3D 插画圈漫进 UI 的可爱风暴——儿童产品与工具类欢迎页的最爱。",
   "one": "黏土拟态（Claymorphism）：界面是捏出来的软陶——胖圆角、双软影、糖果色，捏一下会回弹。",
   "feel": "软糯、憨厚、想捏一把——像 Fisher-Price 玩具和黏土动画的合体。",
   "cover": {
    "t": "clay",
    "bg": "#EFE7FB",
    "fg": "#7C5CBF",
    "ac": "#B18CFE"
   },
   "visual": "淡紫底上一大块圆滚滚的紫色软陶卡片（左上大高光、底下拖着一层模糊的软影），旁边挤着一颗小胶囊。",
   "origin": "2021 年由乌克兰设计师 MiksKS 的 3D 插画集引爆命名，同年 CSV #9 收录其 UI 指纹（胖圆角 16-24px、双层影、3-4px 粗边可选）。它是拟物家族的可爱化分支：不求写实，只求捏感。",
   "confuse": [
    {
     "id": "neumorphism",
     "txt": "新拟物同色低调、对比差；黏土高饱和糖果色、对比清晰"
    },
    {
     "id": "toy-3d",
     "txt": "黏土是哑光磨砂的软；玩具 3D 是高光泽的塑料亮"
    }
   ],
   "structure": "胖容器语法：圆角 16-34px、双层影（紧贴深影+外扩浅影）、粗描边可选；元素之间保持软糖般的间距。",
   "fonts": "圆润无衬线：Nunito / Baloo 2 / 站酷快乐体；字重 600-800。",
   "colors": [
    {
     "h": "#EFE7FB",
     "name": "淡芋紫",
     "use": "底"
    },
    {
     "h": "#B18CFE",
     "name": "香芋紫",
     "use": "主黏土"
    },
    {
     "h": "#FDBCB4",
     "name": "蜜桃粉",
     "use": "辅黏土"
    },
    {
     "h": "#98FF98",
     "name": "薄荷绿",
     "use": "点缀"
    }
   ],
   "colorNote": "糖果色高明度中饱和；同屏 3-4 色；白色高光和深色同色系影是体积感来源。",
   "type": "居中构图友好；标题胖字重；按钮内文字加白或同色深一档。",
   "motion": "按压压缩 8% 再回弹（软陶手感）、漂浮轻晃、果冻入场。",
   "donts": "不要锐角、不要硬阴影、不要低饱和性冷淡色。",
   "material": "3D 黏土质感图标与插画（哑光软陶+柔光）；无锐利金属。",
   "best_for": [
    "儿童教育",
    "萌系工具",
    "欢迎引导页",
    "休闲游戏"
   ],
   "avoid_for": [
    "金融医疗",
    "奢侈品",
    "严肃政务"
   ],
   "fp": {
    "圆角": "16-34px",
    "阴影": "双层软影",
    "色数": "3-4 糖果色",
    "渐变": "微",
    "质感": "哑光黏土",
    "密度": "低"
   },
   "prompt": "【定位】用黏土拟态（Claymorphism）设计：界面像捏出来的软陶——胖圆角、双软影、糖果色，按一下会回弹。\n【结构】24-32px 大圆角卡片承载内容，间距宽松，圆角全局统一。\n【字体】Baloo 2 / Quicksand 圆体，粗标题配舒适正文。\n【颜色】淡底（奶紫 #F3EEFF 或奶油 #FFF7EC）、糖果主色 #B18CFE 一枚、深文字 #4A4458；整体柔和但正文要够深可读。\n【排版】居中或左对齐，字号偏大，行高 1.6。\n【质感】双层阴影（外层彩色弥散＋内层高光），元素像有厚度的小软块；图标用圆胖 3D 或同气质粗线。\n【动效】按下回弹（scale .96→1 spring）；不要尖锐转场、不要直角、不要金属与玻璃质感。\n【边界】适合儿童、教育、轻工具、情绪类应用；不适合严肃金融与法律。",
   "source": "csv",
   "lineage": "styles.csv #9（Claymorphism）提供指纹与色值；MiksKS 起源脉络为补写待核验。",
   "gui_tier": "pers",
   "platforms": [
    "mobile"
   ],
   "prompt_negative": "不要直角与细描边；不要纯黑文字；不要高饱和警示红；不要扁平无阴影；不要金属/玻璃/纸质质感；不要密集小字号表格；不要默认暗黑配色。",
   "evolves_from": "neumorphism",
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/claymorphism/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/claymorphism/mobile.html",
     "device": "mobile"
    }
   ],
   "references": [
    {
     "title": "Claymorphism in 2026: The Three-Shadow Recipe for Soft 3D UI",
     "url": "https://theplusaddons.com/blog/claymorphism/",
     "type": "article"
    }
   ],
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
   "resources": [
    {
     "name": "clay.css 黏土拟态 CSS 库",
     "url": "https://github.com/codeAdrian/clay.css",
     "type": "组件库"
    },
    {
     "name": "Claymorphism Generator 三阴影参数生成器",
     "url": "https://hype4.academy/tools/claymorphism-generator",
     "type": "工具"
    }
   ],
   "case_images": [
    {
     "img": "../assets/cases/claymorphism/claymorphism-4.jpg",
     "page": "https://www.uisdc.com/claymorphism",
     "caption": "黏土拟态仪表盘界面拼贴：图表卡片、按钮都带捏塑质感，配 3D 小手元素"
    },
    {
     "img": "../assets/cases/claymorphism/claymorphism-5.jpg",
     "page": "https://www.uisdc.com/claymorphism",
     "caption": "黏土质感卡片式界面组件：大圆角容器配内外双层投影的胖按钮"
    },
    {
     "img": "../assets/cases/claymorphism/claymorphism-6.jpg",
     "page": "https://www.uisdc.com/claymorphism",
     "caption": "标准卡片与 Claymorphic 卡片对比图：标注投影方向与圆角的差异"
    }
   ]
  },
  {
   "id": "toy-3d",
   "zh": "玩具 3D",
   "en": "Toy 3D / Glossy Plastic",
   "family": "skeuomorph",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "3D 质感",
    "大圆角",
    "高饱和",
    "柔影"
   ],
   "summary": "高光泽的塑料玩具世界：饱和糖果色、亮面高光、圆滚滚的 3D 形体。Blender 大众化后长出的风格——每一帧都像新品未拆封的 Fisher-Price。",
   "one": "玩具 3D（Toy 3D）：亮面塑料质感的圆滚滚 3D 世界——新品未拆封的那种光。",
   "feel": "饱满、光泽、快乐水味——像超市玩具货架的塑料反光。",
   "cover": {
    "t": "clay",
    "bg": "#DFF3FF",
    "fg": "#2E9BD6",
    "ac": "#FFB525"
   },
   "visual": "淡蓝底上亮橙色的圆润块面，高光点又亮又集中（塑料反光），边缘一圈环境色反光；底下软影干净。",
   "origin": "Blender/免费 3D 管线大众化（2020s）+ Dribbble 3D 插画潮的产物：黏土拟态的光泽版、3D 超写实的卡通版。代表场景是 SaaS 营销页的 3D 角色、币圈与工具类 App 的引导页。",
   "confuse": [
    {
     "id": "claymorphism",
     "txt": "黏土哑光磨砂软陶；玩具 3D 高光泽硬塑料，高光锐利"
    },
    {
     "id": "3d-hyperrealism",
     "txt": "超写实追求真实材质与物理光；玩具 3D 刻意卡通化的不真实"
    }
   ],
   "structure": "3D 元素为绝对主角，UI 退为极简轨道；构图居中、主体大、景深浅。",
   "fonts": "圆润无衬线（Poppins / 思源黑体）；文字服务 3D 主体。",
   "colors": [
    {
     "h": "#FFB525",
     "name": "玩具橙",
     "use": "主形体"
    },
    {
     "h": "#2E9BD6",
     "name": "塑料蓝",
     "use": "辅形体"
    },
    {
     "h": "#DFF3FF",
     "name": "淡蓝底",
     "use": "背景"
    }
   ],
   "colorNote": "高饱和糖果色 + 白色锐高光 + 深色同色系暗部；环境色反光让形体「落」进场景。",
   "type": "少字大字；标题 700；按钮做成 3D 胶囊。",
   "motion": "3D 形体缓慢自转、浮动、入场弹性；粒子彩纸点缀。",
   "donts": "不要写实纹理（划痕/灰尘）、不要暗黑氛围、不要锐利边缘。",
   "material": "亮面塑料/果冻/橡胶渲染；地面反射与柔和棚灯。",
   "best_for": [
    "产品引导页",
    "儿童科技",
    "休闲应用",
    "营销 hero"
   ],
   "avoid_for": [
    "专业工具",
    "阅读产品"
   ],
   "fp": {
    "圆角": "全圆",
    "阴影": "软影",
    "色数": "3-4 高饱和",
    "渐变": "形体光影",
    "质感": "亮面塑料",
    "密度": "低"
   },
   "prompt": "用玩具 3D（Toy 3D）风格设计：高光泽塑料质感的圆滚滚 3D 形体为主角（玩具橙 #FFB525 配塑料蓝 #2E9BD6，淡蓝背景 #DFF3FF），锐利白高光与环境色反光，浅景深棚灯渲染；UI 极简退后，圆润字体少字大字；形体缓慢自转与弹性入场。像新品未拆封的玩具世界。",
   "source": "known",
   "lineage": "Blender 大众化后的插画潮流；CSV #5/#9 相邻佐证；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2025/10/ysbanner-20251014-2.webp",
     "page": "https://www.uisdc.com/figma-3d-ui-2",
     "caption": "用 Figma 绘制 3D 质感 UI 实操案例（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2026/04/3D-figure-20260414-1.webp",
     "page": "https://www.uisdc.com/group/666409.html",
     "caption": "插画转 3D 手办玩具质感模型案例（优设 UISDC）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2026/02/3D-20260209-1.webp",
     "page": "https://www.uisdc.com/group/660000.html",
     "caption": "3D 风格设计公式与潮玩质感案例（优设 UISDC）"
    }
   ],
   "references": [
    {
     "title": "知识点+实操案例！教你用Figma画出3D质感UI",
     "url": "https://www.uisdc.com/figma-3d-ui",
     "type": "article"
    },
    {
     "title": "D.Design 堆友！1000+ 免费可商用3D素材",
     "url": "https://www.uisdc.com/d-design",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "草莓奶油",
     "colors": [
      {
       "h": "#FFF3E9",
       "name": "奶油",
       "use": "底"
      },
      {
       "h": "#FF6B8A",
       "name": "草莓",
       "use": "主色"
      },
      {
       "h": "#FFD93D",
       "name": "奶黄",
       "use": "辅色"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "堆友 D.Design 免费商用 3D 素材库",
     "url": "https://d.design",
     "type": "素材"
    },
    {
     "name": "Spline 轻量 3D 设计工具",
     "url": "https://spline.design",
     "type": "工具"
    },
    {
     "name": "3dicons 开源 3D 图标库",
     "url": "https://github.com/realvjy/3dicons",
     "type": "图标"
    },
    {
     "name": "Quaternius CC 免费 3D 模型库",
     "url": "https://quaternius.com",
     "type": "素材"
    }
   ]
  },
  {
   "id": "3d-hyperrealism",
   "zh": "3D 超写实",
   "en": "3D & Hyperrealism",
   "family": "skeuomorph",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "3D 质感",
    "渐变",
    "柔影"
   ],
   "summary": "以假乱真的 3D 渲染：玻璃的折射、金属的反射、布料的绒感——物理引擎级别的光影把产品捧成艺术品。高端电商与发布会页面的重型武器。",
   "one": "3D 超写实（3D & Hyperrealism）：物理引擎级的光影——玻璃会折射，金属会映出环境，假得像真的。",
   "feel": "昂贵、精密、有分量——产品发布会主 KV 的高级感。",
   "cover": {
    "t": "hyper3d",
    "bg": "#101322",
    "fg": "#5B6BD5",
    "ac": "#8FA0FF"
   },
   "visual": "深空底上一颗渐变紫蓝的大球：顶部冷白高光、底部反光板补光、地面倒影模糊；一道红色细光划过。",
   "origin": "游戏引擎与渲染器（C4D/Redshift/Blender Cycles）能力外溢到平面设计；2018-2024 年高端品牌官网与手机发布会的标准装备。CSV #5 记录其高成本指纹（WebGL、复杂渐变、 Poor 性能评级）。",
   "confuse": [
    {
     "id": "toy-3d",
     "txt": "玩具 3D 刻意卡通不真实；超写实追求以假乱真的材质与光"
    },
    {
     "id": "glassmorphism",
     "txt": "玻璃拟态是 UI 容器语言；超写实是渲染媒介，可以承载任何风格"
    }
   ],
   "structure": "3D 主体占 60%+ 画面，UI 元素悬浮其上；景深、地面反射、体积光营造摄影棚感。",
   "fonts": "中性无衬线小字退后（Inter）；让渲染体说话。",
   "colors": [
    {
     "h": "#101322",
     "name": "深空蓝黑",
     "use": "场景底"
    },
    {
     "h": "#8FA0FF",
     "name": "冷光紫蓝",
     "use": "主体色"
    },
    {
     "h": "#FFFFFF",
     "name": "棚白",
     "use": "高光"
    }
   ],
   "colorNote": "主体材质决定配色；环境光与补光用色克制；底色深以保证发光体与反射成立。",
   "type": "文字极少且小；标题可压在渲染体上（加暗角保对比）。",
   "motion": "缓慢自转、镜头微移（parallax）、粒子光尘；30-60fps WebGL，移动端降级静帧。",
   "donts": "不要平面化处理、不要省掉反射与阴影（真实感全靠它们）、不要在低端设备硬跑高模。",
   "material": "渲染材质库：磨砂玻璃、拉丝金属、软橡胶、流体；HDR 环境贴图。",
   "best_for": [
    "高端电商",
    "发布会页面",
    "奢侈品数字展厅",
    "硬件品牌"
   ],
   "avoid_for": [
    "性能敏感场景",
    "内容阅读",
    "无障碍优先"
   ],
   "fp": {
    "圆角": "形体级",
    "阴影": "物理反射",
    "色数": "材质决定",
    "渐变": "物理光影",
    "质感": "玻璃/金属/绒",
    "性能": "重（需降级）"
   },
   "prompt": "用 3D 超写实风格设计：深空底 #101322 上一个物理渲染的主体（玻璃折射/金属反射/磨砂质感），HDR 环境光 + 冷白高光 + 地面倒影，体积光与微粒子氛围；UI 悬浮其上用中性小字；动效为缓慢自转与镜头视差，移动端降级为静帧。昂贵、精密、以假乱真。",
   "source": "csv",
   "lineage": "styles.csv #5（3D & Hyperrealism）；渲染工具脉络为通识。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/3d-hyperrealism/3d-hyperrealism-2.jpg",
     "page": "https://abduzeedo.com/threejs-conference-website-turns-community-living-3d-ui",
     "caption": "Three.js 大会官网的 3D 材质球测试界面，超写实 3D 渲染融入 UI（Abduzeedo）"
    },
    {
     "img": "../assets/cases/3d-hyperrealism/3d-hyperrealism-3.jpg",
     "page": "https://abduzeedo.com/threejs-conference-website-turns-community-living-3d-ui",
     "caption": "3D 官网中的立体流体渲染界面视觉（Abduzeedo）"
    }
   ],
   "references": [
    {
     "title": "设计风格丨3D元素UI设计风格",
     "url": "https://artdesign.org.cn/article/view/id/100152",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Poly Haven CC0 PBR 贴图与 HDRI",
     "url": "https://polyhaven.com",
     "type": "素材"
    },
    {
     "name": "AmbientCG CC0 PBR 材质库",
     "url": "https://ambientcg.com",
     "type": "素材"
    },
    {
     "name": "BlenderKit Blender 资产库",
     "url": "https://www.blenderkit.com",
     "type": "素材"
    }
   ]
  },
  {
   "id": "liquid-glass",
   "zh": "液态玻璃",
   "en": "Liquid Glass",
   "family": "glass-gloss",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "玻璃透明",
    "渐变",
    "大圆角",
    "3D 质感"
   ],
   "summary": "玻璃的流体进化版：不止静态磨砂——玻璃会流动、会折射、会随底层内容实时形变。苹果 2025 年 WWDC 用它重造全套系统语言，把玻璃拟态推向物理仿真级。",
   "one": "液态玻璃（Liquid Glass）：会流动的玻璃——折射、形变、把底层内容揉进光里，苹果 2025 年的新语言。",
   "feel": "晶莹、流动、科技珠宝感——像一滴有形状的水裹着界面。",
   "cover": {
    "t": "lglass",
    "bg": "#0E7490",
    "fg": "#F472B6",
    "ac": "#A78BFA"
   },
   "visual": "多彩底上一块边缘流动的玻璃：轮廓不是规矩的圆角矩形而是有机的形变，顶部一圈极亮的高光弧，光在边缘发生色散折射。",
   "origin": "2025 年 6 月苹果 WWDC 发布的系统级设计语言，取代 macOS/iOS 沿用的静态磨砂：玻璃层实时折射底层内容、随设备姿态流动。设计圈随之把「会动的玻璃」从玻璃拟态里独立出来。",
   "confuse": [
    {
     "id": "glassmorphism",
     "txt": "玻璃拟态是静态磨砂层；液态玻璃会流动折射形变，物理仿真级"
    },
    {
     "id": "aqua",
     "txt": "Aqua 的水滴高光是 2000 年的静态仿真；液态玻璃是实时折射"
    }
   ],
   "structure": "界面分「内容层」与「玻璃层」：玻璃控件像液滴浮在内容上，边缘折射、随滚动流动；控件外形可随内容自适应形变。",
   "fonts": "SF Pro 系（苹果语境）；玻璃上的文字加微妙外发光或描边保读性。",
   "colors": [
    {
     "h": "#0E7490",
     "name": "深海青",
     "use": "底色之一"
    },
    {
     "h": "#A78BFA",
     "name": "虹紫",
     "use": "折射过渡"
    },
    {
     "h": "#F472B6",
     "name": "霞粉",
     "use": "边缘色散"
    },
    {
     "h": "#FFFFFF",
     "name": "高光白",
     "use": "玻璃亮弧"
    }
   ],
   "colorNote": "玻璃本体近乎无色，颜色来自折射的底层世界；高光弧与边缘色散是身份特征。",
   "type": "玻璃上小字要加对比层；标题可用细字重大字号（玻璃自己够抢）。",
   "motion": "玻璃随滚动/倾斜实时折射流动（需要实时渲染）；控件的形变用弹性曲线。",
   "donts": "不要满屏都是玻璃层（读性崩坏）、不要静态贴图假装折射、不要在低性能设备硬跑。",
   "material": "实时折射渲染（refraction/transmission 材质）；色散 RGB 分离边缘。",
   "best_for": [
    "系统界面",
    "旗舰 App",
    "概念演示",
    "发布会页面"
   ],
   "avoid_for": [
    "性能受限设备",
    "长文阅读"
   ],
   "fp": {
    "圆角": "流体形变",
    "阴影": "折射光",
    "色数": "无色玻璃+底层",
    "渐变": "折射必需",
    "质感": "流动玻璃",
    "性能": "重"
   },
   "prompt": "用液态玻璃（Liquid Glass）风格设计：多彩内容层上悬浮会流动的玻璃控件——边缘有机形变而非规矩圆角，顶部极亮高光弧，边缘实时折射底层内容并产生 RGB 色散；玻璃近乎无色，颜色来自底层世界；文字加对比层保读性；动效为随滚动/倾斜的实时流动。苹果 2025 年的晶莹语言，别做成静态磨砂。",
   "source": "known",
   "lineage": "Apple WWDC 2025 设计语言发布；CSV #14（Liquid Glass 2020s 条目）为同名先行记录，判断为指向同一脉络，待核验。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "glassmorphism",
   "case_images": [
    {
     "img": "../assets/cases/liquid-glass/liquid-glass-1.jpg",
     "page": "https://www.apple.com.cn/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/",
     "caption": "Apple WWDC25 全平台设备上的 Liquid Glass 新设计全家福（Apple 新闻room）"
    },
    {
     "img": "../assets/cases/liquid-glass/liquid-glass-2.jpg",
     "page": "https://www.apple.com.cn/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/",
     "caption": "iOS 26 透明模式主屏幕，图标与 Dock 呈现玻璃折射质感（Apple 新闻room）"
    },
    {
     "img": "../assets/cases/liquid-glass/liquid-glass-3.jpg",
     "page": "https://www.apple.com.cn/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/",
     "caption": "iOS 26 深色着色模式的 Liquid Glass 主屏幕（Apple 新闻room）"
    }
   ],
   "references": [
    {
     "title": "Liquid Glass | Apple Developer Documentation",
     "url": "https://developer.apple.com/documentation/technologyoverviews/liquid-glass",
     "type": "official"
    },
    {
     "title": "Materials | Apple Human Interface Guidelines",
     "url": "https://developer.apple.com/design/human-interface-guidelines/materials",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "liquid-glass-react 苹果液态玻璃 React 组件",
     "url": "https://github.com/rdev/liquid-glass-react",
     "type": "组件库"
    },
    {
     "name": "nikdelvin/liquid-glass CSS+SVG 液态玻璃实现",
     "url": "https://github.com/nikdelvin/liquid-glass",
     "type": "组件库"
    },
    {
     "name": "liquid-glass-webgl WebGL 高性能液态玻璃",
     "url": "https://github.com/Zqysl/liquid-glass-webgl",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "frutiger-aero",
   "zh": "Frutiger Aero",
   "en": "Frutiger Aero",
   "family": "glass-gloss",
   "era": "2000s",
   "mode": "light",
   "tags": [
    "渐变",
    "玻璃透明",
    "高饱和"
   ],
   "summary": "2004-2013 年的科技乐观主义：湛蓝天空、水珠气泡、光洁的绿色叶片和一切亮晶晶的玻璃。Windows Vista/7、Wii、初代 iPhone 广告共同构成的世界——人类最后一次集体相信未来是干净的。",
   "one": "Frutiger Aero：蓝天、水珠、亮晶晶的绿叶——2005 年想象出来的干净未来，科技乐观主义的巅峰。",
   "feel": "清新、水润、 optimism 满格——刚擦过的玻璃缸里养着热带鱼。",
   "cover": {
    "t": "aeronat",
    "bg": "#7EC8F5",
    "fg": "#2E86C1",
    "ac": "#5FBF4A",
    "x2": "#4CAF50",
    "x3": "#E8F6FF"
   },
   "visual": "湛蓝天空白云底，一颗亮晶晶的大水珠泡泡反着光，右下一片光洁的绿叶，波浪形草地；一切都像刚被雨水洗过。",
   "origin": "命名来自字体 Frutiger + Windows Aero，由消费主义考古社区（Consumer Aesthetics Research Institute）2020 年代追认：覆盖 2004-2013 年 Windows Vista/7、Wii、Zune、初代 iPhone 广告的共用视觉——自然（叶/水/鱼）+ 光泽玻璃 + 人文主义字体。Y2K 之后的第二波科技乐观主义。",
   "confuse": [
    {
     "id": "aero-glass",
     "txt": "Windows Aero 是其中的系统 UI 语言；Frutiger Aero 是包含自然的更大美学整体"
    },
    {
     "id": "y2k",
     "txt": "Y2K 金属糖果色、千禧初的电子想象；Frutiger Aero 水润自然、2005 年的生态想象"
    }
   ],
   "structure": "自然元素分层：天空/水面渐变底 + 气泡水珠层 + 玻璃面板 UI；弧线与波浪形分区。",
   "fonts": "Frutiger / Segoe UI / Myriad——人文主义无衬线是这个时代的签名。",
   "colors": [
    {
     "h": "#7EC8F5",
     "name": "天空蓝",
     "use": "主底渐变"
    },
    {
     "h": "#5FBF4A",
     "name": "叶绿",
     "use": "自然元素"
    },
    {
     "h": "#E8F6FF",
     "name": "水珠白",
     "use": "气泡与高光"
    }
   ],
   "colorNote": "蓝绿白三色天空水世界；一切都带 20-40% 光泽；禁脏色暗色。",
   "type": "居中友好；标题人文无衬线 400-600，不咄咄逼人。",
   "motion": "气泡上浮、水珠滑动、叶片轻摆、光泽扫过（glare sweep）。",
   "donts": "不要暗黑模式（违背世界观）、不要锐利直角、不要做旧噪点。",
   "material": "3D 水珠/气泡渲染、鱼缸 imagery、 gloss 按钮、虹彩光斑。",
   "best_for": [
    "环保科技",
    "健康饮水类",
    "复古主题活动",
    "Wii 时代怀旧项目"
   ],
   "avoid_for": [
    "硬核工具",
    "赛博朋克项目"
   ],
   "fp": {
    "圆角": "全圆/胶囊",
    "阴影": "光泽",
    "色数": "蓝绿白",
    "渐变": "天空必需",
    "质感": "水/玻璃",
    "密度": "低"
   },
   "prompt": "用 Frutiger Aero 风格设计：湛蓝天空渐变 #7EC8F5 到白云，亮晶晶的水珠气泡（白色高光弧），光洁绿叶与波浪草地；玻璃光泽按钮与面板；Frutiger/Segoe UI 人文无衬线；动效为气泡上浮、光泽扫过；一切干净、水润、乐观——2005 年想象出来的环保未来。禁暗色与锐角。",
   "source": "known",
   "lineage": "CARI（Consumer Aesthetics Research Institute）社区追认命名；Vista/Wii 时代史实为通识；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "aero-glass",
   "case_images": [
    {
     "img": "../assets/cases/frutiger-aero/frutiger-aero-1.jpg",
     "page": "https://frutigeraeroarchive.org/blog/posts/20_09_2025",
     "caption": "Vista 时代 Frutiger Aero 风格网站，光泽按钮与蓝色天空质感（Frutiger Aero Archive）"
    },
    {
     "img": "../assets/cases/frutiger-aero/frutiger-aero-3.jpg",
     "page": "https://frutigeraeroarchive.org/blog/posts/20_09_2025",
     "caption": "Frutiger Aero 风 Figma 界面套件示例，玻璃高光与自然元素（Frutiger Aero Archive）"
    }
   ],
   "references": [
    {
     "title": "Frutiger Aero Archive（风格档案馆）",
     "url": "https://frutigeraeroarchive.org/",
     "type": "wiki"
    },
    {
     "title": "Frutiger Aero 2007 风格指南",
     "url": "https://designbycurio.com/zh/learn/frutiger-aero-2007",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "黄昏 Aero",
     "colors": [
      {
       "h": "#FFC97A",
       "name": "暖天",
       "use": "天空光"
      },
      {
       "h": "#5FBF4A",
       "name": "叶绿",
       "use": "自然色"
      },
      {
       "h": "#EAF6FF",
       "name": "水珠白",
       "use": "高光"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "Frutiger Aero Archive 风格档案馆",
     "url": "https://frutigeraeroarchive.org/",
     "type": "素材"
    },
    {
     "name": "frutiger-aero-css Aero 风 CSS 库",
     "url": "https://github.com/PetoKrisa/frutiger-aero-css",
     "type": "组件库"
    },
    {
     "name": "Selawik 开源 Segoe 风格字体",
     "url": "https://github.com/microsoft/Selawik",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/frutiger-aero/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/frutiger-aero/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "aero-glass",
   "zh": "Windows Aero 玻璃",
   "en": "Windows Aero Glass",
   "family": "glass-gloss",
   "era": "2000s",
   "mode": "light",
   "tags": [
    "玻璃透明",
    "渐变",
    "柔影"
   ],
   "summary": "Vista/7 时代的系统玻璃：半透明磨砂边框、发光描边、Flip 3D 切换。毛玻璃 UI 的第一次系统级胜利——玻璃拟态的直系祖先。",
   "one": "Windows Aero：半透明玻璃窗框带发光描边——2006 年，毛玻璃第一次统治整个操作系统。",
   "feel": "水蓝、通透、微微发光——像酒店大堂的玻璃隔断擦得锃亮。",
   "cover": {
    "t": "vista",
    "bg": "#0A3D62",
    "fg": "#9CD6FF",
    "ac": "#5DADE2"
   },
   "visual": "深蓝底上一块半透明玻璃窗：顶部一条极亮的白色高光弧线，边缘一圈淡蓝发光描边，底下隐约透出内容色。",
   "origin": "Windows Vista（2006）引入、Windows 7（2009）巅峰的 Aero 玻璃界面语言；名字官方释义为 Authentic/Energetic/Reflective/Open。2012 年 Windows 8 转向 Metro 扁平后谢幕，2020 年被 Fluent 的 Mica 材质隔代致敬。",
   "confuse": [
    {
     "id": "frutiger-aero",
     "txt": "Frutiger Aero 是含自然元素的整体美学；Aero Glass 特指窗体玻璃语言"
    },
    {
     "id": "glassmorphism",
     "txt": "玻璃拟态是其精神后代：同样的磨砂+描边，牺牲了发光边框的浮夸"
    }
   ],
   "structure": "窗口化布局：玻璃边框（8px 级）包裹不透明内容区；任务栏、开始菜单同样玻璃化；打开的窗口有反光动画。",
   "fonts": "Segoe UI——为 Aero 而生的字体，ClearType 调校。",
   "colors": [
    {
     "h": "#0A3D62",
     "name": "深海蓝",
     "use": "默认玻璃色调"
    },
    {
     "h": "#9CD6FF",
     "name": "冰蓝",
     "use": "发光描边"
    },
    {
     "h": "#FFFFFF",
     "name": "高光白",
     "use": "顶部弧光"
    }
   ],
   "colorNote": "玻璃颜色随壁纸取色（Aero 特性）；默认水蓝系；描边发光是身份。",
   "type": "窗口内排版常规；标题栏白字 12px + 文字阴影。",
   "motion": "窗口开启时的玻璃反光扫过、Flip 3D 立体切换、最大化时的水波。2006 年的炫技。",
   "donts": "不要全屏磨砂（当年性能爆炸）、不要无高光弧的玻璃（那就是普通半透明）。",
   "material": "玻璃反射贴图、极光壁纸（Aero 默认壁纸是时代记忆）、光斑。",
   "best_for": [
    "复古系统主题",
    "怀旧概念页",
    "Windows 主题项目"
   ],
   "avoid_for": [
    "现代极简产品",
    "性能受限场景"
   ],
   "fp": {
    "圆角": "8-10px",
    "阴影": "发光",
    "色数": "蓝系",
    "渐变": "玻璃必需",
    "描边": "发光 2px",
    "密度": "中"
   },
   "prompt": "用 Windows Aero 玻璃风格设计：深蓝场景 #0A3D62 上悬浮半透明玻璃窗体——填充 18% 白、边缘 2px 冰蓝发光描边 #9CD6FF、顶部一条极亮白色高光弧线；内容区不透明保读性；Segoe UI 字体；开启时玻璃反光扫过。2006 年毛玻璃的第一次胜利。",
   "source": "known",
   "lineage": "Windows Vista/7 系统史实；CARI 追认命名关联 Frutiger Aero；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "aqua",
   "case_images": [
    {
     "img": "../assets/cases/aero-glass/aero-glass-1.jpg",
     "page": "https://gigazine.net/gsc_news/en/20211208-2003-version-windows-vista-aero-theme/",
     "caption": "Windows Vista 早期 Aero 玻璃主题界面截图（Gigazine）"
    },
    {
     "img": "../assets/cases/aero-glass/aero-glass-2.jpg",
     "page": "https://www.bilibili.com/opus/672331766911991860",
     "caption": "Windows 各版本 Aero 毛玻璃界面图鉴之 Vista 桌面（哔哩哔哩）"
    },
    {
     "img": "../assets/cases/aero-glass/aero-glass-3.jpg",
     "page": "https://www.bilibili.com/opus/672331766911991860",
     "caption": "Aero 图鉴中的 Vista Beta 玻璃窗口效果截图（哔哩哔哩）"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/aero-glass/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/aero-glass/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "7.css Windows 7 Aero 风格组件库",
     "url": "https://github.com/khang-nd/7.css",
     "type": "组件库"
    },
    {
     "name": "WinVista 浏览器端 Vista Aero 桌面复刻",
     "url": "https://github.com/wieslawsoltes/WinVista",
     "type": "模板"
    }
   ]
  },
  {
   "id": "aqua",
   "zh": "Mac 水滴",
   "en": "Mac OS X Aqua",
   "family": "glass-gloss",
   "era": "2000s",
   "mode": "light",
   "tags": [
    "渐变",
    "高饱和",
    "大圆角"
   ],
   "summary": "2000 年 Mac OS X 的水滴语言：蓝白条纹背景、果冻按钮、拉丝金属。乔布斯回归后的第一套系统设计——「它让你想舔一口」的传奇出场。",
   "one": "Mac Aqua：条纹天幕下的果冻按钮——2000 年，界面第一次让人想舔一口。",
   "feel": "水润、糖果、精密玩具——浴缸里泛着光的蓝色按钮。",
   "cover": {
    "t": "aqua",
    "bg": "#EAF6FF",
    "fg": "#2A6EBB",
    "ac": "#3FA9F5"
   },
   "visual": "蓝白细条纹底上一颗大果冻按钮：上半是透亮的天蓝带白色弧形高光，下半是饱和深蓝，圆润得能掐出水。",
   "origin": "2000 年 Mac OS X 公开测试版发布，乔布斯演示时说 buttons 让人想舔（lickable）；Aqua 命名即水。条纹（pinstripes）+ 果冻按钮 + 拉丝金属三件套统治 2000-2006 苹果界面，iTunes/iPod 时代把它带向大众。",
   "confuse": [
    {
     "id": "aero-glass",
     "txt": "Aero 是磨砂玻璃半透明；Aqua 是实心果冻+高光，不透明"
    },
    {
     "id": "liquid-glass",
     "txt": "液态玻璃实时折射；Aqua 的高光是画出来的静态仿真"
    }
   ],
   "structure": "条纹/渐变底 + 果冻控件：按钮是带高光帽的胶囊、窗口是圆角带拉丝金属边、滚动条是蓝色水槽。",
   "fonts": "Lucida Grande ——Aqua 时代系统字体；衬线仅出现在内容。",
   "colors": [
    {
     "h": "#3FA9F5",
     "name": "水蓝",
     "use": "果冻按钮主色"
    },
    {
     "h": "#0B6BC4",
     "name": "深海蓝",
     "use": "按钮暗部"
    },
    {
     "h": "#FFFFFF",
     "name": "高光白",
     "use": "顶部弧光"
    },
    {
     "h": "#EAF6FF",
     "name": "条纹底",
     "use": "细条纹背景"
    }
   ],
   "colorNote": "蓝是 Aqua 的本命（Graphite 灰为商务变体）；高光必须夸张——果冻感=上 40% 一片白。",
   "type": "Lucida 系小字 11-12px（当年的像素密度）；标题栏条纹上白字。",
   "motion": "按钮按下果冻凹陷、窗口 genie 吸入 minimize（时代名场面）。",
   "donts": "不要扁平化（那就成了别家）、不要暗色（Aqua 世界永远明亮）、不要省条纹。",
   "material": "水滴、拉丝金属、塑料壳白（iBook G3 的感）。",
   "best_for": [
    "苹果主题项目",
    "2000s 怀旧产品",
    "音乐播放器界面"
   ],
   "avoid_for": [
    "现代系统设计",
    "信息密集工具"
   ],
   "fp": {
    "圆角": "胶囊/大圆角",
    "阴影": "果冻高光",
    "色数": "蓝白",
    "渐变": "果冻必需",
    "条纹": "背景签名",
    "密度": "中"
   },
   "prompt": "用 Mac OS X Aqua 风格设计：蓝白细条纹底 #EAF6FF，果冻质感按钮（胶囊形，上半透亮天蓝 #3FA9F5 带 40% 高度白色弧形高光，下半深海蓝 #0B6BC4，2px 深色描边）；窗口圆角带拉丝金属边；Lucida Grande 小字；按下果冻凹陷动效。2000 年让人想舔一口的界面。",
   "source": "known",
   "lineage": "Mac OS X 2000 发布史实（lickable buttons 轶事为通识）；CSV 无条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "mac-platinum",
   "case_images": [
    {
     "img": "../assets/cases/aqua/aqua-1.jpg",
     "page": "https://512pixels.net/projects/aqua-screenshot-library/",
     "caption": "Mac OS X 10.4 Tiger 的 Aqua Command-Tab 切换器实拍截图（512pixels）"
    },
    {
     "img": "../assets/cases/aqua/aqua-2.jpg",
     "page": "https://512pixels.net/projects/aqua-screenshot-library/",
     "caption": "Aqua 风格日历 Widget，典型果冻高光与拉丝金属（512pixels）"
    }
   ],
   "references": [
    {
     "title": "Macworld 2000：Mac OS X 采用新界面 AQUA 报道",
     "url": "https://ascii.jp/elem/000/000/306/306941/",
     "type": "article"
    },
    {
     "title": "Apple Unveils Mac OS X（2000 官方新闻稿）",
     "url": "https://www.apple.com/newsroom/2000/01/05Apple-Unveils-Mac-OS-X/",
     "type": "official"
    }
   ],
   "color_variants": [
    {
     "name": "Graphite 石墨（官方商务变体）",
     "colors": [
      {
       "h": "#ECECEE",
       "name": "条纹银",
       "use": "底"
      },
      {
       "h": "#8D8D93",
       "name": "石墨",
       "use": "主控件"
      },
      {
       "h": "#B6B6BC",
       "name": "银灰",
       "use": "高光"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "aqua-ui Mac Aqua 风格 Web 组件",
     "url": "https://github.com/willmeyers/aqua-ui",
     "type": "组件库"
    },
    {
     "name": "OS-X-Leopard Aqua 风 GTK 主题",
     "url": "https://github.com/B00merang-Project/OS-X-Leopard",
     "type": "组件库"
    },
    {
     "name": "AquaFX JavaFX Aqua 皮肤",
     "url": "https://github.com/guigarage/AquaFX",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "aurora",
   "zh": "极光渐变",
   "en": "Aurora UI",
   "family": "glass-gloss",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "渐变",
    "柔影",
    "霓虹发光"
   ],
   "summary": "把北极光装进界面：多层大模糊的流动渐变（青→紫→品红），文字浮在光雾之上。Stripe 用一场发布会把它定为 2020s 营销页的默认天气。",
   "one": "极光渐变（Aurora UI）：三团模糊的光在暗夜里慢慢流——青、紫、品红，界面像挂着极光的夜空。",
   "feel": "梦幻、高级、有呼吸——深夜天文台里流动的光。",
   "cover": {
    "t": "aurora",
    "bg": "#0B1026",
    "fg": "#10B981",
    "ac": "#38BDF8",
    "x2": "#A78BFA"
   },
   "visual": "深蓝夜空底：绿、青、紫三团大模糊光雾在流动，边缘互相渗透；几条细白光丝垂直落下，像极光的帘。",
   "origin": "极光渐变源自 2010s 末的 mesh gradient 探索，Stripe 2019 年官网改版（青绿紫三团光）将其定型为「高端科技感」的默认天气；CSV #10（Aurora UI）记录其 8-12s 流动动画指纹。",
   "confuse": [
    {
     "id": "vaporwave",
     "txt": "蒸汽波要日落与网格的具象怀旧；极光是抽象光雾，无具象元素"
    },
    {
     "id": "holographic",
     "txt": "全息珠光是高光泽彩虹箔；极光是暗底上的大模糊光团"
    }
   ],
   "structure": "暗底 + 2-4 团大半径模糊光斑（feGaussianBlur 或 mesh gradient），文字内容浮在光雾暗区；光团 8-12s 缓慢漂移。",
   "fonts": "Inter / Space Grotesk——中性现代；白色文字压暗区。",
   "colors": [
    {
     "h": "#0B1026",
     "name": "夜空蓝黑",
     "use": "底"
    },
    {
     "h": "#10B981",
     "name": "极光绿",
     "use": "主光团"
    },
    {
     "h": "#38BDF8",
     "name": "冰川青",
     "use": "次光团"
    },
    {
     "h": "#A78BFA",
     "name": "夜紫",
     "use": "辅助光团"
    }
   ],
   "colorNote": "暗底上 3-4 个高饱和光团互相渗透；文字永远落在暗区保 4.5:1。",
   "type": "居中大标题压暗区；正文白 15px；光团上禁止放小字。",
   "motion": "光团 8-12s 缓慢漂移互相渗透（CSS animation 移动模糊层）；核心内容静止。",
   "donts": "不要光团上直接放文字、不要超过 4 团（会花）、不要亮底配极光。",
   "material": "抽象光雾；可加极细星光粒子；不要具象物体。",
   "best_for": [
    "科技品牌页",
    "AI 产品",
    "金融科技",
    "创作工具营销页"
   ],
   "avoid_for": [
    "内容阅读",
    "儿童",
    "电商列表"
   ],
   "fp": {
    "圆角": "无关",
    "阴影": "光晕",
    "色数": "3-4 光团",
    "渐变": "必需（大模糊）",
    "动效": "8-12s 漂移",
    "密度": "低"
   },
   "prompt": "用极光渐变（Aurora UI）风格设计：深蓝夜空底 #0B1026，2-4 团大半径高斯模糊光斑（极光绿 #10B981、冰川青 #38BDF8、夜紫 #A78BFA）以 8-12 秒周期缓慢漂移互相渗透；白色文字永远落在暗区，居中大标题；细星光粒子点缀；无具象元素。夜空里流动的高级光感。",
   "source": "csv",
   "lineage": "styles.csv #10（Aurora UI）提供指纹；Stripe 2019 定型脉络为补写待核验。",
   "gui_tier": "main",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/aurora/aurora-1.jpg",
     "page": "https://pixso.cn/designskills/jiguangfengui/",
     "caption": "极光风音乐 APP 登录页与专辑页 UI，弥散光渐变背景（Pixso）"
    },
    {
     "img": "../assets/cases/aurora/aurora-2.jpg",
     "page": "https://pixso.cn/designskills/jiguangfengui/",
     "caption": "极光风 UI 背景的渐变与高斯模糊绘制过程（Pixso）"
    },
    {
     "img": "../assets/cases/aurora/aurora-3.jpg",
     "page": "https://pixso.cn/designskills/jiguangfengui/",
     "caption": "极光渐变风格的音乐专辑播放页界面（Pixso）"
    }
   ],
   "references": [
    {
     "title": "Aurora UI: The CSS Gradient Recipe, Real Examples, and When It Breaks",
     "url": "https://superdesign.dev/styles/aurora",
     "type": "article"
    }
   ],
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
   ],
   "resources": [
    {
     "name": "Magic UI 含 Aurora Background 动效组件库",
     "url": "https://github.com/magicuidesign/magicui",
     "type": "组件库"
    },
    {
     "name": "Mesh Gradient 网格渐变生成器",
     "url": "https://meshgradient.in",
     "type": "工具"
    },
    {
     "name": "CSS Gradient 渐变生成器",
     "url": "https://cssgradient.io",
     "type": "工具"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/aurora/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/aurora/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "holographic",
   "zh": "全息珠光",
   "en": "Holographic / Iridescent",
   "family": "glass-gloss",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "渐变",
    "高饱和",
    "玻璃透明"
   ],
   "summary": "彩虹箔的数字转世：随角度流转的珠光——粉到青到黄到紫，像贴纸、名片和糖纸上的镭射膜。Y2K 与蒸汽波的共同宠儿，材质党的终极浪漫。",
   "one": "全息珠光（Holographic）：镭射糖纸的数字转世——颜色随角度流转，粉青黄紫一个都不落。",
   "feel": "闪、润、仙——小卖部镭射贴纸斜过来那一眼。",
   "cover": {
    "t": "holo",
    "bg": "#FFD6E8",
    "fg": "#8B7FD6",
    "ac": "#7FE3D4"
   },
   "visual": "柔和彩虹渐变底（粉→青→绿→黄→紫，低饱和过渡），中间一枚描边圆环与虹膜般的弧线，斜向高光扫过。",
   "origin": "物理镭射膜（holographic foil）的数字化：2010s 末由美妆/潮玩包装带火，2020s 与 Y2K 复潮合流成为 UI 材质选项——多用于渐变文字、卡片贴膜、按钮填充。",
   "confuse": [
    {
     "id": "aurora",
     "txt": "极光是暗底大模糊光团；全息是亮底彩虹箔，光泽感优先"
    },
    {
     "id": "y2k",
     "txt": "Y2K 是整套时代美学；全息是它最爱的材质之一"
    }
   ],
   "structure": "渐变作底或作材质填充（文字/按钮/卡片贴膜）；配合斜向高光扫过动画模拟角度变化。",
   "fonts": "可配任何字族；渐变填充文字需加描边或阴影保读。",
   "colors": [
    {
     "h": "#FFD6E8",
     "name": "樱粉",
     "use": "虹膜起端"
    },
    {
     "h": "#C9F2FF",
     "name": "冰青",
     "use": "虹膜中段"
    },
    {
     "h": "#E4D9FF",
     "name": "雾紫",
     "use": "虹膜收端"
    },
    {
     "h": "#7FE3D4",
     "name": "薄荷",
     "use": "点缀"
    }
   ],
   "colorNote": "彩虹 5 段以上、低饱和高明度、相邻色过渡；饱和度一高就变廉价的门帘。",
   "type": "标题可用渐变填充字；正文纯色深灰保读。",
   "motion": "高光斜向扫过（模拟转动角度）；hover 时渐变位移。",
   "donts": "不要高饱和撞色（那是彩虹旗不是珠光）、不要在珠光上放重要小字。",
   "material": "镭射膜、贴纸、泡泡；摄影可用彩虹反光板打光。",
   "best_for": [
    "美妆潮玩",
    "音乐专辑页",
    "活动主视觉",
    "贴纸文创"
   ],
   "avoid_for": [
    "企业工具",
    "长文阅读"
   ],
   "fp": {
    "圆角": "不限",
    "阴影": "光泽",
    "色数": "5+ 彩虹",
    "渐变": "必需（多段低饱和）",
    "质感": "镭射箔",
    "密度": "低"
   },
   "prompt": "用全息珠光（Holographic）风格设计：多段低饱和彩虹渐变（樱粉 #FFD6E8→冰青 #C9F2FF→薄荷→雾紫 #E4D9FF）作底或填充，斜向高光扫过模拟角度流转；渐变文字加细描边；整体像镭射糖纸——闪、润、仙；饱和度必须压住，一高就廉价。",
   "source": "known",
   "lineage": "镭射膜材质数字化；CSV 无独立条目（Y2K #40 关联），待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "y2k",
   "case_images": [
    {
     "img": "../assets/cases/holographic/holographic-1.jpg",
     "page": "https://pixso.cn/designskills/quanxitiezhi/",
     "caption": "镭射渐变质感 UI 卡片设计，全息珠光色彩流转（Pixso）"
    },
    {
     "img": "../assets/cases/holographic/holographic-2.jpg",
     "page": "https://pixso.cn/designskills/quanxitiezhi/",
     "caption": "全息镭射渐变在界面卡片上的光影表现（Pixso）"
    },
    {
     "img": "../assets/cases/holographic/holographic-3.jpg",
     "page": "https://pixso.cn/designskills/quanxitiezhi/",
     "caption": "全息渐变色板与珠光效果设计稿（Pixso）"
    }
   ],
   "references": [
    {
     "title": "全息效果卡片教程，献上渐变与光影的浪漫",
     "url": "https://pixso.cn/designskills/quanxikapian/",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "深紫全息卡（Pixso 教程）",
     "colors": [
      {
       "h": "#4F4983",
       "name": "暮紫",
       "use": "画板渐变浅端"
      },
      {
       "h": "#A91EB9",
       "name": "品红紫",
       "use": "画板渐变深端"
      },
      {
       "h": "#31184F",
       "name": "深堇紫",
       "use": "卡片径向渐变亮端"
      },
      {
       "h": "#1B1125",
       "name": "暗夜紫",
       "use": "卡片径向渐变暗端"
      },
      {
       "h": "#7228EA",
       "name": "高光紫",
       "use": "高斯模糊高光"
      },
      {
       "h": "#5B95D7",
       "name": "雾蓝",
       "use": "卡面色彩渐变端 1"
      },
      {
       "h": "#AA43BC",
       "name": "兰紫",
       "use": "卡面色彩渐变端 2"
      },
      {
       "h": "#F154BB",
       "name": "艳粉",
       "use": "星形点缀"
      },
      {
       "h": "#EA58B5",
       "name": "玫粉",
       "use": "贴纸径向渐变色"
      }
     ],
     "src": "doc"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/holographic/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/holographic/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "pokemon-cards-css CSS 全息镭射卡牌效果",
     "url": "https://github.com/simeydotme/pokemon-cards-css",
     "type": "组件库"
    },
    {
     "name": "Holographic Texture Pack 免费全息纹理包",
     "url": "https://freeassets.org/graphics/backgrounds/holographic-texture-pack/",
     "type": "素材"
    }
   ]
  },
  {
   "id": "chrome-metal",
   "zh": "铬金属字",
   "en": "Chrome / Metallic Type",
   "family": "glass-gloss",
   "era": "1980s",
   "mode": "dark",
   "tags": [
    "渐变",
    "高对比",
    "3D 质感"
   ],
   "summary": "液态金属的排版术：文字像抛光铬铁——亮带、暗带、地平线反光带，一条不能少。从机车 logo 到 80s 专辑封面到 2024 排版复兴，金属字永远在轮回。",
   "one": "铬金属字（Chrome Type）：把文字抛成铬铁——亮带暗带地平线带，一条不少才够硬。",
   "feel": "坚硬、冷冽、马达味——抛光钢管上映着天空。",
   "cover": {
    "t": "chrome",
    "bg": "#22272E",
    "fg": "#C7D0D9",
    "ac": "#DA291C"
   },
   "visual": "深灰底上一对巨大的衬线字母「Ag」：字面被拉成五段金属渐变——顶亮、中暗、中线镜面、再暗、底反光，外描一圈细钢边；左上角一颗红色小圆点缀。",
   "origin": "1970s 机车文化 logo 与 80s 摇滚/金属专辑封面把它炼成经典；Y2K 与合成器浪潮共用其语法；2023-2024 年因 Y2K 复兴与新粗野排版再次回潮。",
   "confuse": [
    {
     "id": "y2k",
     "txt": "Y2K 是完整时代美学；铬字是材质技法，两者常叠用"
    },
    {
     "id": "synthwave",
     "txt": "合成器浪潮的太阳常是铬字做法；但铬字自己不绑霓虹底"
    }
   ],
   "structure": "文字即主角：超大字号 + 金属渐变填充 + 细钢描边 + 可选的斜切（italic）；背景极简让金属反光。",
   "fonts": "衬线特粗（Didot/Georgia Black）或宽体无衬线；字体本身要「重」才压得住金属。",
   "colors": [
    {
     "h": "#E8EDF2",
     "name": "镜面亮",
     "use": "亮带"
    },
    {
     "h": "#5C6875",
     "name": "钢暗",
     "use": "暗带"
    },
    {
     "h": "#22272E",
     "name": "炭底",
     "use": "背景"
    },
    {
     "h": "#DA291C",
     "name": "红点",
     "use": "可选点缀"
    }
   ],
   "colorNote": "金属感 = 五段明度渐变（亮-暗-镜-暗-反光），色相永远是冷灰蓝；彩色的金属是塑料。",
   "type": "字距紧；可斜体强化速度感；副文字用极细无衬线拉开材质反差。",
   "motion": "光泽沿字面缓慢扫过（角度变化）；入场时可做金属反光闪。",
   "donts": "不要五段以下（退化成普通渐变字）、不要暖色金属（黄铜是另一种语言）、不要细字重。",
   "material": "抛光铬、拉丝铝、液态水银。",
   "best_for": [
    "音乐专辑页",
    "机车汽车品牌",
    "活动海报",
    "潮流服饰"
   ],
   "avoid_for": [
    "医疗教育",
    "轻阅读产品"
   ],
   "fp": {
    "圆角": "无关",
    "阴影": "金属反光",
    "色数": "灰阶",
    "渐变": "五段金属",
    "字重": "特粗",
    "密度": "低"
   },
   "prompt": "用铬金属字风格设计：超大特粗字体填充五段金属渐变——亮银 #E8EDF2、钢暗 #5C6875、中央镜面带、反光带，细钢描边；深炭底 #22272E 让反光成立；可加斜切与光泽扫过动效；背景极简。文字像抛光铬铁，硬、冷、马达味。",
   "source": "known",
   "lineage": "机车/金属乐视觉史 + 2024 排版复兴；CSV 无条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "y2k",
   "case_images": [
    {
     "img": "../assets/cases/chrome-metal/chrome-metal-1.jpg",
     "page": "https://tudingai.cn/blog/202606/y2k-ps-ai-bl-14b90d/",
     "caption": "Y2K 铬金属反光立体字的前后效果对比（图钉AI）"
    },
    {
     "img": "../assets/cases/chrome-metal/chrome-metal-3.jpg",
     "page": "https://tudingai.cn/blog/202606/y2k-ps-ai-bl-14b90d/",
     "caption": "镀铬液态金属字效果，千禧年金属光泽质感（图钉AI）"
    }
   ],
   "references": [
    {
     "title": "如何将 Y2K 运用到网站设计？从四方面告诉你！",
     "url": "https://pixso.cn/designskills/y2k-aesthetic-web-design/",
     "type": "article"
    },
    {
     "title": "Y2K是什么风格？复古风卷土重来！",
     "url": "https://pixso.cn/designskills/y2k-style/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "MetalliCSS CSS 金属质感库",
     "url": "https://github.com/MikaeI/metallicss",
     "type": "组件库"
    },
    {
     "name": "Wensity Chrome Text React 铬金属字组件",
     "url": "https://ui.wensity.com/components/chrome-text",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "web-brutalism",
   "zh": "网页粗野主义",
   "en": "Web Brutalism",
   "family": "brutalist",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "直角",
    "高对比",
    "等宽字",
    "无阴影"
   ],
   "summary": "把网页打回出厂设置：Times New Roman、蓝色下划线链接、系统默认按钮、不加修饰的表格线。它拒绝「好看」的义务，展示网页作为网页的裸体——设计圈的朋克运动。",
   "one": "网页粗野主义（Web Brutalism）：页面不装修了——Times 字体、蓝链接、默认按钮，网页的裸体展览。",
   "feel": "生、糙、理直气壮的原始——像刚学会 HTML 时写的第一个网页，但这是故意的。",
   "cover": {
    "t": "rawbrutal",
    "bg": "#FFFFFF",
    "fg": "#000000",
    "ac": "#FF0000"
   },
   "visual": "纯白底：Times 体黑标题、蓝色下划线链接、一段普通文字、一个没圆角的表格框、一条鲜红横线。没有图片、没有阴影、没有布局技巧。",
   "origin": "名字借自建筑粗野主义（raw concrete = raw HTML）；2014 年前后由 Balenciaga 官网、Craigslist 审美再评价与独立设计圈（User-Interfaces 007 等）推动成潮。CSV #4 记录其指纹（0px 圆角、700+ 粗体、无过渡）。",
   "confuse": [
    {
     "id": "neubrutalism",
     "txt": "新粗野补了彩色、描边和实心影，糙得工整；网页粗野连工整都拒绝"
    },
    {
     "id": "anti-design",
     "txt": "反设计故意做错（错位、破图、乱码）；粗野只是不装饰，并没做错"
    }
   ],
   "structure": "浏览器默认流式布局；HTML 语义元素直接裸奔（hr、table、blockquote）；偶发巨型字与溢出。",
   "fonts": "Times New Roman / Courier / Arial——系统默认字体即正义。",
   "colors": [
    {
     "h": "#000000",
     "name": "默认黑",
     "use": "文字"
    },
    {
     "h": "#FFFFFF",
     "name": "默认白",
     "use": "底"
    },
    {
     "h": "#0000EE",
     "name": "链接蓝",
     "use": "未访问链接"
    },
    {
     "h": "#FF0000",
     "name": "警示红",
     "use": "强调"
    }
   ],
   "colorNote": "浏览器默认色板（黑/白/链接蓝/紫访问色）+ 至多一个刺眼强调色。",
   "type": "默认排版：无字距调整、无行高定制；标题可用 72px 系统粗体制造冲突。",
   "motion": "无。或故意卡顿的 hover 变色（无过渡）。",
   "donts": "不要圆角、阴影、渐变、动画、图片精修——任何「设计过」的痕迹。",
   "material": "无图或故意低质图（马赛克、裁切错误）；纯文本与 ASCII 装饰。",
   "best_for": [
    "艺术项目",
    "独立杂志",
    " Counter-culture 品牌",
    "技术博客"
   ],
   "avoid_for": [
    "大众消费产品",
    "企业官网",
    "无障碍存疑场景慎用"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "默认色",
    "渐变": "禁",
    "字体": "系统默认",
    "密度": "不定"
   },
   "prompt": "用网页粗野主义（Web Brutalism）风格设计：浏览器默认样式直接裸奔——Times New Roman、蓝色下划线链接 #0000EE、无圆角无阴影无过渡无渐变；HTML 语义元素直接使用（表格线、分隔线）；至多一个刺眼强调色红 #FF0000；允许巨型系统粗体字制造冲突。拒绝装修，展示网页的裸体。注意：糙但不是坏——内容结构必须完整可读。",
   "source": "csv",
   "lineage": "styles.csv #4（Brutalism）；建筑粗野主义借名与 2014 潮流脉络为通识。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/web-brutalism/web-brutalism-1.jpg",
     "page": "http://brutalistwebsites.com/",
     "caption": "粗野主义网站案例：Rietveld 学院项目页的裸露 HTML 风格（Brutalist Websites）"
    },
    {
     "img": "../assets/cases/web-brutalism/web-brutalism-2.jpg",
     "page": "http://brutalistwebsites.com/",
     "caption": "粗野主义网站案例：Souvenir Jazz 的默认字体与原始链接排版（Brutalist Websites）"
    },
    {
     "img": "../assets/cases/web-brutalism/web-brutalism-3.jpg",
     "page": "http://brutalistwebsites.com/",
     "caption": "粗野主义网站案例：m-o-l-l-y 的蓝链与无修饰布局（Brutalist Websites）"
    }
   ],
   "references": [
    {
     "title": "Brutalist Websites——粗野主义网站画廊（本卡案例出处）",
     "url": "https://brutalistwebsites.com",
     "type": "article"
    },
    {
     "title": "Web Design Museum——90 年代网页博物馆",
     "url": "https://www.webdesignmuseum.org",
     "type": "article"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/web-brutalism/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/web-brutalism/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Brutalist Websites 网站画廊",
     "url": "https://brutalistwebsites.com",
     "type": "模板"
    },
    {
     "name": "Web Design Museum 网页博物馆",
     "url": "https://www.webdesignmuseum.org",
     "type": "素材"
    }
   ]
  },
  {
   "id": "anti-design",
   "zh": "反设计",
   "en": "Anti-Design",
   "family": "brutalist",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "拼贴",
    "高饱和",
    "极繁"
   ],
   "summary": "故意把设计「做错」：错位、倾斜、破图、乱码、违和配色——用一切可用性教科书反对的东西制造记忆点。它的问题是「为什么不？」而不是「为什么？」。",
   "one": "反设计（Anti-Design）：故意做错——错位、倾斜、破图、违和色，错得让你忘不掉。",
   "feel": "失序、挑衅、肾上腺素——每个元素都不在它该在的地方，但整体意外地有张力。",
   "cover": {
    "t": "anti",
    "bg": "#F2EFE9",
    "fg": "#141414",
    "ac": "#FF4D00"
   },
   "visual": "歪斜的橙色块压着一个旋转的黑块，「WHY NOT?」的 Times 字体斜着插进画面，一个歪的描边圆和一个歪的色条各占一角。",
   "origin": "与网页粗野同源但更激进：不满足于「不装饰」，追求「故意破坏」——错位对齐、故障裁切、违和色相。2020s 在潮牌、音乐人与 Gen Z 创作者中流行，与 Y2K 复潮互为燃料。",
   "confuse": [
    {
     "id": "web-brutalism",
     "txt": "粗野不装饰但结构正确；反设计连结构都故意破坏"
    },
    {
     "id": "gen-z-chaos",
     "txt": "混乱极繁是「什么都要」；反设计是「什么都歪」——密度可以很低"
    }
   ],
   "structure": "打破栅格：元素故意错位、旋转、互相穿透；对齐是禁忌，张力靠冲突。",
   "fonts": "任何反差组合：Times 配 Impact、手写体配等宽——错配即态度。",
   "colors": [
    {
     "h": "#FF4D00",
     "name": "信号橘",
     "use": "冲击色"
    },
    {
     "h": "#141414",
     "name": "黑",
     "use": "结构色"
    },
    {
     "h": "#F2EFE9",
     "name": "纸白",
     "use": "底"
    }
   ],
   "colorNote": "至少一组「不该在一起」的颜色（红配紫、荧光配土色）；违和即修辞。",
   "type": "文字随元素一起旋转错位；可以故意截断、叠压、反白。",
   "motion": "突兀的跳变、故障闪烁、不跟手的光标——不流畅是故意的。",
   "donts": "不要「做对」——一旦整洁就死了；但也不要无意义堆砌，破坏要有构图意图。",
   "material": "破图（故意加载失败感）、胶带贴角、错版印刷、乱码字符。",
   "best_for": [
    "音乐人主页",
    "潮牌",
    "艺术展",
    "独立创作"
   ],
   "avoid_for": [
    "企业产品",
    "电商转化",
    "无障碍场景"
   ],
   "fp": {
    "圆角": "不定",
    "阴影": "不定",
    "色数": "违和组合",
    "渐变": "随意",
    "对齐": "故意破坏",
    "密度": "不定"
   },
   "prompt": "用反设计（Anti-Design）风格设计：故意破坏排版常规——元素错位、旋转、互相叠压，对齐是禁忌；违和配色（信号橘 #FF4D00 配不该配的色相）；字体错配（Times 配 Impact）；故障感裁切与胶带贴角；动效突兀跳变。错得有构图意图，错得让人忘不掉——但内容仍需完整可读。",
   "source": "known",
   "lineage": "潮流命名（2020s 设计媒体）；CSV 无独立条目，判断为 #4 精神分支，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/anti-design/anti-design-2.jpg",
     "page": "https://ondisplay.website/site/bro-222",
     "caption": "BRO/222 工作室官网，打破网格的混乱排版与原始质感（Websites on Display）"
    },
    {
     "img": "../assets/cases/anti-design/anti-design-3.jpg",
     "page": "https://ondisplay.website/site/bro-222",
     "caption": "BRO/222 移动端页面：刻意为之的失序与噪点（Websites on Display）"
    },
    {
     "img": "../assets/cases/anti-design/anti-design-4.jpg",
     "page": "https://paneflow.com/templates/agency-pitch-brutalist-crimson",
     "caption": "反设计风格演示模板：巨大红字与裸露栅格的碰撞（PaneFlow）"
    }
   ],
   "references": [
    {
     "title": "Anti-design Trends 2025: How to Make It Work?",
     "url": "https://gapsystudio.com/blog/anti-design-trends/",
     "type": "article"
    },
    {
     "title": "Anti-design for designers fed up with perfection（Wix Studio 专栏）",
     "url": "https://www.wix.com/studio/blog/category/development/anti-design",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "User Inyerface 反面 UX 体验游戏",
     "url": "https://userinyerface.com",
     "type": "工具"
    },
    {
     "name": "Velvetyne 开放字体铸造厂",
     "url": "https://velvetyne.fr",
     "type": "字体"
    },
    {
     "name": "OSP foundry 开放字体",
     "url": "http://osp.kitchen/foundry/",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/anti-design/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/anti-design/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "punk-zine",
   "zh": "朋克 Zine",
   "en": "Punk Zine / DIY",
   "family": "brutalist",
   "era": "1970s",
   "mode": "light",
   "tags": [
    "拼贴",
    "高对比",
    "手绘",
    "极繁"
   ],
   "summary": "复印机美学的祖宗：剪贴字母标题、粗颗粒照片、手写批注、订书钉和胶带。1970s 朋克乐迷用复印机发明的视觉语言——粗糙是真诚，发行量 50 份也是宣言。",
   "one": "朋克 Zine（Punk Zine）：剪下来贴上去再复印——粗糙的剪切和油墨，是 DIY 精神的样子。",
   "feel": "粗糙、愤怒、生机勃勃——复印机盖子没压好，但每个字都在喊。",
   "cover": {
    "t": "zine",
    "bg": "#EFEDE6",
    "fg": "#141414",
    "ac": "#E10600"
   },
   "visual": "纸底上：Impact 体的「RIOT」压着斜贴的「zine」，一块复印黑的图块、三条歪的正文行、一条虚线像订书机轨迹，红圆点像滴落的油墨。",
   "origin": "1976 年起英国朋克场景（Sniffin' Glue 等）用剪贴+复印机开创：剪切字母防追踪、颗粒复印、手写批注。90s Riot Grrrl 延续，2010s 被独立设计圈复兴为「打印美学」，影响今天的 sticker/拼贴潮。",
   "confuse": [
    {
     "id": "web-brutalism",
     "txt": "粗野是屏幕原生裸奔；Zine 是纸媒工艺（剪贴/复印/装订）的数字转译"
    },
    {
     "id": "collage",
     "txt": "拼贴是手法；Zine 有态度立场与地下发行语境"
    }
   ],
   "structure": "纸页逻辑：不规则分栏、贴纸式图块、页边手写批注、装订元素（订书钉/胶带/打孔）。",
   "fonts": "剪切字母混排（每个字母来源不同）、打字机、手写体、Impact——越杂越真。",
   "colors": [
    {
     "h": "#141414",
     "name": "复印黑",
     "use": "主色"
    },
    {
     "h": "#E10600",
     "name": "油墨红",
     "use": "强调"
    },
    {
     "h": "#EFEDE6",
     "name": "再生纸",
     "use": "底"
    }
   ],
   "colorNote": "黑白复印为主，红色油墨是经典第二色；彩色 rare 且做旧。",
   "type": "文字可手写、可盖章、可斜贴；行文间夹批注与箭头。",
   "motion": "翻页、纸张微动；复印颗粒抖动。能不动就不动——它是纸。",
   "donts": "不要高清平滑、不要现代 UI 控件、不要精致对齐。",
   "material": "复印颗粒图、剪报、手写字、订书钉、胶带、涂鸦箭头。",
   "best_for": [
    "独立音乐",
    "地下文化活动",
    "个人志",
    "潮流文创"
   ],
   "avoid_for": [
    "企业服务",
    "金融医疗"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "复印重影",
    "色数": "2-3",
    "渐变": "禁",
    "质感": "复印颗粒",
    "密度": "高"
   },
   "prompt": "用朋克 Zine 风格设计：再生纸底 #EFEDE6，复印黑 #141414 剪贴字母混排标题（每字母不同字体），复印颗粒的图块用胶带/订书钉贴住，手写批注与箭头穿插正文；油墨红 #E10600 做强调章；排版歪斜、留白毛糙。1970 年代复印机里的 DIY 宣言——粗糙即真诚。",
   "source": "known",
   "lineage": "朋克 DIY 文化史（Sniffin' Glue 1976）转译；CSV 无条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "street-graffiti",
   "case_images": [
    {
     "img": "../assets/cases/punk-zine/punk-zine-1.jpg",
     "page": "https://paneflow.com/templates/punk-zine-anti-design-chaos",
     "caption": "朋克 Zine 风网页模板 RIOT：黑白剪贴、胶带与涂鸦字（PaneFlow）"
    },
    {
     "img": "../assets/cases/punk-zine/punk-zine-2.jpg",
     "page": "https://paneflow.com/templates/agency-hero-marquee-screamer",
     "caption": "Screamer 跑马灯模板：撕纸标语的 DIY 复印质感（PaneFlow）"
    }
   ],
   "references": [
    {
     "title": "QueerStation - A Digital Pride Zine Revolution",
     "url": "https://dev.to/sneha_2004/queerstation-a-digital-pride-zine-revolution-43h4",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "zserge/zine 微型 Zine CSS 模板",
     "url": "https://github.com/zserge/zine",
     "type": "模板"
    },
    {
     "name": "zine_studio 浏览器自制 Zine 工具",
     "url": "https://github.com/hunterirving/zine_studio",
     "type": "工具"
    },
    {
     "name": "Newsprint Halftone 新闻纸半调纹理",
     "url": "https://texturize.app/texture/halftone-newsprint",
     "type": "素材"
    },
    {
     "name": "GitHub Topic: zine 模板合集",
     "url": "https://github.com/topics/zine",
     "type": "模板"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/punk-zine/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/punk-zine/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "gen-z-chaos",
   "zh": "Gen Z 混乱美学",
   "en": "Gen Z Chaos / Internet Core",
   "family": "brutalist",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "拼贴",
    "极繁",
    "高饱和",
    "贴纸"
   ],
   "summary": "互联网原住民的桌面爆炸：贴纸、表情、弹幕、截图、亮色块全部糊在一屏——乱得欢天喜地。它不追求美，追求「像我刷到的信息流一样多」。",
   "one": "Gen Z 混乱美学（Gen Z Chaos）：贴纸弹幕截图糊满一屏——乱，但乱得像我今晚刷到的信息流。",
   "feel": "爆炸、热闹、多动症快乐——每个像素都在争抢注意力，还挺好玩。",
   "cover": {
    "t": "chaos",
    "bg": "#FFF6E8",
    "fg": "#141414",
    "ac": "#FF5DA2",
    "x2": "#00E5FF",
    "x3": "#B39DFF",
    "x4": "#FFE14D"
   },
   "visual": "奶油底上贴满旋转的彩色贴纸块：粉、青、紫、黄互相叠压，星星和感叹号乱入；每块都有粗描边像剪下来的。",
   "origin": "CSV #57（Gen Z Chaos / Maximalism, 2023+）记录：从 Gucci 与 Vaporland 的联名页到Gen Z 创作者的个人站——拼贴表情、弹幕式文字、故意的「素材过载」。是网络文化对极简精英审美的正面造反。",
   "confuse": [
    {
     "id": "maximalism",
     "txt": "极繁主义有装饰传统（织物/花纹）；混乱美学堆的是互联网素材"
    },
    {
     "id": "anti-design",
     "txt": "反设计以破坏为修辞；混乱美学以过量为修辞——东西是好的，就是多"
    }
   ],
   "structure": "无栅格堆叠：贴纸、卡片、文字块自由旋转层叠；滚动时元素以不同速度漂移增加混乱层次。",
   "fonts": "混排：Impact + 手写 + 弹幕体 + 系统字——切换比统一重要。",
   "colors": [
    {
     "h": "#FF5DA2",
     "name": "泡泡糖粉",
     "use": "主贴纸"
    },
    {
     "h": "#00E5FF",
     "name": "电光青",
     "use": "次贴纸"
    },
    {
     "h": "#FFE14D",
     "name": "荧光黄",
     "use": "高亮"
    },
    {
     "h": "#B39DFF",
     "name": "香芋紫",
     "use": "填充"
    }
   ],
   "colorNote": "高饱和糖果色 4-6 个一起上；黑色描边统一杂乱（像贴纸的边）。",
   "type": "文字短促、口语化、可旋转；字号忽大忽小是节奏。",
   "motion": "元素各自漂移、hover 弹跳、滚动视差层层叠叠；gif 感。",
   "donts": "不要留白（呼吸感是给老登的）、不要统一字族、不要对齐。",
   "material": "贴纸、表情包、截图、blink 素材、彩虹分格线。",
   "best_for": [
    "Gen Z 品牌",
    "音乐人主页",
    "潮流电商",
    "个人站"
   ],
   "avoid_for": [
    "企业工具",
    "金融医疗",
    "无障碍场景"
   ],
   "fp": {
    "圆角": "不定",
    "阴影": "硬边贴纸",
    "色数": "4-6 高饱和",
    "渐变": "随意",
    "对齐": "无",
    "密度": "极高"
   },
   "prompt": "用 Gen Z 混乱美学（Gen Z Chaos）设计：奶油底 #FFF6E8 上贴满旋转层叠的贴纸块（泡泡糖粉 #FF5DA2、电光青 #00E5FF、荧光黄 #FFE14D、香芋紫 #B39DFF，粗黑描边像剪出来的）；字体混排（Impact+手写+弹幕体），文字短促口语化；元素各自漂移弹跳，信息密度拉满不留白。乱得欢天喜地，像一屏信息流爆炸。",
   "source": "csv",
   "lineage": "styles.csv #57（Gen Z Chaos / Maximalism）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/gen-z-chaos/gen-z-chaos-1.jpg",
     "page": "https://www.commarts.com/webpicks/gen-z-broke-the-marketing-funnel-now-what",
     "caption": "Gen Z 混乱美学网站：像素拼贴、贴纸与玩梗大字（Communication Arts）"
    },
    {
     "img": "../assets/cases/gen-z-chaos/gen-z-chaos-2.jpg",
     "page": "https://www.commarts.com/webpicks/gen-z-broke-the-marketing-funnel-now-what",
     "caption": "VOGUE x Archival 专题页：像素元素与复古拼贴混搭（Communication Arts）"
    }
   ],
   "resources": [
    {
     "name": "Gen Z Chaos / Maximalism 风格规范 (DESIGN.md)",
     "url": "https://designmd.app/library/gen-z-chaos-maximalism",
     "type": "素材"
    },
    {
     "name": "Gen-Z Neo-Brutalist 落地页模板",
     "url": "https://uxmagic.ai/zh/community/e-commerce/gen-z-neo-brutalist-shoe-store-landing-page-3z40",
     "type": "模板"
    },
    {
     "name": "beautiful_web_template 多风格 HTML 模板合集",
     "url": "https://github.com/luoqianshi/beautiful_web_template",
     "type": "模板"
    }
   ]
  },
  {
   "id": "maximalism",
   "zh": "极繁主义",
   "en": "Maximalism",
   "family": "brutalist",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "极繁",
    "高饱和",
    "拼贴",
    "手绘"
   ],
   "summary": "「少即是多」的反命题：「多才是多」。花纹叠花纹、图案撞图案、每寸空间都在讲话——从维多利亚室内设计到 Multi 风格插画，过剩即丰盛。",
   "one": "极繁主义（Maximalism）：多才是多——花纹叠图案撞色彩，每一寸都在讲故事，空着才是浪费。",
   "feel": "丰盛、热闹、目不暇接——外婆家的客厅被重新装修成画廊。",
   "cover": {
    "t": "maxpat",
    "bg": "#FFF3E4",
    "fg": "#141414",
    "ac": "#E4572E",
    "x2": "#F2B705",
    "x3": "#7C3AED"
   },
   "visual": "奶油底上铺满圆点与菱形的密铺图案：橙、黄、紫、黑四色圆形菱形交错，铺满不留白。",
   "origin": "作为潮流词与极简主义同步辩证生长：2016-2024 年室内与平面设计的「More is More」回潮；UI 里表现为装饰性排版、满版印花、层叠插画。与 Gen Z 混乱的区别：极繁有工艺传统与秩序感，乱中有纹样逻辑。",
   "confuse": [
    {
     "id": "gen-z-chaos",
     "txt": "混乱美学堆互联网素材、反统一；极繁主义是纹样逻辑的丰盛，乱中有序"
    },
    {
     "id": "memphis-design",
     "txt": "孟菲斯是极繁的 80 年代子集：特定的几何与配色语法"
    }
   ],
   "structure": "满版纹样或层叠分区：底纹 + 中景插画 + 前景文字三层起；边框、角花、分隔带都是装饰位。",
   "fonts": "可混排多至 3-4 族；衬线+手写+装饰体同台；字多而密。",
   "colors": [
    {
     "h": "#E4572E",
     "name": "砖橙",
     "use": "主纹样"
    },
    {
     "h": "#F2B705",
     "name": "芥末黄",
     "use": "次纹样"
    },
    {
     "h": "#7C3AED",
     "name": "罗兰紫",
     "use": "点缀纹样"
    },
    {
     "h": "#FFF3E4",
     "name": "奶油",
     "use": "底"
    }
   ],
   "colorNote": "4-6 色纹样循环；色彩多但饱和度分档（主 80%、辅 60%、点 40%）避免糊。",
   "type": "文字嵌在纹样里要加色块衬底；标题可用装饰体大写。",
   "motion": "纹样缓慢位移（视差层）、图案逐个入场；热闹但不闪。",
   "donts": "不要留白恐惧变成噪点灾难——每层都要有形；不要 4 个以上字族。",
   "material": "民族纹样、植物藤蔓、几何密铺、复古插画。",
   "best_for": [
    "餐饮品牌",
    "文创市集",
    "节日活动",
    "内容杂志页"
   ],
   "avoid_for": [
    "工具产品",
    "极简品牌",
    "无障碍场景"
   ],
   "fp": {
    "圆角": "不限",
    "阴影": "可选",
    "色数": "4-6",
    "渐变": "少",
    "密度": "满版",
    "层次": "3 层起"
   },
   "prompt": "用极繁主义（Maximalism）风格设计：满版三层构图——底纹（几何密铺或民族纹样）+ 中景插画 + 前景文字（加色块衬底）；奶油底 #FFF3E4，砖橙 #E4572E、芥末黄 #F2B705、罗兰紫 #7C3AED 四至六色纹样循环，饱和度分档避免糊；字族可混排至 3-4 个；动效为纹样层缓慢视差。多才是多，丰盛即正义——但乱中有纹样逻辑。",
   "source": "known",
   "lineage": "CSV #57 相邻条目 + More is More 设计史脉络；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/maximalism/maximalism-1.jpg",
     "page": "https://styles.refero.design/style/0e8db8d0-4d8f-48ac-a8e7-aaea9601e3ce",
     "caption": "pps (LDN) 设计工作室官网：满版图文与大胆撞色（Refero）"
    },
    {
     "img": "../assets/cases/maximalism/maximalism-2.jpg",
     "page": "https://styles.refero.design/style/0e8db8d0-4d8f-48ac-a8e7-aaea9601e3ce",
     "caption": "Product by day, Art by night：金色手写体与立体雕塑的极繁排版（Refero）"
    },
    {
     "img": "../assets/cases/maximalism/maximalism-3.jpg",
     "page": "https://styles.refero.design/style/0e8db8d0-4d8f-48ac-a8e7-aaea9601e3ce",
     "caption": "TRUE TERRORS 编辑部风格页面：密排大字报式极繁设计（Refero）"
    }
   ],
   "references": [
    {
     "title": "Pick“极繁主义”风的网页设计，治愈苹果、谷歌带来的性冷淡",
     "url": "https://www.51design.com/creative-news/74.html",
     "type": "article"
    },
    {
     "title": "Behance Maximalist Folio 风格指南",
     "url": "https://designbycurio.com/zh/learn/behance-maximalist-folio",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Bricolage Grotesque 表现力可变字体",
     "url": "https://github.com/ateliertriay/bricolage",
     "type": "字体"
    },
    {
     "name": "Gen Z Chaos / Maximalism 风格规范 (DESIGN.md)",
     "url": "https://designmd.app/library/gen-z-chaos-maximalism",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/maximalism/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/maximalism/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "swiss-punk",
   "zh": "瑞士朋克排版",
   "en": "Swiss Punk / New Wave Typography",
   "family": "brutalist",
   "era": "1970s",
   "mode": "both",
   "tags": [
    "高对比",
    "网格",
    "拼贴"
   ],
   "summary": "把瑞士网格当乐器砸出噪音：字可以斜、可以叠、可以拆散——Weingart 和他的学生们证明了严谨的极致是解构。排版界的朋克时刻。",
   "one": "瑞士朋克排版（Swiss Punk）：拿瑞士网格当吉他砸——字斜着、叠着、拆着，严谨的尽头是解构。",
   "feel": "聪明、躁动、学院里的反叛——规则烂熟于心之后的第一次越轨。",
   "cover": {
    "t": "swisspunk",
    "bg": "#F2F0EB",
    "fg": "#141414",
    "ac": "#DA291C"
   },
   "visual": "米白底：两条黑色粗字条一正一斜交叉叠压（TYPO / GRAPHIK 互相咬合），上下两条参考线一条实一条虚——网格还在，字已经疯了。",
   "origin": "1970s 巴塞尔设计学院 Wolfgang Weingart 的教学实验（字距爆改、半调网屏、叠印），经 April Greiman、Willi Kunz 传入美国演变为「New Wave」排版；《Emigre》杂志在数字时代接力。它是后现代排版的理论起点。",
   "confuse": [
    {
     "id": "swiss-style",
     "txt": "祖孙关系：瑞士要求字咬合网格；瑞士朋克把网格当舞台任意踩"
    },
    {
     "id": "anti-design",
     "txt": "反设计破坏一切；瑞士朋克只解构排版，底层仍有网格理性"
    }
   ],
   "structure": "网格仍在但被踩爆：字条可旋转 ±15°、互相叠压、跨栏出血；参照线故意留可见。",
   "fonts": "Univers / Helvetica 的各种极限字重与字距实验；字距可正负爆改。",
   "colors": [
    {
     "h": "#141414",
     "name": "黑",
     "use": "字条"
    },
    {
     "h": "#DA291C",
     "name": "红",
     "use": "第二条"
    },
    {
     "h": "#F2F0EB",
     "name": "米白",
     "use": "底"
    }
   ],
   "colorNote": "黑白 + 一个强调色；颜色克制让排版实验当主角。",
   "type": "字距可拉开到断裂或压紧到重叠；字条旋转、叠印、半调网点；层级靠冲突而非对齐。",
   "motion": "字条滑动错位、叠印闪变；实验感优先流畅感。",
   "donts": "不要装饰图形掺和——这是纯排板的叛逆；不要真的乱码（解构有语法）。",
   "material": "无图；半调网点、叠印、裁切标记当纹理。",
   "best_for": [
    "设计院校",
    "展览主视觉",
    "独立刊物",
    "字体品牌"
   ],
   "avoid_for": [
    "大众消费品",
    "儿童"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "无",
    "色数": "2-3",
    "渐变": "禁",
    "字距": "实验",
    "网格": "可见但被踩"
   },
   "prompt": "用瑞士朋克排版（New Wave Typography）风格设计：网格参照线可见但被踩爆——字条旋转 ±15° 互相叠压、跨栏出血，字距爆改（拉开断裂或压紧重叠），可用半调网点与叠印效果；黑白 + 红 #DA291C 三色止步；Univers/Helvetica 极端字重。Weingart 式的解构：严谨的极致是越轨，乱但有排版语法。",
   "source": "known",
   "lineage": "Weingart/New Wave 设计史（1970s 巴塞尔）转译；CSV 无条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "swiss-style",
   "case_images": [
    {
     "img": "../assets/cases/swiss-punk/swiss-punk-1.jpg",
     "page": "https://www.emigre.com/",
     "caption": "Emigre 字体官网横幅：新浪潮排版的解构字母实验（Emigre）"
    },
    {
     "img": "../assets/cases/swiss-punk/swiss-punk-2.jpg",
     "page": "https://www.emigre.com/",
     "caption": "Emigre Franglais 字体样本：叛逆的手写与栅格冲突（Emigre）"
    },
    {
     "img": "../assets/cases/swiss-punk/swiss-punk-3.jpg",
     "page": "https://www.emigre.com/",
     "caption": "Emigre 官网字体展示：瑞士新浪潮的倾斜与断裂网格（Emigre）"
    }
   ],
   "references": [],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/swiss-punk/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/swiss-punk/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Redaction 解构衬线开放字体",
     "url": "https://redaction.us",
     "type": "字体"
    },
    {
     "name": "Velvetyne 开放字体铸造厂（Terminal Grotesque 等）",
     "url": "https://velvetyne.fr",
     "type": "字体"
    }
   ]
  },
  {
   "id": "post-soviet",
   "zh": "后苏联拼贴",
   "en": "Post-Soviet Aesthetics",
   "family": "brutalist",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "拼贴",
    "高饱和",
    "几何"
   ],
   "summary": "对苏联美学垃圾场的抢救性引用：宣传画几何、老照片拼贴、西里尔字母、褪色的红。Vetements 与 Gosha Rubchinskiy 把它带上时装周——政治与乡愁的视觉方言。",
   "one": "后苏联拼贴（Post-Soviet）：宣传画的红、老照片的灰、西里尔字母——从美学垃圾场捡回来的乡愁。",
   "feel": "粗粝、怀旧、政治残响——像在旧公寓阳台翻出一叠褪色明信片。",
   "cover": {
    "t": "sovjet",
    "bg": "#E8E3D8",
    "fg": "#141414",
    "ac": "#C8102E"
   },
   "visual": "米灰底上：一块大面积褪色红斜切色面、一条黑色斜带穿过，一个白描圆环像宣传画里的齿轮太阳，底边一条歪的黑字条。",
   "origin": "2010s 中由 Demna Gvasalia（Vetements）与 Gosha Rubchinskiy 带上国际时装周：苏联时代宣传画、公共空间标识、老照片与亚文化拼贴。视觉词汇取自构成主义遗产 + 90 年代混乱realism。",
   "confuse": [
    {
     "id": "constructivism-legacy",
     "txt": "构成主义是它的美学祖源之一（斜切几何+红黑）；后苏联多了褪色与拼贴的杂"
    }
   ],
   "structure": "斜切色面 + 照片拼贴 + 标识符号（齿轮/星/工业图形）；西里尔字母可作装饰纹理。",
   "fonts": "粗无衬线大写（工业感）+ 打字机 + 西里尔风格化字体混排。",
   "colors": [
    {
     "h": "#C8102E",
     "name": "褪色红",
     "use": "主色面"
    },
    {
     "h": "#141414",
     "name": "黑",
     "use": "斜带与文字"
    },
    {
     "h": "#E8E3D8",
     "name": "旧纸灰",
     "use": "底"
    }
   ],
   "colorNote": "红黑灰三色 + 老照片的泛黄；红必须像晒褪的宣传画，不是正红。",
   "type": "大写工业标题、可竖排；文字可压色面边缘、被裁切。",
   "motion": "拼贴层错位滑入、照片颗粒抖动；克制。",
   "donts": "不要精致光效、不要鲜艳正红、不要现代圆角 UI 语汇。",
   "material": "褪色宣传画、老照片、工业图纸、公共标识截取。",
   "best_for": [
    "时装品牌",
    "文化专题",
    "纪录片站点",
    "艺术项目"
   ],
   "avoid_for": [
    "大众消费",
    "儿童",
    "政治敏感语境慎用"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "3",
    "渐变": "禁",
    "质感": "褪色印刷",
    "几何": "斜切"
   },
   "prompt": "用后苏联拼贴风格设计：旧纸灰底 #E8E3D8，褪色红 #C8102E 斜切色面与黑色斜带交叉，宣传画式几何符号（圆环/齿轮/星），老照片拼贴做旧；粗无衬线大写标题可被裁切，西里尔字母作装饰纹理；红要像晒褪的宣传画。政治与乡愁的视觉方言。",
   "source": "known",
   "lineage": "Vetements/Gosha 时装脉络（2010s）转译；构成主义渊源标注但原教旨形态不收录；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/post-soviet/post-soviet-1.jpg",
     "page": "https://ondisplay.website/site/seksy-planety",
     "caption": "Seksy Planety 数字亚文化站：拼贴喷涂与西里尔字母海报感（Websites on Display）"
    },
    {
     "img": "../assets/cases/post-soviet/post-soviet-2.jpg",
     "page": "https://ondisplay.website/site/seksy-planety",
     "caption": "Seksy Planety 移动端：粗粝拼贴与贴纸式界面（Websites on Display）"
    },
    {
     "img": "../assets/cases/post-soviet/post-soviet-3.jpg",
     "page": "https://ondisplay.website/site/seksy-planety",
     "caption": "Seksy Planety 站点缩略：后苏联街头视觉语言（Websites on Display）"
    }
   ],
   "references": [
    {
     "title": "Soviet Aeroflot Livery 1970 风格指南",
     "url": "https://designbycurio.com/zh/learn/soviet-aeroflot-livery-1970",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Gitunik 苏联亚美尼亚风格字体",
     "url": "https://github.com/gagik/gitunik",
     "type": "字体"
    },
    {
     "name": "Russo One 构成主义风无衬线",
     "url": "https://github.com/google/fonts/tree/main/ofl/russoone",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/post-soviet/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/post-soviet/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "nasa-punk",
   "zh": "NASA 朋克",
   "en": "NASA Punk",
   "family": "retrofuture",
   "era": "1970s",
   "mode": "both",
   "tags": [
    "等宽字",
    "直角",
    "低饱和",
    "高对比"
   ],
   "summary": " worm 标志与任务徽章的时代：白色硬件、红蓝斜条、功能标签、用旧的漆面。NASA 图形标准手册定义的「功能性美」——《星际穿越》《星空》里那台又旧又可靠的未来机器。",
   "one": "NASA 朋克（NASA Punk）：白色机身、红色 worm 标、褪色的任务条纹——美得完全出于功能，却比谁都有信仰感。",
   "feel": "可靠、冷静、被用过——像一台飞过三十次任务仍准点发车的飞船。",
   "cover": {
    "t": "nasa",
    "bg": "#F4F4F0",
    "fg": "#141414",
    "ac": "#DA291C"
   },
   "visual": "米白机身上：一条红色 NASA worm 式斜切飘带从黑边里穿过，黑底白字模块标签「MODULE A-01」，两行灰色功能条，一枚红色「SYS OK」指示块，三颗铆钉。",
   "origin": "母体是 NASA 1976 年《图形标准手册》（Danne & Blackburn 的 worm 标志与红蓝 chevron）代表的系统化功能美学；《异形》Nostromo、《星空》Starfield 等影视游戏将其命名为 NASA-punk——未来不炫，但诚实。与卡带未来共享实体面板观感，NASA 朋克特指航天白+功能条纹一支。",
   "confuse": [
    {
     "id": "cassette-futurism",
     "txt": "卡带未来重 CRT 屏幕与消费电子；NASA 朋克重航天白机身与任务涂装"
    },
    {
     "id": "dieselpunk",
     "txt": "柴油朋克是 40s 铆钉重工业；NASA 朋克是 70s 洁净轻工业"
    }
   ],
   "structure": "面板化：白色/米色机身上分区贴功能标签（黑底白字），条纹做识别带，格栅与铆钉做质感；信息一律有编号。",
   "fonts": "Helvetica / NASA 专属体（Helvetica 类）+ 等宽注释；全大写、字距加宽。",
   "colors": [
    {
     "h": "#F4F4F0",
     "name": "航天白",
     "use": "机身主色"
    },
    {
     "h": "#141414",
     "name": "仪表黑",
     "use": "标签与文字"
    },
    {
     "h": "#DA291C",
     "name": "worm 红",
     "use": "飘带与警示"
    },
    {
     "h": "#2B5F9E",
     "name": "任务蓝",
     "use": "辅助条纹"
    }
   ],
   "colorNote": "白机身占绝对主导，黑标签保证信息，红蓝条纹是身份涂装；整图只允许一种强调逻辑。",
   "type": "全大写、字距 +10%；标签黑底白字像丝印；编号与单位不可少（PSI、Kg、SYS-01）。",
   "motion": "几乎没有；指示灯缓慢闪烁、屏幕数据刷新。可靠的东西不需要表演。",
   "donts": "不要渐变、不要圆角漫天、不要装饰性图形——一切元素必须「有用」。",
   "material": "磨损漆面、贴纸、格栅、铆钉；照片做 70s 柯达色。",
   "best_for": [
    "科幻游戏 UI",
    "航天科普",
    "工具类产品",
    "硬核科技品牌"
   ],
   "avoid_for": [
    "美妆时尚",
    "儿童"
   ],
   "fp": {
    "圆角": "2-4px",
    "阴影": "无",
    "色数": "白+黑+红蓝条",
    "渐变": "禁",
    "质感": "漆面/格栅",
    "标签": "黑底白字"
   },
   "prompt": "用 NASA 朋克风格设计：米白机身 #F4F4F0 分区贴黑底白字功能标签（全大写、带编号如 MODULE A-01），红色 worm 式斜切飘带 #DA291C 与任务蓝条纹做识别涂装，配格栅、铆钉与磨损细节；Helvetica 大字距全大写 + 等宽数据注释；指示灯缓慢闪烁，无多余动效。美得完全出于功能——又旧又可靠的未来机器。",
   "source": "known",
   "lineage": "《设计风小课》04 期风格卡 + NASA 1976 图形标准手册史实；影视命名脉络为社区用语，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "cassette-futurism",
   "case_images": [
    {
     "img": "../assets/cases/nasa-punk/nasa-punk-1.jpg",
     "page": "https://designbycurio.com/zh/learn/nasa-blueprint-dark-mode",
     "caption": "NASA 蓝图风暗色界面：Every System Drawn Exact 火箭结构图 UI（Curio）"
    },
    {
     "img": "../assets/cases/nasa-punk/nasa-punk-2.jpg",
     "page": "https://designbycurio.com/zh/learn/apollo-flight-plan-checklist-1969",
     "caption": "阿波罗飞行计划清单式界面，任务表格与打孔卡排版（Curio）"
    },
    {
     "img": "../assets/cases/nasa-punk/nasa-punk-3.jpg",
     "page": "https://designbycurio.com/zh/learn/nasa-blueprint-dark-mode",
     "caption": "BUILT FOR THE VACUUM 登月任务仪表界面（Curio）"
    }
   ],
   "references": [
    {
     "title": "NASA-Punk_Observatory：NASA 朋克风 Three.js 太空观测站项目",
     "url": "https://github.com/ZZY-STACK/NASA-Punk_Observatory",
     "type": "official"
    }
   ],
   "color_variants": [
    {
     "name": "README 视觉说明主配色",
     "colors": [
      {
       "h": "#e06236",
       "name": "主色橙",
       "use": "主色"
      },
      {
       "h": "#d7ab61",
       "name": "辅助高亮黄",
       "use": "辅助高亮"
      },
      {
       "h": "#c82337",
       "name": "警示红",
       "use": "警示色"
      },
      {
       "h": "#2f4c79",
       "name": "任务蓝",
       "use": "冷色背景与扫描元素"
      }
     ],
     "src": "doc"
    },
    {
     "name": "tokens.css 仪表 Token 配色",
     "colors": [
      {
       "h": "#0e141f",
       "name": "深海军夜蓝",
       "use": "背景 bg-navy"
      },
      {
       "h": "#3b4e6b",
       "name": "钢青灰蓝",
       "use": "线条 line-color"
      },
      {
       "h": "#e06236",
       "name": "星座橙",
       "use": "主色 const-orange"
      },
      {
       "h": "#d7ab61",
       "name": "星座黄",
       "use": "高亮 const-yellow"
      },
      {
       "h": "#c82337",
       "name": "星座红",
       "use": "警示 const-red"
      },
      {
       "h": "#2f4c79",
       "name": "星座蓝",
       "use": "冷色 const-blue"
      },
      {
       "h": "#e8e8e8",
       "name": "文本白",
       "use": "正文 text-white"
      },
      {
       "h": "#6d7d8c",
       "name": "暗灰蓝",
       "use": "次级文本 text-dim"
      },
      {
       "h": "#fff5cc",
       "name": "日冕光晕白",
       "use": "太阳光晕 sun-glow"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "NASA-Punk_Observatory 太空观测站项目",
     "url": "https://github.com/ZZY-STACK/NASA-Punk_Observatory",
     "type": "脚手架"
    },
    {
     "name": "NASA-3D-Resources 官方 3D/贴图资源库",
     "url": "https://github.com/nasa/NASA-3D-Resources",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/nasa-punk/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/nasa-punk/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "atomic-punk",
   "zh": "原子朋克",
   "en": "Atompunk / Atomic Age",
   "family": "retrofuture",
   "era": "1950s",
   "mode": "both",
   "tags": [
    "低饱和",
    "几何",
    "霓虹发光"
   ],
   "summary": "原子能黄金时代的美国梦：轨道环、回力镖、星爆图案配薄荷绿与樱桃红——《辐射》系列把它做成完整世界观。核能是未来的信仰，几何是未来的形状。",
   "one": "原子朋克（Atompunk）：轨道环绕着星爆转——1950 年代美国相信原子能就是未来，《辐射》把它做成了世界。",
   "feel": "复古、天真、带一点辐射味的乐观——教育片里微笑的一家人和背景里的蘑菇云。",
   "cover": {
    "t": "atomic",
    "bg": "#0F6E6B",
    "fg": "#F2E9D8",
    "ac": "#F2B705",
    "x2": "#E85D4A"
   },
   "visual": "深青底上：奶油色原子轨道环交叉绕着一颗黄芯，两颗电子在环上，一颗橘色回力镖和黄色星爆飞过角落。",
   "origin": "1945-1965 原子能时代（Atomic Age）的通俗视觉：轨道图形、starburst、boomerang 进驻广告与建筑（西雅图太空针塔）；「Atompunk」由复古科幻社区命名，《辐射》（1997-）将其做成最完整的美学宇宙。",
   "confuse": [
    {
     "id": "mid-century",
     "txt": "同年代的近亲：中古现代是家居平民版；原子朋克强调核能科幻叙事"
    },
    {
     "id": "raygun-gothic",
     "txt": "Raygun Gothic 是同源的 30-50s 科幻想象总称；atompunk 特指核能时代段"
    }
   ],
   "structure": "星爆/轨道/回力镖图形做标识；别致三角形与折线做分区；霓虹招牌式排版可点题。",
   "fonts": "带尾翼的几何无衬线（Microgramma/Eurostile 前身）+ 手写霓虹体点缀。",
   "colors": [
    {
     "h": "#0F6E6B",
     "name": "核试青",
     "use": "底色"
    },
    {
     "h": "#F2E9D8",
     "name": "奶油",
     "use": "轨道与文字"
    },
    {
     "h": "#F2B705",
     "name": "裂变黄",
     "use": "星爆"
    },
    {
     "h": "#E85D4A",
     "name": "辐射橘红",
     "use": "点缀"
    }
   ],
   "colorNote": "青、奶油、黄、橘红——像 50 年代教育片的印刷色；禁纯黑（用深青代替）。",
   "type": "居中对称常见；标题可沿轨道弧排布；全大写+尾翼字。",
   "motion": "轨道旋转、星爆闪现、霓虹灯管嗡鸣闪烁。",
   "donts": "不要数字科技感（这是原子时代不是硅时代）、不要冷蓝紫。",
   "material": "镀铬饰件、漆面、霓虹灯管、教育片胶片颗粒。",
   "best_for": [
    "复古科幻游戏",
    "主题餐厅",
    "播客节目",
    "辐射类同人"
   ],
   "avoid_for": [
    "严肃科普以外的航天产品"
   ],
   "fp": {
    "圆角": "几何弧",
    "阴影": "漆面",
    "色数": "4 复古色",
    "渐变": "少",
    "图形": "轨道/星爆",
    "密度": "中"
   },
   "prompt": "用原子朋克（Atompunk）风格设计：深青底 #0F6E6B，奶油色 #F2E9D8 原子轨道环交叉绕黄芯，裂变黄 #F2B705 星爆与辐射橘回力镖点缀；带尾翼几何无衬线全大写标题；镀铬与霓虹灯管质感，轨道缓慢旋转。1950 年代原子能黄金时代的美国梦——《辐射》的世界观配色。",
   "source": "known",
   "lineage": "Atomic Age 设计史 + 《辐射》系列世界观；《设计风小课》未出专题，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "raygun-gothic",
   "case_images": [
    {
     "img": "../assets/cases/atomic-punk/atomic-punk-1.jpg",
     "page": "https://designbycurio.com/zh/learn/atompunk-1957-sputnik-era",
     "caption": "VECTOR 87 太空计划界面：1957 斯普特尼克时代的轨道仪表 UI（Curio）"
    },
    {
     "img": "../assets/cases/atomic-punk/atomic-punk-2.jpg",
     "page": "https://designbycurio.com/zh/learn/fifties-diner-aqua-chrome",
     "caption": "原子时代 50 年代 Diner 风 Aqua Star 界面板式（Curio）"
    }
   ],
   "references": [
    {
     "title": "《原子之心》全方位实机演示分析（苏联复古未来界面）",
     "url": "https://www.bilibili.com/read/cv22403479/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Atomic Age 原子时代显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/atomicage",
     "type": "字体"
    },
    {
     "name": "Bruno Ace 复古未来显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/brunoace",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/atomic-punk/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/atomic-punk/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "dieselpunk",
   "zh": "柴油朋克",
   "en": "Dieselpunk",
   "family": "retrofuture",
   "era": "1920s",
   "mode": "dark",
   "tags": [
    "低饱和",
    "3D 质感",
    "直角"
   ],
   "summary": "两次大战之间的重工业想象：铆钉钢板、黄铜仪表、煤烟与聚光灯——《生化奇兵》的极乐城与《德军总部》的美学底座。未来由柴油和铁驱动。",
   "one": "柴油朋克（Dieselpunk）：铆钉钢板加黄铜仪表——两次大战之间，人类以为未来靠柴油驱动。",
   "feel": "沉重、轰鸣、油污的庄严——巨型机器在煤烟里呼吸。",
   "cover": {
    "t": "diesel",
    "bg": "#3B2F2A",
    "fg": "#8C7B6A",
    "ac": "#C9A227",
    "x2": "#C9A227"
   },
   "visual": "深褐底上一面黄铜齿轮：外圈齿、内圈铆钉纹、中心红铜圆芯；四角铆钉固定，底边一条磨损金属条。",
   "origin": "「Dieselpunk」2001 年前后由游戏社区（《Crime Communities》时期）命名，承接蒸汽朋克的时间线下移：一战至二战前（1920-1945）的重工业美学。《生化奇兵》Art Deco 极乐城、《天际》机械族是其文化坐标。",
   "confuse": [
    {
     "id": "steampunk",
     "txt": "蒸汽朋克维多利亚黄铜木质+蒸汽管；柴油朋克战间期钢板铆钉+内燃机"
    },
    {
     "id": "nasa-punk",
     "txt": "NASA 是 70s 洁净轻工业；柴油是 40s 油污重工业"
    }
   ],
   "structure": "重型面板：铆钉钢板、格栅、大齿轮传动件；Art Deco 几何做装饰线；仪表盘黄铜指针。",
   "fonts": "Art Deco 展示体（Reznor/Poiret 类）+ 工业印章字；全大写+标语式排版。",
   "colors": [
    {
     "h": "#3B2F2A",
     "name": "烟褐",
     "use": "底与钢板"
    },
    {
     "h": "#C9A227",
     "name": "黄铜",
     "use": "仪表与饰线"
    },
    {
     "h": "#C0392B",
     "name": "铁锈红",
     "use": "警示"
    },
    {
     "h": "#D8D2C4",
     "name": "旧铜绿白",
     "use": "刻度文字"
    }
   ],
   "colorNote": "深褐+黄铜+铁锈；一切颜色像蒙了层油煤；禁明快色。",
   "type": "全大写标语体；可竖排像机器铭牌；数字用刻度体。",
   "motion": "齿轮咬合转动、活塞往复、蒸汽喷出；沉重缓慢的节奏。",
   "donts": "不要轻快明亮、不要塑料感、不要细腻圆角。",
   "material": "拉丝钢、黄铜、皮革、油渍、煤烟颗粒。",
   "best_for": [
    "战争/工业游戏",
    "重型机械品牌",
    "蒸汽波之外的复古科幻",
    "密室主题"
   ],
   "avoid_for": [
    "轻快消费品牌",
    "健康应用"
   ],
   "fp": {
    "圆角": "少（机械方）",
    "阴影": "油污深影",
    "色数": "褐+铜+锈",
    "渐变": "金属光影",
    "质感": "钢板/黄铜",
    "密度": "高"
   },
   "prompt": "用柴油朋克（Dieselpunk）风格设计：烟褐钢板底 #3B2F2A，黄铜 #C9A227 齿轮、仪表与饰线，铆钉四角固定，铁锈红 #C0392B 警示；Art Deco 几何装饰线 + 工业印章全大写字体；齿轮咬合转动、蒸汽喷出的沉重动效；一切像蒙了油煤的战间期重工业。未来由柴油和铁驱动。",
   "source": "known",
   "lineage": "游戏社区命名（2001 前后）+《生化奇兵》文化坐标；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/dieselpunk/dieselpunk-1.jpg",
     "page": "https://ondisplay.website/site/way-of-the-desperados",
     "caption": "Way of the Desperados 官网：机油绿与铆钉金属的柴油朋克界面（Websites on Display）"
    },
    {
     "img": "../assets/cases/dieselpunk/dieselpunk-2.jpg",
     "page": "https://ondisplay.website/site/way-of-the-desperados",
     "caption": "Desperados 移动端：复古机械质感与粗犷标语排版（Websites on Display）"
    },
    {
     "img": "../assets/cases/dieselpunk/dieselpunk-3.jpg",
     "page": "https://ondisplay.website/site/way-of-the-desperados",
     "caption": "Desperados 站点缩略：柴油朋克工业视觉（Websites on Display）"
    }
   ],
   "references": [
    {
     "title": "Dieselpunk 1940 Retrofuture 风格指南",
     "url": "https://designbycurio.com/zh/learn/dieselpunk-1940-retrofuture",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Limelight Art Deco 显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/limelight",
     "type": "字体"
    },
    {
     "name": "Poiret One 装饰艺术字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/poiretone",
     "type": "字体"
    },
    {
     "name": "Low-Poly Dieselpunk Mech 免费 3D 模型",
     "url": "https://www.renderhub.com/barun/low-poly-dieselpunk-mech-game-ready",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/dieselpunk/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/dieselpunk/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "steampunk",
   "zh": "蒸汽朋克",
   "en": "Steampunk",
   "family": "retrofuture",
   "era": "1980s",
   "mode": "both",
   "tags": [
    "低饱和",
    "3D 质感",
    "手绘"
   ],
   "summary": "维多利亚时代的蒸汽幻梦：黄铜齿轮、真皮铆带、玻璃管与蒸汽阀——如果工业革命走向了机械信息时代。它是最早被命名的「-punk」复古未来支系，Frostpunk 与无数 cos 工坊的世界观。",
   "one": "蒸汽朋克（Steampunk）：黄铜齿轮加蒸汽阀门——维多利亚时代的人造出来的信息时代，全靠齿轮计算。",
   "feel": "温热、精巧、叮当作响——黄铜计算器后面藏着整间蒸汽机房。",
   "cover": {
    "t": "steam",
    "bg": "#4A3524",
    "fg": "#C9A227",
    "ac": "#C9A227",
    "x2": "#B87333",
    "x3": "#E8DCC8"
   },
   "visual": "深褐木底：大黄铜齿轮咬着小铜轮，中心铜轴，两缕蒸汽弧线从阀口飘出，底边一条铜轨。",
   "origin": "公认源头是三位 1980s 作家（Powell/Jeter/Blaylock）的作品与 K.W. Jeter 1987 年信件里的自嘲命名；视觉词汇取自 Victorian 工程美学（Babbage 差分机、凡尔纳潜艇）。GUI 用例：《Frostpunk》《BioShock Infinite》、无数主题站与桌面。",
   "confuse": [
    {
     "id": "dieselpunk",
     "txt": "蒸汽=维多利亚黄铜+锅炉；柴油=战间期钢板+内燃机，时代与材质都不同"
    },
    {
     "id": "cassette-futurism",
     "txt": "卡带未来是电子前的电子时代；蒸汽朋克是电子前的机械时代"
    }
   ],
   "structure": "仪表化拼装：圆形黄铜仪表盘、压力阀、齿轮传动可视化；信息像刻在铜牌上。",
   "fonts": "维多利亚衬线（Playfair/老式活字）+ 手写票据体；可配黄铜铭牌刻字。",
   "colors": [
    {
     "h": "#4A3524",
     "name": "深胡桃木",
     "use": "底"
    },
    {
     "h": "#C9A227",
     "name": "黄铜",
     "use": "齿轮与仪表"
    },
    {
     "h": "#B87333",
     "name": "红铜",
     "use": "管道"
    },
    {
     "h": "#E8DCC8",
     "name": "蒸汽白",
     "use": "雾气与刻度"
    }
   ],
   "colorNote": "铜金系暖色 + 深木底；蒸汽白做呼吸；禁冷色荧光。",
   "type": "衬线+手写混排；标签像铆接铜牌；数字用刻度盘体。",
   "motion": "齿轮咬合慢转、指针摆动、蒸汽喷涌、机械折叠展开。",
   "donts": "不要塑料感、不要数字屏幕感（显示屏要做成怀表或显像管）、不要冷光。",
   "material": "黄铜、红铜、皮革、胡桃木、玻璃管、蒸汽雾。",
   "best_for": [
    "策略游戏",
    "桌游数字版",
    "主题咖啡馆",
    "奇幻世界观"
   ],
   "avoid_for": [
    "现代科技产品",
    "金融工具"
   ],
   "fp": {
    "圆角": "圆形仪表",
    "阴影": "暖调深影",
    "色数": "铜金系",
    "渐变": "金属光影",
    "质感": "黄铜/皮革/木",
    "密度": "中高"
   },
   "prompt": "用蒸汽朋克（Steampunk）风格设计：深胡桃木底 #4A3524，黄铜 #C9A227 圆形仪表盘与咬合齿轮，红铜管道，铆接铜牌标签，玻璃管与压力阀；维多利亚衬线配手写票据体，数字用刻度盘体；齿轮慢转、指针摆动、蒸汽喷涌的动效。维多利亚时代的蒸汽幻梦——机械而温暖的信息时代。",
   "source": "known",
   "lineage": "K.W. Jeter 1987 命名史实 + Victorian 工程美学；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "victorian",
   "case_images": [
    {
     "img": "../assets/cases/steampunk/steampunk-1.jpg",
     "page": "https://www.9game.cn/bingqishidai2/10473793.html",
     "caption": "《冰汽时代》蒸汽朋克式 UI：黄铜仪表与炭黑面板（9Game）"
    },
    {
     "img": "../assets/cases/steampunk/steampunk-2.jpg",
     "page": "https://www.9game.cn/bingqishidai2/10473793.html",
     "caption": "《冰汽时代2》与前作界面设计对比图赏（9Game）"
    },
    {
     "img": "../assets/cases/steampunk/steampunk-3.jpg",
     "page": "https://www.9game.cn/bingqishidai2/10473793.html",
     "caption": "冰汽时代系列的齿轮与压力表界面语言（9Game）"
    }
   ],
   "references": [
    {
     "title": "蒸汽朋克游戏库（游民星空）",
     "url": "https://ku.gamersky.com/2024/zheng-qi-peng-ke/",
     "type": "wiki"
    }
   ],
   "resources": [
    {
     "name": "steampunk-website 纯 CSS 蒸汽朋克页面",
     "url": "https://github.com/gustavobayeux/steampunk-website",
     "type": "模板"
    },
    {
     "name": "rusty-robot 蒸汽朋克游戏 UI 皮肤",
     "url": "https://github.com/czyzby/gdx-skins/tree/master/rusty-robot",
     "type": "组件库"
    },
    {
     "name": "Rye 复古西部/杂耍海报显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/rye",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/steampunk/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/steampunk/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "terminal-aesthetic",
   "zh": "终端风",
   "en": "Terminal Aesthetics",
   "family": "retrofuture",
   "era": "1980s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "霓虹发光",
    "直角",
    "高对比",
    "禁渐变"
   ],
   "summary": "黑底荧光字：绿色或琥珀色磷光、闪烁光标、命令行提示符。程序员的本命美学——当界面只剩文本，效率与硬核感都拉满。",
   "one": "终端风（Terminal Aesthetics）：黑底绿字加闪烁光标——人类与计算机最早的爱情语言。",
   "feel": "硬核、私密、滋滋作响——深夜机房里唯一亮着的一块 CRT。",
   "cover": {
    "t": "terminal",
    "bg": "#0C1A0C",
    "fg": "#39FF14",
    "ac": "#FFB23E"
   },
   "visual": "近黑屏幕上荧光绿等宽字逐行打出启动日志，琥珀色「READY_」提示符后跟着一块闪烁的块状光标；屏幕有微弱扫描线。",
   "origin": "命令行界面（1960s-80s VT 终端、DOS）的审美遗产；《黑客帝国》《WarGames》把它浪漫化，开发者文化（hacker aesthetic）让它永生。今天它活在无数代码编辑器深色主题与开发者工具官网里。",
   "confuse": [
    {
     "id": "cassette-futurism",
     "txt": "卡带未来连外壳仪表一起做；终端风只有屏幕内的文字世界"
    },
    {
     "id": "hud-fui",
     "txt": "HUD 是图形化全息；终端是纯文本行——字符即界面"
    }
   ],
   "structure": "纯文本流：提示符 + 命令 + 输出逐行排；无图形元素，层次靠缩进、空行与颜色；状态栏一行。",
   "fonts": "等宽是宪法：JetBrains Mono / IBM Plex Mono / VT323；中文用等宽像素字。",
   "colors": [
    {
     "h": "#0C1A0C",
     "name": "磷光黑绿",
     "use": "底"
    },
    {
     "h": "#39FF14",
     "name": "荧光绿",
     "use": "主文字"
    },
    {
     "h": "#FFB23E",
     "name": "琥珀",
     "use": "提示与警告"
    }
   ],
   "colorNote": "单色磷光纪律：绿（或琥珀/白）一色为体；红只给错误，黄给警告——像真实终端的 ANSI 色。",
   "type": "等宽、行距 1.4-1.6；全小写命令传统；重要信息全大写或反色。",
   "motion": "打字机逐字、光标闪烁（1Hz）、输出滚动；响应要快如本地。",
   "donts": "不要图形按钮图标（要用就画成 ASCII/方块字符）、不要平滑缓动、不要非等宽字体。",
   "material": "扫描线、辉光、CRT 弧面暗角；ASCII 艺术可做横幅。",
   "best_for": [
    "开发者工具",
    "技术品牌",
    "黑客主题",
    "数据管道展示"
   ],
   "avoid_for": [
    "大众消费产品",
    "长文阅读",
    "儿童"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "辉光",
    "色数": "单色磷光",
    "渐变": "禁",
    "字体": "等宽",
    "密度": "高（行）"
   },
   "prompt": "【定位】用终端美学（Terminal Aesthetic）设计：整页就是一台 CRT 终端——字符即界面，光标即呼吸。\n【结构】单栏命令行流，分区用 ASCII 框线与注释分隔（// ----），每段以路径提示符开头。\n【字体】JetBrains Mono / IBM Plex Mono 等宽，全站唯一字体，13-15px。\n【颜色】黑底 #0A0E0A、磷绿 #33FF66 主文字、琥珀 #FFB000 做警告强调，再加一个暗灰注释色即止。\n【排版】等宽对齐、行距 1.6、全小写为主，用 > 与 $ 做视觉锚点。\n【质感】扫描线 overlay、轻微辉光、闪烁光标。\n【动效】打字机逐字输出与光标闪烁；不要平滑缓动、不要照片大图（可 ASCII 化）、不要非等宽字体混入。\n【边界】适合开发者工具、黑客松、加密品牌；不适合大众消费与儿童。",
   "source": "known",
   "lineage": "CLI 历史与黑客文化通识；《设计风小课》02 期部分覆盖；CSV 无独立条目，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "prompt_negative": "不要非等宽字体；不要圆角卡片与阴影；不要彩色照片（可 ASCII 化）；不要蓝紫渐变；不要平滑缓动动画；不要大字号标题（层级用大小写与颜色表达）；不要圆角输入框。",
   "case_images": [
    {
     "img": "../assets/cases/terminal-aesthetic/terminal-aesthetic-3.jpg",
     "page": "https://www.framer.com/marketplace/templates/phosphor-terminal/",
     "caption": "PHOSPHOR 终端风网站模板：磷绿 CRT 字符与命令行交互（Framer Marketplace）"
    },
    {
     "img": "../assets/cases/terminal-aesthetic/terminal-aesthetic-2.jpg",
     "page": "https://designbycurio.com/zh/learn/bloomberg-terminal-green",
     "caption": "彭博终端绿：金融终端式等宽字体数据界面（Curio）"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/terminal-aesthetic/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/terminal-aesthetic/mobile.html",
     "device": "mobile"
    }
   ],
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
   ],
   "resources": [
    {
     "name": "Terminal.css 终端风 CSS",
     "url": "https://terminalcss.xyz",
     "type": "组件库"
    },
    {
     "name": "xterm.js 网页终端组件",
     "url": "https://github.com/xtermjs/xterm.js",
     "type": "组件库"
    },
    {
     "name": "terminalize 终端风 CSS 微框架",
     "url": "https://github.com/pabletos/terminalize",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "raygun-gothic",
   "zh": "射线枪哥特",
   "en": "Raygun Gothic",
   "family": "retrofuture",
   "era": "1930s",
   "mode": "dark",
   "tags": [
    "几何",
    "霓虹发光",
    "低饱和"
   ],
   "summary": "1930-50 年代 pulp 科幻杂志的想象：流线型火箭、鳍状飞船、外星creature与闪光射线枪——人类第一次系统想象太空时代时的造型语言。复古未来家族最浪漫的祖先。",
   "one": "射线枪哥特（Raygun Gothic）：流线火箭和鳍状飞船——1939 年世博会许诺的明天，闪光而天真。",
   "feel": "浪漫、锃亮、天真无邪——铬合金火箭停在想象力的发射架上。",
   "cover": {
    "t": "raygun",
    "bg": "#1C1230",
    "fg": "#FFD9E8",
    "ac": "#B14AED",
    "x2": "#FFE9F5"
   },
   "visual": "深紫夜空里一枚流线型火箭直指上方：紫色箭身、粉白舷窗与鳍，头部一颗亮星；周围散落四角星光点。",
   "origin": "覆盖 1930s-50s pulp 杂志封面（Amazing Stories）、1939 纽约世博会「Tomorrowland」式愿景与《飞侠哥顿》系列；「Raygun Gothic」由科幻圈追认（FASA 游戏 1980s 传播）。它是所有复古未来支系（atompunk/cassette 等）的母体浪漫。",
   "confuse": [
    {
     "id": "atomic-punk",
     "txt": "原子朋克绑定 50s 核能时代；Raygun Gothic 更早更泛，管它能源是什么"
    }
   ],
   "structure": "居中构图 + 上升感：火箭/飞船/环球为绝对主体；星轨与星光点缀；标题可沿弧线或直插。",
   "fonts": "Art Deco 流线展示体（Ultra Bodoni 斜切）+ pulp 杂志标题的杂色大字。",
   "colors": [
    {
     "h": "#1C1230",
     "name": "深紫夜",
     "use": "太空底"
    },
    {
     "h": "#B14AED",
     "name": "星云紫",
     "use": "主体色"
    },
    {
     "h": "#FFD9E8",
     "name": "霞粉白",
     "use": "舷窗高光"
    }
   ],
   "colorNote": "深紫/深蓝夜空 + 亮色主体；星光用纯白；像 pulp 封面的套色印刷。",
   "type": "标题大而杂色、可沿弧线；副文字衬线小字像杂志内页。",
   "motion": "火箭缓慢上浮、星光闪烁、镜头推进；怀旧胶片颗粒。",
   "donts": "不要写实 NASA 风格（那是 NASA 朋克）、不要数字 UI 感、不要恐怖元素。",
   "material": "流线金属、搪瓷漆面、pulp 印刷网点。",
   "best_for": [
    "科幻主题乐园",
    "复古未来活动",
    "插画项目",
    "酒bar主题"
   ],
   "avoid_for": [
    "硬核科幻产品"
   ],
   "fp": {
    "圆角": "流线",
    "阴影": "漆面高光",
    "色数": "3-4",
    "渐变": "漆面光影",
    "图形": "火箭/星爆",
    "密度": "低"
   },
   "prompt": "用射线枪哥特（Raygun Gothic）风格设计：深紫夜空 #1C1230，流线型火箭主体（星云紫 #B14AED 箭身、霞粉白 #FFD9E8 舷窗与鳍），四角星光点与轨道弧线；Art Deco 流线展示体标题可沿弧线排布，pulp 杂志套色印刷质感；火箭缓慢上浮星光闪烁。1939 年世博会许诺的那个明天——浪漫而天真。",
   "source": "known",
   "lineage": "pulp 科幻杂志与 1939 世博会史实；社区追认命名为通识；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/raygun-gothic/raygun-gothic-1.jpg",
     "page": "https://designbycurio.com/zh/learn/atompunk-raygun-gothic",
     "caption": "PLASTIC FUTURE 明日之家 1957：原子射线枪式未来界面板（Curio）"
    },
    {
     "img": "../assets/cases/raygun-gothic/raygun-gothic-2.jpg",
     "page": "https://designbycurio.com/zh/learn/atompunk-raygun-gothic",
     "caption": "VELVET ORBIT 巴巴瑞拉式太空歌女界面：霓虹弧线与同心圆雷达（Curio）"
    },
    {
     "img": "../assets/cases/raygun-gothic/raygun-gothic-3.jpg",
     "page": "https://designbycurio.com/zh/learn/atompunk-raygun-gothic",
     "caption": "ORBIT DINER 未来餐馆菜单界面：原子图标与铬合金弧光（Curio）"
    }
   ],
   "references": [
    {
     "title": "Raygun Gothic Design Spec（design.md 库）",
     "url": "https://designmd.app/library/raygun-gothic/design.md",
     "type": "wiki"
    }
   ],
   "color_variants": [
    {
     "name": "design.md 核心 Token 配色",
     "colors": [
      {
       "h": "#ff5a36",
       "name": "火箭橘红",
       "use": "primary 主色"
      },
      {
       "h": "#0b1e3d",
       "name": "深空海军蓝",
       "use": "background 背景"
      },
      {
       "h": "#12315e",
       "name": "舱面钴蓝",
       "use": "surface 表面"
      },
      {
       "h": "#f2f6ff",
       "name": "星际白",
       "use": "text 正文"
      },
      {
       "h": "#2ee6d0",
       "name": "荧光青",
       "use": "accent 强调"
      }
     ],
     "src": "doc"
    },
    {
     "name": "design.md Colors 扩展色阶",
     "colors": [
      {
       "h": "#0b1e3d",
       "name": "深空蓝",
       "use": "bg 底色"
      },
      {
       "h": "#12315e",
       "name": "舱面蓝",
       "use": "surface 表面"
      },
      {
       "h": "#1a4180",
       "name": "强舱面蓝",
       "use": "surface-strong 强表面"
      },
      {
       "h": "#8fb4e6",
       "name": "浅钢蓝",
       "use": "border 描边"
      },
      {
       "h": "#f2f6ff",
       "name": "星际白",
       "use": "text 正文"
      },
      {
       "h": "#aac2e8",
       "name": "雾蓝",
       "use": "text-muted 弱文本"
      },
      {
       "h": "#ff5a36",
       "name": "火箭橘红",
       "use": "primary 主色"
      },
      {
       "h": "#2ee6d0",
       "name": "荧光青",
       "use": "accent 强调"
      },
      {
       "h": "#c9d6e8",
       "name": "镀铬银",
       "use": "chrome 金属饰色"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "Raygun Gothic Design Spec (DESIGN.md)",
     "url": "https://designmd.app/library/raygun-gothic/design.md",
     "type": "素材"
    },
    {
     "name": "Michroma 复古科幻显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/michroma",
     "type": "字体"
    }
   ]
  },
  {
   "id": "solarpunk",
   "zh": "太阳能朋克",
   "en": "Solarpunk",
   "family": "retrofuture",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "低饱和",
    "有机形状",
    "渐变"
   ],
   "summary": "乐观的生态未来主义：绿植爬满太阳能板、玻璃温室、社区花园——复古未来家族里唯一相信明天会更好的支系。气候焦虑时代的绿色解药。",
   "one": "太阳能朋克（Solarpunk）：藤蔓爬满太阳能板——未来不只是不用完蛋，还可以长得很漂亮。",
   "feel": "明亮、湿润、充满希望——玻璃温室里阳光穿过绿叶落在光伏板上。",
   "cover": {
    "t": "solar",
    "bg": "#EAF7EC",
    "fg": "#3E8E3E",
    "ac": "#2E9BD6",
    "x2": "#FFD23F",
    "x3": "#2E7D32"
   },
   "visual": "淡绿底：一块斜置的蓝色光伏板、一颗明黄太阳、波浪形草坡，一片绿叶从板边探出。",
   "origin": "2008 年前后出现于博客构想，2012 年《Solarpunk: Histórias ecológicas e fantásticas num mundo sustentável》巴西选集定型；2010s-20s 随气候运动扩散为艺术运动（Pinterest 上的青绿玻璃温室）。复古未来家族中唯一「乐观生态」支系。",
   "confuse": [
    {
     "id": "organic-biophilic",
     "txt": "有机自然讲当下环保质感；太阳能朋克讲未来世界观，必备新能源意象"
    },
    {
     "id": "frutiger-aero",
     "txt": "Frutiger Aero 是 2005 年的消费科技乐观；solarpunk 是气候时代的生态乐观"
    }
   ],
   "structure": "自然层叠：植物框边 + 新能源装置（光伏/风车/温室）+ 明亮留白；有机曲线分区。",
   "fonts": "圆润人文无衬线（Nunito/思源黑体）配衬线点缀；温和不高冷。",
   "colors": [
    {
     "h": "#EAF7EC",
     "name": "晨绿白",
     "use": "底"
    },
    {
     "h": "#3E8E3E",
     "name": "叶绿",
     "use": "植物主色"
    },
    {
     "h": "#FFD23F",
     "name": "阳光黄",
     "use": "太阳与点缀"
    },
    {
     "h": "#2E9BD6",
     "name": "光伏蓝",
     "use": "科技元素"
    }
   ],
   "colorNote": "绿黄蓝的自然三原色；明亮高明度；像清晨光合作用里的光。",
   "type": "左对齐或居中；标题圆润 600-700；行文温和多短句。",
   "motion": "叶片轻摆、光斑流动、光伏板反光扫过；风与生长的节奏。",
   "donts": "不要末日废土感、不要暗黑冷色、不要纯金属无生命元素。",
   "material": "绿植摄影/插画、光伏板、玻璃温室、水彩质感。",
   "best_for": [
    "环保组织",
    "新能源品牌",
    "可持续电商",
    "教育科普"
   ],
   "avoid_for": [
    "重型工业",
    "电竞游戏"
   ],
   "fp": {
    "圆角": "有机曲线",
    "阴影": "柔光",
    "色数": "绿黄蓝",
    "渐变": "自然光",
    "质感": "植物/玻璃",
    "密度": "中"
   },
   "prompt": "用太阳能朋克（Solarpunk）风格设计：晨绿白底 #EAF7EC，叶绿植物框边 #3E8E3E，明黄太阳 #FFD23F 与光伏蓝 #2E9BD6 新能源装置（斜置光伏板、温室玻璃），波浪草坡分区；圆润人文无衬线；叶片轻摆、光斑流动的动效。气候时代里唯一乐观的复古未来——明天会更好，而且很美。",
   "source": "known",
   "lineage": "2012 巴西选集定型与气候运动脉络；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/solarpunk/solarpunk-5.jpg",
     "page": "https://designbycurio.com/zh/learn/solarpunk-greenhouse-2020",
     "caption": "太阳能朋克温室界面：植物光影与清洁能源仪表（Curio）"
    },
    {
     "img": "../assets/cases/solarpunk/solarpunk-2.jpg",
     "page": "https://designbycurio.com/zh/learn/solarpunk-lagos-2050",
     "caption": "Solarpunk Lagos 2050 生态城市界面视觉（Curio）"
    },
    {
     "img": "../assets/cases/solarpunk/solarpunk-3.jpg",
     "page": "https://designbycurio.com/zh/learn/solarpunk-2035",
     "caption": "Solarpunk 2035 阳光下的大地色界面设计（Curio）"
    }
   ],
   "references": [
    {
     "title": "《太阳朋克：浮岛家园》多平台发售 浮岛生存建设",
     "url": "https://news.17173.com/content/06092026/160248401.shtml",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "GitHub Topic: solarpunk 项目合集",
     "url": "https://github.com/topics/solarpunk",
     "type": "素材"
    },
    {
     "name": "foghorn 纹理下载清单 (TEXTURE_DOWNLOADS)",
     "url": "https://github.com/celanthe/foghorn/blob/master/TEXTURE_DOWNLOADS.md",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/solarpunk/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/solarpunk/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "biopunk",
   "zh": "生化朋克",
   "en": "Biopunk",
   "family": "retrofuture",
   "era": "1990s",
   "mode": "dark",
   "tags": [
    "低饱和",
    "有机形状",
    "霓虹发光"
   ],
   "summary": "基因工程接管了未来：培养舱、菌丝网络、生物发光的器官机械。赛博朋克的生物学表亲——硅不再重要，碳才是新引擎。",
   "one": "生化朋克（Biopunk）：培养舱里长出机器——赛博朋克把芯片插进脑子，它把基因写成代码。",
   "feel": "湿冷、蠕动、危险的生机——实验室红灯下菌丝在悄悄生长。",
   "cover": {
    "t": "bio",
    "bg": "#0A1410",
    "fg": "#4ADE80",
    "ac": "#2EE6A8"
   },
   "visual": "漆黑培养舱底：几个青绿色的细胞圆环（内含核），一条荧光的菌丝脉络横穿画面，散落几个发光孢子。",
   "origin": "「Biopunk」1990s 由科幻文学命名（Paul Di Filippo 1995 选集等），承接赛博朋克框架换上生物技术内核；《生化危机》《逃出克隆岛》类视觉。GUI 用例集中在生物科技品牌与游戏。",
   "confuse": [
    {
     "id": "cyberpunk",
     "txt": "赛博朋克霓虹+机械义体+都市；生化朋克培养舱+基因改造+实验室"
    },
    {
     "id": "organic-biophilic",
     "txt": "有机自然是治愈的绿；生化朋克是危险的绿——同色不同志"
    }
   ],
   "structure": "实验室舱体语言：圆形培养窗、菌丝脉络连线、数据以生物样本编号呈现（SAMPLE-07）。",
   "fonts": "等宽做样本编号 + 细无衬线；字像贴在培养舱上的标签。",
   "colors": [
    {
     "h": "#0A1410",
     "name": "舱底黑绿",
     "use": "底"
    },
    {
     "h": "#4ADE80",
     "name": "荧光菌绿",
     "use": "脉络与文字"
    },
    {
     "h": "#2EE6A8",
     "name": "培养青",
     "use": "发光核心"
    }
   ],
   "colorNote": "黑绿单色世界：一种发光绿为体，青做核心；红仅限警报。湿冷感靠暗与辉光。",
   "type": "标签式小字+编号；标题可生物手写感或冷等宽。",
   "motion": "菌丝脉络缓慢生长蔓延、细胞脉动、孢子漂浮。",
   "donts": "不要暖色木质感、不要干净白色实验室（要的是幽闭暗舱）、不要圆角卡片。",
   "material": "黏液质感、菌丝、培养液气泡、生物荧光。",
   "best_for": [
    "生物科技品牌",
    "科幻恐怖游戏",
    "概念艺术站"
   ],
   "avoid_for": [
    "食品医疗消费",
    "儿童"
   ],
   "fp": {
    "圆角": "圆形培养窗",
    "阴影": "湿冷反光",
    "色数": "黑+发光绿",
    "渐变": "辉光",
    "质感": "黏液/菌丝",
    "密度": "中"
   },
   "prompt": "用生化朋克（Biopunk）风格设计：舱底黑绿 #0A1410，荧光菌绿 #4ADE80 的细胞圆环与菌丝脉络缓慢生长蔓延，培养青 #2EE6A8 发光核心与漂浮孢子；等宽样本编号（SAMPLE-07）做标签；湿冷反光与幽闭暗舱氛围。赛博朋克的生物学表亲——碳基才是新引擎。",
   "source": "known",
   "lineage": "1990s 科幻命名（Di Filippo 1995）；游戏影视用例为通识；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "cyberpunk-ui",
   "case_images": [
    {
     "img": "../assets/cases/biopunk/biopunk-4.jpg",
     "page": "https://designbycurio.com/zh/learn/biopunk-wetware-lab",
     "caption": "LIFE RUNS AFTER DARK 生化湿件实验室界面：培养皿数据面板（Curio）"
    },
    {
     "img": "../assets/cases/biopunk/biopunk-5.jpg",
     "page": "https://designbycurio.com/zh/learn/biopunk-grown-material-2020",
     "caption": "Sporefield Archive 菌丝材料档案界面：有机生长式 UI（Curio）"
    }
   ],
   "references": [
    {
     "title": "《蔑视》试玩报告：血与肉交织的生物朋克世界",
     "url": "https://www.163.com/dy/article/HHQ9KS940526D8LR.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Craftpix 免费未来植物图标包",
     "url": "https://craftpix.net/freebies/free-50-futuristic-plant-icons-for-cyberpunk-game/",
     "type": "图标"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/biopunk/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/biopunk/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "synthwave",
   "zh": "合成器浪潮",
   "en": "Synthwave / Outrun",
   "family": "neon-nostalgia",
   "era": "2010s",
   "mode": "dark",
   "tags": [
    "霓虹发光",
    "渐变",
    "网格",
    "高饱和"
   ],
   "summary": "80 年代夜与跑车的数字复刻：霓虹粉青、透视网格地平线、铬字与落日条纹。2010 年代配着合成器音乐长出来的风格——《怪奇物语》让它家喻户晓。",
   "one": "合成器浪潮（Synthwave）：霓虹地平线上开一台看不见的跑车——80 年代的夜被做成了界面。",
   "feel": "夜驰、燥热、复古未来——落日是条纹的，公路是发光的网格。",
   "cover": {
    "t": "vapor",
    "bg": "#1A0B3D",
    "fg": "#01CDFE",
    "ac": "#FF2E97",
    "x2": "#FFB13D"
   },
   "visual": "深紫夜空里一轮条纹落日（黄到粉渐变），青色透视网格向地平线收缩，霓虹粉的脉冲线扫过；一切都在发光。",
   "origin": "2000s 中法国 house 与 2010s 合成器复兴音乐（Kavinsky、Carpenter Brut）的配套视觉，名字由音乐场景命名；CSV #11（Retro-Futurism）记录的即是这一支。影视推手是《怪奇物语》（2016）与《亡命驾驶》（2011）。",
   "confuse": [
    {
     "id": "vaporwave",
     "txt": "蒸汽波粉紫青+雕像+丧；合成器浪潮蓝粉+跑车+燥，速度感是分界线"
    },
    {
     "id": "cyberpunk-ui",
     "txt": "赛博朋克是反乌托邦世界观；合成器是纯怀旧的蜜色滤镜"
    }
   ],
   "structure": "水平分层：天空渐变 + 条纹落日 + 透视网格地平线 + 前景剪影（棕榈/跑车/山）；文字用霓虹管描边。",
   "fonts": "斜体铬字/霓虹管字（倾斜 10°）：Monoton / Edge Racer / 意大利体衬线；配等宽副字。",
   "colors": [
    {
     "h": "#1A0B3D",
     "name": "午夜紫",
     "use": "天空底"
    },
    {
     "h": "#FF2E97",
     "name": "霓虹粉",
     "use": "落日与描边"
    },
    {
     "h": "#01CDFE",
     "name": "电光青",
     "use": "网格线"
    },
    {
     "h": "#FFB13D",
     "name": "落日橙",
     "use": "太阳条纹"
    }
   ],
   "colorNote": "紫底 + 粉青双霓虹 + 橙日；发光靠同色 box-shadow/text-shadow 多层堆叠。",
   "type": "标题斜体 10°、霓虹管描边；数字用发光等宽；全大写短词。",
   "motion": "网格向前滚动（无限公路）、落日脉冲、霓虹闪断；扫描线缓慢上移。",
   "donts": "不要白天场景、不要柔和低饱和、不要没有网格地平线（那是普通渐变）。",
   "material": "镀铬字、棕榈剪影、跑车轮廓、scanline 叠层。",
   "best_for": [
    "音乐视觉",
    "游戏标题页",
    "夜生活品牌",
    "复古活动"
   ],
   "avoid_for": [
    "医疗教育",
    "阅读产品"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "霓虹辉光",
    "色数": "紫粉青橙",
    "渐变": "天空必需",
    "字体": "斜体霓虹",
    "网格": "地平线必需"
   },
   "prompt": "用合成器浪潮（Synthwave/Outrun）风格设计：午夜紫天空 #1A0B3D，条纹落日（橙 #FFB13D 渐变到霓虹粉 #FF2E97），青色 #01CDFE 透视网格地平线无限滚动；标题用斜体 10° 霓虹管字多层发光，棕榈与跑车剪影；scanline 叠层；整体 80 年代夜驰的燥热浪漫。",
   "source": "csv",
   "lineage": "styles.csv #11（Retro-Futurism，1980s Retro）即本条；《怪奇物语》推手为通识。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/synthwave/synthwave-2.jpg",
     "page": "https://www.framer.com/marketplace/templates/vhs/",
     "caption": "VHS 录像带风网页模板：CRT 电视与磁带标签界面（Framer Marketplace）"
    },
    {
     "img": "../assets/cases/synthwave/synthwave-3.jpg",
     "page": "https://www.framer.com/marketplace/templates/vhs/",
     "caption": "VHS 模板动态预览：胶片框与扫描线的复古网页（Framer Marketplace）"
    }
   ],
   "references": [
    {
     "title": "VHS Glitch Tape 1985 风格指南",
     "url": "https://designbycurio.com/zh/learn/vhs-glitch-tape-1985",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "SynthWave 84 编辑器主题",
     "url": "https://github.com/robb0wen/synthwave-vscode",
     "type": "组件库"
    },
    {
     "name": "Monoton 霓虹轮廓显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/monoton",
     "type": "字体"
    },
    {
     "name": "80s-retrowave Windows 终端主题",
     "url": "https://github.com/KadoBOT/80s-retrowave",
     "type": "组件库"
    },
    {
     "name": "React-Outrun Outrun 风 React 包",
     "url": "https://github.com/aichner/React-Outrun",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "cyberpunk-ui",
   "zh": "赛博朋克界面",
   "en": "Cyberpunk UI",
   "family": "neon-nostalgia",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "霓虹发光",
    "等宽字",
    "故障",
    "高对比"
   ],
   "summary": "高科技低生活的界面语言：霓虹雨夜、故障闪烁、日文混排、全息广告牌。《2077》把整套美学灌进大众视野——反乌托邦世界的数字霓虹。",
   "one": "赛博朋克界面（Cyberpunk UI）：霓虹雨夜里的故障广告牌——高科技、低生活，界面也在反乌托邦。",
   "feel": "压迫、过载、霓虹雨夜——信息像酸雨一样砸下来。",
   "cover": {
    "t": "cyber",
    "bg": "#0D0D14",
    "fg": "#F9F002",
    "ac": "#00F0FF",
    "x2": "#2EE6A8"
   },
   "visual": "近黑底上：荧光黄大字 NEO 与电光青 CITY 上下错排，一条黄色警示条斜切顶部，等宽小字状态行闪烁，青绿色雨丝划过。",
   "origin": "1984《神经漫游者》奠基的世界观，1982《银翼杀手》给出视觉母版（霓虹+雨+日文招牌）；游戏《赛博朋克 2077》（2020）与《银翼杀手 2049》完成大众化。CSV #41 记录其 UI 指纹（neon glow、glitch、scanline）。",
   "confuse": [
    {
     "id": "synthwave",
     "txt": "合成器是怀旧蜜糖；赛博朋克是反乌托邦警告——同用霓虹，志向相反"
    },
    {
     "id": "acid-graphics",
     "txt": "酸性设计无世界观纯视觉；赛博朋克必有霓虹都市叙事"
    }
   ],
   "structure": "信息过载式拼贴：霓虹招牌层 + 故障文字层 + 数据 HUD 层 + 雨丝噪点层；中英日文混排。",
   "fonts": "等宽与几何无衬线混排（Orbitron/思源黑体+日文假名）；标题可故障错位（RGB split）。",
   "colors": [
    {
     "h": "#0D0D14",
     "name": "都市黑",
     "use": "底"
    },
    {
     "h": "#F9F002",
     "name": " cyber 黄",
     "use": "警示与大字"
    },
    {
     "h": "#00F0FF",
     "name": "全息青",
     "use": "霓虹描边"
    },
    {
     "h": "#2EE6A8",
     "name": "酸雨绿",
     "use": "状态行"
    }
   ],
   "colorNote": "黑底 + 黄青双霓虹（粉紫可替换青）；霓虹必须「脏」——带噪点与故障，不是干净发光。",
   "type": "中英日混排是身份特征；标题故障错位（红青分离 1-2px）；数据小字等宽。",
   "motion": "故障抖动（skew/clip 随机）、霓虹闪断、雨丝下落、扫描线；节奏碎而快。",
   "donts": "不要干净留白、不要浅色模式、不要无故事感的纯渐变。",
   "material": "霓虹招牌摄影感、全息投影、雨夜反射、胶带撕贴的通缉令。",
   "best_for": [
    "游戏 UI",
    "潮牌联名",
    "电子音乐",
    "加密项目"
   ],
   "avoid_for": [
    "医疗健康",
    "政务企业"
   ],
   "fp": {
    "圆角": "0-2px",
    "阴影": "故障辉光",
    "色数": "黑+双霓虹",
    "渐变": "少",
    "混排": "中英日",
    "密度": "过载"
   },
   "prompt": "用赛博朋克 UI 风格设计：都市黑底 #0D0D14，霓虹黄 #F9F002 与全息青 #00F0FF 双色发光，信息过载式拼贴——霓虹招牌、故障错位标题（红青分离）、中英日混排、等宽数据行、雨丝与扫描线；动效故障抖动加霓虹闪断。高科技低生活的反乌托邦夜，霓虹必须脏才真。",
   "source": "csv",
   "lineage": "styles.csv #41（Cyberpunk UI）；文学影视脉络为通识。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/cyberpunk-ui/cyberpunk-ui-1.jpg",
     "page": "https://designbycurio.com/zh/learn/cyberpunk-2077-screen",
     "caption": "GRID//LOCK 赛博界面：2077 式黄黑警示与数据骷髅面板（Curio）"
    },
    {
     "img": "../assets/cases/cyberpunk-ui/cyberpunk-ui-2.jpg",
     "page": "https://designbycurio.com/zh/learn/cyberpunk-2077-night-city-yellow",
     "caption": "COMBAT CHROME 夜之城黄：义体锁定的 HUD 界面（Curio）"
    }
   ],
   "references": [
    {
     "title": "《赛博朋克2077》UI设计有哪些值得学习和反思的地方？",
     "url": "https://www.gameres.com/893578.html",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "2077 UI 色彩搭配板（文章配图色卡）（配图估读）",
     "colors": [
      {
       "h": "#E5C04B",
       "name": "金黄",
       "use": "高亮/奖励类信息"
      },
      {
       "h": "#E1E94E",
       "name": "黄绿",
       "use": "辅助荧光黄"
      },
      {
       "h": "#FFE94D",
       "name": "柠檬荧光黄",
       "use": "标题与重点荧光"
      },
      {
       "h": "#9FF6EF",
       "name": "浅冰青",
       "use": "次级信息文字"
      },
      {
       "h": "#3FC9C9",
       "name": "青绿",
       "use": "信息面板/扫描色"
      },
      {
       "h": "#5A8DEB",
       "name": "矢车菊蓝",
       "use": "选中/交互蓝"
      },
      {
       "h": "#F6ABA3",
       "name": "浅鲑粉",
       "use": "次级提示粉"
      },
      {
       "h": "#F6897B",
       "name": "珊瑚橘红",
       "use": "中等级警示"
      },
      {
       "h": "#E94A62",
       "name": "玫红",
       "use": "Critical 警报红"
      },
      {
       "h": "#5A3A26",
       "name": "深棕",
       "use": "暖色面板暗部"
      },
      {
       "h": "#5FE8A2",
       "name": "薄荷绿",
       "use": "增益/恢复绿"
      },
      {
       "h": "#7B6CB5",
       "name": "灰紫",
       "use": "中性紫标签"
      },
      {
       "h": "#211D2E",
       "name": "夜黑紫",
       "use": "面板底色"
      },
      {
       "h": "#45311E",
       "name": "深褐",
       "use": "场景 UI 暗底"
      },
      {
       "h": "#4C3D1F",
       "name": "暗橄榄棕",
       "use": "环境底色"
      },
      {
       "h": "#181528",
       "name": "深夜蓝黑",
       "use": "界面最深层底色"
      }
     ],
     "src": "doc"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/cyberpunk-ui/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/cyberpunk-ui/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "cybercore-css 赛博朋克 CSS 框架",
     "url": "https://github.com/sebyx07/cybercore-css",
     "type": "组件库"
    },
    {
     "name": "augmented-ui 科幻切角组件库",
     "url": "https://github.com/propjockey/augmented-ui",
     "type": "组件库"
    },
    {
     "name": "赛博朋克2077 UI 设计研究 Wiki",
     "url": "https://game-design-research.gitbook.io/cyberpunk-2077-design-wiki/edit-wiki-tools/ui",
     "type": "素材"
    }
   ]
  },
  {
   "id": "glitch-art",
   "zh": "故障艺术",
   "en": "Glitch Art",
   "family": "neon-nostalgia",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "高对比",
    "拼贴",
    "像素"
   ],
   "summary": "把错误做成艺术：数据损坏的条纹、RGB 通道错位、像素撕裂、信号丢失。它庆祝数字世界的失灵——完美系统崩开的那一道缝最好看。",
   "one": "故障艺术（Glitch Art）：把系统崩溃的瞬间裱起来——错位、撕裂、花屏，错误即审美。",
   "feel": "破碎、躁动、瞬间感——信号不好的电视里闪过的一帧名画。",
   "cover": {
    "t": "glitch",
    "bg": "#F2F2F2",
    "fg": "#141414",
    "ac": "#FF0055"
   },
   "visual": "白底上「ERR」三个字母做了三通道分离（青、原黑、品红各偏移几像素），下方两条横条被横向撕开错位，角上几个色块干扰条。",
   "origin": "源于 1978년 After the Bang？——可靠谱系：1978 年 Jamie Fenton 的《Digital TV（D hacks itself）》实验与 2000s datamosh 风潮；2010 年代经 Kanye《Yeezus》、X-Men 片头进入主流。RGB split/datamosh/pixel-sorting 是三大手法。",
   "confuse": [
    {
     "id": "cyberpunk-ui",
     "txt": "赛博朋克用故障讲世界观；故障艺术只研究错误本身，无叙事"
    },
    {
     "id": "acid-graphics",
     "txt": "酸性用液态 chrome 与字体变形；故障用数据损坏手法"
    }
   ],
   "structure": "宿主版式 + 故障层：任意干净版式上叠加通道分离、横条撕裂、像素排序、扫描错行；故障集中在视觉焦点。",
   "fonts": "等宽/系统字加 RGB split 双色重影；文字可被横条切断错位。",
   "colors": [
    {
     "h": "#141414",
     "name": "主体黑",
     "use": "原色层"
    },
    {
     "h": "#00E5FF",
     "name": "通道青",
     "use": "R/G/B 分离"
    },
    {
     "h": "#FF0055",
     "name": "通道品红",
     "use": "分离与干扰条"
    }
   ],
   "colorNote": "原色 + 青品红分离对；故障区域之外保持正常，全屏花屏是灾难不是风格。",
   "type": "重影字距偏移 2-6px；被切断的文字错位重排；关键信息保留一份可读。",
   "motion": "随机故障抖动（每 2-4s 一次脉冲）、撕裂条滑动、通道漂移；间歇性，不持续。",
   "donts": "不要持续狂闪（光敏风险）、不要全屏不可读、不要忘记原版式——故障要有宿主。",
   "material": "datamosh 视频帧、像素排序图、CRT 拍屏、损坏文件缩略图。",
   "best_for": [
    "音乐视觉",
    "游戏彩蛋",
    "艺术项目",
    "科技活动邀请函"
   ],
   "avoid_for": [
    "正文阅读",
    "无障碍场景",
    "企业产品"
   ],
   "fp": {
    "圆角": "无关",
    "阴影": "无",
    "色数": "原色+分离色",
    "渐变": "无",
    "手法": "RGB split/撕裂",
    "密度": "局部"
   },
   "prompt": "用故障艺术（Glitch Art）手法设计：在干净版式的视觉焦点上叠加数字错误效果——RGB 三通道分离重影（青 #00E5FF / 品红 #FF0055 各偏移 2-6px）、横向撕裂条错位、像素排序纹理；故障间歇性脉冲（2-4 秒一次），区域外保持正常可读。把系统崩溃的瞬间裱成艺术。",
   "source": "known",
   "lineage": "datamosh/RGB split 手法脉络（1978 Fenton 实验 → 2010s 主流化）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/glitch-art/glitch-art-4.jpg",
     "page": "https://designbycurio.com/zh/learn/glitch-datamosh",
     "caption": "FAILURE IS THE FEATURE：故障错位与色块撕裂的界面设计（Curio）"
    },
    {
     "img": "../assets/cases/glitch-art/glitch-art-5.jpg",
     "page": "https://designbycurio.com/zh/learn/vhs-glitch-tape-1985",
     "caption": "SIGNAL IS DECAYING：VHS 信号衰减式故障 UI（Curio）"
    }
   ],
   "references": [
    {
     "title": "AI助手实现故障艺术文字效果（腾讯云开发者社区）",
     "url": "https://cloud.tencent.cn/developer/article/2525332",
     "type": "article"
    }
   ],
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
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/glitch-art/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/glitch-art/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "jpg-glitch 故障图生成器",
     "url": "https://github.com/snorpey/jpg-glitch",
     "type": "工具"
    },
    {
     "name": "Photomosh 在线故障效果工具",
     "url": "https://photomosh.com",
     "type": "工具"
    },
    {
     "name": "glitch-canvas JS 故障画布库",
     "url": "https://github.com/snorpey/glitch-canvas",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "web2-retro",
   "zh": "Web 2.0 复古",
   "en": "Web 2.0 Retro",
   "family": "neon-nostalgia",
   "era": "2000s",
   "mode": "light",
   "tags": [
    "渐变",
    "大圆角",
    "高饱和"
   ],
   "summary": "2005 年前后互联网的集体审美：果冻渐变按钮、圆角卡片、光泽反光、星星徽章、超大 Beta 标。现在的「Y2K 风」有一半在怀念它——互联网童年的样子。",
   "one": "Web 2.0 复古（Web 2.0 Retro）：果冻按钮加星光徽章——2005 年互联网的集体童年照。",
   "feel": "圆滑、闪亮、乐观——每个按钮都像会「啵」一声弹起来。",
   "cover": {
    "t": "web2",
    "bg": "#EAF2FB",
    "fg": "#2B6CB0",
    "ac": "#5A9BE0",
    "x2": "#FFD23F"
   },
   "visual": "淡蓝底上一颗大的蓝渐变果冻按钮：顶部 40% 白色反光弧、底部深蓝收边，旁边金星徽章和一个半透圆环；处处圆角。",
   "origin": "「Web 2.0」一词（O'Reilly 2004）同时命名了时代审美：玻璃果冻按钮（Apple Aqua 的平民化）、渐变卡片、reflection 倒影、badge 星标。Facebook 2004-2008、YouTube 早期、无数 PHP 论坛是标本库。2010s 扁平化将其清场，2020s Y2K 复潮收编。",
   "confuse": [
    {
     "id": "aqua",
     "txt": "Aqua 是苹果的精致果冻；Web 2.0 是全网复制的平民果冻"
    },
    {
     "id": "y2k",
     "txt": "Y2K 是更广的时代美学（含金属/糖果）；Web 2.0 特指网页控件语法"
    }
   ],
   "structure": "居中卡片布局：渐变标题条 + 圆角白卡 + 果冻按钮排；页面常配星光、倒影、圆角相框。",
   "fonts": "Verdana / Tahoma / 圆体；Logo 必带倒影（reflection）和 Beta 小标。",
   "colors": [
    {
     "h": "#5A9BE0",
     "name": "面板蓝",
     "use": "渐变亮端"
    },
    {
     "h": "#2B6CB0",
     "name": "深邃蓝",
     "use": "渐变暗端"
    },
    {
     "h": "#FFD23F",
     "name": "金星黄",
     "use": "徽章"
    }
   ],
   "colorNote": "单色系渐变按钮（亮→暗同色相）+ 白色 40% 高光帽；彩色辅助只做徽章与图标。",
   "type": "Verdana 小字 11-12px；标题粗圆；按钮文字白字带细阴影。",
   "motion": "按钮按压微沉、星光闪烁；无现代缓动——生硬点反而对味。",
   "donts": "不要扁平（那是它的敌人）、不要直角、不要渐变横跨多色相。",
   "material": "星光贴纸、倒影、圆角相框、RSS 图标时代的拟物小件。",
   "best_for": [
    "怀旧主题项目",
    "个人主页复刻",
    "复古活动",
    "梗文化内容"
   ],
   "avoid_for": [
    "现代企业产品"
   ],
   "fp": {
    "圆角": "8-24px",
    "阴影": "果冻高光",
    "色数": "单色渐变系",
    "渐变": "按钮必需",
    "倒影": "签名元素",
    "密度": "中"
   },
   "prompt": "用 Web 2.0 复古风格设计：淡蓝底 #EAF2FB 上渐变果冻按钮（面板蓝 #5A9BE0 渐变到深蓝 #2B6CB0，顶部 40% 白色反光弧，细描边），圆角卡片布局，金星徽章与星光贴纸，Logo 带倒影和 Beta 角标；Verdana/Tahoma 小字；按压微沉无缓动。2005 年互联网的果冻童年。",
   "source": "known",
   "lineage": "O'Reilly Web 2.0（2004）时代审美；Aqua 平民化脉络为通识；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "frutiger-aero",
   "case_images": [
    {
     "img": "../assets/cases/web2-retro/web2-retro-2.jpg",
     "page": "https://frutigeraeroarchive.org/blog/posts/20_09_2025",
     "caption": "经典 Web 2.0 光泽 DOWNLOAD RAM 渐变按钮（Frutiger Aero Archive）"
    }
   ],
   "references": [
    {
     "title": "Frutiger Aero Archive（Web 2.0 光泽风格档案馆）",
     "url": "https://frutigeraeroarchive.org/",
     "type": "wiki"
    }
   ],
   "resources": [
    {
     "name": "Frutiger Aero Archive 风格档案馆",
     "url": "https://frutigeraeroarchive.org/",
     "type": "素材"
    },
    {
     "name": "GitHub Topic: frutiger-aero 项目合集",
     "url": "https://github.com/topics/frutiger-aero",
     "type": "素材"
    },
    {
     "name": "Glossy-Gradient-Button 光泽渐变按钮 CSS",
     "url": "https://github.com/Aswinmohammed/Glossy-Gradient-Button",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "win95-retro",
   "zh": "Win95 复古",
   "en": "Windows 95 Retro",
   "family": "neon-nostalgia",
   "era": "1990s",
   "mode": "light",
   "tags": [
    "直角",
    "等宽字",
    "高对比",
    "无阴影"
   ],
   "summary": "灰面板宇宙：3D 凸起按钮、深蓝标题条、开始菜单、马赛克壁纸。1995 年 8 月 24 日之后全人类的桌面——今天的「Y2K 复古」里最硬核的一支。",
   "one": "Win95 复古（Windows 95 Retro）：灰面板、凸起按钮、蓝标题条——一代人的电脑长这样。",
   "feel": "方正、可靠、哔哔响——调制解调器的握手声是它的白噪音。",
   "cover": {
    "t": "win95",
    "bg": "#008080",
    "fg": "#000000",
    "ac": "#000080"
   },
   "visual": "青绿桌面上一个灰色窗口：深蓝标题条白字「Window.txt」、右上 × 关闭钮、灰色文本行、3D 凸起的 OK 按钮；底部一条带「开始」的任务栏。",
   "origin": "Windows 95（1995）确立的桌面范式：Chicago 字体、3D 凸起/凹陷控件语法（Light/Shadow 双边框）、16 色 tab 壁纸。它的视觉系统出自微软设计组 + Paul Bradley 等 IDEO 顾问。今天 React95/98.css 等开源库让它成为可调用的风格包。",
   "confuse": [
    {
     "id": "web2-retro",
     "txt": "Web 2.0 圆润果冻；Win95 方正哑灰——同一个 90 年代的两个性格"
    },
    {
     "id": "classic-mac-1bit",
     "txt": "Mac 1-bit 是黑白像素；Win95 是灰面板拟立体"
    }
   ],
   "structure": "窗口管理范式：标题条（深蓝/渐变蓝）+ 菜单栏 + 客户区 + 状态栏；控件全部 2px 双边框造 3D（左上白右下灰）。",
   "fonts": "MS Sans Serif / Tahoma / 宋体点阵；9pt 是正统。",
   "colors": [
    {
     "h": "#C0C0C0",
     "name": "面板灰",
     "use": "全部控件"
    },
    {
     "h": "#000080",
     "name": "标题蓝",
     "use": "标题条与选中"
    },
    {
     "h": "#008080",
     "name": "桌面青",
     "use": "壁纸"
    }
   ],
   "colorNote": "Win16 色板：灰面板、蓝标题、青桌面、黑字；彩色仅出现在图标（16 色）。",
   "type": "9pt 点阵小字；按钮文字居中；标题条白字 700。",
   "motion": "点击下沉 1px（凸起变凹陷）；窗口瞬开瞬关。无动画是它的尊严。",
   "donts": "不要圆角、不要平滑阴影（3D 全靠双边框）、不要抗锯齿字体。",
   "material": "16 色像素图标、马赛克壁纸、avi 沙漏光标。",
   "best_for": [
    "复古项目",
    "独立游戏",
    "梗文化站点",
    "开发者彩蛋页"
   ],
   "avoid_for": [
    "现代消费产品正篇"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "双边框 3D",
    "色数": "16 色",
    "渐变": "禁",
    "字体": "点阵",
    "控件": "凸起/凹陷"
   },
   "prompt": "用 Win95 复古风格设计：青绿桌面 #008080 上灰色窗口 #C0C0C0——深蓝标题条 #000080 白字、右上 × 按钮、双边框 3D 凸起按钮（左上白右下灰，按下凹陷）、点阵字体 MS Sans Serif/宋体 9pt；底部任务栏带「开始」按钮；无圆角无平滑阴影无动画，点击只下沉 1px。1995 年 8 月 24 日的桌面。",
   "source": "known",
   "lineage": "Windows 95 界面史实（React95/98.css 开源库佐证）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/win95-retro/win95-retro-1.jpg",
     "page": "https://server.zol.com.cn/491/4916169_all.html",
     "caption": "Windows 95 欢迎界面与桌面实拍（中关村在线）"
    },
    {
     "img": "../assets/cases/win95-retro/win95-retro-2.jpg",
     "page": "https://server.zol.com.cn/491/4916169_all.html",
     "caption": "Windows 95 桌面与开始菜单经典灰阶界面（中关村在线）"
    },
    {
     "img": "../assets/cases/win95-retro/win95-retro-3.jpg",
     "page": "https://server.zol.com.cn/491/4916169_all.html",
     "caption": "Windows 95 系统窗口与对话框细节截图（中关村在线）"
    }
   ],
   "references": [
    {
     "title": "Windows 95 系统 UI 图赏",
     "url": "https://www.oschina.net/question/2720166_2331171",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "98.css Win95 风格组件库",
     "url": "https://github.com/jdan/98.css",
     "type": "组件库"
    },
    {
     "name": "React95 Win95 React 组件库",
     "url": "https://github.com/React95/React95",
     "type": "组件库"
    },
    {
     "name": "XP.css 经典 Windows 主题组件库",
     "url": "https://github.com/botoxparty/XP.css",
     "type": "组件库"
    },
    {
     "name": "Windows 98 图标库",
     "url": "https://win98icons.alexmeub.com/",
     "type": "图标"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/win95-retro/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/win95-retro/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "dark-oled",
   "zh": "暗色 OLED",
   "en": "Dark Mode (OLED)",
   "family": "neon-nostalgia",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "高对比",
    "霓虹发光",
    "禁渐变",
    "大量留白"
   ],
   "summary": "纯黑省电美学：#000000 背景、发光强调色、极简内容。从开发者工具蔓延到全行业的「夜间模式」——省电、护眼、酷，三合一。",
   "one": "暗色 OLED（Dark Mode OLED）：纯黑底让像素下班——省电、护眼、顺便帅。",
   "feel": "深邃、专注、指尖发光——熄灯后的屏幕只剩内容在亮。",
   "cover": {
    "t": "oled",
    "bg": "#000000",
    "fg": "#E4E4E7",
    "ac": "#39FF14"
   },
   "visual": "纯黑底：等宽时钟「12:47」、一条荧光绿细线、两行灰白字、右上一枚半圆月亮开关；除了内容什么都没有。",
   "origin": "OLED 屏幕黑色像素不发光的特性（2017 iPhone X 普及）+ 开发者社区暗色主题传统（Vim/终端），2018-2020 年 macOS/Android 官方暗色模式将其制度化。CSV #7 记录其指纹（deep black #121212、minimal glow、高可读性）。",
   "confuse": [
    {
     "id": "terminal-aesthetic",
     "txt": "终端风是单色磷光的复古身份；暗色 OLED 是现代系统的中性暗，用彩色强调"
    },
    {
     "id": "cyberpunk-ui",
     "txt": "赛博朋克暗是世界观；OLED 暗是工程选择——干净不脏"
    }
   ],
   "structure": "内容悬浮于纯黑：无卡片容器（或 #121212 一级面）；层级靠明度阶（#000→#121212→#1E1E1E）而非描边。",
   "fonts": "系统无衬线为主；数据用等宽；字色 #E4E4E7 级（别用纯白刺眼）。",
   "colors": [
    {
     "h": "#000000",
     "name": "纯黑",
     "use": "底（OLED 熄灭）"
    },
    {
     "h": "#121212",
     "name": "一级灰",
     "use": "卡片面"
    },
    {
     "h": "#39FF14",
     "name": "荧光绿",
     "use": "强调（可换品牌色）"
    },
    {
     "h": "#E4E4E7",
     "name": "柔白",
     "use": "文字"
    }
   ],
   "colorNote": "底必须 #000（省电与 OLED 质感的关键）；强调色饱和发光；正文柔白非纯白。",
   "type": "左对齐为主；行高放宽；发光只给强调元素（text-shadow 0 0 10px）。",
   "motion": "内容淡入快、无多余装饰动效；发光元素可呼吸式脉动。",
   "donts": "不要大面积深灰误当纯黑、不要纯白大段正文、不要彩色大底块。",
   "material": "无纹理；图表用高亮细线；图片自动降暗边缘。",
   "best_for": [
    "开发者工具",
    "媒体播放",
    "夜间阅读",
    "所有产品的第二模式"
   ],
   "avoid_for": [
    "强日光户外场景",
    "印刷品"
   ],
   "fp": {
    "圆角": "0-12px",
    "阴影": "微光",
    "底色": "#000 纯黑",
    "渐变": "禁",
    "对比": "AAA",
    "密度": "中"
   },
   "prompt": "用暗色 OLED 风格设计：纯黑底 #000000，一级面板 #121212 用明度分层不画描边；文字柔白 #E4E4E7，强调色荧光绿 #39FF14 类高饱和发光（text-shadow 0 0 10px）；等宽字体做数据；发光呼吸脉动动效克制。省电、护眼、酷——黑暗里只剩内容。",
   "source": "csv",
   "lineage": "styles.csv #7（Dark Mode OLED）；OLED 特性与系统暗色模式史实为通识。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/dark-oled/dark-oled-2.jpg",
     "page": "https://pixso.cn/designskills/dark-mode-ai-switch/",
     "caption": "AI 一键切换深色模式：浅色/深色仪表盘 UI 对照（Pixso）"
    },
    {
     "img": "../assets/cases/dark-oled/dark-oled-3.jpg",
     "page": "https://pixso.cn/designskills/dark-mode-ai-switch/",
     "caption": "深色模式语义色板与 OLED 纯黑界面对照（Pixso）"
    }
   ],
   "references": [
    {
     "title": "Implement dark theme | Android Developers（官方指南）",
     "url": "https://developer.android.google.cn/develop/ui/views/theming/darktheme",
     "type": "official"
    }
   ],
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
   ],
   "resources": [
    {
     "name": "Dark Reader 暗色渲染引擎",
     "url": "https://github.com/darkreader/darkreader",
     "type": "工具"
    },
    {
     "name": "Android 暗色主题官方指南",
     "url": "https://developer.android.google.cn/develop/ui/views/theming/darktheme",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/dark-oled/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/dark-oled/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "acid-graphics",
   "zh": "酸性设计",
   "en": "Acid Graphics",
   "family": "neon-nostalgia",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "高饱和",
    "3D 质感",
    "拼贴"
   ],
   "summary": "锐利的迷幻：液态铬字、荧光绿紫、扭曲的字体、Y2K 工业感混合锐舞传单。2018 年从地下锐舞海报与平面设计学生圈炸开的名字——刺、滑、上头。",
   "one": "酸性设计（Acid Graphics）：液态铬字泡在荧光色里——看着就刺舌头，但停不下来。",
   "feel": "刺激、粘稠、迷幻电子——视觉上的酸性糖果，含一下就麻。",
   "cover": {
    "t": "acid",
    "bg": "#141024",
    "fg": "#D6FF3F",
    "ac": "#8B5CF6"
   },
   "visual": "深紫底上一坨流动的紫色液态金属（边缘勾荧光绿），斜插的衬线斜体「acid」荧光绿大字，一个绿色小圆点缀。",
   "origin": "2018-2022 年从锐舞传单、地下俱乐部海报与设计学生（尤其是东欧与中文设计圈）爆发命名；词汇呼应酸屋音乐（Acid House）的视觉传统。液态铬、扭曲字体、荧光色是三件套；与 Y2K 复潮互相供血。",
   "confuse": [
    {
     "id": "y2k",
     "txt": "Y2K 乐观糖果闪；酸性更毒更锐，色相冲、字体扭曲"
    },
    {
     "id": "synthwave",
     "txt": "合成器要霓虹直线地平线；酸性要液态流体的失控感"
    }
   ],
   "structure": "自由拼贴：液态金属 blob + 扭曲大字 + 工业小字标签层叠；构图失重、元素互穿。",
   "fonts": "扭曲衬线斜体、液态铬字、锐利黑体混用；字体本身要「化开」或「扎手」。",
   "colors": [
    {
     "h": "#141024",
     "name": "深紫黑",
     "use": "底"
    },
    {
     "h": "#D6FF3F",
     "name": "酸液绿",
     "use": "主色"
    },
    {
     "h": "#8B5CF6",
     "name": "电紫",
     "use": "液态主体"
    }
   ],
   "colorNote": "深底 + 荧光绿紫对撞（也可橙蓝、粉青）；饱和度顶格；黑边和描边压住毒性。",
   "type": "标题扭曲/斜切/液态化；工业注释小字全大写等宽；文字可与图形互穿。",
   "motion": "液态 blob 缓慢变形、铬面光泽流动、字体故障抖动。",
   "donts": "不要柔和粉彩（那是它的敌人）、不要干净留白、不要写实摄影。",
   "material": "液态金属渲染、塑料气泡、锐舞传单元素、安全别针与工业标签。",
   "best_for": [
    "电子音乐",
    "潮牌联名",
    "青年文化活动",
    "先锋实验项目"
   ],
   "avoid_for": [
    "医疗金融",
    "儿童",
    "阅读产品"
   ],
   "fp": {
    "圆角": "blob",
    "阴影": "铬面反光",
    "色数": "2-3 荧光",
    "渐变": "液态金属",
    "字体": "扭曲/斜体",
    "密度": "中"
   },
   "prompt": "用酸性设计（Acid Graphics）风格设计：深紫黑底 #141024，荧光酸液绿 #D6FF3F 与电紫 #8B5CF6 对撞；液态金属 blob 流动变形，衬线斜体大字扭曲或液态化，工业感等宽小字标签层叠；构图失重元素互穿，铬面光泽流动动效。视觉上的酸性糖果——刺、滑、上头。",
   "source": "known",
   "lineage": "2018-2022 锐舞传单与学生设计圈命名；Acid House 视觉传统关联；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "psychedelic",
   "case_images": [
    {
     "img": "../assets/cases/acid-graphics/acid-graphics-1.jpg",
     "page": "https://designbycurio.com/zh/learn/acidwave-3d-render-2018",
     "caption": "MELT THE VOID 酸性界面：荧光绿液态金属与液滴 3D（Curio）"
    },
    {
     "img": "../assets/cases/acid-graphics/acid-graphics-2.jpg",
     "page": "https://designbycurio.com/zh/learn/acid-house-smiley-1988",
     "caption": "YELLOW CIRCUIT 酸性浩室风界面：荧光笑脸与黑黄撞色（Curio）"
    }
   ],
   "references": [
    {
     "title": "酸性设计 | QQJOY设计大揭秘（腾讯 ISUX）",
     "url": "https://isux.tencent.com/articles/qqjoy-design.html",
     "type": "official"
    },
    {
     "title": "QQJOY设计大揭秘（腾讯云开发者社区）",
     "url": "https://cloud.tencent.cn/developer/article/1762401",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "橙蓝变体",
     "colors": [
      {
       "h": "#0E1035",
       "name": "深藏蓝",
       "use": "底"
      },
      {
       "h": "#FF6B1A",
       "name": "荧光橙",
       "use": "主色"
      },
      {
       "h": "#7FD8FF",
       "name": "冰蓝",
       "use": "液体主体"
      }
     ]
    },
    {
     "name": "粉青变体",
     "colors": [
      {
       "h": "#12081C",
       "name": "近黑紫",
       "use": "底"
      },
      {
       "h": "#FF4FA3",
       "name": "荧光粉",
       "use": "主色"
      },
      {
       "h": "#38F2C8",
       "name": "青",
       "use": "液体主体"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "STRT SHT 充气涂鸦免费商用字体（优设）",
     "url": "https://uisdc.com/strtsht",
     "type": "字体"
    },
    {
     "name": "Polonium 酸性风格免费字体（优设）",
     "url": "https://uisdc.com/polonium",
     "type": "字体"
    },
    {
     "name": "FreeUID 酸性设计专题素材合集",
     "url": "https://www.freeuid.com/series/acidgraphic",
     "type": "素材"
    },
    {
     "name": "Elastre 酸性显示字体开源项目",
     "url": "https://github.com/hofaschen/elastre",
     "type": "字体"
    }
   ]
  },
  {
   "id": "neon-sign",
   "zh": "霓虹灯牌",
   "en": "Neon Signage",
   "family": "neon-nostalgia",
   "era": "1930s",
   "mode": "dark",
   "tags": [
    "霓虹发光",
    "手绘",
    "高对比"
   ],
   "summary": "玻璃管里的光：手弯的霓虹字、深夜街角的招牌、雨后地面的反光。从 1930s 百老汇到香港街市，它是最有人间烟火气的发光体。",
   "one": "霓虹灯牌（Neon Signage）：玻璃管弯出的手写光——深夜街角，招牌在湿漉漉的路面上倒着亮。",
   "feel": "温热、市井、微醺——深夜大排档门口那盏滋滋作响的灯。",
   "cover": {
    "t": "neonsign",
    "bg": "#17080F",
    "fg": "#3A1520",
    "ac": "#FF2E63",
    "x2": "#FF5DA2"
   },
   "visual": "暗红夜色砖墙底：荧光粉「深夜」手写体招牌带辉光，下方粉色「OPEN 24h」小字，一条粉光横线像灯管开关绳。",
   "origin": "霓虹灯 1910 年发明（Georges Claude），1930s-60s 统治百老汇与时代广场；亚洲尤其香港、东京把它做成城市身份。LED 替代后传统霓虹成为遗产保护对象，其视觉被 UI 反复引用（夜店、餐饮、深夜模式营销页）。",
   "confuse": [
    {
     "id": "synthwave",
     "txt": "合成器是 80s 复古滤镜；霓虹灯牌是真实的市井光源，字是手写弯曲的"
    }
   ],
   "structure": "暗底 + 发光字/图形：招牌式居中构图；管线与支架外露；光在地面的反射可选。",
   "fonts": "手写/花体（灯管是弯出来的）：Pacifico / 招牌宋 / 草体；辅以等宽小字。",
   "colors": [
    {
     "h": "#17080F",
     "name": "夜墙黑红",
     "use": "底"
    },
    {
     "h": "#FF2E63",
     "name": "霓虹粉红",
     "use": "主灯管"
    },
    {
     "h": "#FF5DA2",
     "name": "次管粉",
     "use": "辅助字"
    }
   ],
   "colorNote": "每根灯管一个颜色（粉/青/黄/橙可换），暗底衬托；辉光是多层 shadow 叠出的光晕。",
   "type": "字要像能弯出来的（连笔、圆润转折）；小字信息用简化灯管框。",
   "motion": "滋滋闪烁（随机 1-2 灯管接触不良）、辉光呼吸、偶尔一管熄灭再亮。",
   "donts": "不要大面积发光（灯牌是局部光源）、不要均匀完美的字（手弯的会有不匀）、不要白天。",
   "material": "砖墙/铁网底、灯管支架、电线、雨后地面反光。",
   "best_for": [
    "餐饮夜店",
    "深夜模式营销",
    "城市文化内容",
    "酒吧品牌"
   ],
   "avoid_for": [
    "办公工具",
    "医疗健康"
   ],
   "fp": {
    "圆角": "灯管曲线",
    "阴影": "辉光",
    "色数": "2-3 灯色",
    "渐变": "光晕",
    "字体": "手写弯管",
    "密度": "低"
   },
   "prompt": "用霓虹灯牌风格设计：夜墙暗底 #17080F，手写弯管字体招牌荧光粉红 #FF2E63（多层 text-shadow 做辉光光晕），辅助灯色粉 #FF5DA2 小字（OPEN 24h），灯管支架与电线细节；滋滋闪烁动效（随机某管接触不良）；地面反光可选。深夜街角最有人间烟火气的光。",
   "source": "known",
   "lineage": "霓虹灯史（Georges Claude 1910）与港式招牌文化为通识；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/neon-sign/neon-sign-1.jpg",
     "page": "https://www.designrush.com/best-designs/websites/daisys-saloon-website-design",
     "caption": "Daisy's Saloon 霓虹灯牌风格酒吧官网首页（DesignRush 精选网站案例）"
    },
    {
     "img": "../assets/cases/neon-sign/neon-sign-2.jpg",
     "page": "https://www.designrush.com/best-designs/websites/daisys-saloon-website-design",
     "caption": "Daisy's Saloon 官网 Party Packages 页面，霓虹灯管招牌视觉（DesignRush）"
    },
    {
     "img": "../assets/cases/neon-sign/neon-sign-3.jpg",
     "page": "https://www.designrush.com/best-designs/websites/daisys-saloon-website-design",
     "caption": "Daisy's Saloon 官网霓虹手写体 LOGO 首屏（DesignRush）"
    }
   ],
   "references": [
    {
     "title": "三分钟开发一个实用小功能之：霓虹灯管菜单导航（阿里云开发者社区）",
     "url": "https://developer.aliyun.com/article/1664354",
     "type": "article"
    },
    {
     "title": "Neon Sign — Free Component for Framer（官方组件市场）",
     "url": "https://www.framer.com/marketplace/components/neon-sign/",
     "type": "official"
    }
   ],
   "color_variants": [
    {
     "name": "五色霓虹循环导航配色（CodeBuddy 演示）",
     "colors": [
      {
       "h": "#08f7fe",
       "name": "霓虹蓝",
       "use": "neon-blue 链接光晕与描边"
      },
      {
       "h": "#fe53bb",
       "name": "霓虹粉",
       "use": "neon-pink 链接循环色"
      },
      {
       "h": "#09fbd3",
       "name": "霓虹绿",
       "use": "neon-green 链接循环色"
      },
      {
       "h": "#9467fd",
       "name": "霓虹紫",
       "use": "neon-purple 链接循环色"
      },
      {
       "h": "#f5d300",
       "name": "霓虹黄",
       "use": "neon-yellow 链接循环色"
      },
      {
       "h": "#0f0f1a",
       "name": "夜幕深蓝黑",
       "use": "bg-dark 页面背景"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "Neonderthaw 霓虹手写体",
     "url": "https://github.com/google/fonts/tree/main/ofl/neonderthaw",
     "type": "字体"
    },
    {
     "name": "Tilt Neon 霓虹显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/tiltneon",
     "type": "字体"
    },
    {
     "name": "Neon Sign Framer 免费组件",
     "url": "https://www.framer.com/marketplace/components/neon-sign/",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "city-pop",
   "zh": "城市流行",
   "en": "City Pop",
   "family": "neon-nostalgia",
   "era": "1980s",
   "mode": "both",
   "tags": [
    "渐变",
    "高饱和",
    "低饱和"
   ],
   "summary": "80 年代东京的夜与车：霓虹天际线、落日高速公路、海风与白衬衫——日本泡沫时代的都市浪漫。永井博与铃木英人的插画定义了它，Lo-fi 女孩让它转世。",
   "one": "城市流行（City Pop）：80 年代东京的落日高速路——开着跑车听竹内玛利亚，霓虹在后视镜里融化。",
   "feel": "微醺、浪漫、海滨夜风——车窗摇下，城市在灯光里向后流。",
   "cover": {
    "t": "citypop",
    "bg": "#FF9A5A",
    "fg": "#2B1B4D",
    "ac": "#E85D9E",
    "x2": "#2B1B4D",
    "x3": "#FFE082"
   },
   "visual": "橙粉落日渐变天空，一轮奶油黄大太阳，双层城市剪影天际线（紫黑），公路从画面底部透视收缩，路灯线向落日汇聚。",
   "origin": "日本 1970s-80s 都市流行乐（竹内玛利亚、山下达郎）的专辑视觉：永井博的「落日+泳池+棕榈」、铃木英人的「夜街+凯迪拉克」两派；2017 年起 YouTube 算法把《Plastic Love》推向全球，视觉随 Lo-fi/蒸汽波复兴。",
   "confuse": [
    {
     "id": "vaporwave",
     "txt": "蒸汽波抽离疏离批判；城市流行温暖浪漫沉浸——同一个素材库的两种心情"
    },
    {
     "id": "synthwave",
     "txt": "合成器是西方 80s 夜；城市流行是日本 80s 的白衬衫与海滨"
    }
   ],
   "structure": "横向分层：落日天幕 + 城市剪影（两层景深）+ 公路/海面透视；太阳必大、必低、必条纹或奶油色。",
   "fonts": "80s 日式排印：明朝体大字 + 手写英文；可配衬线斜体。",
   "colors": [
    {
     "h": "#FF9A5A",
     "name": "落日橙",
     "use": "天空主渐变"
    },
    {
     "h": "#E85D9E",
     "name": "霞粉",
     "use": "云与光晕"
    },
    {
     "h": "#2B1B4D",
     "name": "夜紫",
     "use": "城市剪影"
    },
    {
     "h": "#FFE082",
     "name": "奶油黄",
     "use": "太阳"
    }
   ],
   "colorNote": "橙→粉→紫的日落三段渐变是身份证；剪影用紫黑不用纯黑。",
   "type": "标题明朝体/衬线，可竖排日文；英文手写斜体点缀。",
   "motion": "镜头缓慢平移（像坐车驶过）、路灯与霓虹向后流动、光晕呼吸。",
   "donts": "不要冷色主导、不要现代 UI 感、不要干燥（要有湿气感）。",
   "material": "复古汽车、泳池、棕榈、天际线、空调外机；胶片颗粒。",
   "best_for": [
    "音乐歌单封面",
    "咖啡品牌",
    "夜间活动",
    "日系生活方式"
   ],
   "avoid_for": [
    "硬科技",
    "儿童"
   ],
   "fp": {
    "圆角": "无定",
    "阴影": "柔光晕",
    "色数": "日落三段",
    "渐变": "天幕必需",
    "剪影": "城市双层",
    "密度": "中"
   },
   "prompt": "用城市流行（City Pop）风格设计：落日三段渐变天幕（橙 #FF9A5A→霞粉 #E85D9E→夜紫 #2B1B4D），奶油黄 #FFE082 大落日，双层城市剪影天际线，公路透视与路灯汇聚；明朝体大字可竖排，手写英文点缀；胶片颗粒与缓慢平移动效。80 年代东京的夜与车，微醺浪漫。",
   "source": "known",
   "lineage": "永井博/铃木英人插画与 City Pop 音乐视觉；《Plastic Love》2017 算法复兴为通识；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/city-pop/city-pop-1.jpg",
     "page": "https://designbycurio.com/zh/city-pop-tokyo-1984",
     "caption": "City Pop 东京 1984 夜晚休闲主题界面设计样例（Curio 风格库）"
    },
    {
     "img": "../assets/cases/city-pop/city-pop-2.jpg",
     "page": "https://pinwall.cn/project/63268",
     "caption": "「梦境回响」City Pop 主题页面设计，高校毕业设计作品（图钉墙·HNU Design）"
    },
    {
     "img": "../assets/cases/city-pop/city-pop-3.jpg",
     "page": "https://pinwall.cn/project/63268",
     "caption": "City Pop 风格音乐精神空间界面拆解板（图钉墙·HNU Design）"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/city-pop/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/city-pop/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Color Leap 时代配色工具（含 1980s）",
     "url": "https://colorleap.app",
     "type": "工具"
    }
   ]
  },
  {
   "id": "seapunk",
   "zh": "海洋朋克",
   "en": "Seapunk",
   "family": "neon-nostalgia",
   "era": "2010s",
   "mode": "dark",
   "tags": [
    "渐变",
    "高饱和",
    "拼贴"
   ],
   "summary": "蒸汽波的海户籍亲戚：青绿海水、海豚、像素棕榈和 Y2K 水世界。2011 年 Tumblr 上的音乐视觉运动——把泳池底的颜色做成一整个美学。",
   "one": "海洋朋克（Seapunk）：青绿海水里游着像素海豚——蒸汽波的表弟，住在泳池底。",
   "feel": "清凉、水润、迷幻——戴着游泳镜看旧电脑屏保。",
   "cover": {
    "t": "seapunk",
    "bg": "#1EC8D6",
    "fg": "#0E7490",
    "ac": "#FF7BAC",
    "x2": "#0E7490"
   },
   "visual": "青绿海水渐变上一颗粉色水波落日（条纹遮住半轮），白色手绘波浪线贯穿，两条像素鱼剪影游过。",
   "origin": "2011 年 Tumblr 场景命名（音乐人 Ejeca、Ultrademon 等推动），视觉词汇：水世界、海豚、狼、像素棕榈、Y2K CG 水。Rihanna 2012 年 SNL 表演使用了 seapunk 视觉使其出圈。它是蒸汽波的水生亚种、酸性设计的前辈。",
   "confuse": [
    {
     "id": "vaporwave",
     "txt": "蒸汽波粉紫雕塑商场；seapunk 青绿海水生物——同运动不同流域"
    },
    {
     "id": "frutiger-aero",
     "txt": "Frutiger Aero 洁净乐观；seapunk 迷幻网络拼贴"
    }
   ],
   "structure": "水世界分层：海水渐变 + 落日/波纹 + 游鱼像素层；波浪线贯穿做节奏。",
   "fonts": "像素字/科技字混排；可配 Y2K CG 感的斜体。",
   "colors": [
    {
     "h": "#1EC8D6",
     "name": "泳池青",
     "use": "海水主色"
    },
    {
     "h": "#0E7490",
     "name": "深海青",
     "use": "渐变暗端"
    },
    {
     "h": "#FF7BAC",
     "name": "海豚粉",
     "use": "落日与点缀"
    }
   ],
   "colorNote": "青绿主调 + 粉色撞色；一切像隔着一层水看颜色。",
   "type": "像素/科技字短句；可漂浮排布像浮在水面。",
   "motion": "气泡上浮、波浪起伏、落日条纹漂移；水波滤镜。",
   "donts": "不要干燥的沙漠色、不要写实海洋纪录片感。",
   "material": "像素海豚/鲨鱼、Y2K CG 水花、波浪 clipart、泳池瓷砖。",
   "best_for": [
    "电子音乐",
    "泳池派对",
    "水饮品牌",
    "网络艺术项目"
   ],
   "avoid_for": [
    "正式企业",
    "金融"
   ],
   "fp": {
    "圆角": "波浪",
    "阴影": "水波折射",
    "色数": "青+粉",
    "渐变": "海水必需",
    "元素": "像素海洋生物",
    "密度": "低"
   },
   "prompt": "用海洋朋克（Seapunk）风格设计：泳池青 #1EC8D6 到深海青 #0E7490 的海水渐变，粉色 #FF7BAC 条纹落日浮在水面，白色手绘波浪线贯穿，像素海豚鱼群游弋，气泡上浮；像素/科技字漂浮短句。2011 年 Tumblr 的水世界——蒸汽波住在隔壁泳池。",
   "source": "known",
   "lineage": "2011 Tumblr 场景命名 + Rihanna SNL 2012 出圈；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "vaporwave",
   "case_images": [
    {
     "img": "../assets/cases/seapunk/seapunk-1.jpg",
     "page": "https://designbycurio.com/learn/seapunk-2011",
     "caption": "Dolphins Dream in Chrome 海洋朋克主题网页界面（Curio 风格库）"
    },
    {
     "img": "../assets/cases/seapunk/seapunk-2.jpg",
     "page": "https://designbycurio.com/zh/seapunk-2011",
     "caption": "Seapunk 风格数据面板界面设计（Curio 样例）"
    },
    {
     "img": "../assets/cases/seapunk/seapunk-3.jpg",
     "page": "https://designbycurio.com/zh/seapunk-2011",
     "caption": "Seapunk 风格文章页界面设计（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "Seapunk UI Design Style: Examples, Principles and AI Prompt（daisyUI Trends）",
     "url": "https://trends.daisyui.com/trend/seapunk/",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "daisyUI Seapunk demo 主题 token（OKLCH 精确换算 hex）",
     "colors": [
      {
       "h": "#00C7B1",
       "name": "泳池青绿",
       "use": "primary 主色 turquoise"
      },
      {
       "h": "#401FBC",
       "name": "钴紫",
       "use": "secondary 次色 cobalt/purple"
      },
      {
       "h": "#2FF0B2",
       "name": "海沫荧光绿",
       "use": "accent 强调 seafoam"
      },
      {
       "h": "#00ACEF",
       "name": "水光钴蓝",
       "use": "info 信息色"
      },
      {
       "h": "#D4FBF8",
       "name": "浅海沫白",
       "use": "base-100 主底色"
      },
      {
       "h": "#9BECE6",
       "name": "浅水青",
       "use": "base-200 次底色"
      },
      {
       "h": "#43D3CC",
       "name": "中水青",
       "use": "base-300 三级底"
      },
      {
       "h": "#001946",
       "name": "深海蓝黑",
       "use": "base-content 正文色"
      },
      {
       "h": "#001439",
       "name": "深渊蓝黑",
       "use": "neutral 中性深色"
      },
      {
       "h": "#32CE69",
       "name": "热带绿",
       "use": "success 状态绿"
      },
      {
       "h": "#FCBC00",
       "name": "阳光黄",
       "use": "warning 状态黄"
      },
      {
       "h": "#FF2B50",
       "name": "珊瑚红",
       "use": "error 状态红"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "GetWaves 波形 SVG 生成器",
     "url": "https://getwaves.io",
     "type": "工具"
    },
    {
     "name": "Seapunk 风格趋势指南 (daisyUI Trends)",
     "url": "https://trends.daisyui.com/trend/seapunk/",
     "type": "素材"
    }
   ]
  },
  {
   "id": "weirdcore",
   "zh": "怪核",
   "en": "Weirdcore",
   "family": "neon-nostalgia",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "低饱和",
    "拼贴",
    "手绘"
   ],
   "summary": "既熟悉又不对劲：空无一人的老走廊、过度饱和的天空、漂浮的眼睛、 inexplicable 的一句话。网络亚文化里最安静的恐怖——像被删掉的童年记忆片段。",
   "one": "怪核（Weirdcore）：空走廊上飘着一只眼睛——熟悉的场景错了一点点，恐怖就来了。",
   "feel": "不安、疏离、似曾相识——梦醒前最后一格画面。",
   "cover": {
    "t": "weirdcore",
    "bg": "#B8C4D6",
    "fg": "#3A3F4A",
    "ac": "#E85D4A"
   },
   "visual": "灰蓝天空下一间空房间（透视地砖），画面中央悬浮一只超写实眼睛，底部一行衬线小字「you've been here before」，左上一道橘红刻痕。",
   "origin": "2010s 末 Tumblr/Reddit 网络美学社区命名（与 dreamcore/liminal spaces 同族）；素材是 90s-00s 业余摄影、老式室内空间与突兀拼贴（眼睛/文字）。中文语境与「阈限空间」讨论同步传入。",
   "confuse": [
    {
     "id": "analog-horror",
     "txt": "模拟恐怖有叙事恐怖实体；怪核只有氛围的不对劲，无剧情"
    },
    {
     "id": "liminal-adjacent",
     "txt": "阈限空间是空场景摄影流派；怪核在其上做超现实拼贴"
    }
   ],
   "structure": "单张照片式构图（空房间/走廊/天空）+ 超现实拼贴元素（眼睛、手、文字）+ 一句低语式文案。",
   "fonts": "衬线/Georgia 小字居中，像字幕；可配小孩手写体。",
   "colors": [
    {
     "h": "#B8C4D6",
     "name": "灰蓝天",
     "use": "底"
    },
    {
     "h": "#3A3F4A",
     "name": "暗灰",
     "use": "结构与文字"
    },
    {
     "h": "#E85D4A",
     "name": "异常橘红",
     "use": "违和点缀"
    }
   ],
   "colorNote": "过度曝光的日常色 + 一处违和色（橘红刻痕/绿字）；饱和度可以高但必须「不对」。",
   "type": "文案是灵魂：一句平静的怪话（你以前来过这里）；字小、居中、衬线。",
   "motion": "极慢的漂移、偶尔一帧跳变；越静越瘆。",
   "donts": "不要鬼脸 jump scare（那是恐怖片）、不要过度解释、不要精致构图。",
   "material": "90s 业余照片、老室内空间、眼睛/身体部位拼贴、过曝天空。",
   "best_for": [
    "艺术项目",
    "音乐氛围视觉",
    "ARG 游戏",
    "个人表达站点"
   ],
   "avoid_for": [
    "商业产品",
    "儿童",
    "企业"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "过曝",
    "色数": "日常色+违和色",
    "渐变": "曝光褪色",
    "构图": "单点透视",
    "密度": "低"
   },
   "prompt": "用怪核（Weirdcore）风格设计：单点透视的空房间/走廊（灰蓝天 #B8C4D6 过曝感），画面中央超现实拼贴（一只写实眼睛漂浮），底部衬线小字一句平静的怪话（you've been here before），一处橘红 #E85D4A 违和刻痕；极慢漂移动效偶尔跳帧。熟悉又不对劲——被删掉的童年记忆片段。",
   "source": "known",
   "lineage": "Tumblr/Reddit 网络美学社区命名（与 dreamcore 同族）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/weirdcore/weirdcore-1.jpg",
     "page": "https://designbycurio.com/zh/weirdcore-internet-2018",
     "caption": "THE HALL KEEPS PLAYING 怪核风格网页界面（Curio 风格库）"
    },
    {
     "img": "../assets/cases/weirdcore/weirdcore-2.jpg",
     "page": "https://designbycurio.com/zh/weirdcore-internet-2018",
     "caption": "怪核风格档案列表界面（Curio 样例）"
    },
    {
     "img": "../assets/cases/weirdcore/weirdcore-3.jpg",
     "page": "https://designbycurio.com/zh/weirdcore-internet-2018",
     "caption": "THE HALLWAY DOESN'T END 怪核文章页界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "What is Weirdcore Internet (2018)? Design style guide（Curio）",
     "url": "https://designbycurio.com/learn/weirdcore-internet-2018",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "GitHub Topic: weirdcore 项目合集",
     "url": "https://github.com/topics/weirdcore",
     "type": "素材"
    }
   ]
  },
  {
   "id": "y2k-pro",
   "zh": "Y2K Pro",
   "en": "Y2K Pro / Millennium Futurism",
   "family": "neon-nostalgia",
   "era": "2000s",
   "mode": "both",
   "tags": [
    "渐变",
    "等宽字",
    "直角",
    "低饱和"
   ],
   "summary": "千禧年的办公室未来主义：钢蓝渐变、磨砂半透明面板、Texoma 小字加金属徽章——Windows 2000 与 Office 2000 的商务科技感。Y2K 的上班版本：乐观但穿着衬衫。",
   "one": "Y2K Pro（Y2K Pro / Millennium Futurism）：千禧年办公室版未来——钢蓝面板、金属徽章，乐观但打着领带。",
   "feel": "精密、商务、锃亮——2000 年广告片里的「未来办公」。",
   "cover": {
    "t": "y2kpro",
    "bg": "#7FB2D9",
    "fg": "#1B3A5C",
    "ac": "#2E6DA4",
    "x2": "#0B3D5C",
    "x3": "#9CD6FF"
   },
   "visual": "钢蓝渐变底上一块磨砂商务面板：蓝色标题条白字「Professional」，深蓝文字行，一枚胶囊按钮和浅蓝圆钮，像软件安装向导。",
   "origin": "Y2K 美学社区（Aesthetics Wiki 等）细分出的「企业千禧」支流：Windows 2000/ME、Office 2000、初代 ThinkPad 广告的共用语言——比消费级 Y2K 更收敛：钢蓝灰、磨砂半透明、金属拉丝，乐观感通过「精密」而非「糖果」表达。",
   "confuse": [
    {
     "id": "y2k",
     "txt": "消费 Y2K 是糖果铬金属；Y2K Pro 是钢蓝磨砂，同源不同阶级"
    },
    {
     "id": "aero-glass",
     "txt": "Aero（2006）有实时玻璃模糊；Y2K Pro 的半透明是画出来的"
    }
   ],
   "structure": "向导式面板：渐变标题条 + 磨砂内容区 + 步骤指示 + 金属徽章；矩形为主的界面语言。",
   "fonts": "Tahoma / Trebuchet MS 小字 + Arial 大写标题；等宽做版本号与序列号。",
   "colors": [
    {
     "h": "#7FB2D9",
     "name": "钢蓝",
     "use": "渐变主色"
    },
    {
     "h": "#2E6DA4",
     "name": "商务蓝",
     "use": "标题条"
    },
    {
     "h": "#9CD6FF",
     "name": "磨砂浅蓝",
     "use": "高光"
    }
   ],
   "colorNote": "钢蓝单色系渐变 + 银灰金属件；比消费 Y2K 低饱和一个档。",
   "type": "Tahoma 11px 正文 + 全大写 Arial 标题（字距 +1px）；序列号/版本号等宽。",
   "motion": "安装进度条、面板滑动切换；金属徽章转光。生硬但自信。",
   "donts": "不要糖果色气泡（那是消费 Y2K）、不要像素点阵（那是 Win95）、不要圆角海。",
   "material": "磨砂半透明、金属拉丝、光盘与软盘、地球线框图。",
   "best_for": [
    "复古企业主题",
    "概念演示",
    "工具类怀旧彩蛋"
   ],
   "avoid_for": [
    "现代品牌正篇"
   ],
   "fp": {
    "圆角": "2-6px",
    "阴影": "面板投影",
    "色数": "钢蓝系",
    "渐变": "面板必需",
    "质感": "磨砂半透明",
    "密度": "中"
   },
   "prompt": "用 Y2K Pro（千禧企业未来主义）风格设计：钢蓝渐变底 #7FB2D9，磨砂半透明商务面板（蓝标题条 #2E6DA4 白字 Professional），Tahoma 小字 + Arial 全大写标题，胶囊按钮与金属徽章，等宽序列号细节；安装向导式布局与进度条动效。千禧年的办公室未来——乐观但打着领带。",
   "source": "known",
   "lineage": "Aesthetics Wiki 社区细分命名；Win2K/Office 2000 视觉史实；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "y2k",
   "case_images": [
    {
     "img": "../assets/cases/y2k-pro/y2k-pro-1.jpg",
     "page": "https://www.creativebloq.com/web-design/ux-ui/a24s-new-website-is-giving-me-major-y2k-nostalgia",
     "caption": "A24 电影官网 Y2K 复古桌面式网页设计（Creative Bloq 报道）"
    },
    {
     "img": "../assets/cases/y2k-pro/y2k-pro-2.jpg",
     "page": "https://designbycurio.com/zh/mtv-y2k-2000s",
     "caption": "MTV Y2K 千禧风霓虹界面设计样例（Curio 风格库）"
    },
    {
     "img": "../assets/cases/y2k-pro/y2k-pro-3.jpg",
     "page": "https://designbycurio.com/zh/y2k-aluminum-iridescent-1999",
     "caption": "Y2K 铝合金虹彩质感界面样例「Silver Future」（Curio）"
    }
   ],
   "resources": [
    {
     "name": "Zen Dots 千禧科幻显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/zendots",
     "type": "字体"
    },
    {
     "name": "Audiowide Y2K 显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/audiowide",
     "type": "字体"
    }
   ]
  },
  {
   "id": "diegetic-ui",
   "zh": "叙事内嵌界面",
   "en": "Diegetic UI",
   "family": "scifi-fui",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "等宽字",
    "3D 质感",
    "高对比"
   ],
   "summary": "界面长在世界里：字刻在气闸门上、血条是手臂上的纹身、地图是角色手里真的纸。影视概念设计的最高礼仪——UI 不是贴在屏幕上的，是宇宙里本来就有的一件东西。",
   "one": "叙事内嵌界面（Diegetic UI）：界面不在屏幕里，在世界里——气闸门自己会报「O2 94%」。",
   "feel": "真实、可信、代入感满格——你相信这门后面真的有空气在泄漏。",
   "cover": {
    "t": "diegetic",
    "bg": "#2B2B33",
    "fg": "#8A8F9A",
    "ac": "#E8B62A",
    "x2": "#B8860B",
    "x3": "#6B4F1D"
   },
   "visual": "金属舱壁上一块黄铜铭牌：凿刻的「AIRLOCK 3」与状态小字「STATUS: SEALED · O2 94%」，铭牌下一排黑黄警示斜纹，左边一颗圆形指示灯亮着。",
   "origin": "「Diegetic」（剧情内的）是影视 UI 概念设计的核心术语（《异形》《遗落战境》《钢铁侠》作对比研究的主要分类）；游戏端以《死亡空间》为教科书——血条是脊椎上的蓝光条，菜单是全息投影从角色手臂里弹出。它让 UI 成为世界观道具。",
   "confuse": [
    {
     "id": "hud-fui",
     "txt": "HUD 是悬浮在镜头前的非剧情层；diegetic 是剧情内的实物——信息有物理载体"
    },
    {
     "id": "scifi-panel",
     "txt": "CRT 战术屏是舱内设备画面；diegetic 强调信息与世界观物件一体"
    }
   ],
   "structure": "信息必须有物理载体：铭牌、纹身、全息投影、纸上地图、枪载屏；UI 元素带磨损、材质与光源（受场景光影响）。",
   "fonts": "与世界观一致的字体：凿刻衬线（科幻船）、点阵（复古机）、外星字符；杜绝现代 UI 字。",
   "colors": [
    {
     "h": "#2B2B33",
     "name": "舱壁灰",
     "use": "环境"
    },
    {
     "h": "#B8860B",
     "name": "黄铜铭牌",
     "use": "信息载体"
    },
    {
     "h": "#E8B62A",
     "name": "指示黄",
     "use": "状态灯"
    }
   ],
   "colorNote": "色彩来自材质与光源（警示黄/应急红/发光青），不是品牌色板；一切像被宇宙射线晒过。",
   "type": "文字随载体工艺变化：凿刻、丝印、全息、手写；信息密度低但每条都可信。",
   "motion": "UI 随镜头/角色移动产生透视与视差；灯光闪烁与场景事件联动。",
   "donts": "不要现代 UI 控件（圆角卡片/下拉框）、不要脱离场景光源、不要为了好看牺牲叙事逻辑。",
   "material": "金属铭牌、磨损漆面、全息投影、纸质地图、生物界面。",
   "best_for": [
    "游戏世界观",
    "影视概念设计",
    "沉浸式展览",
    "主题乐园"
   ],
   "avoid_for": [
    "真实产品界面（可读性成本高）"
   ],
   "fp": {
    "圆角": "随材质",
    "阴影": "场景光",
    "色数": "材质色",
    "载体": "铭牌/全息/纹身",
    "密度": "低",
    "可信度": "核心指标"
   },
   "prompt": "用叙事内嵌界面（Diegetic UI）思路设计：所有信息必须有世界内的物理载体——金属铭牌凿刻「AIRLOCK 3 · STATUS SEALED · O2 94%」，黑黄警示斜纹，场景光源影响的指示灯；文字工艺与世界观一致（凿刻/丝印/全息），带磨损；UI 随镜头透视。界面不是贴上去的，是宇宙里本来就有的东西。",
   "source": "known",
   "lineage": "影视概念设计术语（《死亡空间》教科书案例）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "scifi-panel",
   "case_images": [
    {
     "img": "../assets/cases/diegetic-ui/diegetic-ui-1.jpg",
     "page": "https://territorystudio.com/project/ghost-in-the-shell/",
     "caption": "《攻壳机动队》叙事内嵌全息界面（Territory Studio 影视屏幕图形设计）"
    },
    {
     "img": "../assets/cases/diegetic-ui/diegetic-ui-2.jpg",
     "page": "https://territorystudio.com/project/ghost-in-the-shell/",
     "caption": "《攻壳机动队》片场内嵌 UI 界面（Territory Studio）"
    },
    {
     "img": "../assets/cases/diegetic-ui/diegetic-ui-3.jpg",
     "page": "https://territorystudio.com/project/the-martian/",
     "caption": "《火星救援》剧情内嵌任务控制界面（Territory Studio）"
    }
   ]
  },
  {
   "id": "scifi-panel",
   "zh": "CRT 战术屏",
   "en": "Sci-fi CRT Panel",
   "family": "scifi-fui",
   "era": "1970s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "直角",
    "高对比",
    "禁渐变"
   ],
   "summary": "Alien 号宇宙拖船的驾驶舱：单色琥珀/绿 CRT、矢量线框雷达、闪烁的目标框、滋滋的扫描线。比 HUD 更老派——那是一台 1979 年的电脑该有的样子。",
   "one": "CRT 战术屏（Sci-fi CRT Panel）：琥珀色矢量线画的星图——1979 年的电脑，坏消息也用单色告诉你。",
   "feel": "老派、紧绷、滋滋作响——绿色荧光在暗舱里烧出航线。",
   "cover": {
    "t": "crt",
    "bg": "#0E0B02",
    "fg": "#FFB23E",
    "ac": "#E8542A"
   },
   "visual": "近黑屏上一张琥珀色战术图：虚线框住扇区、折线航线连向目标、一个实心点闪烁锁定「TGT LOCK」；网格线极淡，整屏蒙着 CRT 弧面暗角。",
   "origin": "《异形》（1979）的 MU/TH/UR 6000 主机与《2001》HAL 9000 确立「单色 CRT = 飞船电脑」的银幕语法；它其实是当时真实矢量雷达与终端（Amber/Green phosphor）的直搬。游戏《异形：孤立》（2014）做了 1:1 复刻致敬。",
   "confuse": [
    {
     "id": "terminal-aesthetic",
     "txt": "终端是文本行；CRT 屏有矢量图形（雷达/地图/波形），但仍单色"
    },
    {
     "id": "hud-fui",
     "txt": "HUD 是多层全息彩光；CRT 是单色平面屏——时代差二十年"
    }
   ],
   "structure": "单色栅格画布：虚线选择框 + 矢量折线 + 实心目标点 + 等宽标签；四角留 CRT 暗角，网格线作底。",
   "fonts": "磷光等宽（VT323/IBM Plex Mono）；标签全大写、双斜杠分隔（SECTOR 7 // LOCK）。",
   "colors": [
    {
     "h": "#0E0B02",
     "name": "熄屏黑",
     "use": "底"
    },
    {
     "h": "#FFB23E",
     "name": "琥珀磷光",
     "use": "全部图形文字（或绿 #39FF14）"
    },
    {
     "h": "#E8542A",
     "name": "警报橘红",
     "use": "锁定/警报（可有可无）"
    }
   ],
   "colorNote": "单色纪律：一种磷光色为体（琥珀或绿）；杂色会杀死 1979 年感。",
   "type": "等宽全大写、行距紧凑；数字右对齐像仪表；闪烁表示活动状态。",
   "motion": "扫描线滚动（1-2px 暗带）、目标点闪烁、图形逐段矢量描画；刷新有轻微抖动。",
   "donts": "不要多色、不要平滑渐变、不要现代圆角；残影（phosphor trail）可以有。",
   "material": "CRT 弧面、扫描线、辉光、玻璃反光；偶尔的信号干扰横条。",
   "best_for": [
    "复古科幻游戏",
    "飞船主题站",
    "复古终端彩蛋",
    "恐怖氛围界面"
   ],
   "avoid_for": [
    "日常产品",
    "儿童"
   ],
   "fp": {
    "圆角": "0（屏弧除外）",
    "阴影": "磷光辉光",
    "色数": "单色",
    "渐变": "禁",
    "质感": "CRT",
    "密度": "中"
   },
   "prompt": "用 CRT 战术屏风格设计：熄屏黑 #0E0B02，琥珀磷光单色 #FFB23E（或荧光绿）画全部内容——虚线扇区框、矢量折线航线、实心目标点闪烁、等宽全大写标签（SECTOR 7 // TGT LOCK）；淡网格线打底，扫描线滚动、图形逐段描画、轻微刷新抖动，四角 CRT 暗角。1979 年的飞船电脑，坏消息也用单色说。",
   "source": "known",
   "lineage": "《异形》1979 MU/TH/UR 与矢量雷达史实；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "cassette-futurism",
   "case_images": [
    {
     "img": "../assets/cases/scifi-panel/scifi-panel-1.jpg",
     "page": "https://designbycurio.com/zh/learn/fui-sci-fi-hud",
     "caption": "COMMAND THE VOID CRT 战术屏 FUI 界面（Curio 风格库）"
    },
    {
     "img": "../assets/cases/scifi-panel/scifi-panel-2.jpg",
     "page": "https://designbycurio.com/zh/learn/fui-sci-fi-hud",
     "caption": "科幻舰桥作战仪表盘界面（Curio 样例）"
    },
    {
     "img": "../assets/cases/scifi-panel/scifi-panel-3.jpg",
     "page": "https://designbycurio.com/zh/learn/fui-sci-fi-hud",
     "caption": "THE FISH FARM 控制室主题 FUI 界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "酷炫的 FUI 图形设计（微布 H5 资讯）",
     "url": "https://www.weibenh5.com/articledetails/5356",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "afterglow-crt 纯 CSS CRT 屏效果",
     "url": "https://github.com/HauntedCrusader/afterglow-crt",
     "type": "组件库"
    },
    {
     "name": "augmented-ui 科幻切角组件库",
     "url": "https://github.com/propjockey/augmented-ui",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "rpg-fantasy-ui",
   "zh": "奇幻 RPG 界面",
   "en": "Fantasy RPG UI",
   "family": "scifi-fui",
   "era": "1990s",
   "mode": "both",
   "tags": [
    "手绘",
    "3D 质感",
    "高饱和"
   ],
   "summary": "羊皮纸、描金边框、血红与法力蓝的双球：《暗黑破坏神》定下的 RPG 视觉契约。所有剑与魔法世界的共同语言——界面本身就要像一本魔法书。",
   "one": "奇幻 RPG 界面（Fantasy RPG UI）：羊皮纸卷轴包着血条蓝球——界面是一本被施了魔法的书。",
   "feel": "厚重、神秘、史诗——按钮像是从宝箱里摸出来的。",
   "cover": {
    "t": "rpg",
    "bg": "#2A2118",
    "fg": "#E8D9B0",
    "ac": "#B3261E",
    "x2": "#8B6F2E"
   },
   "visual": "暗色羊皮纸上：四角描金卷草纹边框，衬线金字标题，左边一颗血红球体（高光透亮）右边一颗金蓝球，下面等宽字「HP 72/100 · MP 18/40」。",
   "origin": "《暗黑破坏神》（1996）确立血红/法力蓝双球、下拉红瓶的 UI 契约；《博德之门》《魔兽》系列丰富其词汇（描金边框、任务卷轴、技能树）。视觉词汇源自中世纪泥金手抄本 + 纹章学。",
   "confuse": [
    {
     "id": "diegetic-ui",
     "txt": "diegetic 要求界面有世界内载体；RPG UI 允许风格化的贴边界面，只要气质统一"
    },
    {
     "id": "mecha-ui",
     "txt": "机甲用金属板材语言；奇幻用羊皮纸与描金——两个世界的重工业"
    }
   ],
   "structure": "石框/木框/金属框容器 + 卷轴展开动画 + 边角纹章雕饰；血蓝双球或长条状态栏；技能格 3x3 起排。",
   "fonts": "衬线展示体（Georgia/EXO 拼不出——用 Cinzel/思源宋 Heavy）+ 手写备注；数字用刻字感。",
   "colors": [
    {
     "h": "#2A2118",
     "name": "暗羊皮",
     "use": "底与容器"
    },
    {
     "h": "#E8D9B0",
     "name": "旧纸金",
     "use": "文字与描金"
    },
    {
     "h": "#B3261E",
     "name": "血红",
     "use": "生命"
    },
    {
     "h": "#2E5E9E",
     "name": "法力蓝",
     "use": "法力（语义锁定）"
    }
   ],
   "colorNote": "血红=生命、蓝=法力、绿=毒/自然、金=传说品质——RPG 的语义色是全球玩家公约，不可乱用。",
   "type": "标题衬线大写带字距；属性数字等宽；提示文字斜体引号。",
   "motion": "卷轴展开、宝箱开启、稀有物品紫金光柱、技能冷却转盘扫过。",
   "donts": "不要现代扁平控件裸用（要包壳）、不要 UI 色彩语义乱配、不要无磨损的崭新质感。",
   "material": "羊皮纸、铁艺边框、宝石、封蜡、藤蔓纹样。",
   "best_for": [
    "RPG 游戏",
    "桌游数字版",
    "奇幻品牌",
    "剧本杀"
   ],
   "avoid_for": [
    "效率工具",
    "企业产品"
   ],
   "fp": {
    "圆角": "雕花",
    "阴影": "暖调厚影",
    "色数": "暗底+金+语义色",
    "渐变": "球体光影",
    "边框": "描金必需",
    "密度": "中"
   },
   "prompt": "用奇幻 RPG 界面风格设计：暗羊皮纸底 #2A2118，描金卷草纹边框 #8B6F2E，衬线金字标题；血红球 #B3261E（生命）与法力蓝 #2E5E9E（法力）语义锁定，等宽属性字「HP 72/100」；卷轴展开与稀有物品光柱动效，技能格带冷却转盘。界面是一本被施了魔法的书——血蓝双球是全球玩家的契约。",
   "source": "known",
   "lineage": "《暗黑破坏神》1996 UI 契约 + 泥金手抄本视觉源；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/rpg-fantasy-ui/rpg-fantasy-ui-1.jpg",
     "page": "https://assetstore.u3d.cn/packages/2d/gui/assetstore-package-20007171",
     "caption": "《暗黑领域》奇幻 RPG UI 套件主视觉（Unity 中国资源商店）"
    },
    {
     "img": "../assets/cases/rpg-fantasy-ui/rpg-fantasy-ui-2.jpg",
     "page": "https://assetstore.u3d.cn/packages/2d/gui/assetstore-package-20007171",
     "caption": "奇幻 RPG 技能图标与按钮组件表（Unity 中国资源商店）"
    },
    {
     "img": "../assets/cases/rpg-fantasy-ui/rpg-fantasy-ui-3.jpg",
     "page": "https://assetstore.u3d.cn/packages/2d/gui/assetstore-package-20007171",
     "caption": "奇幻 RPG 弹窗与装备栏界面预览（Unity 中国资源商店）"
    }
   ],
   "references": [
    {
     "title": "Craftpix — Fantasy Game UI Assets（游戏 UI 资源库）",
     "url": "https://craftpix.net/",
     "type": "official"
    },
    {
     "title": "OpenGameArt — 游戏 UI 开放素材库",
     "url": "https://opengameart.org/",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Craftpix 游戏 UI 素材库",
     "url": "https://craftpix.net",
     "type": "素材"
    },
    {
     "name": "OpenGameArt 开放游戏素材库",
     "url": "https://opengameart.org",
     "type": "素材"
    },
    {
     "name": "Kenney CC0 游戏素材库",
     "url": "https://kenney.nl/assets",
     "type": "素材"
    }
   ]
  },
  {
   "id": "esports-hud",
   "zh": "电竞 HUD",
   "en": "Esports / Gaming HUD",
   "family": "scifi-fui",
   "era": "2010s",
   "mode": "dark",
   "tags": [
    "高对比",
    "直角",
    "霓虹发光",
    "等宽字"
   ],
   "summary": "为 240Hz 而生的界面：斜切面板、高饱和对抗色、爆炸性的击杀反馈、毫秒级刷新。LOL 与 CS 的十亿级观赛数据把它炼成了「竞技感」的视觉公式。",
   "one": "电竞 HUD（Esports HUD）：斜切面板加爆闪击杀特效——为 240Hz 眼睛设计的界面。",
   "feel": "紧张、锋利、肾上腺素——每个像素都在喊「快」。",
   "cover": {
    "t": "esports",
    "bg": "#0F1118",
    "fg": "#1F2733",
    "ac": "#FF4655",
    "x2": "#18E299"
   },
   "visual": "深蓝黑底：左上与右下两块大斜切色面（红/深蓝）形成对抗构图，中间白色特粗「GG WP」压场，三个青色六边形技能格排开，两条淡白分割线。",
   "origin": "MOBA/战术射击观赛化（2013 LOL S3 全球直播、2019 CS:GO major）催生的转播 HUD 语法：斜切面、队伍对抗色、实时数据卡；《Valorant》（2020）的视觉系统（#FF4655）是其当代标杆。",
   "confuse": [
    {
     "id": "mecha-ui",
     "txt": "机甲是叙事内的机舱面板；电竞 HUD 是叙事外的竞技数据层"
    },
    {
     "id": "hud-fui",
     "txt": "FUI 求电影感的精密美；电竞 HUD 求毫秒可读性——美是第二位"
    }
   ],
   "structure": "屏幕四角信息区（血条/小地图/技能/计分）+ 中央爆发反馈（击杀字样）；面板全部斜切（-12° 惯例）；队伍用对抗双色。",
   "fonts": "斜切几何无衬线特粗（Arial Black/Exo 2）；数字等宽大号——每毫秒都要可读。",
   "colors": [
    {
     "h": "#0F1118",
     "name": "赛场黑蓝",
     "use": "底"
    },
    {
     "h": "#FF4655",
     "name": "战队红",
     "use": "A 队/爆发"
    },
    {
     "h": "#18E299",
     "name": "对抗绿",
     "use": "B 队/增益"
    },
    {
     "h": "#FFFFFF",
     "name": "高亮白",
     "use": "击杀字样"
    }
   ],
   "colorNote": "对抗双色是语法核心（红 vs 绿/蓝）；白字爆闪做高潮反馈；禁止中间色。",
   "type": "数字超大等宽；标签斜切排布；击杀文案全大写冲击词。",
   "motion": "击杀爆闪 + 震屏、连杀字体逐级变大变色、技能冷却扇形扫、计分翻牌——全部毫秒级。",
   "donts": "不要慢动效、不要细字重、不要低对比（赛场大屏要 10 米外可读）。",
   "material": "斜切面、六边形技能格、粒子爆发、队伍 logo 光效。",
   "best_for": [
    "电竞转播",
    "游戏直播工具",
    "对战平台",
    "运动竞技类 App"
   ],
   "avoid_for": [
    "阅读产品",
    "金融工具"
   ],
   "fp": {
    "圆角": "斜切",
    "阴影": "爆发辉光",
    "色数": "对抗双色+白",
    "渐变": "禁",
    "动效": "毫秒级",
    "密度": "四角高"
   },
   "prompt": "用电竞 HUD 风格设计：赛场黑蓝底 #0F1118，斜切面板（-12°）用对抗双色——战队红 #FF4655 与对抗绿 #18E299 分属两队；四角信息区（血条/小地图/技能六边形格/计分卡），中央击杀反馈白色特粗全大写爆闪+震屏；数字超大等宽，全部动效毫秒级。为 240Hz 的眼睛设计。",
   "source": "known",
   "lineage": "LOL/CS:GO 转播 HUD 与《Valorant》视觉系统脉络；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/esports-hud/esports-hud-1.jpg",
     "page": "https://framer.rive.app/blog/the-broadcast-graphic-that-raises-millions",
     "caption": "Games Done Quick 电竞马拉松转播包装界面（Rive 官方博客）"
    },
    {
     "img": "../assets/cases/esports-hud/esports-hud-2.jpg",
     "page": "https://csgo.5eplay.com/article/25082126zqe9",
     "caption": "CS2 赛事转播 HUD 界面：比分板+小地图+选手数据（5E 对战平台）"
    }
   ],
   "resources": [
    {
     "name": "valorant-react-hud 电竞 HUD 模板",
     "url": "https://github.com/lexogrine/valorant-react-hud",
     "type": "模板"
    },
    {
     "name": "Minimalistic Twitch Overlay (Figma)",
     "url": "https://www.figma.com/community/file/1383096091266666254/minimalistic-twitch-overlay",
     "type": "Figma Kit"
    },
    {
     "name": "Elien 游戏直播 UI Kit（PNG派）",
     "url": "https://pngpai.com/3GGN3GZFRK.html",
     "type": "素材"
    }
   ]
  },
  {
   "id": "mecha-ui",
   "zh": "机甲界面",
   "en": "Mecha UI",
   "family": "scifi-fui",
   "era": "1980s",
   "mode": "dark",
   "tags": [
    "直角",
    "高对比",
    "等宽字",
    "渐变"
   ],
   "summary": "驾驶舱里的钢铁逻辑：板材拼接、警示斜纹、编号涂装、红色警报灯——高达与 EVA 驾驶舱里那套让人安心的复杂。机甲浪漫的 UI 语法。",
   "one": "机甲界面（Mecha UI）：板材、斜纹、编号灯——驾驶舱越复杂，越让人想拯救世界。",
   "feel": "硬朗、军事、钢铁信任感——每个开关都有自己的岗位。",
   "cover": {
    "t": "mecha",
    "bg": "#23282E",
    "fg": "#5C6773",
    "ac": "#FFD23F",
    "x2": "#9AA3AD",
    "x3": "#E8402A"
   },
   "visual": "钢板拼图：四块灰阶板材拼成机体装甲，一条黄黑警示斜纹带横过接缝，左板一个红色同心圆警报灯，「RX-78 // UNIT 03」编号印在板上，红色状态条与灰白数据条。",
   "origin": "《机动战士高达》（1979）的驾驶舱与整备画面（BANDAI 设定集的线图文化）、《EVA》（1995）的警报界面、合金装备系列Codec——日本机器人动画三十年沉淀的座舱语法：军用涂装规范（编号/警示纹/识别条）+ 舱内仪表。",
   "confuse": [
    {
     "id": "nasa-punk",
     "txt": "NASA 朋克是 70s 洁净白；机甲界面是 80s 军用灰钢+警示黄——涂装逻辑不同"
    },
    {
     "id": "esports-hud",
     "txt": "电竞 HUD 是竞技数据层；机甲是叙事内的座舱面板"
    }
   ],
   "structure": "板材拼装：灰阶面板分区 + 接缝警示斜纹 + 铆钉/螺丝细节 + 编号丝印（RX-78 // UNIT 03）+ 圆形仪表与状态灯。",
   "fonts": "工业等宽编号（JetBrains Mono）+ 军规大写标签；编号必须带「//」或「-」分隔。",
   "colors": [
    {
     "h": "#23282E",
     "name": "钢灰蓝",
     "use": "主板材"
    },
    {
     "h": "#9AA3AD",
     "name": "浅钢灰",
     "use": "副板材"
    },
    {
     "h": "#FFD23F",
     "name": "警示黄",
     "use": "斜纹与状态"
    },
    {
     "h": "#E8402A",
     "name": "警报红",
     "use": "警报灯"
    }
   ],
   "colorNote": "军规灰阶为体，警示黄做功能纹样，红只给警报——像真的遵守了什么涂装规范。",
   "type": "丝印编号全大写等宽；标签带边框像贴片；数据条有刻度。",
   "motion": "面板滑入咬合、警报灯旋转扫光、状态条充能；机械卡顿感（步进）。",
   "donts": "不要有机曲线、不要柔和色、不要缺少编号与警示纹（那是机甲的身份证）。",
   "material": "拉丝钢板、警示贴纸、丝印编号、亚克力仪表。",
   "best_for": [
    "机甲游戏",
    "模型品牌",
    "军事科技",
    "热血少年向产品"
   ],
   "avoid_for": [
    "母婴儿童",
    "高端美妆"
   ],
   "fp": {
    "圆角": "0（板材）",
    "阴影": "硬投影",
    "色数": "灰阶+黄红",
    "渐变": "少",
    "涂装": "编号+斜纹必需",
    "密度": "中高"
   },
   "prompt": "用机甲界面（Mecha UI）风格设计：钢灰蓝板材 #23282E 与浅钢灰 #9AA3AD 拼装分区，接缝处黄黑警示斜纹带 #FFD23F，红色同心圆警报灯 #E8402A，丝印编号「RX-78 // UNIT 03」等宽全大写；状态条带刻度，面板滑入咬合的机械步进动效。军用涂装规范的驾驶舱——复杂让人安心。",
   "source": "known",
   "lineage": "《高达》1979 座舱语法与军规涂装规范；《EVA》警报界面关联；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/mecha-ui/mecha-ui-1.jpg",
     "page": "https://territorystudio.com/project/pacific-rim-uprising/",
     "caption": "《环太平洋2》机甲座舱屏幕图形（Territory Studio）"
    },
    {
     "img": "../assets/cases/mecha-ui/mecha-ui-2.jpg",
     "page": "https://territorystudio.com/project/pacific-rim-uprising/",
     "caption": "《环太平洋2》机甲作战界面（Territory Studio）"
    },
    {
     "img": "../assets/cases/mecha-ui/mecha-ui-3.jpg",
     "page": "https://territorystudio.com/project/pacific-rim-uprising/",
     "caption": "《环太平洋2》无人机甲屏幕图形（Territory Studio）"
    }
   ],
   "references": [
    {
     "title": "酷炫的 FUI 图形设计（微布 H5 资讯）",
     "url": "https://www.weibenh5.com/articledetails/5356",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "nerv-ui EVA 风 NERV 控制台 UI",
     "url": "https://github.com/TheGreatGildo/nerv-ui",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "analog-horror",
   "zh": "模拟恐怖",
   "en": "Analog Horror",
   "family": "scifi-fui",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "高对比",
    "拼贴"
   ],
   "summary": "老录像带里的不安：VHS 时间戳、报警文字条、变形的人脸、突然插入的应急预案。本地新闻广播突然变得不对劲了——网络时代重新发明的低成本恐怖。",
   "one": "模拟恐怖（Analog Horror）：本地新闻突然变得不对劲——VHS 噪点里藏着不想让你看见的东西。",
   "feel": "不适、怀旧、后颈发凉——小时候看完不敢关电视的那种感觉。",
   "cover": {
    "t": "vhs",
    "bg": "#0A0A0A",
    "fg": "#E8E8E8",
    "ac": "#FF3B30"
   },
   "visual": "黑屏白字：左上「● REC」红点闪烁、右上时间「PM 11:47」、中央「TAPE 03」像贴标、横向噪声条纹与一段白色拖影；底部「SP 0:47:12」计数。",
   "origin": "2021 年 YouTube 系列《Local 58》（Kris Straub）与《The Mandela Magazine》确立的格式：伪VHS录像 + 应急广播插入 + 隐藏帧恐怖。它继承了 1990s「诅咒录像带」母题（《午夜凶铃》1998），用最低成本（扫描线+文字条）做出高浓度不安。",
   "confuse": [
    {
     "id": "weirdcore",
     "txt": "怪核只有氛围不对劲；模拟恐怖有叙事推进与恐怖实体"
    },
    {
     "id": "vaporwave",
     "txt": "蒸汽波怀旧滤镜是舒适的；模拟恐怖用同样的素材做不适"
    }
   ],
   "structure": "伪录像层：REC 计时/时间戳角标 + 应急警报文字条（EAS 风格）+ 故意劣化的画面 + 偶发的单帧插入。",
   "fonts": "VHS OSD 字体（等宽粗体）、EAS 警报条黑字黄底、打字机报告体。",
   "colors": [
    {
     "h": "#0A0A0A",
     "name": "带噪黑",
     "use": "底"
    },
    {
     "h": "#E8E8E8",
     "name": "磷光白",
     "use": "文字与噪点"
    },
    {
     "h": "#FF3B30",
     "name": "REC 红",
     "use": "录制点与警报"
    }
   ],
   "colorNote": "黑白色调（VHS 劣化饱和度）+ 红色做录制/警报；色彩越褪越恐怖。",
   "type": "OSD 角标固定四角；警报条全大写 + 长音提示符「—」；隐藏帧文字要暂停才能看清。",
   "motion": "走带噪点、跟踪抖动（画面底部滚动错位）、音频滴声；插入帧硬切。",
   "donts": "不要高清、不要配现代 UI、不要解释太多——留白才瘆人。",
   "material": "VHS 扫描线、磁带拖影、静电噪点、90s 摄像头画质、新闻演播室截图。",
   "best_for": [
    "ARG 游戏",
    "恐怖短片",
    "音乐视觉",
    "万圣节活动"
   ],
   "avoid_for": [
    "儿童",
    "商业品牌",
    "医疗场景"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "噪点",
    "色数": "黑白+红",
    "渐变": "禁",
    "质感": "VHS 劣化",
    "密度": "低"
   },
   "prompt": "用模拟恐怖（Analog Horror）风格设计：黑底 #0A0A0A 磷光白 #E8E8E8 等宽字——左上「● REC」红点闪烁 #FF3B30，右上时间戳，中央「TAPE 03」贴标，走带噪点与底部跟踪抖动；可插入黄底黑字 EAS 应急警报条与单帧隐藏信息；画面故意劣化。本地新闻突然变得不对劲了。",
   "source": "known",
   "lineage": "《Local 58》2021 与《曼德拉记录》确立格式；《午夜凶铃》母题关联；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "glitch-art",
   "case_images": [
    {
     "img": "../assets/cases/analog-horror/analog-horror-1.jpg",
     "page": "https://booth.pm/zh-tw/items/9022522",
     "caption": "LIMINAL 信号强度 VHS 模拟恐怖风格界面（BOOTH 素材商品页）"
    },
    {
     "img": "../assets/cases/analog-horror/analog-horror-2.jpg",
     "page": "https://booth.pm/zh-tw/items/9022522",
     "caption": "TRACK ANY GOAL 模拟恐怖 VHS 目标追踪界面（BOOTH）"
    },
    {
     "img": "../assets/cases/analog-horror/analog-horror-3.jpg",
     "page": "https://designbycurio.com/zh/vhs-glitch-tape-1985",
     "caption": "THE SIGNAL IS DECAYING 彩条故障电视界面（Curio 样例）"
    }
   ],
   "resources": [
    {
     "name": "css-vhs-glitch VHS 故障 CSS 效果",
     "url": "https://github.com/dulnan/css-vhs-glitch",
     "type": "组件库"
    },
    {
     "name": "GitHub Topic: analog-horror 素材合集",
     "url": "https://github.com/topics/analog-horror",
     "type": "素材"
    }
   ]
  },
  {
   "id": "memphis-design",
   "zh": "孟菲斯",
   "en": "Memphis Design",
   "family": "postmodern-pop",
   "era": "1980s",
   "mode": "light",
   "tags": [
    "高饱和",
    "拼贴",
    "几何",
    "极繁"
   ],
   "summary": "1981 年米兰一群设计师的叛逆作业：碎点、波浪线、三角与荧光色故意「不守规矩」。它是后现代设计最响亮的名字——桌子和楼都敢歪着长。",
   "one": "孟菲斯（Memphis Design）：粉色的桌子和歪的条纹——1981 年米兰的一群人决定设计可以不好好当设计。",
   "feel": "俏皮、吵闹、故意反叛——像涂鸦闯进了宜家展厅。",
   "cover": {
    "t": "memphis",
    "bg": "#FFF6EC",
    "fg": "#141414",
    "ac": "#FF71CE",
    "x2": "#FFCE5C",
    "x3": "#01CDFE"
   },
   "visual": "奶油底上：黑色波浪线爬过顶部、荧光粉大圆、黄色三角、蓝描边斜方块，角落一撮四点阵；互不相干的形状快乐共处。",
   "origin": "1981 年 Ettore Sottsass 与米兰设计集合体「Memphis Group」首届发布会（David Bowie 是藏家）；名字来自 Bob Dylan 那首 looping 的《Stuck Inside of Mobile with the Memphis Blues Again》。《怪奇物语》《快乐星球》的 80s 想象大量借词。CSV #44 记录其 GUI 变体指纹。",
   "confuse": [
    {
     "id": "bauhaus",
     "txt": "包豪斯几何有严格秩序与三原色规范；孟菲斯用同款形状故意犯规"
    },
    {
     "id": "maximalism",
     "txt": "极繁是「多」的通用策略；孟菲斯是 80s 特定的形状语法（波浪/碎点/三角）"
    }
   ],
   "structure": "反网格的自由散点：形状各自为政（波浪线、碎点阵、三角、斜方块），互不对齐但色彩呼应。",
   "fonts": "几何无衬线与装饰体混用；可用点阵字与条纹字效。",
   "colors": [
    {
     "h": "#FF71CE",
     "name": "荧光粉",
     "use": "主形"
    },
    {
     "h": "#FFCE5C",
     "name": "明黄",
     "use": "次形"
    },
    {
     "h": "#01CDFE",
     "name": "水鸭青",
     "use": "描边"
    },
    {
     "h": "#141414",
     "name": "黑",
     "use": "波浪线与点"
    }
   ],
   "colorNote": "荧光粉黄青 + 黑；1987 年后也出现薄荷/藕荷的柔化版；黑线负责把糖果色收住。",
   "type": "标题可旋转、可点阵字、可条纹填充；短感叹词友好。",
   "motion": "形状各自弹跳旋转、波浪线爬行；快乐但要有停顿。",
   "donts": "不要对称构图、不要低饱和、不要「有意义的」形状——无意义是它的小脾气。",
   "material": "塑料层压板纹理、水磨石、亮面 PVC——80s 家具材质做背景。",
   "best_for": [
    "儿童向品牌",
    "音乐派对",
    "创意市集",
    "反差感营销"
   ],
   "avoid_for": [
    "奢侈品",
    "金融医疗",
    "企业工具"
   ],
   "fp": {
    "圆角": "形状无定",
    "阴影": "无或硬边",
    "色数": "3-4 荧光",
    "渐变": "禁",
    "形状": "波浪/碎点/三角",
    "对齐": "反网格"
   },
   "prompt": "用孟菲斯（Memphis Design）风格设计：奶油底 #FFF6EC 上散布互不平行对齐的形状——黑波浪线、荧光粉大圆 #FF71CE、明黄三角 #FFCE5C、水鸭青描边方块 #01CDFE、黑色四点阵；几何无衬线可旋转点阵化；形状弹跳旋转动效。1981 年米兰的叛逆作业——设计可以不好好当设计。",
   "source": "csv",
   "lineage": "styles.csv #44（Memphis Design）；Memphis Group 1981 史实为通识。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/memphis-design/memphis-design-1.jpg",
     "page": "https://designbycurio.com/zh/memphis-sottsass-1981",
     "caption": "BAD TASTE WINS 孟菲斯风格网页界面（Curio 风格库）"
    },
    {
     "img": "../assets/cases/memphis-design/memphis-design-2.jpg",
     "page": "https://studio.swiperjs.com/templates/memphis-postmodern",
     "caption": "FESTIVAL '86 孟菲斯风格网页模板首屏（Swiper Studio 模板）"
    }
   ],
   "references": [
    {
     "title": "重回80年代！为网页注入迷人的孟菲斯设计风（优设 UISDC）",
     "url": "https://www.uisdc.com/80s-trend-memphis-design",
     "type": "article"
    },
    {
     "title": "什么是孟菲斯网页制作风格？（凡科建站）",
     "url": "https://jz.fkw.com/blog/6700",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Memphis Pack 装饰图形组件包",
     "url": "https://vanilla-breeze.com/docs/packs/memphis/",
     "type": "组件库"
    },
    {
     "name": "Free Vector Shapes 抽象/孟菲斯免费矢量图形包",
     "url": "https://www.figma.com/community/file/1532351178915770638/free-vector-shapes-abstract-geometric-memphis-brutalist-brutalism",
     "type": "Figma Kit"
    },
    {
     "name": "memphis-shapes 孟菲斯图形 p5.js 生成器",
     "url": "https://github.com/artomweb/memphis-shapes",
     "type": "工具"
    }
   ]
  },
  {
   "id": "psychedelic",
   "zh": "迷幻设计",
   "en": "Psychedelic",
   "family": "postmodern-pop",
   "era": "1960s",
   "mode": "dark",
   "tags": [
    "高饱和",
    "手绘",
    "高对比"
   ],
   "summary": "1960s 旧金山的视觉声波：融化的字体、震动的互补色、涡旋与万花筒——摇滚海报把文字扭成了能听见音乐的形状。Wes Wilson 与 Victor Moscoso 的字体实验至今无人超越。",
   "one": "迷幻设计（Psychedelic）：字在融化，颜色在震动——摇滚海报把声音画成了形状。",
   "feel": "眩晕、滚烫、声波可视——盯着看三秒海报会开始动。",
   "cover": {
    "t": "psy",
    "bg": "#1A0E2E",
    "fg": "#FF6EC7",
    "ac": "#FF9A3D",
    "x2": "#FFCE5C",
    "x3": "#6BCB77"
   },
   "visual": "深紫底上六圈粗环同心涡旋（粉、橙、黄、绿交替），整体微微旋转倾斜，像声波在水面上晕开。",
   "origin": "1966-1969 旧金山 Fillmore/Avolon 舞厅海报运动：Wes Wilson 发明融字（letter melting）、Victor Moscoso 发现互补色震动法则（ vibrating color）；源头是 Art Nouveau 的再发现 + 药物文化。2010s 音乐节海报持续回魂。",
   "confuse": [
    {
     "id": "acid-graphics",
     "txt": "酸性是数字时代的锐利化；迷幻是手绘时代的融化——同一幻觉体验的两个渲染引擎"
    },
    {
     "id": "art-nouveau",
     "txt": "新艺术是它的形式祖先（涡旋与藤蔓）；迷幻加了色彩震动与融字"
    }
   ],
   "structure": "涡旋/同心圆/万花筒构图；文字沿波浪形排布或本身融化为形状；对称放射也常见。",
   "fonts": "融字体（Art Nouveau 衬线融化版）：可以自制——对标准字体做波浪 warp；字与字粘连共享笔画。",
   "colors": [
    {
     "h": "#FF6EC7",
     "name": "熔粉",
     "use": "主环"
    },
    {
     "h": "#FF9A3D",
     "name": "熔橙",
     "use": "次环"
    },
    {
     "h": "#FFCE5C",
     "name": "熔黄",
     "use": "亮环"
    },
    {
     "h": "#1A0E2E",
     "name": "幻夜紫",
     "use": "底"
    }
   ],
   "colorNote": "互补色相邻制造震颤（橙配紫蓝、粉配绿）；饱和度全开；黑紫底托住全部荧光。",
   "type": "文字即图形：可融化、可沿弧排、可镜像对称；可读性可以让步给颤动感（保留一层可读版）。",
   "motion": "涡旋缓慢旋转、色彩相位流动；节奏与音乐同步最佳。",
   "donts": "不要干净利落、不要低饱和、不要现代 UI 控件感。",
   "material": "手绘水彩晕染、丝网印刷颗粒、光油叠印。",
   "best_for": [
    "音乐节",
    "黑胶专辑",
    "亚文化品牌",
    "艺术海报"
   ],
   "avoid_for": [
    "企业产品",
    "无障碍场景",
    "阅读产品"
   ],
   "fp": {
    "圆角": "涡旋",
    "阴影": "无",
    "色数": "互补震动",
    "渐变": "晕染",
    "字体": "融化",
    "对齐": "放射"
   },
   "prompt": "用迷幻设计（Psychedelic）风格设计：深紫底 #1A0E2E 上六圈粗环同心涡旋（熔粉 #FF6EC7、熔橙 #FF9A3D、熔黄 #FFCE5C、绿交替）整体旋转倾斜；标题用融化字体沿波浪排布、字与字粘连；互补色相邻制造视觉震颤；涡旋缓慢旋转如声波。1966 年旧金山的视觉声波。",
   "source": "known",
   "lineage": "Fillmore 海报运动（Wes Wilson/Victor Moscoso 1966-69）设计史；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/psychedelic/psychedelic-1.jpg",
     "page": "https://www.uweb.net.cn/zhishiku/wangyeUIsheji/35277.html",
     "caption": "紫蓝迷幻风 AI 互动企业官网界面（优网 UWEB 知识库）"
    },
    {
     "img": "../assets/cases/psychedelic/psychedelic-2.jpg",
     "page": "https://designbycurio.com/zh/psychedelic-fillmore-mouse-1968",
     "caption": "Read It With Your Herves 迷幻液体字体网页（Curio 样例）"
    },
    {
     "img": "../assets/cases/psychedelic/psychedelic-3.jpg",
     "page": "https://designbycurio.com/zh/psychedelic-haight-1968",
     "caption": "COLORS START SINGING 迷幻风格网页界面（Curio 样例）"
    }
   ],
   "resources": [
    {
     "name": "Monoton 迷幻霓虹线条显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/monoton",
     "type": "字体"
    },
    {
     "name": "Fascinate 迷幻装饰显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/fascinate",
     "type": "字体"
    },
    {
     "name": "Victor Moscoso 迷幻海报风显示字体",
     "url": "https://www.fontspace.com/victor-moscoso-font-f8074",
     "type": "字体"
    }
   ]
  },
  {
   "id": "art-deco",
   "zh": "装饰艺术",
   "en": "Art Deco",
   "family": "postmodern-pop",
   "era": "1920s",
   "mode": "dark",
   "tags": [
    "几何",
    "高对比",
    "渐变"
   ],
   "summary": "机器时代的奢华几何：扇形日出、阶梯轮廓、金黑配色——《了不起的盖茨比》与克莱斯勒大厦的共享语言。它证明了「工业感」也可以珠光宝气。",
   "one": "装饰艺术（Art Deco）：金线扇形从地平线升起——机器时代把奢华做成了几何题。",
   "feel": "华丽、笔直、金光凛然——盖茨比的派对请柬。",
   "cover": {
    "t": "deco",
    "bg": "#141414",
    "fg": "#C9A227",
    "ac": "#D4AF37"
   },
   "visual": "黑底上金色扇形射线从中央圆点向上升起（太阳),两条金横线压底，两侧对称小方块，底部字距拉开的「DECO」。",
   "origin": "1925 巴黎「现代工业与装饰艺术国际博览会」命名；追溯至立体主义几何 + 埃及图坦卡蒙墓（1922 开启的埃及热）；纽约克莱斯勒大厦（1930）与上海和平饭店是建筑巅峰。《了不起的盖茨比》（2013 电影）触发当代复兴。",
   "confuse": [
    {
     "id": "art-nouveau",
     "txt": "新艺术是有机藤蔓（自然曲线）；装饰艺术是机器几何（直线扇形）——字面意思的一字之差"
    },
    {
     "id": "swiss-style",
     "txt": "瑞士的黑金是功能理性；Deco 的金黑是奢华修辞"
    }
   ],
   "structure": "对称放射构图：扇形/阶梯/喷泉图形居中；双线边框、分割的金线；偶用旭日纹底。",
   "fonts": "几何展示衬线（Copperplate/ITC Anna/思源宋 Heavy 大写字距 +4px）；中文用横细竖粗宋体大写风。",
   "colors": [
    {
     "h": "#141414",
     "name": "曜石黑",
     "use": "底"
    },
    {
     "h": "#D4AF37",
     "name": "香槟金",
     "use": "线条图形"
    },
    {
     "h": "#C9A227",
     "name": "古铜金",
     "use": "次级线"
    }
   ],
   "colorNote": "黑金双色即成立（可加象牙白/翡翠绿点缀）；金必须「凉」——香槟金不是土黄。",
   "type": "全大写、字距拉开 4-8px；标题可嵌在双线框中；数字用衬线老式。",
   "motion": "金线描边生长、扇形展开、光泽横向扫过；爵士乐节奏的克制奢华。",
   "donts": "不要圆角、不要鲜艳多彩、不要不对称（对称是 Deco 的礼仪）。",
   "material": "香槟金箔、黑曜石、象牙、丝绒；漆器与玻璃马赛克。",
   "best_for": [
    "酒店餐饮",
    "高端晚会",
    "珠宝腕表",
    "地产项目"
   ],
   "avoid_for": [
    "儿童产品",
    "工具软件"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "金光",
    "色数": "黑金",
    "渐变": "金属光泽",
    "对称": "强制",
    "密度": "中"
   },
   "prompt": "用装饰艺术（Art Deco）风格设计：曜石黑底 #141414，香槟金 #D4AF37 扇形射线从中央圆点对称升起，双线边框与分割线，底部大写衬线字距拉开（DECO 式排印）；金线描边生长与光泽横扫动效。机器时代的奢华几何——盖茨比的派对请柬。",
   "source": "known",
   "lineage": "1925 巴黎博览会命名 + 埃及热/立体主义源流；盖茨比 2013 复兴为通识。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "art-nouveau",
   "case_images": [
    {
     "img": "../assets/cases/art-deco/art-deco-1.jpg",
     "page": "https://designbycurio.com/zh/art-deco-jazz-age",
     "caption": "GOLDEN NOCTURNE 装饰艺术风俱乐部网页（Curio 风格库）"
    },
    {
     "img": "../assets/cases/art-deco/art-deco-2.jpg",
     "page": "https://designbycurio.com/zh/art-deco-jazz-age",
     "caption": "MINT AT NOON 马迈希粉彩装饰艺术网页（Curio 样例）"
    },
    {
     "img": "../assets/cases/art-deco/art-deco-3.jpg",
     "page": "https://designbycurio.com/zh/art-deco-jazz-age",
     "caption": "SEA LIGHT IN CONCRETE 装饰艺术风网页（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "装饰艺术（Art Deco）风格解说（webclips）",
     "url": "https://webclips.jp/design/art-deco/",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "webclips 装饰艺术配色パレット",
     "colors": [
      {
       "h": "#D4AF37",
       "name": "金属金",
       "use": "金色主强调（文中注明为 Web 近似值，真实金属质感需渐变纹理）"
      },
      {
       "h": "#000000",
       "name": "漆黑",
       "use": "对比主底"
      },
      {
       "h": "#FFFFFF",
       "name": "纯白",
       "use": "留白/高光面"
      },
      {
       "h": "#8E2424",
       "name": "深绯红",
       "use": "深红点缀"
      }
     ],
     "src": "doc"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/art-deco/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/art-deco/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Poiret One 装饰艺术几何显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/poiretone",
     "type": "字体"
    },
    {
     "name": "Limelight 装饰艺术戏剧海报字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/limelight",
     "type": "字体"
    }
   ]
  },
  {
   "id": "art-nouveau",
   "zh": "新艺术运动",
   "en": "Art Nouveau",
   "family": "postmodern-pop",
   "era": "1890s",
   "mode": "light",
   "tags": [
    "手绘",
    "有机形状",
    "低饱和"
   ],
   "summary": "自然曲线的黄金年代：藤蔓、花茎、女性的长发都变成建筑的线条——穆夏海报与巴黎地铁入口的美学。装饰艺术的前身，也是一切「有机设计」的曾祖母。",
   "one": "新艺术运动（Art Nouveau）：整栋建筑长出藤蔓——自然曲线统治了一切，连女人的头发都是构图。",
   "feel": "缠绕、优雅、有机呼吸——巴黎地铁口像一株金属植物开着花。",
   "cover": {
    "t": "nouveau",
    "bg": "#F4EFE2",
    "fg": "#4E6E58",
    "ac": "#B8860B"
   },
   "visual": "米纸底：一条深绿藤蔓曲线横贯画面（带着波浪起伏），金色弧线在上方平行流淌，中央一圈藤环抱着一粒金籽，下方金色小波浪线。",
   "origin": "1890s-1910s 欧洲装饰艺术运动（法 Art Nouveau / 德 Jugendstil / 奥分离派）：反学院派历史主义、从自然取形；穆夏（Alphonse Mucha）海报、Hector Guimard 巴黎地铁入口、克里姆特金期为标志。它是对工业革命的抒情回应。",
   "confuse": [
    {
     "id": "art-deco",
     "txt": "儿子革了父亲的命：Nouveau 有机曲线 ↔ Deco 机器直线"
    },
    {
     "id": "psychedelic",
     "txt": "迷幻海报直接抄它的涡旋排版，加上了颜色震动"
    }
   ],
   "structure": "有机框线：藤蔓/花茎做版面边框与分隔；人物（长发女性）与植物缠绕构图；拱形版面。",
   "fonts": "手写感衬线花体（Mucha 字母表一脉）：可配细宋竖排；字距宽松缠花。",
   "colors": [
    {
     "h": "#F4EFE2",
     "name": "米绢",
     "use": "底"
    },
    {
     "h": "#4E6E58",
     "name": "苔绿",
     "use": "藤蔓主色"
    },
    {
     "h": "#B8860B",
     "name": "暗金",
     "use": "花芯与弧线"
    }
   ],
   "colorNote": "低饱和自然色：苔绿、藕荷、麦金；像褪色的蛋彩壁画。",
   "type": "花体大写与细宋竖排混排；文字缠绕在藤蔓间；字距极宽松。",
   "motion": "藤蔓生长、花朵绽放的线性动画；呼吸般缓慢。",
   "donts": "不要直线直角、不要高饱和、不要现代 UI 控件裸奔。",
   "material": "烫金、绢纸、彩绘玻璃、蜻蜓与孔雀羽。",
   "best_for": [
    "茶饮美妆",
    "文化展览",
    "婚礼请柬",
    "书店品牌"
   ],
   "avoid_for": [
    "科技产品",
    "电竞游戏"
   ],
   "fp": {
    "圆角": "有机曲线",
    "阴影": "柔",
    "色数": "3 自然色",
    "渐变": "晕染",
    "线条": "藤蔓描边",
    "密度": "中"
   },
   "prompt": "用新艺术运动（Art Nouveau）风格设计：米绢底 #F4EFE2，苔绿 #4E6E58 藤蔓曲线做版面边框与分隔，暗金 #B8860B 花芯与弧线点缀，中央藤环构图；花体衬线与细宋竖排混排、字距宽松缠绕藤间；藤蔓生长式缓动。1890 年代巴黎的有机曲线——连头发都是构图。",
   "source": "known",
   "lineage": "1890s 欧洲装饰运动史（Mucha/Guimard）为通识；GUI 用例以茶饮美妆品牌为主，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/art-nouveau/art-nouveau-1.jpg",
     "page": "https://webdesign.zondev.top/movements/art-nouveau",
     "caption": "The Gentlewoman 时尚杂志官网（Zondev 新艺术运动网页案例）"
    },
    {
     "img": "../assets/cases/art-nouveau/art-nouveau-2.jpg",
     "page": "https://designbycurio.com/zh/absinthe-art-nouveau-green-1875",
     "caption": "Ornament Grows Green 新艺术植物纹样网页（Curio 样例）"
    },
    {
     "img": "../assets/cases/art-nouveau/art-nouveau-3.jpg",
     "page": "https://webdesign.zondev.top/movements/art-nouveau",
     "caption": "The Gentlewoman 官网文章页（Zondev 案例库）"
    }
   ],
   "references": [
    {
     "title": "新艺术运动（アール・ヌーヴォー）风格解说（webclips）",
     "url": "https://webclips.jp/design/art-nouveau/",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "webclips 新艺术运动配色パレット",
     "colors": [
      {
       "h": "#6D7A48",
       "name": "橄榄绿",
       "use": "植物系灰绿主色（オリーブグリーン）"
      },
      {
       "h": "#C59E5F",
       "name": "芥末金茶",
       "use": "マスタードイエロー 暖调辅色"
      },
      {
       "h": "#E8D4BB",
       "name": "淡粉米白",
       "use": "ペールピンク 浅色底"
      },
      {
       "h": "#B56952",
       "name": "陶土红",
       "use": "テラコッスタ 大地色点缀"
      },
      {
       "h": "#4A3B33",
       "name": "深褐",
       "use": "深色描边/文字"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "Cinzel Decorative 新艺术风装饰大写字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/cinzeldecorative",
     "type": "字体"
    },
    {
     "name": "dafont Art Nouveau 字体合集",
     "url": "https://www.dafont.com/search.php?q=art+nouveau",
     "type": "字体"
    }
   ]
  },
  {
   "id": "pop-art",
   "zh": "波普艺术",
   "en": "Pop Art",
   "family": "postmodern-pop",
   "era": "1960s",
   "mode": "light",
   "tags": [
    "高饱和",
    "高对比",
    "拼贴"
   ],
   "summary": "消费社会的漫画请柬：四色印刷网点、对话气泡、重复的金宝汤罐头。沃霍尔把超市货架搬进美术馆——大众文化第一次理直气壮地成为艺术。",
   "one": "波普艺术（Pop Art）：漫画气泡和印刷网点——超市货架进了美术馆，大众文化第一次当主角。",
   "feel": "响亮、直给、复制粘贴——像流行歌的副歌一样抓耳。",
   "cover": {
    "t": "popart",
    "bg": "#FFE86B",
    "fg": "#141414",
    "ac": "#FF3B30"
   },
   "visual": "黄底黑点网纹上一个大对话气泡：红底白字「POP!」粗黑描边，像漫画分镜里喊出来的一格。",
   "origin": "1950s 英国（Independent Group）发起、1960s 美国爆发：Andy Warhol 金宝汤与玛丽莲梦露丝网印、Roy Lichtenstein 漫画放大、利希滕斯坦的 Ben-Day 网点。它是对抽象表现主义精英化的正面回应。",
   "confuse": [
    {
     "id": "comic-halftone",
     "txt": "漫画网点是它的核心手法；波普还包括丝网复制与消费符号引用"
    }
   ],
   "structure": "漫画分镜语法：网点底 + 粗黑描边气泡/爆炸框 + 大字拟声词（POP!/BANG!）；重复阵列（梦露四联）。",
   "fonts": "漫画大写字（Impact/Bangers）+ 打字机小注；拟声词必粗必斜。",
   "colors": [
    {
     "h": "#FFE86B",
     "name": "漫画黄",
     "use": "网点底"
    },
    {
     "h": "#FF3B30",
     "name": "印刷红",
     "use": "气泡主体"
    },
    {
     "h": "#141414",
     "name": "描边黑",
     "use": "轮廓线"
    }
   ],
   "colorNote": "印刷四色的高饱和演绎：红黄蓝黑；网点（Ben-Day dots）是身份特征。",
   "type": "拟声词超大粗斜；气泡内文字居中；正文可打字机体像注脚。",
   "motion": "气泡弹出、网点滚动、重复阵列依次点亮；利落的「啪」。",
   "donts": "不要低饱和、不要细腻渐变（网点是刻意的）、不要含蓄。",
   "material": "印刷网点、丝网颗粒、漫画裁切、罐头与明星脸。",
   "best_for": [
    "潮流品牌",
    "快闪活动",
    "音乐封面",
    "青年营销"
   ],
   "avoid_for": [
    "奢侈品（除非玩反差）",
    "严肃政务"
   ],
   "fp": {
    "圆角": "气泡",
    "阴影": "硬边",
    "色数": "4 印刷色",
    "渐变": "禁（用网点）",
    "描边": "粗黑必需",
    "密度": "中"
   },
   "prompt": "用波普艺术（Pop Art）风格设计：漫画黄网点底 #FFE86B（Ben-Day 网点），红底白字粗黑描边对话气泡「POP!」 #FF3B30，拟声词超大粗斜；可加重复阵列（丝网印式四联）与打字机注脚；气泡弹出式利落动效。超市货架进了美术馆——响亮直给。",
   "source": "known",
   "lineage": "Warhol/Lichtenstein 1960s 波普运动史；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/pop-art/pop-art-1.jpg",
     "page": "https://warhol-arts.webflow.io/",
     "caption": "Warhol Arts 波普艺术主题网站首页实拍（Webflow 上线站点）"
    },
    {
     "img": "../assets/cases/pop-art/pop-art-2.jpg",
     "page": "https://designbycurio.com/zh/warhol-pop",
     "caption": "Warhol Pop 波普风格界面设计样例（Curio 风格库）"
    }
   ],
   "references": [
    {
     "title": "波普艺术（ポップアート）风格解说（webclips）",
     "url": "https://webclips.jp/design/pop-art/",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "webclips 波普艺术配色パレット",
     "colors": [
      {
       "h": "#FF0000",
       "name": "原色红",
       "use": "主原色（赤）"
      },
      {
       "h": "#FFFF00",
       "name": "原色黄",
       "use": "主原色（黄）"
      },
      {
       "h": "#0000FF",
       "name": "原色蓝",
       "use": "主原色（青）"
      },
      {
       "h": "#000000",
       "name": "描边黑",
       "use": "粗轮廓线"
      },
      {
       "h": "#FFFFFF",
       "name": "留白白",
       "use": "平坦留白底"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "dafont Pop Art 字体合集",
     "url": "https://www.dafont.com/search.php?q=pop+art",
     "type": "字体"
    },
    {
     "name": "Honey Pop Icons 波普风 3D 图标包（Figma）",
     "url": "https://www.figma.com/community/file/1534842546970716026/honey-pop-icons-3d-pack",
     "type": "图标"
    }
   ]
  },
  {
   "id": "retro-70s",
   "zh": "复古 70s",
   "en": "Retro 70s / Groovy",
   "family": "postmodern-pop",
   "era": "1970s",
   "mode": "light",
   "tags": [
    "低饱和",
    "渐变",
    "有机形状"
   ],
   "summary": "染布与圆角的十年：大地色波浪条纹、蘑菇棕橘、浑圆字体——嬉皮士文化的家居余温。今天的咖啡店与播客封面集体回到 1974 年。",
   "one": "复古 70s（Retro 70s / Groovy）：大地色波浪一层叠一层——嬉皮年代散场后，地毯和墙纸留了下来。",
   "feel": "温吞、慵懒、微微的吸铁石味——老式旅行车后座看出去的公路。",
   "cover": {
    "t": "retro70",
    "bg": "#F6E7C8",
    "fg": "#8C4A2F",
    "ac": "#E07B39",
    "x2": "#F2B705",
    "x3": "#C8553D"
   },
   "visual": "奶油底上五条波浪色带（橘、棕、芥末黄、赭红、深棕）层层叠下，像晒旧的窗帘或70年代旅行海报的地平线。",
   "origin": "1970s 民俗波西米亚审美（Biba、Marimekko 面料、VW Bus 涂装）；「Groovy」复兴由 2015 年起咖啡品牌与播客封面带动，与「中古现代」共享色板但更柔软更图案化。",
   "confuse": [
    {
     "id": "mid-century",
     "txt": "中古现代是 50s 的几何理性；复古 70s 是 70s 的有机柔软"
    },
    {
     "id": "solarpunk",
     "txt": "太阳能朋克借用了它的暖色板，但多了未来叙事"
    }
   ],
   "structure": "波浪层叠横带（5-6 层渐变色）；拱门形容器（70s 家具轮廓）；圆形太阳与彩虹弧常见。",
   "fonts": "浑圆几何无衬线（ITC Bauhaus / Cooper Black / 思源黑体 Heavy 圆变）；字要「胖」。",
   "colors": [
    {
     "h": "#E07B39",
     "name": "烤橘",
     "use": "主带"
    },
    {
     "h": "#C8553D",
     "name": "赭红",
     "use": "次带"
    },
    {
     "h": "#F2B705",
     "name": "芥末黄",
     "use": "亮带"
    },
    {
     "h": "#8C4A2F",
     "name": "蘑菇棕",
     "use": "文字"
    }
   ],
   "colorNote": "大地色系全家桶：橘棕黄+奶油底；饱和度像晒旧的海报；禁冷荧光。",
   "type": "胖圆字体大写；行距紧凑；可配手写体点缀。",
   "motion": "波浪缓慢起伏、色带横向滑动；黑胶唱片旋转点缀。",
   "donts": "不要锐利直角、不要冷色、不要留白过多（70s 喜欢满）。",
   "material": "织物纹理、木纹、琥珀玻璃、陶器。",
   "best_for": [
    "咖啡烘焙",
    "播客节目",
    "复古服饰",
    "黑胶唱片店"
   ],
   "avoid_for": [
    "硬科技",
    "金融"
   ],
   "fp": {
    "圆角": "拱形",
    "阴影": "柔",
    "色数": "4-5 大地色",
    "渐变": "带间过渡",
    "波带": "签名构图",
    "密度": "满"
   },
   "prompt": "用复古 70s（Retro 70s / Groovy）风格设计：奶油底 #F6E7C8 上五层波浪色带（烤橘 #E07B39、赭红 #C8553D、芥末黄 #F2B705、蘑菇棕 #8C4A2F），拱门形容器，胖圆字体（Cooper Black 一脉）大写；波浪缓慢起伏动效。嬉皮年代的柔软余温——老旅行车后座的公路风景。",
   "source": "known",
   "lineage": "1970s 民俗审美与 2015 后咖啡/播客复兴；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "mid-century",
   "case_images": [
    {
     "img": "../assets/cases/retro-70s/retro-70s-1.jpg",
     "page": "https://www.framer.com/marketplace/templates/groove-studio/",
     "caption": "Groove Studio 复古 70s Groovy 风格网站模板（Framer 模板市场）"
    },
    {
     "img": "../assets/cases/retro-70s/retro-70s-2.jpg",
     "page": "https://designbycurio.com/zh/fijian-bula-floral-shirt-1970s",
     "caption": "Lagoon Bloom 复古 70s 花卉风网页界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "Portfoglio — Made in Webflow 复古作品集网站",
     "url": "https://webflow.com/made-in-webflow/website/portfoglio-1e7608",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Shrikhand 70s 果汁感显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/shrikhand",
     "type": "字体"
    },
    {
     "name": "Sendential 免费复古 Webflow 模板",
     "url": "https://webflow.com/made-in-webflow/website/sendential-free-vintage-webflow-template",
     "type": "模板"
    },
    {
     "name": "Portfoglio 复古作品集 Webflow 模板",
     "url": "https://webflow.com/made-in-webflow/website/portfoglio-1e7608",
     "type": "模板"
    }
   ]
  },
  {
   "id": "risograph",
   "zh": "Riso 印刷风",
   "en": "Risograph",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "高饱和",
    "拼贴",
    "手绘"
   ],
   "summary": "误印成艺术：双色套印的错位、滚筒颗粒、半透明叠色——日本理想科学工业的速印机在独立设计圈变成美学。荧光粉与蓝叠出的那块「错误的紫色」是它的签名。",
   "one": "Riso 印刷风（Risograph）：双色套印错出第三种颜色——滚筒的误差，是它最好看的部分。",
   "feel": "颗粒、鲜活、手工的工业感——像地下乐队的限量海报。",
   "cover": {
    "t": "riso",
    "bg": "#FDF8F0",
    "fg": "#2B4FD8",
    "ac": "#FF48B0"
   },
   "visual": "米纸底：荧光粉大圆与宝蓝大圆错位叠印（交叠处成了深紫），下方两条不同色的字带，纸面散着滚筒颗粒点。",
   "origin": "理想科学 1986 年推出 RisoGRAPH 速印机（学校/教会用），2000s 末被独立设计工作室（Ditto Press 等）发掘：专色荧光墨（荧光粉/蓝/金）、套印错位、纸张透印都成了语言。中文设计圈 2018 年后随独立出版兴起。",
   "confuse": [
    {
     "id": "pop-art",
     "txt": "波普的网点是商业印刷的精准；riso 的颗粒与错位是故意的误差"
    }
   ],
   "structure": "双色专色叠印：两个大形状错位叠色 + 颗粒纹理 + 简单字条；单张像海报，成组像 zine。",
   "fonts": "任何字体都可以被「印刷化」：加颗粒、限制成两个专色；粗衬线与几何无衬线常见。",
   "colors": [
    {
     "h": "#FF48B0",
     "name": "荧光粉",
     "use": "专色一"
    },
    {
     "h": "#2B4FD8",
     "name": "宝蓝",
     "use": "专色二"
    },
    {
     "h": "#FDF8F0",
     "name": "米纸",
     "use": "底"
    }
   ],
   "colorNote": "两三个荧光专色 + 叠色（粉+蓝=深紫）；专色是半透明的，重叠即新色。",
   "type": "文字作为专色层参与套印（可错位重影）；小字用单色保读。",
   "motion": "两层形状缓慢错位再重合（模拟套印对位）；颗粒不变。",
   "donts": "不要超过三个专色、不要渐变（riso 印不出渐变，只能网点模拟）、不要精细阴影。",
   "material": "孔版印刷颗粒、透印纸背、装订线、裁切标记。",
   "best_for": [
    "独立出版",
    "音乐海报",
    "文创小店",
    "展览视觉"
   ],
   "avoid_for": [
    "需要精确品牌色的场合",
    "超小字排版"
   ],
   "fp": {
    "圆角": "无定",
    "阴影": "无",
    "色数": "2-3 专色",
    "渐变": "禁（网点模拟）",
    "颗粒": "滚筒必需",
    "套印": "错位签名"
   },
   "prompt": "用 Riso 印刷风设计：米纸底 #FDF8F0，荧光粉 #FF48B0 与宝蓝 #2B4FD8 两个半透明专色大形状错位叠印（交叠处呈深紫），滚筒颗粒质感铺满，文字作为专色层参与套印可轻微重影；套印对位缓缓错动再重合的动效。误印的艺术——误差是它最好看的部分。",
   "source": "known",
   "lineage": "RisoGRAPH 速印机（1986）与独立出版复兴；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/risograph/risograph-1.jpg",
     "page": "https://studio.swiperjs.com/templates/riso-zine",
     "caption": "Riso Zine 复古孔版印刷风网页模板（Swiper Studio 模板）"
    },
    {
     "img": "../assets/cases/risograph/risograph-2.jpg",
     "page": "https://designbycurio.com/zh/risograph-print-2010s",
     "caption": "ZINE 04 Riso 印刷风网页界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "Risograph 风格网站 DESIGN.md（GitHub）",
     "url": "https://github.com/ewanc26/website/blob/main/DESIGN.md",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "riso-colors Riso 专色色库",
     "url": "https://github.com/mattdesl/riso-colors",
     "type": "素材"
    },
    {
     "name": "Grainy Gradients 颗粒噪点渐变技法与生成器",
     "url": "https://css-tricks.com/grainy-gradients/",
     "type": "工具"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/risograph/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/risograph/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "collage",
   "zh": "拼贴",
   "en": "Collage",
   "family": "postmodern-pop",
   "era": "1910s",
   "mode": "light",
   "tags": [
    "拼贴",
    "手绘",
    "高对比"
   ],
   "summary": "从不同世界撕来的纸片拼成一个新世界：报纸、照片、布料、票根——立体主义发明的语法，今天仍是信息密度最高的叙事方式。",
   "one": "拼贴（Collage）：从五个世界撕来的纸片讲一个故事——立体主义发明的剪贴魔法。",
   "feel": "层叠、交错、来自不同时空——每块碎片都带着别处的边。",
   "cover": {
    "t": "collage",
    "bg": "#F0EDE6",
    "fg": "#141414",
    "ac": "#E8542A",
    "x2": "#F2E9D8",
    "x3": "#0E7490"
   },
   "visual": "纸底上三张歪斜的纸片互相压叠：橘红块（虚线裁切痕）、米纸块（带三行文字）、青色小条；一条虚线像裁切路径横过。",
   "origin": "1912 年毕加索《有藤椅的静物》贴上真藤席布——综合立体主义开启拼贴；达达（Hannah Höch 的政治剪贴）、Matisse 晚年剪纸、《滚石》杂志封面给它持续续命。数字时代 Photoshop 图层即拼贴。",
   "confuse": [
    {
     "id": "dada",
     "txt": "达达拼贴为政治虚无；广义拼贴是中性手法，可讲任何故事"
    },
    {
     "id": "gen-z-chaos",
     "txt": "混乱美学堆的是网络素材；经典拼贴用的是纸与印刷品"
    }
   ],
   "structure": "图层叠压：底纸 + 2-4 张歪斜纸片（带裁切痕/胶带/订书钉）+ 手写批注；碎片边缘要「撕」不要「切」。",
   "fonts": "碎片自带字体（报纸/杂志/票据），标题手写或盖章。",
   "colors": [
    {
     "h": "#F0EDE6",
     "name": "底纸灰",
     "use": "衬底"
    },
    {
     "h": "#E8542A",
     "name": "碎纸橘红",
     "use": "主碎片"
    },
    {
     "h": "#0E7490",
     "name": "裁切青",
     "use": "点缀碎片"
    }
   ],
   "colorNote": "碎片颜色来自「剪来的」印刷品：做旧纸色 + 少量高饱和印刷色块。",
   "type": "混排即正义：每个碎片一种字体；批注手写斜插。",
   "motion": "碎片依次「贴上」（微旋转落定）；纸边轻颤。",
   "donts": "不要对齐、不要统一色调（拼贴要有时空的杂）、不要高清无缝（要看得见撕痕）。",
   "material": "旧报纸、车票、布样、照片撕角、胶带、订书钉。",
   "best_for": [
    "杂志封面",
    "纪录片海报",
    "旅行日志",
    "乐队专辑"
   ],
   "avoid_for": [
    "极简品牌",
    "数据产品"
   ],
   "fp": {
    "圆角": "纸片自定",
    "阴影": "纸边微影",
    "色数": "碎片决定",
    "渐变": "无",
    "层次": "3 层起",
    "边缘": "撕痕必需"
   },
   "prompt": "用拼贴（Collage）手法设计：底纸 #F0EDE6 上 2-4 张歪斜纸片层叠（橘红 #E8542A 主碎片带虚线裁切痕、旧报纸碎片、青色小条），边缘要撕痕不要直切，胶带/订书钉固定，手写批注斜插；每碎片一种字体；碎片依次贴上落定的动效。从五个世界撕来的纸片讲一个故事。",
   "source": "known",
   "lineage": "综合立体主义（1912 毕加索）起源；数字图层为当代延续，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "dada",
   "case_images": [
    {
     "img": "../assets/cases/collage/collage-1.jpg",
     "page": "https://designmodo.com/scrapbook-website-design/",
     "caption": "BRAINSTORMING 手账拼贴风网页设计（DesignModo 拼贴专题案例）"
    },
    {
     "img": "../assets/cases/collage/collage-2.jpg",
     "page": "https://www.framer.com/community/gallery/hi-6-scrapbook/",
     "caption": "hi, 6 Scrapbook 拼贴剪报风网页（Framer 精选画廊）"
    },
    {
     "img": "../assets/cases/collage/collage-3.jpg",
     "page": "https://www.cameronsworld.net/",
     "caption": "Cameron's World 千禧网络拼贴网站首页实拍"
    }
   ],
   "resources": [
    {
     "name": "爱给网拼贴免扣素材库",
     "url": "https://www.aigei.com/s?q=%E6%8B%BC%E8%B4%B4",
     "type": "素材"
    },
    {
     "name": "Figma Community collage 文件搜索",
     "url": "https://www.figma.com/community/search?resource_type=files&query=collage",
     "type": "Figma Kit"
    }
   ]
  },
  {
   "id": "dada",
   "zh": "达达主义",
   "en": "Dada",
   "family": "postmodern-pop",
   "era": "1910s",
   "mode": "light",
   "tags": [
    "拼贴",
    "高对比"
   ],
   "summary": "艺术史上最著名的「无意义」：一战废墟里一群艺术家宣布现有秩序全部无效——随机排字、政治剪贴、荒诞集会。它什么都没建，却撼动了一切后来的反叛。",
   "one": "达达（Dada）：随机把字母扔在纸上——战争把世界撕碎了，他们决定艺术也不装了。",
   "feel": "荒诞、锋利、虚无的旺盛生命力——一场用剪贴进行的起义。",
   "cover": {
    "t": "dada",
    "bg": "#F2F0EA",
    "fg": "#141414",
    "ac": "#C8102E"
   },
   "visual": "米纸底上四个字母「DADA」各自不同字体不同角度散落（衬线、黑体、打字机、斜体），一条歪线穿过，打字机小字「dada has no meaning」，一个空圆圈收尾。",
   "origin": "1916 年苏黎世伏尔泰酒馆（雨果·鲍尔、特里斯坦·查拉）发起，名字从词典里随机戳中（法语意为一匹小木马）；Hannah Höch 的剪贴政治讽刺与杜尚的小便池是高峰。「反艺术」本身成了 20 世纪最有影响力的艺术观念。",
   "confuse": [
    {
     "id": "collage",
     "txt": "拼贴是手法；达达是拿着这个手法的虚无主义立场"
    },
    {
     "id": "swiss-punk",
     "txt": "瑞士朋克解构排版仍有理性内核；达达连内核都嘲讽"
    }
   ],
   "structure": "随机散布：字母/图像碎片按「偶然法则」落位（掷骰子/剪纸随机）；文本片段像新闻标题一样互相冲突。",
   "fonts": "每个元素换一种字体：衬线、黑体、打字机、手写——不统一是纲领。",
   "colors": [
    {
     "h": "#141414",
     "name": "报纸黑",
     "use": "主要元素"
    },
    {
     "h": "#C8102E",
     "name": "宣言红",
     "use": "偶发强调"
    },
    {
     "h": "#F2F0EA",
     "name": "新闻纸",
     "use": "底"
    }
   ],
   "colorNote": "新闻纸黑白 + 一抹宣言红；彩色是资产阶级的装饰，达达不要。",
   "type": "字体即政治：混排、旋转、撕切；文本可无语法但要有锋利感。",
   "motion": "元素随机跳位、字体闪烁切换；荒诞的机械感。",
   "donts": "不要和谐统一、不要美（美是它攻击的对象）、但也不要真的乱码——荒诞要有出处。",
   "material": "报纸剪字、照片碎片、票据、会议记录残片。",
   "best_for": [
    "文化批评",
    "艺术展览",
    "先锋音乐",
    "讽刺内容"
   ],
   "avoid_for": [
    "商业推广（气质相克）",
    "儿童"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "无",
    "色数": "黑白红",
    "渐变": "禁",
    "对齐": "反随机有意图",
    "字体": "全混排"
   },
   "prompt": "用达达主义（Dada）风格设计：新闻纸底 #F2F0EA，标题字母各自不同字体不同角度散落（衬线/黑体/打字机/斜体混排如 DADA），打字机小字给出无意义宣言，一条歪线与空圆圈做构图锚点；黑白 + 宣言红 #C8102E 三色止步；元素随机跳位动效。1916 年的虚无起义——荒诞要有锋利感，不是真的乱码。",
   "source": "known",
   "lineage": "1916 苏黎世伏尔泰酒馆起源与 Hannah Höch 剪贴；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/dada/dada-1.jpg",
     "page": "https://www.commarts.com/project/24668/dada-data",
     "caption": "DADA DATA 达达主义网络艺术项目界面（Communication Arts 案例）"
    },
    {
     "img": "../assets/cases/dada/dada-2.jpg",
     "page": "https://www.commarts.com/project/24668/dada-data",
     "caption": "DADA DATA 拼贴叙事网页界面（Communication Arts）"
    },
    {
     "img": "../assets/cases/dada/dada-3.jpg",
     "page": "https://designbycurio.com/zh/dadaism-zurich-1916",
     "caption": "CUT THE ORDER 达达主义风网页界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "Dada 网页设计运动（Zondev）",
     "url": "https://webdesign.zondev.top/movements/dada",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "dafont Ransom 勒索信拼贴字体合集",
     "url": "https://www.dafont.com/search.php?q=ransom",
     "type": "字体"
    },
    {
     "name": "FontSpace Dada 字体搜索",
     "url": "https://www.fontspace.com/search?q=dada",
     "type": "字体"
    }
   ]
  },
  {
   "id": "handcrafted",
   "zh": "手作质感",
   "en": "Handcrafted / Artisanal",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "手绘",
    "低饱和",
    "大量留白"
   ],
   "summary": "「这是人做的」的视觉证明：牛皮纸、麻绳、手写体、不完美的印章和线迹。独立咖啡与手作品牌的通用语言——用粗糙对抗工业的完美。",
   "one": "手作质感（Handcrafted / Artisanal）：牛皮纸加麻绳加手写标签——不完美，所以是人做的。",
   "feel": "温厚、诚实、有指纹——像收到一封认真包过的包裹。",
   "cover": {
    "t": "handmade",
    "bg": "#F5EFE3",
    "fg": "#5C4B37",
    "ac": "#C0562F",
    "x2": "#D9C7A7"
   },
   "visual": "牛皮纸卡片上：两行手缝虚线、两颗布扣（一红一棕）用线钉着、手写体「made by hand」，角上一枚小贴纸翘边。",
   "origin": "2010s 「工匠运动」（craft movement）在消费品牌（星巴克 reserves、无数精酿啤酒）与独立设计中的视觉化：Kraft paper、letterpress 压印、蜡封、手写标签。中文语境的「手作」经济同频。",
   "confuse": [
    {
     "id": "japandi",
     "txt": "Japandi 更精致克制；手作更粗粝随性，允许歪斜"
    },
    {
     "id": "punk-zine",
     "txt": "Zine 是地下的愤怒；手作是温和的诚意"
    }
   ],
   "structure": "纸品包装逻辑：牛皮纸/麻布底 + 手缝虚线 + 印章标签 + 麻绳结；留白自然（像纸的呼吸）。",
   "fonts": "手写体（Caveat/站酷快乐体）+ letterpress 衬线 + 打字机；字要「盖」上去有压痕感。",
   "colors": [
    {
     "h": "#F5EFE3",
     "name": "牛皮米",
     "use": "底"
    },
    {
     "h": "#5C4B37",
     "name": "深棕",
     "use": "文字与线迹"
    },
    {
     "h": "#C0562F",
     "name": "陶红",
     "use": "印章与布扣"
    }
   ],
   "colorNote": "天然材质色：牛皮、亚麻、陶土；一切低饱和带灰度，像被太阳晒过。",
   "type": "手写体标题可微斜；正文打字机体；印章文字反白。",
   "motion": "纸边轻颤、印章「盖下」的顿挫、线迹逐针缝出。",
   "donts": "不要数码完美（渐变/锐利阴影）、不要高饱和、不要机械对齐到像素级。",
   "material": "牛皮纸、麻布、蜡封、麻绳、木质印章、干花。",
   "best_for": [
    "咖啡烘焙",
    "手作品牌",
    "烘焙坊",
    "文创杂货"
   ],
   "avoid_for": [
    "科技公司",
    "电竞"
   ],
   "fp": {
    "圆角": "纸边",
    "阴影": "压痕",
    "色数": "3-4 天然色",
    "渐变": "禁",
    "线迹": "虚线缝线签名",
    "密度": "低"
   },
   "prompt": "用手作质感（Handcrafted）风格设计：牛皮米底 #F5EFE3，深棕 #5C4B37 手缝虚线与打字机体文字，手写体标题微斜带压痕感，陶红 #C0562F 印章与布扣点缀，麻绳结与牛皮纸翘边细节；印章「盖下」顿挫与线迹逐针缝出动效。不完美，所以是人做的。",
   "source": "known",
   "lineage": "2010s 工匠运动消费美学；letterpress 复兴关联；待核验。",
   "gui_tier": "na",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/handcrafted/handcrafted-1.jpg",
     "page": "https://www.commarts.com/webpicks/lusano",
     "caption": "Lusano 手作陶艺品牌网页（Communication Arts 精选）"
    },
    {
     "img": "../assets/cases/handcrafted/handcrafted-2.jpg",
     "page": "https://www.commarts.com/webpicks/lusano",
     "caption": "Lusano 手作产品陈列网页（Communication Arts）"
    },
    {
     "img": "../assets/cases/handcrafted/handcrafted-3.jpg",
     "page": "https://cizoo.com/works/chang-ying-webdesign-cizoo/",
     "caption": "長櫻 Chang Ying 手作品牌官网（Cizoo 设计工作室）"
    }
   ],
   "references": [
    {
     "title": "2025 Design Trend: Sketchbook（Squarespace 官方博客）",
     "url": "https://pros.squarespace.com/blog/sketchbook-design-trend",
     "type": "article"
    },
    {
     "title": "SEATED: A Digital Experience With Texture and Taste（Abduzeedo）",
     "url": "https://abduzeedo.com/built-nothing-seated-serves-digital-experience-texture-and-taste",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Rough.js 手绘风图形库",
     "url": "https://github.com/rough-stuff/rough",
     "type": "组件库"
    },
    {
     "name": "Wired Elements 手绘风 UI 组件",
     "url": "https://github.com/rough-stuff/wired-elements",
     "type": "组件库"
    },
    {
     "name": "Excalidraw 开源手绘风白板",
     "url": "https://github.com/excalidraw/excalidraw",
     "type": "工具"
    },
    {
     "name": "Caveat 手写风格字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/caveat",
     "type": "字体"
    }
   ]
  },
  {
   "id": "papercut",
   "zh": "剪纸风",
   "en": "Papercut / Layered Paper",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "高饱和",
    "3D 质感",
    "有机形状"
   ],
   "summary": "纸叠出的景深：一层层彩色剪纸前后错开，光影落在纸边——儿童绘本与节庆品牌的挚爱。中国的窗花与西方纸艺在这里相遇。",
   "one": "剪纸风（Papercut）：一层层彩纸叠出山谷和太阳——光影落在纸边，世界厚了起来。",
   "feel": "层叠、明亮、手心的温度——翻开立体书的第一页。",
   "cover": {
    "t": "papercut",
    "bg": "#FDF6EC",
    "fg": "#31456A",
    "ac": "#FF6B4A",
    "x2": "#FFC93C",
    "x3": "#FF8A5C",
    "x4": "#7FB069"
   },
   "visual": "米白底上三层波浪剪纸山（橘红、明黄、深蓝）前后错开带着纸边阴影，一朵橘色剪纸太阳、一颗绿色剪纸果，边缘有细纸纹。",
   "origin": "西方 layered paper craft（Maud Vantours、Bomboland 工作室）与东方剪纸传统（中国窗花、日本切り絵）在 2010s UI 插画合流；Google Doodles 与儿童教育 App 大量使用。扁平插画之后「厚度感」的代表。",
   "confuse": [
    {
     "id": "origami",
     "txt": "折纸是折叠成型；剪纸是层叠剪切——一个靠折痕一个靠刀"
    }
   ],
   "structure": "景深层叠：3-5 层剪纸形（波浪山/云/人物）前后错位，层间投影 + 纸边高光；边缘可留白纸芯。",
   "fonts": "圆润无衬线或剪纸风手写体；文字也可「剪」出来（纸条拼字）。",
   "colors": [
    {
     "h": "#FF6B4A",
     "name": "珊瑚橘",
     "use": "主层"
    },
    {
     "h": "#FFC93C",
     "name": "奶黄",
     "use": "次层"
    },
    {
     "h": "#31456A",
     "name": "靛蓝",
     "use": "前景层"
    },
    {
     "h": "#FDF6EC",
     "name": "米白",
     "use": "底纸"
    }
   ],
   "colorNote": "高明度彩纸色 4-6 层；层间色相跳跃制造景深；纸边可露白色纸芯。",
   "type": "标题可用「纸条拼字」；正文圆润短句；数字像贴纸。",
   "motion": "各层轻浮动（视差）、新层从底部滑入、纸张翻动阴影变化。",
   "donts": "不要锐利金属光、不要透明渐变（纸不透明）、不要超过 6 层（会糊）。",
   "material": "彩纸纹理、刀口白边、纸纤维侧面光。",
   "best_for": [
    "儿童教育",
    "节庆活动",
    "绘本应用",
    "文化品牌"
   ],
   "avoid_for": [
    "暗黑题材",
    "硬核科技"
   ],
   "fp": {
    "圆角": "纸形",
    "阴影": "层间投影",
    "色数": "4-6 彩纸",
    "渐变": "禁",
    "层次": "3-5 层",
    "质感": "纸边光"
   },
   "prompt": "用剪纸风（Papercut）风格设计：米白底 #FDF6EC 上 3-5 层波浪剪纸（珊瑚橘 #FF6B4A、奶黄 #FFC93C、靛蓝 #31456A）前后错开，层间投影 + 纸边白色纸芯与细纹理，剪纸太阳与云朵；各层轻浮动视差、纸张翻动阴影变化。翻开立体书的第一页——世界厚了起来。",
   "source": "known",
   "lineage": "西方 layered paper craft 与东方剪纸传统合流（2010s UI 插画）；待核验。",
   "gui_tier": "na",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/papercut/papercut-1.jpg",
     "page": "https://designbycurio.com/zh/jewish-papercut-mizrah",
     "caption": "Symmetry as Devotion 剪纸对称风网页界面（Curio 样例）"
    },
    {
     "img": "../assets/cases/papercut/papercut-2.jpg",
     "page": "https://designbycurio.com/zh/chinese-jianzhi-paper-cutting",
     "caption": "福字剪纸风节日网页界面（Curio 样例）"
    },
    {
     "img": "../assets/cases/papercut/papercut-3.jpg",
     "page": "https://designbycurio.com/zh/polish-wycinanki-paper-cut-folk",
     "caption": "Scissors Make Sunlight 剪纸分层风游戏网页（Curio 样例）"
    }
   ],
   "resources": [
    {
     "name": "CSS-Tricks Stacked Paper 堆叠纸张效果",
     "url": "https://css-tricks.com/snippets/css/stack-of-paper/",
     "type": "组件库"
    },
    {
     "name": "爱给网剪纸免扣素材",
     "url": "https://www.aigei.com/s?q=%E5%89%AA%E7%BA%B8",
     "type": "素材"
    }
   ]
  },
  {
   "id": "origami",
   "zh": "折纸风",
   "en": "Origami",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "几何",
    "渐变",
    "低饱和"
   ],
   "summary": "折叠的几何学：一张纸不加剪裁，靠折痕变出千鹤与飞船——UI 里它是「轻量的立体感」：低多边形棱面、清晰的折线、克制的渐变。初创公司 Logo 收割机。",
   "one": "折纸风（Origami）：一纸不剪，千折成鹤——界面的立体感全靠折痕与棱面。",
   "feel": "精密、轻盈、智力游戏——一张纸的无限可能。",
   "cover": {
    "t": "origami",
    "bg": "#F2F4F8",
    "fg": "#4A6FA5",
    "ac": "#E8A87C",
    "x2": "#F2B705",
    "x3": "#0E7490"
   },
   "visual": "浅灰蓝底上四块三角形纸面拼成一只抽象千鹤（蓝、黄、橘、青各一面），折线留白分隔，折痕用虚线点缀在外围。",
   "origin": "折纸千年传统（日本江户规范化）+ 1990s 折纸数学（树理论）+ 2010s 低多边形（low-poly）UI 插画潮三重来源；Dropbox（2017 品牌升级）、各类金融科技 logo 是其数字形态代表。",
   "confuse": [
    {
     "id": "low-poly",
     "txt": "低多边形是 3D 渲染术语，棱面来自建模；折纸的棱面来自折痕，必带折线语言"
    }
   ],
   "structure": "棱面拼形：多边形面块拼成主体，面与面以明度差区分光照方向；折线（山折/谷折）虚线做辅助语言。",
   "fonts": "几何无衬线（思源黑体/Inter）——像折痕一样直；字重 500-700。",
   "colors": [
    {
     "h": "#4A6FA5",
     "name": "折纸蓝",
     "use": "主面"
    },
    {
     "h": "#E8A87C",
     "name": "暖橘",
     "use": "受光面"
    },
    {
     "h": "#F2B705",
     "name": "明黄",
     "use": "点缀面"
    },
    {
     "h": "#F2F4F8",
     "name": "纸灰白",
     "use": "底"
    }
   ],
   "colorNote": "同一形体 2-4 个明度面（受光/背光/侧光）；色彩干净、饱和度中低；棱面间的明度差就是光影。",
   "type": "左对齐利落排版；标题字重 700 像折痕一样果断。",
   "motion": "折纸展开/合拢（面块以折线为轴翻转）；页面切换像翻折。",
   "donts": "不要曲面（纸不能弯）、不要纹理（纸是干净的）、不要渐变跨面（每面单色）。",
   "material": "和纸/艺术纸的低纹理；光影只靠面块明度。",
   "best_for": [
    "金融科技 logo",
    "初创品牌",
    "知识工具",
    "航空物流"
   ],
   "avoid_for": [
    "儿童嬉闹场景",
    "派对娱乐"
   ],
   "fp": {
    "圆角": "0（棱面）",
    "阴影": "面块明度差",
    "色数": "3-4 干净色",
    "渐变": "禁（面内）",
    "折线": "必需语言",
    "密度": "低"
   },
   "prompt": "用折纸风（Origami）风格设计：纸灰白底 #F2F4F8，多边形棱面拼成主体（折纸蓝 #4A6FA5 主面、暖橘 #E8A87C 受光面、明黄 #F2B705 点缀面），面间以明度差表达光照，山折谷折虚线做辅助语言；几何无衬线 700 字重；翻折展开动效（面以折线为轴翻转），面内禁渐变。一纸不剪，千折成鹤。",
   "source": "known",
   "lineage": "折纸传统 + 折纸数学（树理论）+ low-poly UI 潮合流；Dropbox 2017 品牌关联；待核验。",
   "gui_tier": "na",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/origami/origami-1.jpg",
     "page": "https://designbycurio.com/zh/origami-folded-paper",
     "caption": "Shadow Draws Form 折纸展开图风格网页（Curio 样例）"
    },
    {
     "img": "../assets/cases/origami/origami-2.jpg",
     "page": "https://designbycurio.com/zh/origami-crease-pattern",
     "caption": "Fold Before Form 折纸肌理网页界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "Why we built a healthcare website out of folded paper（Hooman）",
     "url": "https://hooman.com/blogs/why-we-built-a-healthcare-website-out-of-folded-paper",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Origami Icons 免费折纸图标包",
     "url": "https://freeassets.org/graphics/icons/origami-icons/",
     "type": "图标"
    },
    {
     "name": "爱给网折纸素材",
     "url": "https://www.aigei.com/s?q=%E6%8A%98%E7%BA%B8",
     "type": "素材"
    }
   ]
  },
  {
   "id": "street-graffiti",
   "zh": "街头涂鸦",
   "en": "Street Graffiti",
   "family": "postmodern-pop",
   "era": "1980s",
   "mode": "dark",
   "tags": [
    "手绘",
    "高饱和",
    "拼贴"
   ],
   "summary": "从地铁车厢到全球街头的喷漆语言：手写 tag、喷漆晕边、滴流、双层描边。它把署名变成艺术形式——嘻哈文化四大元素里最视觉的那一支。",
   "one": "街头涂鸦（Street Graffiti）：喷漆罐写出的花体签名——城市墙面上的手写光。",
   "feel": "野生、张扬、带漆味——字像活的，在墙上流下来。",
   "cover": {
    "t": "graffiti",
    "bg": "#3A3A3E",
    "fg": "#E8E4DA",
    "ac": "#FF5DA2",
    "x2": "#7FE3D4"
   },
   "visual": "水泥灰墙上一笔荧光粉的草写「Vibe」，黑细描边勾轮廓，右侧一漆滴正往下流，两条薄荷绿漆痕和一条半透明滚筒印。",
   "origin": "1960s 费城/纽约 tag 兴起，1970s 布朗克斯 subway writing 爆发（Keith Haring、Basquiat 从中走出美术馆）；嘻哈四大元素（MC/DJ/Breaking/Writing）之一。中文语境随街舞节目与国潮品牌大量引用。",
   "confuse": [
    {
     "id": "punk-zine",
     "txt": "Zine 是印刷DIY；涂鸦是墙面喷绘——工具与场地都不同"
    },
    {
     "id": "acid-graphics",
     "txt": "酸性多在屏幕里做液态；涂鸦的滴流是真实重力的"
    }
   ],
   "structure": "墙面构图：主体 tag 居中或倾斜，配漆滴、喷晕（overspray）、贴纸与滚筒印层；背景保留墙体质感。",
   "fonts": "手写花体 tag（Throw-up/Wildstyle 谱系）：Brush Script 类 + 粗马克笔体；字必须连笔流动。",
   "colors": [
    {
     "h": "#FF5DA2",
     "name": "喷漆粉",
     "use": "主 tag"
    },
    {
     "h": "#7FE3D4",
     "name": "薄荷喷",
     "use": "副漆痕"
    },
    {
     "h": "#3A3A3E",
     "name": "水泥灰",
     "use": "墙面"
    }
   ],
   "colorNote": "喷漆荧光色在灰墙上最响；黑描边让花体在花哨里立得住；漆滴同色。",
   "type": "字是主角：连笔、倾斜、可加箭头尾巴；副文字用模板喷字（stencil）。",
   "motion": "笔画按真实运笔顺序「喷」出；漆滴缓慢滑落。",
   "donts": "不要笔直对称、不要干净底色（墙必须有质感）、不要细字重。",
   "material": "水泥/砖墙纹理、喷漆晕、滴流、贴纸层、滚筒印。",
   "best_for": [
    "街舞嘻哈",
    "滑板品牌",
    "球鞋文化",
    "青年活动"
   ],
   "avoid_for": [
    "金融政务",
    "奢侈品正装线"
   ],
   "fp": {
    "圆角": "笔触",
    "阴影": "喷晕",
    "色数": "2-3 荧光漆",
    "渐变": "喷晕",
    "字体": "手写连笔",
    "底": "墙纹必需"
   },
   "prompt": "用街头涂鸦（Street Graffiti）风格设计：水泥灰墙 #3A3A3E，荧光粉 #FF5DA2 手写连笔 tag 主体带黑细描边，漆滴从笔画流下，薄荷绿 #7FE3D4 副漆痕与滚筒印；字倾斜流动带箭头尾巴，喷漆晕边；按真实运笔顺序喷出动效。城市的墙面上，署名即艺术。",
   "source": "known",
   "lineage": "纽约 subway writing 谱系与嘻哈文化史；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/street-graffiti/street-graffiti-1.jpg",
     "page": "https://wordpress.org/showcase/pichi-avo/",
     "caption": "PichiAvo 街头涂鸦艺术组合官网（WordPress 官方案例展示）"
    },
    {
     "img": "../assets/cases/street-graffiti/street-graffiti-2.jpg",
     "page": "https://wordpress.org/showcase/pichi-avo/",
     "caption": "PichiAvo「Three Graces」展览移动端页面（WordPress Showcase）"
    },
    {
     "img": "../assets/cases/street-graffiti/street-graffiti-3.jpg",
     "page": "https://designbycurio.com/zh/graffiti-tag-wildstyle-1980",
     "caption": "CAN HITS STEEL 涂鸦标签风网页界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "NYC Graffiti Subway (1983) · Curio 风格库",
     "url": "https://designbycurio.com/zh/nyc-graffiti-subway-1983",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Permanent Marker 马克笔涂鸦字体",
     "url": "https://github.com/google/fonts/tree/main/apache/permanentmarker",
     "type": "字体"
    },
    {
     "name": "dafont Graffiti 涂鸦字体分类",
     "url": "https://www.dafont.com/theme.php?cat=606",
     "type": "字体"
    }
   ]
  },
  {
   "id": "comic-halftone",
   "zh": "美式漫画",
   "en": "Comic / Halftone",
   "family": "postmodern-pop",
   "era": "1960s",
   "mode": "light",
   "tags": [
    "高对比",
    "拼贴"
   ],
   "summary": "漫威黄金年代的印刷语法：粗黑描边、Ben-Day 网点、集中线、BAM! 拟声词。波普艺术偷师的对象——漫画的每一格都自带音效。",
   "one": "美式漫画（Comic / Halftone）：粗线网点加集中线——每一格都自带「BAM!」的音效。",
   "feel": "戏剧化、响亮、一格顶一页——连安静都画得很大声。",
   "cover": {
    "t": "comic",
    "bg": "#F5C542",
    "fg": "#141414",
    "ac": "#E8402A"
   },
   "visual": "黄底白框分镜格：格内品红三角与网点天空，右侧三条集中线射向主角，底部斜插「BAM!」粗字。",
   "origin": "1960s 漫威/DC 黄金印刷工艺：四色印刷的 Ben-Day 网点（Lichtenstein 放大成名）、集中线（speed lines）、拟声词美术字。数字时代 Photoshop halftone 滤镜让它成为即用语法。",
   "confuse": [
    {
     "id": "pop-art",
     "txt": "波普借漫画的格与点谈消费社会；漫画风是叙事本体"
    }
   ],
   "structure": "分镜格构图：白边黑框格子 + 网点天空 + 集中线 + 拟声词块；出血与破格增加动感。",
   "fonts": "漫画展示体（Bangers/Badaboom）全大写；拟声词粗斜带描边。",
   "colors": [
    {
     "h": "#F5C542",
     "name": "网点黄",
     "use": "天空"
    },
    {
     "h": "#E8402A",
     "name": "印刷红",
     "use": "主体"
    },
    {
     "h": "#141414",
     "name": "墨线黑",
     "use": "描边"
    }
   ],
   "colorNote": "四色印刷高饱和（红黄蓝+黑）；网点做中间调；墨线永远是纯黑。",
   "type": "拟声词粗斜描边；对白气泡内文字居中；旁白全大写。",
   "motion": "格内元素按格序闪现、集中线放射闪动；翻页节奏。",
   "donts": "不要柔和渐变（用网点）、不要细描边、不要丢掉格子框。",
   "material": "Ben-Day 网点、speed lines、撕纸转场、对话框。",
   "best_for": [
    "潮牌联名",
    "漫画IP活动",
    "青年向内容",
    "游戏技能反馈"
   ],
   "avoid_for": [
    "奢侈品",
    "极简工具"
   ],
   "fp": {
    "圆角": "格框直角",
    "阴影": "网点",
    "色数": "4 印刷色",
    "渐变": "禁（网点替代）",
    "描边": "粗黑",
    "密度": "中"
   },
   "prompt": "用美式漫画（Comic/Halftone）风格设计：分镜格构图——白边黑粗框格子内网点天空（Ben-Day dots），印刷红 #E8402A 主体带粗黑描边，集中线放射，斜插拟声词「BAM!」漫画体全大写描边字；四色印刷高饱和，中间调用网点不用渐变；按格序闪现动效。每一格都自带音效。",
   "source": "known",
   "lineage": "漫威/DC 黄金印刷工艺与 Lichtenstein 波普放大；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "pop-art",
   "case_images": [
    {
     "img": "../assets/cases/comic-halftone/comic-halftone-1.jpg",
     "page": "https://designbycurio.com/zh/dc-comics-batman-noir",
     "caption": "NIGHT HAS A CODE 美式漫画 noir 风网页（Curio 样例）"
    },
    {
     "img": "../assets/cases/comic-halftone/comic-halftone-2.jpg",
     "page": "https://designbycurio.com/zh/peanuts-comic-schulz-1950",
     "caption": "Little Kite Sunday 手绘漫画风网页（Curio 样例）"
    },
    {
     "img": "../assets/cases/comic-halftone/comic-halftone-3.jpg",
     "page": "https://designbycurio.com/zh/marvel-comics-kirby-1961",
     "caption": "ACTION IN FOUR COLORS Kirby 式美漫风网页（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "I Built a CSS Framework Straight Out of a 1962 Comic Book（DEV Community）",
     "url": "https://dev.to/gorupa/i-was-tired-of-boring-uis-so-i-built-a-css-framework-straight-out-of-a-1962-comic-book-mc1",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "KABOOM! UI 印刷套色板",
     "colors": [
      {
       "h": "#000000",
       "name": "墨线黑",
       "use": "粗边框/网点/错位外描边"
      },
      {
       "h": "#ffffff",
       "name": "纸白",
       "use": "卡片底/halftone 网点底"
      },
      {
       "h": "#00bcd4",
       "name": "青版错印",
       "use": "CMYK 错位套印阴影"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "KABOOM! UI 美漫半调 CSS 框架",
     "url": "https://github.com/Gorupa/kaboom-ui-kit",
     "type": "组件库"
    },
    {
     "name": "Bangers 漫画爆炸标题字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/bangers",
     "type": "字体"
    },
    {
     "name": "Comic Neue 漫画正文字体",
     "url": "https://github.com/crozynski/comicneue",
     "type": "字体"
    }
   ]
  },
  {
   "id": "kawaii-pastel",
   "zh": "可爱粉彩",
   "en": "Kawaii / Pastel",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "大圆角",
    "低饱和",
    "手绘"
   ],
   "summary": "昭和日系「かわいい」的全球输出：圆脸腮红、马卡龙色、星星闪光贴纸——Hello Kitty 到 Line Friends 的可爱工业。它证明温柔也是一种世界观。",
   "one": "可爱粉彩（Kawaii / Pastel）：圆脸加腮红再撒点星星——温柔也是一种设计世界观。",
   "feel": "软乎、治愈、甜甜的——像棉花糖掉进了奶油盘。",
   "cover": {
    "t": "kawaii",
    "bg": "#FFF0F5",
    "fg": "#5C5470",
    "ac": "#FFB7C5",
    "x2": "#FFB3C6",
    "x3": "#FFE082"
   },
   "visual": "樱粉白底上一颗大的粉圆脸：两个点眼睛、微笑弧、两侧腮红圆；旁边黄星星、粉圆点、青圆点做点缀。",
   "origin": "日本「かわいい文化」自 1970s（Hello Kitty 1974）成型，Sanrio/三丽鸥工业、Line Friends（2011）与表情包经济把它全球化；「kawaii」一词 1980s 入选英语词典。中文互联网的萌系审美同源。",
   "confuse": [
    {
     "id": "claymorphism",
     "txt": "黏土拟态是质感语法；可爱粉彩是表情与色彩的世界观，二者常叠用"
    },
    {
     "id": "y2k",
     "txt": "Y2K 是闪亮的酷；可爱粉彩是不设防的软"
    }
   ],
   "structure": "圆润中心构图：主体圆形脸/物 + 腮红 + 星星闪点缀；圆角无锐角；留白要软（圆角矩形区域）。",
   "fonts": "圆体（M PLUS Rounded / 站酷快乐体）；字可以微微跳动排布。",
   "colors": [
    {
     "h": "#FFB7C5",
     "name": "樱粉",
     "use": "主色"
    },
    {
     "h": "#FFE082",
     "name": "奶黄",
     "use": "星星"
    },
    {
     "h": "#BDE3FF",
     "name": "奶蓝",
     "use": "辅色"
    },
    {
     "h": "#5C5470",
     "name": "灰紫",
     "use": "五官文字"
    }
   ],
   "colorNote": "马卡龙色板：高明度低饱和；腮红必须比底色深半档；五官深灰不纯黑。",
   "type": "圆润短句；可加「~」波浪线与省略号卖萌；标点用全角。",
   "motion": "轻轻Q弹（scale 1.03 回弹）、星星闪烁、腮红呼吸。",
   "donts": "不要锐角、不要高饱和撞色、不要暗黑元素（除非做反差梗）。",
   "material": "绒毛质感、贴纸、圆点纹、蝴蝶结、云朵。",
   "best_for": [
    "儿童教育",
    "萌宠应用",
    "烘焙甜品",
    "表情包产品"
   ],
   "avoid_for": [
    "硬核工具",
    "丧系品牌"
   ],
   "fp": {
    "圆角": "全圆",
    "阴影": "极柔",
    "色数": "3-4 马卡龙",
    "渐变": "微",
    "腮红": "签名元素",
    "密度": "低"
   },
   "prompt": "用可爱粉彩（Kawaii/Pastel）风格设计：樱粉白底 #FFF0F5，圆形主体（樱粉 #FFB7C5）配点眼、微笑弧与腮红圆 #FFB3C6，奶黄星星 #FFE082 与圆点点缀；圆体字（M PLUS Rounded/站酷快乐体）微跳动排布；轻轻 Q 弹与星星闪烁动效；无锐角无高饱和。软乎治愈，棉花糖的世界。",
   "source": "known",
   "lineage": "三丽鸥 1974 起源与 Line Friends 全球化；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/kawaii-pastel/kawaii-pastel-1.jpg",
     "page": "https://www.sanrio.com/",
     "caption": "Sanrio 三丽鸥官网首页实拍，可爱粉彩电商界面"
    },
    {
     "img": "../assets/cases/kawaii-pastel/kawaii-pastel-2.jpg",
     "page": "https://designbycurio.com/zh/kawaii-japanese-letter-purikura",
     "caption": "Sweet Mail Club 可爱粉彩网页界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "樂放旅遊：粉色系品牌網站設計紀錄（Creative8 Design）",
     "url": "https://creative8design.com/web-design/8/755",
     "type": "article"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/kawaii-pastel/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/kawaii-pastel/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "M PLUS Rounded 1c 圆润可爱字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/mplusrounded1c",
     "type": "字体"
    },
    {
     "name": "Color Hunt 粉彩色板库",
     "url": "https://www.colorhunt.co",
     "type": "工具"
    }
   ]
  },
  {
   "id": "neo-fauvism",
   "zh": "新野兽派",
   "en": "Neo-Fauvism / Wild Color",
   "family": "postmodern-pop",
   "era": "2020s",
   "mode": "light",
   "tags": [
    "高饱和",
    "手绘",
    "渐变"
   ],
   "summary": "马蒂斯的色彩暴动在屏幕上重演：不合逻辑的猛色、放笔直干的色块笔触——颜色不为描述服务，只为情绪开火。插画圈 2020s 的「野路子好看」。",
   "one": "新野兽派（Neo-Fauvism）：颜色不讲道理地猛——蓝皮肤绿天空，情绪对了就行。",
   "feel": "生猛、率真、颜料未干——画画的快乐直接糊你脸上。",
   "cover": {
    "t": "fauvism",
    "bg": "#F6F1E7",
    "fg": "#1B4D8F",
    "ac": "#E8402A",
    "x2": "#2E9BD6",
    "x3": "#FFB13D"
   },
   "visual": "米底上两笔超粗的颜料笔触（红、深蓝）横扫交叉，一个湖蓝圆、一条蓝绿粗线、一块橘黄斜块——每一笔都笔直得不讲道理。",
   "origin": "1905 巴黎秋季沙龙「野兽派」（Fauves，被批评家调侃命名）：马蒂斯《戴帽的女人》的猛色；「Neo-Fauvism」是插画圈 2020s 对猛色平涂笔触风的追认（代表如 Liam Barrett 类插画师），中文设计媒体译作「新野兽派插画」。",
   "confuse": [
    {
     "id": "neo-expressionism-adjacent",
     "txt": "新表现主义更厚重情绪化；新野兽派轻快平涂，笔触就是全部"
    },
    {
     "id": "retro-70s",
     "txt": "70s 是柔和大地色；野兽派是生猛高饱和"
    }
   ],
   "structure": "笔触构图：3-6 笔超粗色块/色线做主体（笔触即形体），留白给纸底；元素少而猛。",
   "fonts": "手写粗笔字或胖几何无衬线；文字像随手写在画布边上。",
   "colors": [
    {
     "h": "#E8402A",
     "name": "开火红",
     "use": "主笔触"
    },
    {
     "h": "#1B4D8F",
     "name": "蛮蓝",
     "use": "次笔触"
    },
    {
     "h": "#2E9BD6",
     "name": "湖蓝",
     "use": "点缀"
    },
    {
     "h": "#F6F1E7",
     "name": "画布米",
     "use": "底"
    }
   ],
   "colorNote": "高饱和互撞（红蓝橘绿同屏）；色块间不做调和——调和就怂了。",
   "type": "大字手写或超粗无衬线；文字少，像画布角落的签名。",
   "motion": "笔触按运笔方向甩入；颜料点飞溅。",
   "donts": "不要渐变过渡（笔触是实心的）、不要对称、不要怯生生的中间色。",
   "material": "粗笔触纹理（笔毛痕迹）、画布纹、颜料堆叠厚度。",
   "best_for": [
    "青年文化品牌",
    "艺术展",
    "音乐封面",
    "运动潮流"
   ],
   "avoid_for": [
    "医疗金融",
    "儿童（色彩过激）"
   ],
   "fp": {
    "圆角": "笔触端",
    "阴影": "无",
    "色数": "3-4 猛色",
    "渐变": "禁",
    "笔触": "18px 级粗",
    "密度": "低"
   },
   "prompt": "用新野兽派（Neo-Fauvism）插画风格设计：画布米底 #F6F1E7，3-6 笔超粗颜料笔触做全部主体（开火红 #E8402A 与蛮蓝 #1B4D8F 交叉横扫，湖蓝圆与橘黄块点缀），笔毛痕迹可见，色彩互撞不调和；手写粗字像画布角签名；笔触按运笔方向甩入。颜色不讲道理——情绪对了就行。",
   "source": "known",
   "lineage": "1905 野兽派史 + 2020s 插画圈追认命名；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "references": [
    {
     "title": "フォービズム（野獣派）とは？特徴・配色・Webデザインへの活用を解説（webclips）",
     "url": "https://webclips.jp/design/fauvism/",
     "type": "article"
    },
    {
     "title": "How Neo Fauvism Digital Painting Applied Bold Color to Contemporary Visual Art（Design Seer）",
     "url": "https://designseer.com/how-neo-fauvism-digital-painting-applied-bold-color-to-contemporary-visual-art/",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "webclips 野兽派配色パレット",
     "colors": [
      {
       "h": "#E53935",
       "name": "鲜红",
       "use": "主原色/情感爆发"
      },
      {
       "h": "#00ACC1",
       "name": "青绿蓝",
       "use": "冷暖对撞辅色"
      },
      {
       "h": "#FDD835",
       "name": "明黄",
       "use": "高纯度点缀"
      },
      {
       "h": "#43A047",
       "name": "非现实绿",
       "use": "反自然色块"
      },
      {
       "h": "#F4EADE",
       "name": "画布米白",
       "use": "背景/留白"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "Khroma AI 配色生成器",
     "url": "https://www.khroma.co/",
     "type": "工具"
    },
    {
     "name": "uiGradients 高饱和渐变色板",
     "url": "https://uigradients.com",
     "type": "工具"
    }
   ]
  },
  {
   "id": "op-art",
   "zh": "欧普艺术",
   "en": "Op Art",
   "family": "postmodern-pop",
   "era": "1960s",
   "mode": "light",
   "tags": [
    "高对比",
    "几何",
    "渐变"
   ],
   "summary": "用几何骗过眼睛：黑白波浪线让人看到并不存在的凸起与流动——1965 年纽约《The Responsive Eye》展览让世界眩晕。纯粹的视觉生理学艺术。",
   "one": "欧普艺术（Op Art）：黑白波浪线骗过视网膜——明明是纸，你却看见了起伏与流动。",
   "feel": "眩晕、精密、催眠——盯着看三秒纸面开始蠕动。",
   "cover": {
    "t": "opart",
    "bg": "#FAFAF8",
    "fg": "#141414",
    "ac": "#141414"
   },
   "visual": "白底上十二条由细到粗的黑色波浪线横贯，线宽渐变造成鼓包错觉——纯黑白，无一杂色。",
   "origin": "1964-1966 年欧美 Op Art（Optical Art）运动：Bridget Riley《Fall》、Victor Vasarely 的 Vega 系列是坐标；1965 年 MoMA《The Responsive Eye》将其推上顶峰（也被时尚界即时收割）。科学基础是视觉生理学（视网膜残留与错觉）。",
   "confuse": [
    {
     "id": "psychedelic",
     "txt": "迷幻靠色彩震动；欧普只用黑白几何做生理错觉——致幻方式不同"
    },
    {
     "id": "swiss-style",
     "txt": "同是黑白几何，瑞士求秩序；欧普求错觉"
    }
   ],
   "structure": "规律几何单元的系统性变形：波浪线渐变线宽、同心方块的收缩、重复格子的错位——规律中藏一个变量。",
   "fonts": "几何无衬线极小注（作品名+年份），如美术馆标签；或完全无字。",
   "colors": [
    {
     "h": "#141414",
     "name": "墨黑",
     "use": "线条"
    },
    {
     "h": "#FAFAF8",
     "name": "纸白",
     "use": "底"
    }
   ],
   "colorNote": "严格黑白（Riley 后期用彩色但经典期黑白）；多一色都是杂音。",
   "type": "几乎无文字；需要时用极小等宽注释，不与图形争夺。",
   "motion": "极缓慢的线宽波动即可引发流动错觉；或完全静止（错觉自己会动）。",
   "donts": "不要加颜色、不要打破规律、不要小图案破坏整体场。",
   "material": "丝网印刷的均匀平面；无笔触无纹理。",
   "best_for": [
    "展览视觉",
    "电子音乐封面",
    "概念站",
    "印刷品设计"
   ],
   "avoid_for": [
    "需要放松的阅读场景",
    "光敏人群慎用"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "无",
    "色数": "2（黑白）",
    "渐变": "线宽渐变",
    "规律": "系统变形",
    "密度": "高（线）"
   },
   "prompt": "用欧普艺术（Op Art）风格设计：纯白底 #FAFAF8 上黑色 #141414 波浪线系统——12 条线从细到粗渐变线宽，规律中埋一个变形变量制造凸包错觉；严格黑白无第三色；极小等宽注释或完全无字；极缓慢波动即可引发流动感。用几何骗过视网膜。",
   "source": "known",
   "lineage": "Bridget Riley/Victor Vasarely 与 MoMA 1965《The Responsive Eye》；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/op-art/op-art-1.jpg",
     "page": "https://uxpilot.ai/labs/op-art-generator",
     "caption": "A new frequency 欧普波动纹网页界面（UX Pilot 实验室案例）"
    },
    {
     "img": "../assets/cases/op-art/op-art-2.jpg",
     "page": "https://uxpilot.ai/labs/op-art-generator",
     "caption": "欧普斑马纹注册页界面（UX Pilot）"
    },
    {
     "img": "../assets/cases/op-art/op-art-3.jpg",
     "page": "https://designbycurio.com/zh/op-art-riley-vasarely",
     "caption": "PERCEPTION MOVES 欧普风格网页界面（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "欧普艺术 (Op Art) — StyleKit 风格库",
     "url": "https://www.stylekit.top/zh/styles/op-art",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "victor-vasarely-generator 瓦萨雷利视错觉图形生成器",
     "url": "https://github.com/rorheden/victor-vasarely-generator",
     "type": "工具"
    },
    {
     "name": "poptimal 抖动网点图形生成器",
     "url": "https://git.tilde.town/bombinans/poptimal",
     "type": "工具"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/op-art/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/op-art/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "victorian",
   "zh": "维多利亚风",
   "en": "Victorian",
   "family": "postmodern-pop",
   "era": "1880s",
   "mode": "light",
   "tags": [
    "低饱和",
    "几何",
    "渐变"
   ],
   "summary": "蒸汽时代的优雅繁复：双线细框、对称花环、衬线字距、暗金与墨绿——老牌百货公司与图书馆的体面。奢华但不喧哗，古典但很工业。",
   "one": "维多利亚风（Victorian）：双线细框包着对称花环——蒸汽时代的体面，华丽但不喧哗。",
   "feel": "端庄、繁复、老钱味——像走进 1887 年的绸缎庄。",
   "cover": {
    "t": "victorian",
    "bg": "#F3EFE6",
    "fg": "#3E3A32",
    "ac": "#8B6F2E"
   },
   "visual": "米绢底上双层细金线框，四角对称花环纹样，中央衬线字距拉开的「Maison」与斜体小字「est. 1887」。",
   "origin": "1837-1901 维多利亚统治期的英国装饰风：哥特复兴 + 洛可可遗风 + 工业量产的装饰冲动；与同时期美国「维多利亚式」互相渗透。当代使用：茶品牌、律所、复古婚庆与「暗黑学院」亚文化的基础板。",
   "confuse": [
    {
     "id": "baroque",
     "txt": "巴洛克是更早更狂的金曲卷；维多利亚更收敛对称、工业味"
    },
    {
     "id": "dark-academia",
     "txt": "暗黑学院是它的 2020s 亚文化再包装（加暗加旧）"
    }
   ],
   "structure": "对称框景：双线边框 + 四角/两侧对称花纹 + 中央徽章式标题；版面像证书或名片。",
   "fonts": "装饰衬线（Playfair Display/Didot）大写字距拉开 + 斜体小注；中文用宋体大写风。",
   "colors": [
    {
     "h": "#F3EFE6",
     "name": "米绢",
     "use": "底"
    },
    {
     "h": "#3E3A32",
     "name": "墨褐",
     "use": "文字"
    },
    {
     "h": "#8B6F2E",
     "name": "旧金",
     "use": "线框花纹"
    }
   ],
   "colorNote": "米绢+墨褐+旧金三色；暗绿酒红可做点缀；一切像褪色的老请柬。",
   "type": "大写衬线字距 4-6px；斜体小注；文字嵌框居中。",
   "motion": "花纹描边生长、金线展开；极克制。",
   "donts": "不要不对称、不要高饱和、不要现代无衬线乱入。",
   "material": "绢纸、烫金、浮雕花纹、丝绒。",
   "best_for": [
    "茶饮律所",
    "书店出版",
    "婚庆请柬",
    "复古商业"
   ],
   "avoid_for": [
    "科技产品",
    "儿童"
   ],
   "fp": {
    "圆角": "0（直框）",
    "阴影": "无",
    "色数": "3 古典色",
    "渐变": "禁",
    "对称": "强制",
    "密度": "中"
   },
   "prompt": "用维多利亚风（Victorian）风格设计：米绢底 #F3EFE6 双层旧金细线框 #8B6F2E，四角对称花环纹样，中央衬线大写字距拉开「Maison」配斜体小注「est. 1887」；墨褐 #3E3A32 文字；花纹描边生长的克制动效。蒸汽时代的体面——华丽但不喧哗。",
   "source": "known",
   "lineage": "维多利亚时代装饰史（1837-1901）；暗黑学院亚文化关联；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/victorian/victorian-1.jpg",
     "page": "https://designbycurio.com/zh/penny-dreadful-victorian-headline-1850",
     "caption": "THE BLACK LANTERN 维多利亚海报风网页（Curio 样例）"
    },
    {
     "img": "../assets/cases/victorian/victorian-2.jpg",
     "page": "https://designbycurio.com/zh/orchid-conservatory-victorian",
     "caption": "Cabinet of Living Jewels 维多利亚自然志网页（Curio 样例）"
    },
    {
     "img": "../assets/cases/victorian/victorian-3.jpg",
     "page": "https://designbycurio.com/zh/microscope-brass-victorian",
     "caption": "PRECISION MADE ORNAMENTAL 维多利亚仪器风网页（Curio 样例）"
    }
   ],
   "references": [
    {
     "title": "Lis na Carrig（100 Archive 爱尔兰设计档案）",
     "url": "https://www.100archive.com/projects/lis-na-carrig",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Chomsky 维多利亚报头字体",
     "url": "https://github.com/ctrlcctrlv/chomsky",
     "type": "字体"
    },
    {
     "name": "dafont Victorian 字体合集",
     "url": "https://www.dafont.com/search.php?q=victorian",
     "type": "字体"
    }
   ]
  },
  {
   "id": "baroque",
   "zh": "巴洛克",
   "en": "Baroque",
   "family": "postmodern-pop",
   "era": "1600s",
   "mode": "dark",
   "tags": [
    "低饱和",
    "几何",
    "渐变"
   ],
   "summary": "黄金的狂欢：涡卷、贝壳纹、天顶画的对角线动势——十七世纪教会与王权的炫技工程。今天它活在金属乐专辑封面与高定纹样里，是「隆重」的极限词。",
   "one": "巴洛克（Baroque）：黄金涡卷加贝壳纹——隆重到极点，连边框都在跳舞。",
   "feel": "辉煌、厚重、权力感——走进的是宫殿，看到的是金子。",
   "cover": {
    "t": "baroque",
    "bg": "#1E1410",
    "fg": "#3E2A1E",
    "ac": "#C9A227"
   },
   "visual": "深褐底上一圈粗金线框，框内上下对称的涡卷贝壳纹，中央金椭圆环抱一颗金水滴，两侧金点对称。",
   "origin": "1600s 罗马（贝尼尼）起步的天主教反宗教改革视觉：动感对角线、光影戏剧、金色涡卷（manners来自葡语 barroco「不圆的珍珠」）；路易十四凡尔赛把它推向世俗巅峰。当代：金属乐、奢侈品牌纹样、游戏《黑暗之魂》UI 的气质源头。",
   "confuse": [
    {
     "id": "victorian",
     "txt": "维多利亚收敛对称工业味；巴洛克是更早更狂的金涡卷"
    },
    {
     "id": "art-deco",
     "txt": "Deco 是机器时代的几何金；巴洛克是手工时代的有机金"
    }
   ],
   "structure": "重框构图：粗金线框 + 四角/框内涡卷贝壳纹 + 中央徽章；对称但充满动势（对角线、S 曲线）。",
   "fonts": "衬线华丽体（Cormorant/思源宋）大写或意大利体；字嵌在纹样中央。",
   "colors": [
    {
     "h": "#1E1410",
     "name": "暗殿褐",
     "use": "底"
    },
    {
     "h": "#C9A227",
     "name": "鎏金",
     "use": "全部纹样"
    },
    {
     "h": "#3E2A1E",
     "name": "深木",
     "use": "层次"
    }
   ],
   "colorNote": "暗底鎏金双色（可加深红酒红）；金要有明暗层次像真金浮雕，不是平面黄。",
   "type": "华丽衬线大写或意体；文字居中嵌徽章；字距可紧可张随纹样。",
   "motion": "金线涡卷旋转生长、光泽流动（烛光感）；庄重缓慢。",
   "donts": "不要轻快、不要低饱和到发灰（金必须亮）、不要现代几何直线边框。",
   "material": "金箔、天鹅绒、雕花木、大理石、烛光。",
   "best_for": [
    "奢侈品牌",
    "金属音乐",
    "高级会所",
    "游戏华丽 UI"
   ],
   "avoid_for": [
    "轻快消费品",
    "儿童"
   ],
   "fp": {
    "圆角": "涡卷",
    "阴影": "烛光影",
    "色数": "暗底+金",
    "渐变": "金层光泽",
    "纹样": "涡卷贝壳",
    "密度": "中高"
   },
   "prompt": "用巴洛克（Baroque）风格设计：暗殿褐底 #1E1410，鎏金 #C9A227 粗线框内上下对称涡卷贝壳纹，中央金椭圆徽章嵌水滴纹，两侧金点对称；华丽衬线大字嵌中央，金线涡卷旋转生长与烛光流动光泽。隆重到极点——连边框都在跳舞。",
   "source": "known",
   "lineage": "1600s 罗马反宗教改革视觉与凡尔赛脉络；当代金属乐/奢侈纹样引用，待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/baroque/baroque-1.jpg",
     "page": "https://betterfutureawards.com/mel23/project.asp?ID=27637",
     "caption": "Australian Brandenburg Orchestra 巴洛克乐团官网界面（Better Future Awards 获奖案例）"
    },
    {
     "img": "../assets/cases/baroque/baroque-2.jpg",
     "page": "https://betterfutureawards.com/mel23/project.asp?ID=27637",
     "caption": "巴洛克乐团官网演出日历与票务界面（Better Future Awards）"
    },
    {
     "img": "../assets/cases/baroque/baroque-3.jpg",
     "page": "https://cariaoldham.webflow.io/case-studies/etheris-myth-reimagined",
     "caption": "ETHERIS 巴洛克暗调神话主题网页（Webflow 案例站）"
    }
   ],
   "references": [
    {
     "title": "Rembrandt Baroque (1640) · Curio 风格库",
     "url": "https://designbycurio.com/zh/rembrandt-baroque-1640",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Cormorant Garamond 巴洛克风加拉蒙德衬线",
     "url": "https://github.com/google/fonts/tree/main/ofl/cormorantgaramond",
     "type": "字体"
    },
    {
     "name": "IM Fell English 17 世纪古籍印刷衬线",
     "url": "https://github.com/google/fonts/tree/main/ofl/imfellenglish",
     "type": "字体"
    }
   ]
  },
  {
   "id": "wild-west",
   "zh": "西部风",
   "en": "Wild West / Wanted",
   "family": "postmodern-pop",
   "era": "1870s",
   "mode": "light",
   "tags": [
    "低饱和",
    "手绘",
    "高对比"
   ],
   "summary": "通缉令美学：木纹纸、双线粗框、 slashes 衬线大字、 reward 悬赏行——《荒野大镖客》和所有西部片的通用海报语法。",
   "one": "西部风（Wild West）：木纹纸上的通缉令——WANTED 三个字母就是整个西部。",
   "feel": "粗粝、正义、风尘仆仆——酒馆门被一脚踹开的那种响。",
   "cover": {
    "t": "western",
    "bg": "#C9A876",
    "fg": "#3E2A1E",
    "ac": "#8A5A3B",
    "x2": "#E8D9B0"
   },
   "visual": "沙黄木底上钉着一张通缉令：双线框（外框虚线像缝线），衬线大字「WANTED」，中间一张蒙面人像框，下悬一行「REWARD $ 5000」，两侧绳子从板上垂下。",
   "origin": "美国西部拓殖期（1865-1895）真实通缉令与杂货告示的版式：木版/石印 + 衬线大字 + 悬赏行；20 世纪西部片（John Ford 至《荒野大镖客》系列）把它类型化。R星《Red Dead Redemption 2》是当代最完整的数字化引用。",
   "confuse": [
    {
     "id": "victorian",
     "txt": "同年代东西两岸：维多利亚是东岸的精致；西部是边疆的粗粝"
    }
   ],
   "structure": "告示构图：钉在木板/墙上的纸张——双线框（内实外虚）+ 中央大字 + 头像框 + 悬赏行；钉子与绳索细节。",
   "fonts": "slab 衬线（Playfair Display Black/忍冬体）全大写字距宽；副文字打字机体。",
   "colors": [
    {
     "h": "#C9A876",
     "name": "风沙木黄",
     "use": "底"
    },
    {
     "h": "#3E2A1E",
     "name": "油墨褐",
     "use": "文字框线"
    },
    {
     "h": "#8A5A3B",
     "name": "牛皮",
     "use": "照片框"
    }
   ],
   "colorNote": "风沙色 + 油墨褐：像被太阳晒脆的纸；红只在印章出现。",
   "type": "WANTED 式全大写宽字距；悬赏行打字机体；可加盖章斜印。",
   "motion": "纸张钉上颤动、印章盖下、绳子摆动。",
   "donts": "不要现代字体、不要鲜艳色、不要干净白底（要风沙感）。",
   "material": "木纹、旧纸、火漆印、绳索、左轮剪影。",
   "best_for": [
    "游戏活动",
    "烧烤酒馆",
    "户外品牌",
    "牛仔服饰"
   ],
   "avoid_for": [
    "科技金融"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "纸板投影",
    "色数": "风沙三色",
    "渐变": "禁",
    "框": "双线缝",
    "密度": "中"
   },
   "prompt": "用西部风（Wild West）风格设计：风沙木黄底 #C9A876 钉一张告示——外虚内实双线框，衬线大字「WANTED」全大写宽字距，中央蒙面人像框（牛皮 #8A5A3B），打字机体悬赏行「REWARD $ 5000」，绳索与钉子细节；纸张钉上颤动、印章盖下动效。WANTED 三个字母就是整个西部。",
   "source": "known",
   "lineage": "西部拓殖期通缉令版式 + 西部片类型化；《荒野大镖客 2》当代引用；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://images-platform.99static.com/kR2_DtctR6hwfXRyIAzZWj_OX44=/0x0:1800x1800/600x600/projects-files/208/20889/2088914/98f3ea1f-a46d-45d4-98fb-5f05614e98ad.jpg",
     "page": "https://99designs.com/web-design/contests/website-design-longhorn-ranch-14041",
     "caption": "西部牧场主题网页设计竞赛参赛作品：长角牛徽章与粗犷版式（99designs）"
    },
    {
     "img": "https://images-platform.99static.com/v3fbSvriMlkK6FY2oSfEjObmj7E=/0x0:1800x1800/600x600/projects-files/52/5280/528074/a237eafc-c36c-4f6c-8d28-9a36837e0d63.jpg",
     "page": "https://99designs.com/web-design/contests/website-design-longhorn-ranch-14041",
     "caption": "西部风官网设计稿：复古纸张质感与海报式排版（99designs）"
    },
    {
     "img": "https://images-platform.99static.com/xCuRpuZut2tk1ZD-uSH0lINCwdo=/100x69:1822x1788/600x600/projects-files/79/7949/794932/7461909a-3406-453d-8141-f73595613d4f.jpg",
     "page": "https://99designs.com/web-design/contests/website-design-longhorn-ranch-14041",
     "caption": "Longhorn Ranch 西部风格网页设计参赛案例（99designs）"
    }
   ],
   "references": [
    {
     "title": "The Consumer Cowboy 律所西部风 UX/UI 网站案例复盘（10 Turtle）",
     "url": "https://10turtle.com/work/ux-ui-design-website-TheConsumerCowboy-fighting-justice-attorney-finance-legal-insurance",
     "type": "article"
    },
    {
     "title": "新疆西部风情企业站设计：带你沉浸式漫游西部（站酷）",
     "url": "https://www.zcool.com.cn/work/ZNzIzOTg3MTI=.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Rye 西部通缉令装饰字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/rye",
     "type": "字体"
    },
    {
     "name": "Smokum 西部木刻活字字体",
     "url": "https://github.com/google/fonts/tree/main/apache/smokum",
     "type": "字体"
    }
   ]
  },
  {
   "id": "grunge",
   "zh": "垃圾摇滚",
   "en": "Grunge",
   "family": "postmodern-pop",
   "era": "1990s",
   "mode": "dark",
   "tags": [
    "拼贴",
    "低饱和",
    "手绘"
   ],
   "summary": "西雅图带来的脏美学：撕裂纸边、油渍污点、打字机乱排、褪色复印——1990s 愤怒的页面。整齐是它的敌人，Torn paper 是它的签名。",
   "one": "垃圾摇滚（Grunge）：撕碎的纸边和油渍污点——1990 年代的愤怒是脏的，而且是故意的。",
   "feel": "颓、糙、闷响——排练房地板上的烟头和啤酒渍。",
   "cover": {
    "t": "grunge",
    "bg": "#23201C",
    "fg": "#8A8478",
    "ac": "#C8102E",
    "x2": "#8A8478"
   },
   "visual": "炭黑底上斑驳灰渍，Impact 体「NOISE」白字微斜，红色飞溅墨点一串，两条褪白细线潦草划过。",
   "origin": "1990s 西雅图垃圾摇滚（Nirvana/Pearl Jam）的周边视觉：David Carson《Ray Gun》杂志排版革命（字可读性故意作废）将其理论化。视觉词源是朋克 zine 的脏复印 + 车库海报的污损。",
   "confuse": [
    {
     "id": "punk-zine",
     "txt": "朋克 Zine 有 DIY 立场与复印件语言；grunge 更颓更污损，立场更虚无"
    },
    {
     "id": "anti-design",
     "txt": "反设计是结构破坏；grunge 是质感污损——脏得不一样"
    }
   ],
   "structure": "污损层构图：撕裂纸片/照片 + 墨渍喷溅 + 打字机乱排文字 + 褪色大字；元素边缘全部破损。",
   "fonts": "打字机体、Impact 斜字、手写涂改；字可叠压可截断——但标题仍可辨认。",
   "colors": [
    {
     "h": "#23201C",
     "name": "炭烟黑",
     "use": "底"
    },
    {
     "h": "#8A8478",
     "name": "灰渍",
     "use": "污损层"
    },
    {
     "h": "#C8102E",
     "name": "淤血红",
     "use": "唯一强调"
    }
   ],
   "colorNote": "褪色黑白灰 + 一抹淤血红；像被咖啡泡过又晒干的海报。",
   "type": "打字机文字错行乱排；标题可歪斜叠印；内容要像传单不是文章。",
   "motion": "纸边撕裂、墨点溅开、画面轻微跳帧；糙得有节奏。",
   "donts": "不要干净对齐、不要鲜艳高饱和、不要精致图标。",
   "material": "撕裂纸、咖啡渍、复印颗粒、胶带残痕、胶片划痕。",
   "best_for": [
    "摇滚乐队",
    "独立厂牌",
    "极限运动",
    "反主流内容"
   ],
   "avoid_for": [
    "大众消费",
    "医疗教育"
   ],
   "fp": {
    "圆角": "撕裂",
    "阴影": "无",
    "色数": "褪色+红",
    "渐变": "无",
    "边缘": "破损必需",
    "密度": "乱中密"
   },
   "prompt": "用垃圾摇滚（Grunge）风格设计：炭烟黑底 #23201C，灰渍斑驳与撕裂纸片层叠，Impact 白字「NOISE」微斜，打字机体乱排文字行，淤血红 #C8102E 墨点飞溅，褪白细线潦草划过；边缘全部破损，纸边撕裂墨点溅开动效。1990 年代的愤怒是脏的，而且是故意的。",
   "source": "known",
   "lineage": "西雅图 grunge 与 David Carson《Ray Gun》排版革命；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "evolves_from": "punk-zine",
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2014/08/clip_image00133.jpg",
     "page": "https://www.uisdc.com/grunge-style-website-design",
     "caption": "网页设计中的 GRUNGE 效果案例：噪点做旧质感页面（优设）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2014/08/clip_image00234.jpg",
     "page": "https://www.uisdc.com/grunge-style-website-design",
     "caption": "GRUNGE 风格网页合集：颓废肌理与破旧边框（优设）"
    }
   ],
   "references": [
    {
     "title": "Everything You Ever Wanted to Know About Grunge（Vogue 1990s 播客图文）",
     "url": "https://www.vogue.com/article/in-vogue-the-1990s-podcast-episode-2-grunge-strikes-back",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Special Elite 做旧打字机字体",
     "url": "https://github.com/google/fonts/tree/main/apache/specialelite",
     "type": "字体"
    },
    {
     "name": "Heavy Grunge 重度做旧纹理",
     "url": "https://texturize.app/texture/grunge-heavy-grunge",
     "type": "素材"
    },
    {
     "name": "dafont Grunge 做旧字体合集",
     "url": "https://www.dafont.com/search.php?q=grunge",
     "type": "字体"
    }
   ]
  },
  {
   "id": "rave-flyer",
   "zh": "锐舞传单",
   "en": "Rave Flyer",
   "family": "postmodern-pop",
   "era": "1990s",
   "mode": "dark",
   "tags": [
    "高饱和",
    "几何",
    "等宽字"
   ],
   "summary": "地下派对的暗号海报：硬边大字、荧光撞色、堆叠的等宽信息行（时间/地点/LINEUP）。信息越直接越地下——设计史上最「不讲武德」却最有效的排版。",
   "one": "锐舞传单（Rave Flyer）：荧光大字砸下来，信息行像代码——看懂的人周五晚上自然会出现。",
   "feel": "躁动、直接、心跳 130——传单攥在手里还没进场地就开始上头。",
   "cover": {
    "t": "rave",
    "bg": "#101018",
    "fg": "#39FF14",
    "ac": "#FF0090"
   },
   "visual": "近黑底：荧光绿「RAVE」与粉红「NIGHT」两行硬边大字上下错位斜排，顶部底部荧光横条封边，等宽信息行「FRI 23:00—06:00」「WAREHOUSE 7 · NO PHONES」，粉色圆点点阵收尾。",
   "origin": "1980s 末英国 Acid House 与 1990s 欧美锐舞场景的 flyer 文化：复印店荧光纸、Flyer 美学经 Designers Republic 等工作室提升；与酸性设计互为表里——rave flyer 是它的实体前身。",
   "confuse": [
    {
     "id": "acid-graphics",
     "txt": "酸性是液态的炫技；锐舞传单是硬边的直给——同一夜店的两种海报"
    },
    {
     "id": "cyberpunk-ui",
     "txt": "赛博朋克有世界观；锐舞传单只关心周五晚上"
    }
   ],
   "structure": "信息栈构图：大字标题层（斜切/重叠）+ 等宽信息行（时间地点 LINEUP）+ 荧光封边条；留白极少。",
   "fonts": "特粗无衬线大写（Arial Black/Impact）斜切错位 + 等宽信息行——字体只求响不求美。",
   "colors": [
    {
     "h": "#39FF14",
     "name": "荧光绿",
     "use": "主字"
    },
    {
     "h": "#FF0090",
     "name": "荧光粉",
     "use": "副字与封边"
    },
    {
     "h": "#101018",
     "name": "午夜黑",
     "use": "底"
    }
   ],
   "colorNote": "黑底 + 双荧光对撞（绿粉/黄青可换）；复印店荧光纸色板；信息行用第三色或白。",
   "type": "标题 900 字重斜 2-4°；信息行等宽全大写；换行就是节奏。",
   "motion": "大字闪烁跳色、横条脉冲；像信号灯一样噪。",
   "donts": "不要优雅留白、不要细字重、不要图片（偶尔一张模糊的人海照）。",
   "material": "荧光纸、复印颗粒、印章 LINEUP 表、撕角。",
   "best_for": [
    "电子音乐",
    "夜店活动",
    "潮流快闪",
    "地下文化"
   ],
   "avoid_for": [
    "商务政务",
    "儿童"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "黑+双荧光",
    "渐变": "禁",
    "字重": "900",
    "信息行": "等宽必需"
   },
   "prompt": "用锐舞传单（Rave Flyer）风格设计：午夜黑底 #101018，荧光绿 #39FF14 与荧光粉 #FF0090 硬边大字上下错位斜排（RAVE / NIGHT），顶底荧光封边条，等宽全大写信息行（FRI 23:00—06:00 / WAREHOUSE 7 · NO PHONES）；大字跳色闪烁横条脉冲。信息越直接越地下——看懂的人自然会出现。",
   "source": "known",
   "lineage": "英国 Acid House 与 90s 锐舞 flyer 文化；Designers Republic 关联；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "http://crawl.ws.126.net/c3538a8bff259db12084cfbbf358abfb.jpeg",
     "page": "https://m.163.com/dy/article/FBFKGJDJ05118B5P.html",
     "caption": "酸性设计锐舞派对传单：渐变几何与哥特字体（网易号）"
    }
   ],
   "references": [
    {
     "title": "Toby Mott - NEW AGE: STONEHENGE TO JUNGLE（锐舞文化印刷品专辑，Printed Matter）",
     "url": "https://www.printedmatter.org/catalog/60401?page=11",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Acid Graphics Free 45+ PNG 素材包（Figma）",
     "url": "https://www.figma.com/community/file/1607756253697616515/acid-graphics-free-45-png-pack",
     "type": "素材"
    },
    {
     "name": "Rubik Glitch 故障感显示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/rubikglitch",
     "type": "字体"
    }
   ]
  },
  {
   "id": "chalkboard",
   "zh": "黑板粉笔",
   "en": "Chalkboard",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "dark",
   "tags": [
    "手绘",
    "低饱和",
    "高对比"
   ],
   "summary": "咖啡馆菜单板的数字化：黑板绿底、粉笔手写字、虚线分隔、边框木条——用手写的温度对抗印刷的冰冷。今日特调，写上就改不了。",
   "one": "黑板粉笔（Chalkboard）：粉笔手写今日特调——写上黑板的东西，自带一句「认真推荐」。",
   "feel": "温热、粉尘、手作的确定——黑板字比印刷字更值得信任。",
   "cover": {
    "t": "chalk",
    "bg": "#1E3329",
    "fg": "#E8E4DA",
    "ac": "#FFD9E8",
    "x2": "#8B6F4E",
    "x3": "#FFD9E8"
   },
   "visual": "黑板绿底带木框：粉笔手写「今日特调」，两条虚线分隔菜单行「拿铁 ······ 18」「抹茶 ······ 20」，右上角一支粉笔痕小花，散落几点粉笔灰。",
   "origin": "真实黑板菜单（咖啡馆/酒馆惯例）的数字化：2010s 起大量咖啡品牌 App 与网站引用（黑板字体 Chalkboard/追 trailer 粉笔字插画潮）；中式「小黑板」校园记忆同构。",
   "confuse": [
    {
     "id": "handcrafted",
     "txt": "手作是纸品工艺；黑板是它的重复使用版本——字可以天天换"
    }
   ],
   "structure": "板面构图：木框边界 + 粉笔手写标题 + 虚线分隔行 + 粉笔灰点缀；内容分块像真的菜单。",
   "fonts": "粉笔手写体（Caveat/站酷快乐体/Segoe Print）；数字与点点线用同款。",
   "colors": [
    {
     "h": "#1E3329",
     "name": "黑板绿",
     "use": "板面（黑/墨绿皆可）"
    },
    {
     "h": "#E8E4DA",
     "name": "粉笔白",
     "use": "主字"
    },
    {
     "h": "#FFD9E8",
     "name": "彩粉笔",
     "use": "点缀"
    }
   ],
   "colorNote": "深板底 + 粉笔白为主，一支彩色粉笔做强调；粉尘低透明度让字更真。",
   "type": "手写短句 + 点点虚线对齐价格；标题可画框圈起。",
   "motion": "粉笔按笔画「写」出、板擦擦除切换；轻敲黑板强调。",
   "donts": "不要印刷体、不要高饱和、不要干净无粉尘（那就成了深色模式）。",
   "material": "板面颗粒、粉笔灰、木框、板擦。",
   "best_for": [
    "咖啡餐饮",
    "今日推荐模块",
    "教育应用",
    "小酒馆"
   ],
   "avoid_for": [
    "数据密集工具"
   ],
   "fp": {
    "圆角": "笔触",
    "阴影": "粉尘",
    "色数": "板底+白+彩",
    "渐变": "禁",
    "手写": "必需",
    "密度": "低"
   },
   "prompt": "用黑板粉笔风格设计：黑板绿底 #1E3329 带木框，粉笔白 #E8E4DA 手写体「今日特调」，虚线分隔菜单行「拿铁 ······ 18」（点点线对齐价格），彩粉笔 #FFD9E8 小花点缀，粉笔灰散落；粉笔按笔画写出、板擦擦除切换动效。写上黑板的东西，自带「认真推荐」。",
   "source": "known",
   "lineage": "咖啡馆黑板菜单惯例数字化；待核验。",
   "gui_tier": "na",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://cdn.dinehere.ai/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6NDE3MCwicHVyIjoiYmxvYl9pZCJ9fQ==--c6742c2b5a1adc0f2037ba30a41daf90ae97e84b/chalkboard-menu.png",
     "page": "https://dinehere.ai/uk/free-tools/menu-generator/templates/style/menu-board/chalkboard",
     "caption": "黑板粉笔风菜单界面模板：深色板面加手写粉笔字（Dinehere）"
    },
    {
     "img": "https://cdn.dinehere.ai/rails/active_storage/blobs/proxy/eyJfcmFpbHMiOnsiZGF0YSI6MTc1NywicHVyIjoiYmxvYl9pZCJ9fQ==--7393c3c516243b98fecbac7f881ae0d500a7814c/digital-board-menu.png",
     "page": "https://dinehere.ai/uk/free-tools/menu-generator/templates/style/menu-board/chalkboard",
     "caption": "黑板风电子菜单板模板案例（Dinehere）"
    }
   ],
   "references": [
    {
     "title": "粉笔字黑板风教学课件（ book118 文库）",
     "url": "https://max.book118.com/html/2025/0519/6233031240011130.shtm",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Fredericka the Great 粉笔素描字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/frederickathegreat",
     "type": "字体"
    },
    {
     "name": "Cabin Sketch 手绘双线素描字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/cabinsketch",
     "type": "字体"
    },
    {
     "name": "100 Chalkboard Textures 黑板纹理包",
     "url": "https://designerslab.io/resources/100-chalkboard-textures/",
     "type": "素材"
    }
   ]
  },
  {
   "id": "watercolor",
   "zh": "水彩晕染",
   "en": "Watercolor",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "低饱和",
    "手绘",
    "渐变"
   ],
   "summary": "水的意外之美：颜色在湿纸上自己扩散、边缘留下水痕——UI 里它是「呼吸感渐变」的天然版本。每种晕开都不重复，像每一朵云都不同。",
   "one": "水彩晕染（Watercolor）：颜色在湿纸上自己散步——边缘的水痕，是水的签名。",
   "feel": "透、润、轻盈——颜料酒在湿纸上那一瞬间的关系。",
   "cover": {
    "t": "watercolor",
    "bg": "#FBF9F4",
    "fg": "#4A6FA5",
    "ac": "#E88AA0",
    "x2": "#FFD23F"
   },
   "visual": "米纸底上三团晕开水彩（粉、蓝、黄）互相渗透边缘，模糊柔化；底部一条细墨线，角落斜体小字「aqua」。",
   "origin": "水彩媒介数百年的现代应用：2010s 婚礼邀请函、文艺品牌与母婴内容的标配插画语言；CSS/SVG 时代用模糊滤镜与纹理 mask 模拟。与中式水墨同源异趣（水彩重色、水墨重墨）。",
   "confuse": [
    {
     "id": "ink-wash",
     "txt": "水墨讲究墨分五色的东方笔法；水彩是西方透明色的晕染——同为水介质不同哲学"
    }
   ],
   "structure": "晕染分层：2-4 团大色块（边缘模糊渗透）+ 纸底留白 + 细线元素（线描主体/文字）压在色块上。",
   "fonts": "手写细体或细衬线（Cormorant Italic/思源宋 Light）；像画上的题字。",
   "colors": [
    {
     "h": "#E88AA0",
     "name": "霞粉",
     "use": "主晕"
    },
    {
     "h": "#4A6FA5",
     "name": "雾蓝",
     "use": "次晕"
    },
    {
     "h": "#FFD23F",
     "name": "藤黄",
     "use": "点缀晕"
    },
    {
     "h": "#FBF9F4",
     "name": "画纸米",
     "use": "底"
    }
   ],
   "colorNote": "透明叠加：色块重叠处自然混色（multiply 混合模式）；饱和度低留白多。",
   "type": "细字压色块（深色字落在浅晕上）；留白排版，不填满。",
   "motion": "色块极缓慢扩散收缩（呼吸）；纸张微倾时晕影偏移。",
   "donts": "不要硬边矢量图形混入、不要高饱和实色、不要对称工整。",
   "material": "水痕、纸纹、盐粒花纹（撒盐法）、铅笔淡描。",
   "best_for": [
    "婚礼请柬",
    "母婴亲子",
    "文艺品牌",
    "茶饮香氛"
   ],
   "avoid_for": [
    "硬科技",
    "电竞"
   ],
   "fp": {
    "圆角": "晕开",
    "阴影": "无（晕即影）",
    "色数": "3-4 透明色",
    "渐变": "水痕自然",
    "边缘": "模糊渗透",
    "密度": "低"
   },
   "prompt": "用水彩晕染（Watercolor）风格设计：画纸米底 #FBF9F4，三团模糊晕染水彩（霞粉 #E88AA0、雾蓝 #4A6FA5、藤黄 #FFD23F）边缘互相渗透留水痕，细墨线与斜体小字压在色块上；色块呼吸式扩散收缩动效；透明叠加混色、大量留白。颜色在湿纸上自己散步。",
   "source": "known",
   "lineage": "水彩媒介现代商业应用（2010s 婚庆/母婴潮）；待核验。",
   "gui_tier": "na",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/05/ai-create-fabulous-brush.jpg",
     "page": "https://www.uisdc.com/ai-create-fabulous-brush",
     "caption": "水彩晕染笔刷效果案例：柔和幻美的水彩质感（优设）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/05/ai-create-fabulous-brush-1.jpg",
     "page": "https://www.uisdc.com/ai-create-fabulous-brush",
     "caption": "水彩晕染视觉案例：笔刷渲染的柔和渐变（优设）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2015/05/ifeiwutut43-01.jpg",
     "page": "https://www.uisdc.com/ai-create-fabulous-brush",
     "caption": "水彩风界面视觉素材案例（优设）"
    }
   ],
   "references": [
    {
     "title": "Case Study: David Whyte Experience by Immersive Garden（Awwwards）",
     "url": "https://www.awwwards.com/case-study-david-whyte-experience-by-immersive-garden.html",
     "type": "article"
    },
    {
     "title": "水彩语言（CNKI 术语百科）",
     "url": "https://wiki.cnki.com.cn/HotWord/1439271.htm",
     "type": "wiki"
    },
    {
     "title": "正金仙珠宝服饰精品网页设计案例（新视野网页设计）",
     "url": "https://www.newscan.com.tw/web-design-cases/case-detail-3550.htm",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "CC0 Watercolor Textures 水彩纹理包",
     "url": "https://opengameart.org/content/cc0-watercolor-textures-watercolor70jpg",
     "type": "素材"
    },
    {
     "name": "爱给网水彩免扣素材",
     "url": "https://www.aigei.com/s?q=%E6%B0%B4%E5%BD%A9",
     "type": "素材"
    }
   ]
  },
  {
   "id": "guochao",
   "zh": "国潮",
   "en": "Guochao / China-Chic",
   "family": "chinese",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "高饱和",
    "手绘",
    "几何"
   ],
   "summary": "中国文化的当代 youth 译法：故宫口红、李宁悟道、大鱼海棠——传统纹样撞街头潮流，朱红鎏金配说唱态度。它不是复古，是把老元素当新素材的大胆混血。",
   "one": "国潮（Guochao）：祥云配 oversize——老祖宗的纹样，年轻人的穿法。",
   "feel": "张扬、自信、文化底气——红色不再是怀旧，是宣示。",
   "cover": {
    "t": "guochao",
    "bg": "#C8102E",
    "fg": "#F5E8CE",
    "ac": "#FFCE5C",
    "x2": "#E8C170"
   },
   "visual": "正红底上两排鎏金祥云弧线滚滚而过，宋体特粗「国潮」压在中央，一颗黄日高悬，底边一条金线封住构图。",
   "origin": "2018 年被媒体称为「国潮元年」：李宁「悟道」登陆纽约时装周、故宫文创爆发、B 站《国家宝藏》推动；视觉语法=传统元素库（祥云/朱雀/山水/书法）×街头潮流版式。优设/站酷等中文设计社区的本土风格自觉与此同步。",
   "confuse": [
    {
     "id": "neo-chinese",
     "txt": "新中式是雅致的留白文人趣味；国潮是街头的张扬混血——一个茶室一个球场"
    },
    {
     "id": "retro-state",
     "txt": "国营复古是工业年代素材；国潮是传统文化素材——同为红色气质迥异"
    }
   ],
   "structure": "传统元素网格化：祥云/回纹做分隔带与底纹；主视觉大面积传统符号 + 现代大字标题；对称与不对称混用。",
   "fonts": "宋体特粗/书法体做主标题（站酷文艺体、喜鹊造字），配现代无衬线正文；中文字是绝对主角。",
   "colors": [
    {
     "h": "#C8102E",
     "name": "朱砂红",
     "use": "底或主形"
    },
    {
     "h": "#E8C170",
     "name": "鎏金",
     "use": "纹样线"
    },
    {
     "h": "#FFCE5C",
     "name": "明黄",
     "use": "点缀"
    },
    {
     "h": "#F5E8CE",
     "name": "绢白",
     "use": "文字"
    }
   ],
   "colorNote": "朱红+鎏金是基本盘（可换青花蓝/黛绿变体）；红要正，金要亮；忌粉嫩色系。",
   "type": "大字当图形用：书法体/特粗宋体可叠印在纹样上；竖排传统格式可用。",
   "motion": "祥云滚动、水墨晕开、金线描边生长；配鼓点节奏。",
   "donts": "不要直接贴传统素材不加工（那是素材库不是设计）、不要日式和风元素混入、不要把红金做脏。",
   "material": "祥云、回纹、朱雀、山水、书法、印章；可拼贴剪纸与版画质感。",
   "best_for": [
    "国货品牌",
    "文化 IP",
    "节日营销",
    "餐饮老字号年轻化"
   ],
   "avoid_for": [
    "外资极简品牌",
    "北欧风产品"
   ],
   "fp": {
    "圆角": "随纹样",
    "阴影": "无或版画硬影",
    "色数": "红金为主",
    "渐变": "少",
    "元素": "传统符号库",
    "密度": "中高"
   },
   "prompt": "【定位】用国潮（Guochao / China-Chic）设计：祥云配 oversize——老祖宗的纹样，年轻人的穿法。\n【结构】传统纹样（祥云/回纹/山水）做底纹与边框，现代栅格排版，标题区可大胆出血。\n【字体】思源宋体 Heavy 特粗宋做标题、黑体做正文，点题处可放单字书法。\n【颜色】正红 #C8102E 打底、鎏金 #E8C170 做线条与点缀、墨黑 #1A1A1A 压字；红金为主，其余颜色退场。\n【排版】标题大而张扬、可竖排，正文清晰现代，中西混排注意基线统一。\n【质感】烫金纹理、朱印印章、宣纸颗粒；可拼贴波普元素，但传统纹样是主角。\n【动效】纹样缓移、金线描边生长；不要赛博霓虹、不要 3D 渲染人物、不要和风元素混入。\n【边界】适合文化 IP、节庆营销、国货品牌；不适合外资科技产品的日常界面。",
   "source": "known",
   "lineage": "2018 国潮元年脉络（李宁纽约周/故宫文创）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "prompt_negative": "不要日式和风纹样（波点/浮世绘/樱花除外需谨慎）；不要赛博朋克霓虹；不要纯黑底配荧光色；不要细弱现代无衬线做标题；不要莫兰迪低饱和；不要真实人像做主视觉；不要西方衬线字体。",
   "case_images": [
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2024/12/04/92698/92698-2032506-20241204120850.png",
     "page": "https://artdesign.org.cn/article/view/id/92698",
     "caption": "国潮风手机界面案例：传统纹样融入移动 UI（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2024/12/04/92698/92698-2032507-20241204120850.png",
     "page": "https://artdesign.org.cn/article/view/id/92698",
     "caption": "国潮风 App 界面设计案例：朱红金色东方元素（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2024/12/04/92698/92698-2032508-20241204120850.png",
     "page": "https://artdesign.org.cn/article/view/id/92698",
     "caption": "国潮手机主题界面设计展示（《艺术与设计》）"
    }
   ],
   "references": [
    {
     "title": "解读国潮设计：在日用家常中彰显文化意蕴（中国新闻网）",
     "url": "http://www.chinanews.com.cn/cul/2022/03-25/9711216.shtml",
     "type": "article"
    },
    {
     "title": "国潮（百度百科）",
     "url": "https://baike.baidu.com/item/%E5%9B%BD%E6%BD%AE",
     "type": "wiki"
    },
    {
     "title": "《国风逐星，航天华夏》国潮界面作品（腾讯设计开放平台）",
     "url": "https://topd.tencent.com/detail/464297",
     "type": "article"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/guochao/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/guochao/mobile.html",
     "device": "mobile"
    }
   ],
   "color_variants": [
    {
     "name": "青花蓝白",
     "colors": [
      {
       "h": "#F4F7FB",
       "name": "月白",
       "use": "底"
      },
      {
       "h": "#1E4B8F",
       "name": "瓷蓝",
       "use": "主色"
      },
      {
       "h": "#27496D",
       "name": "黛蓝",
       "use": "文字与纹样"
      }
     ]
    },
    {
     "name": "墨金",
     "colors": [
      {
       "h": "#14100E",
       "name": "玄墨",
       "use": "底"
      },
      {
       "h": "#D4AF37",
       "name": "金",
       "use": "线条与点缀"
      },
      {
       "h": "#B03A2E",
       "name": "朱砂",
       "use": "印章与强调"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "wordshub/free-font 免费商用中文字体合集",
     "url": "https://github.com/wordshub/free-font",
     "type": "字体"
    },
    {
     "name": "站酷字体系列官方下载页",
     "url": "https://www.zcool.com.cn/special/zcoolfonts/",
     "type": "字体"
    },
    {
     "name": "iconfont 国潮图标库搜索",
     "url": "https://www.iconfont.cn/search/index?searchType=icon&q=%E5%9B%BD%E6%BD%AE",
     "type": "图标"
    }
   ]
  },
  {
   "id": "neo-chinese",
   "zh": "新中式",
   "en": "Neo-Chinese Style",
   "family": "chinese",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "低饱和",
    "大量留白",
    "手绘"
   ],
   "summary": "文人画进客厅：茶色、留白、一根墨枝、一枚朱印——比国潮安静得多的高级感。茶饮新贵（煮葉、tea'stone）与地产项目共同把它做成了当代东方的默认审美。",
   "one": "新中式（Neo-Chinese Style）：一根墨枝一杯茶——文人画的留白，泡进了当代生活。",
   "feel": "安静、雅致、有呼吸——宣纸上落了一枝梅，其他什么都不用加。",
   "cover": {
    "t": "neochinese",
    "bg": "#F2EDE3",
    "fg": "#3E3A33",
    "ac": "#B3402E",
    "x2": "#B3402E"
   },
   "visual": "茶色宣纸底上一条细线如远山水平，一根墨枝斜出（枝上一颗朱色果），右下角一个小小的「茶」字，留白占七成。",
   "origin": "从 2008 北京奥运视觉（原研哉参与的始祖鸟？不——是陈幼坚、靳埭强一脉的东方现代主义）延续出的当代脉络：靳埭强「东情西韵」是其方法论祖源；2015 后茶饮与地产空间将「新中式」定型为大众词汇。",
   "confuse": [
    {
     "id": "japanese-minimal",
     "txt": "日式侘寂源于禅茶但气质更枯；新中式有文人画的暖与雅"
    },
    {
     "id": "guochao",
     "txt": "国潮是街头的红；新中式是书斋的茶——同一文化的两种心情"
    }
   ],
   "structure": "留白七成：一根线/一枝花/一枚印的极简构图；竖排小字；不对称平衡（一边重一边空）。",
   "fonts": "细宋（思源宋 Light/方正清刻本悦宋）做标题，黑体小字注；字距放宽如呼吸。",
   "colors": [
    {
     "h": "#F2EDE3",
     "name": "宣纸茶白",
     "use": "底"
    },
    {
     "h": "#3E3A33",
     "name": "墨色",
     "use": "枝与字"
    },
    {
     "h": "#B3402E",
     "name": "朱砂",
     "use": "果与印（唯一彩色）"
    }
   ],
   "colorNote": "茶白+墨色为全部，朱砂一枚点睛；彩色超过一处就俗。",
   "type": "竖排可用；标题细宋大字距；题字式排版（像画上落款）。",
   "motion": "墨枝以书法笔顺写出、朱印「盖」下、水墨轻晕。",
   "donts": "不要满铺纹样（那是国潮）、不要高饱和、不要对称呆板。",
   "material": "宣纸纹、梅枝、茶器、印章、飞白笔触。",
   "best_for": [
    "茶饮品牌",
    "雅集空间",
    "文化出版",
    "高端民宿"
   ],
   "avoid_for": [
    "电竞娱乐",
    "大促卖场"
   ],
   "fp": {
    "圆角": "0-2px",
    "阴影": "无",
    "色数": "2+1 点睛",
    "渐变": "墨晕",
    "留白": "≥70%",
    "密度": "极低"
   },
   "prompt": "用新中式（Neo-Chinese）风格设计：宣纸茶白底 #F2EDE3，留白七成，一根墨枝斜出（枝上一颗朱砂果 #B3402E），细线如远山水平，右下小字「茶」如落款；细宋标题字距放宽，竖排可用；墨枝按书法笔顺写出、朱印盖下动效。文人画的留白泡进当代生活——安静雅致，彩色只许一枚。",
   "source": "known",
   "lineage": "靳埭强「东情西韵」方法论脉络 + 茶饮空间定型；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2024/08/29/91434/91434-1990279-20240829140603.jpeg",
     "page": "https://www.artdesign.org.cn/article/view/id/91434",
     "caption": "新中式写意空间案例：宋代园林意境的现代转译（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2024/08/29/91434/91434-1990280-20240829140603.png",
     "page": "https://www.artdesign.org.cn/article/view/id/91434",
     "caption": "新中式空间设计案例：留白与木色格栅（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2024/08/29/91434/91434-1990281-20240829140603.png",
     "page": "https://www.artdesign.org.cn/article/view/id/91434",
     "caption": "“反思型怀旧”视角下的新中式设计（《艺术与设计》）"
    }
   ],
   "references": [
    {
     "title": "“新中式”设计：从“中国元素运用”到“审美体系建构”（光明网）",
     "url": "https://news.gmw.cn/2025-09/21/content_38298723.htm",
     "type": "article"
    },
    {
     "title": "Neo-Chinese Style Shines on International Catwalks（Women of China）",
     "url": "https://www.womenofchina.cn/womenofchina/In-depth/blendingin/2501/1473-1.htm",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Source Han Serif 思源宋体",
     "url": "https://github.com/adobe-fonts/source-han-serif",
     "type": "字体"
    },
    {
     "name": "LXGW WenKai 霞鹜文楷",
     "url": "https://github.com/lxgw/LxgwWenKai",
     "type": "字体"
    },
    {
     "name": "Noto Serif SC 思源宋体",
     "url": "https://github.com/google/fonts/tree/main/ofl/notoserifsc",
     "type": "字体"
    }
   ]
  },
  {
   "id": "retro-hongkong",
   "zh": "复古港风",
   "en": "Retro Hong Kong",
   "family": "chinese",
   "era": "1980s",
   "mode": "dark",
   "tags": [
    "霓虹发光",
    "高饱和",
    "拼贴"
   ],
   "summary": "80-90 年代香港街景的霓虹森林：密密麻麻的繁体招牌、绿白红三色灯管、王家卫电影的红绿撞色。《花样年华》和重庆大厦的视觉总和——湿热的江湖气。",
   "one": "复古港风（Retro Hong Kong）：密密麻麻的霓虹招牌——繁体字在夜里替整条街说话。",
   "feel": "湿热、市井、王家卫——霓虹灯管滋滋响，slow motion 走过重庆大厦。",
   "cover": {
    "t": "hkkong",
    "bg": "#101418",
    "fg": "#3A4A55",
    "ac": "#3EE6C1",
    "x2": "#FFE082",
    "x3": "#FF6B6B"
   },
   "visual": "夜色底上两块霓虹招牌框并排：绿字「大排档」与黄字「粥粉面」灯管描边发光，下方红色「深夜營業」灯字；暗处横条纹像百叶窗的街影。",
   "origin": "1960s-90s 香港霓虹招牌工艺（港式「冒牌字」手艺）与街景视觉；王家卫电影（1990-2000）与《新龙门客栈》时代的武侠海报词汇；2010s《银翼杀手 2049》美术团队公开承认香港霓虹街是其灵感源。M+ 博物馆 2014 起做霓虹招牌保育（HKNeon Heritage）。",
   "confuse": [
    {
     "id": "neon-sign",
     "txt": "neon-sign 是单块灯牌语法；港风是整条街的招牌森林+粤语市井语境"
    },
    {
     "id": "cyberpunk-ui",
     "txt": "赛博朋克借了香港街做未来想象；港风是它自己的黄金年代记忆"
    }
   ],
   "structure": "招牌森林：多层灯牌框（方框灯管字）密排 + 街影横纹 + 粤语字词（大排档/深夜營業）；信息密集到溢出。",
   "fonts": "繁体字为主：北魏楷书体（港式招牌正字，如「李漢港楷」）、明體標題；中英混排小字。",
   "colors": [
    {
     "h": "#101418",
     "name": "夜街黑绿",
     "use": "底"
    },
    {
     "h": "#3EE6C1",
     "name": "灯管青绿",
     "use": "主招牌"
    },
    {
     "h": "#FFE082",
     "name": "灯管黄",
     "use": "次招牌"
    },
    {
     "h": "#FF6B6B",
     "name": "灯管红",
     "use": "强调字"
    }
   ],
   "colorNote": "绿白红黄四色灯管在暗底上密排；每块招牌一个色，密而不乱靠字重区分。",
   "type": "繁体北魏楷书大字嵌灯管框；中英混排小字信息；竖排招牌可用。",
   "motion": "灯管滋滋闪烁、某块招牌接触不良、雨后反光。",
   "donts": "不要简体字招牌（出戏）、不要稀疏留白（港风要密）、不要现代圆角 UI。",
   "material": "灯管、铁架、雨夜、蒸笼蒸汽、双层巴士剪影。",
   "best_for": [
    "茶餐厅大排档",
    "港式奶茶",
    "复古港片活动",
    "粤语文创"
   ],
   "avoid_for": [
    "北欧极简品牌",
    "国际会议"
   ],
   "fp": {
    "圆角": "灯管框",
    "阴影": "辉光",
    "色数": "绿白红黄",
    "渐变": "辉光",
    "繁体": "正字必要",
    "密度": "招牌森林"
   },
   "prompt": "用复古港风（Retro Hong Kong）风格设计：夜街黑绿底 #101418，灯管招牌森林——绿 #3EE6C1「大排档」、黄 #FFE082「粥粉面」方框灯管字并排发光，红 #FF6B6B「深夜營業」强调；繁体北魏楷书体（李漢港楷），街影横纹与灯管滋滋闪烁；信息密到溢出。霓虹替整条街说话。",
   "source": "known",
   "lineage": "港式霓虹招牌工艺与王家卫电影视觉；M+ 霓虹保育项目佐证；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://q1.itc.cn/images01/20250622/0b9e05dc069147d488bb7c9563943ed6.jpeg",
     "page": "https://www.sohu.com/a/906681060_120171540",
     "caption": "复古港风茶餐厅场景设计：霓虹招牌与卡座（搜狐）"
    },
    {
     "img": "https://q9.itc.cn/q_70/images01/20250622/d6516378d2aa4927a3e9681b14018fe9.jpeg",
     "page": "https://www.sohu.com/a/906681060_120171540",
     "caption": "港式茶餐厅室内复刻：马赛克瓷砖与怀旧陈设（搜狐）"
    },
    {
     "img": "https://q1.itc.cn/q_70/images01/20250622/3ee398fd49d44b389f210dea35cafd9e.jpeg",
     "page": "https://www.sohu.com/a/906681060_120171540",
     "caption": "广盈香港茶餐厅港味经典场景设计（搜狐）"
    }
   ],
   "references": [
    {
     "title": "复古港风：一种源自上世纪80/90年代香港的风格（百度百科）",
     "url": "https://baike.baidu.com/item/%E5%A4%8D%E5%8F%A4%E6%B8%AF%E9%A3%8E/68403330",
     "type": "wiki"
    },
    {
     "title": "Wong Kar-wai — In the Mood for Love 王家卫《花样年华》美学解读（Curio）",
     "url": "https://designbycurio.com/zh/wong-kar-wai-mood-for-love-2000",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "自由香港楷書 freehkkai",
     "url": "https://github.com/freehkfonts/freehkkai",
     "type": "字体"
    },
    {
     "name": "iconfont 港风图标库搜索",
     "url": "https://www.iconfont.cn/search/index?searchType=icon&q=%E6%B8%AF%E9%A3%8E",
     "type": "图标"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/retro-hongkong/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/retro-hongkong/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "cyber-guofeng",
   "zh": "赛博国风",
   "en": "Cyber Guofeng",
   "family": "chinese",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "霓虹发光",
    "几何",
    "等宽字"
   ],
   "summary": "东方符号的电子化转世：青绿山水变成霓虹线框、窗棂格变成数据网格、《黑神话：悟空》的世界观 UI。国潮的暗夜版本——赛博佛寺与电子香火。",
   "one": "赛博国风（Cyber Guofeng）：窗棂格变成数据网格——山水画里的山，现在是霓虹做的。",
   "feel": "神秘、电子、东方赛博——电子木鱼敲出回响，佛寺亮着青色灯带。",
   "cover": {
    "t": "cyberfr",
    "bg": "#0C1420",
    "fg": "#3EE6C1",
    "ac": "#FF9E3D",
    "x2": "#00F0FF"
   },
   "visual": "深青黑底上一扇巨大的发光窗棂格（几何分割如冰裂纹），格心一颗青色圆珠像数据舍利，底部青色灯带，顶部等宽小字「東方 · CYBER」。",
   "origin": "2020 年《原神》璃月地区、《黑神话：悟空》（2024）演示把东方元素+高科材质做成全球爆款；国内设计圈「赛博国风/东方赛博」词汇随游戏美术与国风电子音乐（如徐梦圆 China 系列）流行。",
   "confuse": [
    {
     "id": "cyberpunk-ui",
     "txt": "赛博朋克是西方反乌托邦；赛博国风用东方符号叙事——霓虹里没有英文招牌"
    },
    {
     "id": "guochao",
     "txt": "国潮是白天的红金；赛博国风是深夜的青黑荧光"
    }
   ],
   "structure": "东方几何×数据层：窗棂/冰裂纹/斗拱做网格骨架，粒子与等宽字做数据层；文字中英混排但中文为主。",
   "fonts": "宋体/黑体大字 + 等宽数据小字；可用篆书元素做图标语言。",
   "colors": [
    {
     "h": "#0C1420",
     "name": "玄夜青",
     "use": "底"
    },
    {
     "h": "#3EE6C1",
     "name": "电子青",
     "use": "线框主色"
    },
    {
     "h": "#FF9E3D",
     "name": "鎏金橙",
     "use": "灯带点缀"
    }
   ],
   "colorNote": "玄青底 + 电子青线框（霓虹紫可替换）；金橙做灯火——青与金是东方赛博的对色。",
   "type": "中文大字宋体 + 等宽小字数据；竖排书法字可做发光霓虹管。",
   "motion": "窗棂格电流流过、粒子舍利旋转、符文化为数据流。",
   "donts": "不要西式哥特混入、不要纯赛博无东方符号（那就只是赛博朋克）、不要大红大绿。",
   "material": "冰裂纹窗棂、全息山水、电子香火粒子、青铜纹样线框。",
   "best_for": [
    "国风游戏",
    "电子国风音乐",
    "文化科技展",
    "数字文创"
   ],
   "avoid_for": [
    "传统正庄场合",
    "老年向产品"
   ],
   "fp": {
    "圆角": "直角+圆珠",
    "阴影": "霓虹辉光",
    "色数": "玄青+青+橙",
    "渐变": "辉光",
    "符号": "东方骨架必需",
    "密度": "中"
   },
   "prompt": "用赛博国风（Cyber Guofeng）风格设计：玄夜青底 #0C1420，电子青 #3EE6C1 的窗棂冰裂纹网格骨架发光，格心青色数据圆珠如舍利，鎏金橙 #FF9E3D 灯带点缀，等宽小字「東方 · CYBER」；宋体大字配等宽数据、篆书元素做图标；格上电流流过、粒子旋转。东方符号的电子化转世——赛博佛寺的青色灯带。",
   "source": "known",
   "lineage": "《原神》璃月与《黑神话：悟空》美术脉络；国风电子音乐场景；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://www.stylekit.top/styles/cyber-chinese/opengraph-image?v=brand-v3",
     "page": "https://www.stylekit.top/zh/styles/cyber-chinese",
     "caption": "赛博中华风界面风格预览：霓虹配色叠层东方纹样（StyleKit）"
    },
    {
     "img": "https://img.color5.com/uploads/allimg/20240305/1-240305133601D1.png",
     "page": "https://www.color5.com/upload/color-scheme/34586.html",
     "caption": "潮起东方·乐无界国风视觉与配色方案案例（Color5）"
    }
   ],
   "references": [
    {
     "title": "铉枢风格库 XuanShu UI Gallery：赛博国风控制面板主题（GitHub）",
     "url": "https://github.com/tsingxuanhan/xuanshu-ui-gallery",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "铉枢赛博控制面板·霓虹夜色",
     "colors": [
      {
       "h": "#0a0a0f",
       "name": "深渊夜黑",
       "use": "页面底色"
      },
      {
       "h": "#12121a",
       "name": "面板炭黑",
       "use": "卡片表面"
      },
      {
       "h": "#1a1a28",
       "name": "浮层蓝黑",
       "use": "抬升面板/表格"
      },
      {
       "h": "#00fff0",
       "name": "霓虹青",
       "use": "主强调/标题/边框光晕"
      },
      {
       "h": "#ff00ff",
       "name": "霓虹品红",
       "use": "次强调/渐变对"
      },
      {
       "h": "#f0ff00",
       "name": "荧光黄",
       "use": "警示/高亮标签"
      },
      {
       "h": "#e0e0e0",
       "name": "冷灰白",
       "use": "正文文字"
      },
      {
       "h": "#707080",
       "name": "暗灰蓝",
       "use": "次要文字"
      },
      {
       "h": "#ff3366",
       "name": "警示红",
       "use": "错误状态"
      }
     ],
     "src": "doc"
    },
    {
     "name": "铉枢赛博控制面板·晨雾亮色",
     "colors": [
      {
       "h": "#e8e8f0",
       "name": "晨雾灰",
       "use": "页面底色"
      },
      {
       "h": "#f0f0f8",
       "name": "云石灰",
       "use": "卡片表面"
      },
      {
       "h": "#f8f8ff",
       "name": "珍珠白",
       "use": "抬升面板"
      },
      {
       "h": "#1a1a2e",
       "name": "墨蓝黑",
       "use": "正文文字"
      },
      {
       "h": "#5a5a70",
       "name": "灰紫蓝",
       "use": "次要文字"
      },
      {
       "h": "#00fff0",
       "name": "霓虹青",
       "use": "主强调（亮色主题沿用霓虹核心色）"
      },
      {
       "h": "#ff00ff",
       "name": "霓虹品红",
       "use": "次强调"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "铉枢风格库赛博国风 UI 画廊",
     "url": "https://github.com/tsingxuanhan/xuanshu-ui-gallery",
     "type": "组件库"
    },
    {
     "name": "未来荧黑 Glow Sans 现代几何黑体",
     "url": "https://github.com/welai/glow-sans",
     "type": "字体"
    },
    {
     "name": "iconfont 赛博国风图标库搜索",
     "url": "https://www.iconfont.cn/search/index?searchType=icon&q=%E8%B5%9B%E5%8D%9A%E5%9B%BD%E9%A3%8E",
     "type": "图标"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/cyber-guofeng/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/cyber-guofeng/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "ink-wash",
   "zh": "水墨风",
   "en": "Ink Wash",
   "family": "chinese",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "低饱和",
    "手绘",
    "大量留白"
   ],
   "summary": "墨分五色的东方渲染：焦浓重淡清，一笔山水自己会呼吸。游戏《 scripture 墨魂》与《大鱼海棠》的水世界——留白即构图，墨即全部色彩。",
   "one": "水墨风（Ink Wash）：墨分五色——焦浓重淡清，一笔下去山水自己生长。",
   "feel": "氤氲、苍润、纸上烟云——墨在宣纸上洇开的每一秒都不同。",
   "cover": {
    "t": "inkwash",
    "bg": "#F7F4EC",
    "fg": "#2B2B2B",
    "ac": "#B3402E",
    "x2": "#B3402E"
   },
   "visual": "宣纸白底：两团模糊墨色晕成远近山峦（近浓远淡），一枚朱砂圆印，左上竖排「山水」小字；大量留白让山自己呼吸。",
   "origin": "水墨画千年传统的数字转译：《墨魂》（2020）、《大鱼海棠》（2016）、央视《山水中国的美》包装；技术核心是墨晕滤镜与流体模拟（游戏《盗梦空间》案？——准确说《GRIS》《墨境》类渲染管线）。与日式墨绘（sumi-e）同源异流。",
   "confuse": [
    {
     "id": "japanese-minimal",
     "txt": "日式侘寂重「物性静」；水墨重「气韵动」——一个收拾茶室一个挥毫"
    },
    {
     "id": "watercolor",
     "txt": "水彩叠色重透明；水墨是单色系内的浓淡五阶"
    }
   ],
   "structure": "散点透视留白构图：远山淡墨/近景浓墨/中景留白云雾；竖排题字+朱印收角。",
   "fonts": "书法题字（楷/行）+ 细宋小注；竖排传统；字如落款不抢画。",
   "colors": [
    {
     "h": "#F7F4EC",
     "name": "宣纸白",
     "use": "底"
    },
    {
     "h": "#2B2B2B",
     "name": "松烟墨",
     "use": "全部墨阶"
    },
    {
     "h": "#B3402E",
     "name": "朱砂",
     "use": "印"
    }
   ],
   "colorNote": "单色墨阶五档（焦浓重淡清）+ 一枚朱印；彩色多于一枚即破功。",
   "type": "竖排书法题字 + 朱印；横排小注细宋；字是画的一部分。",
   "motion": "墨晕缓慢洇开、飞白笔画生长；如研磨的节奏。",
   "donts": "不要多彩、不要锐利矢量边、不要填满画布（留白是构图本体）。",
   "material": "宣纸纹、墨晕、飞白、印章、远山。",
   "best_for": [
    "文化纪录片",
    "茶禅品牌",
    "国风游戏开场",
    "诗歌内容"
   ],
   "avoid_for": [
    "促销电商",
    "娱乐综艺"
   ],
   "fp": {
    "圆角": "墨晕",
    "阴影": "墨阶即影",
    "色数": "墨五阶+朱印",
    "渐变": "墨晕必需",
    "透视": "散点",
    "密度": "留白为主"
   },
   "prompt": "用水墨风（Ink Wash）风格设计：宣纸白底 #F7F4EC，松烟墨 #2B2B2B 两团晕染成远近山峦（近浓远淡，焦浓重淡清五阶），大量留白，朱砂圆印 #B3402E 与竖排题字「山水」收角；墨晕缓慢洇开动效。墨分五色，留白即构图——一笔下去山水自己生长。",
   "source": "known",
   "lineage": "水墨画传统数字转译（《墨魂》《大鱼海棠》案例）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://img.redocn.com/shejigao/20120502/20120423_fc6081f004334a810eedUrp3a6Q3gj70.jpg",
     "page": "https://sucai.redocn.com/wangye_1195345.html",
     "caption": "中国风水墨网页设计模板案例：山水留白构图（红动中国）"
    },
    {
     "img": "https://pic.ibaotu.com/19/65/78/12Q888piCHcs.jpg-0.jpg!ww700",
     "page": "https://m.ibaotu.com/sucai/19657812.html",
     "caption": "水墨风 H5 启动页界面：二十四节气小寒（包图网）"
    },
    {
     "img": "https://pic.ibaotu.com/19/65/78/12Q888piCHcs.jpg-1.jpg!ww700",
     "page": "https://m.ibaotu.com/sucai/19657812.html",
     "caption": "水墨晕染界面视觉案例（包图网）"
    }
   ],
   "references": [
    {
     "title": "水墨画（百度百科）",
     "url": "https://baike.baidu.com/item/%E6%B0%B4%E5%A2%A8%E7%94%BB",
     "type": "wiki"
    },
    {
     "title": "inkview：把任意页面重设计为水墨风的开源工具（GitHub）",
     "url": "https://github.com/qybaihe/inkview",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "InkView 水墨令牌系统",
     "colors": [
      {
       "h": "#f6f1e6",
       "name": "宣纸底",
       "use": "页面背景"
      },
      {
       "h": "#fffaf0",
       "name": "纸面白",
       "use": "卡片/面板表面"
      },
      {
       "h": "#eee3d0",
       "name": "深纸色",
       "use": "次级表面"
      },
      {
       "h": "#201c18",
       "name": "浓墨",
       "use": "正文文字"
      },
      {
       "h": "#6f675d",
       "name": "淡墨",
       "use": "次要文字"
      },
      {
       "h": "#2a2723",
       "name": "墨线",
       "use": "描边/分隔线"
      },
      {
       "h": "#b64232",
       "name": "朱砂",
       "use": "印章/状态标记/重点"
      },
      {
       "h": "#2f536f",
       "name": "靛青",
       "use": "链接/次强调"
      },
      {
       "h": "#5c7f67",
       "name": "玉绿",
       "use": "次强调/点缀"
      },
      {
       "h": "#b78642",
       "name": "赭石",
       "use": "暖点缀"
      },
      {
       "h": "#c8a65a",
       "name": "泥金",
       "use": "高光点缀"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "inkview 页面水墨风重设计开源工具",
     "url": "https://github.com/qybaihe/inkview",
     "type": "组件库"
    },
    {
     "name": "Long Cang 龙藏手写体",
     "url": "https://github.com/google/fonts/tree/main/ofl/longcang",
     "type": "字体"
    },
    {
     "name": "Liu Jian Mao Cao 连笔草书字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/liujianmaocao",
     "type": "字体"
    }
   ]
  },
  {
   "id": "palace-style",
   "zh": "宫廷风",
   "en": "Palace / Imperial",
   "family": "chinese",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "高饱和",
    "几何",
    "渐变"
   ],
   "summary": "紫禁城的视觉规范：宫墙红、琉璃黄、金钉朱门——故宫文创把它从城墙上请进手机。对称即威仪，金色即等级，六百年皇权的配色纪律。",
   "one": "宫廷风（Palace / Imperial）：宫墙红配琉璃金钉——紫禁城的配色纪律，对称就是威仪。",
   "feel": "恢弘、严整、等级分明——朱门一开，六百年的秩序扑面而来。",
   "cover": {
    "t": "palace",
    "bg": "#9E2B25",
    "fg": "#E8C170",
    "ac": "#FFCE5C",
    "x2": "#8B6F2E",
    "x3": "#5C4718"
   },
   "visual": "宫墙红整面：顶部一条琉璃金檐带，墙上一排金门钉，中央一扇金框朱门带两枚门环——对称严整，威仪十足。",
   "origin": "明清宫廷建筑色彩规范（官式彩画制度：和玺彩画的朱红+沥粉贴金）；2013 起故宫淘宝与《我在故宫修文物》把这套色系做成国民审美（故宫口红系列即直接取色）。「宫廷风」随汉服与国潮细分而出圈。",
   "confuse": [
    {
     "id": "guochao",
     "txt": "国潮把宫廷元素拆散重组进街头；宫廷风遵守原本的对称与等级秩序"
    }
   ],
   "structure": "中轴对称：檐带 + 门钉横列 + 大门居中；所有元素左右镜像；比例恢弘（元素大、间距足）。",
   "fonts": "榜书楷体/馆阁体大字居中；横匾式排版（字嵌金框）。",
   "colors": [
    {
     "h": "#9E2B25",
     "name": "宫墙红",
     "use": "主底"
    },
    {
     "h": "#E8C170",
     "name": "琉璃金",
     "use": "檐带门钉"
    },
    {
     "h": "#5C4718",
     "name": "沉金",
     "use": "暗部"
    }
   ],
   "colorNote": "红金二元（可加青绿彩画点缀但克制）；红必须沉（朱砂不粉）；金要「贴」上去的厚重感。",
   "type": "馆阁体/榜书大字居中嵌金框；竖排匾额可用；字距严整。",
   "motion": "宫门缓开（对开双扇）、门钉列队点亮、檐带金光扫过。",
   "donts": "不要破坏对称、不要轻盈跳跃动效、不要低饱和发粉的红。",
   "material": "宫墙漆面、鎏金铜钉、琉璃瓦、汉白玉。",
   "best_for": [
    "文博文创",
    "高端国宴",
    "历史纪录片",
    "春节营销"
   ],
   "avoid_for": [
    "轻快日用品",
    "极简品牌"
   ],
   "fp": {
    "圆角": "0（规整）",
    "阴影": "檐下影",
    "色数": "红金",
    "渐变": "漆面微光",
    "对称": "强制中轴",
    "密度": "恢弘疏朗"
   },
   "prompt": "用宫廷风（Palace/Imperial）风格设计：宫墙红 #9E2B25 整面中轴对称构图——顶部琉璃金檐带 #E8C170，一排金门钉，中央金框朱门带门环，暗金 #5C4718 做檐下阴影；馆阁体大字嵌金框横匾；宫门缓开与金光扫过动效。六百年皇权的配色纪律——对称即威仪。",
   "source": "known",
   "lineage": "明清官式彩画制度 + 故宫文创（2013-）取色脉络；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://img.dpm.org.cn/Uploads/image/2024/06/15/1718442209SuEyjSpvw1.jpg",
     "page": "https://www.dpm.org.cn/shuziduobaoge.html",
     "caption": "数字多宝阁宫廷文物数字化展示界面（故宫博物院）"
    },
    {
     "img": "https://img.dpm.org.cn/Uploads/image/2024/04/30/1714450493JdsBlxksO1.png",
     "page": "https://www.dpm.org.cn/classify_detail/367781.html",
     "caption": "故宫“吉光片羽”清代宫廷雕版文物展展览设计（获红点奖，故宫博物院）"
    }
   ],
   "references": [
    {
     "title": "基于情感化设计理论的博物馆网站界面设计研究——以故宫博物院网站为例（美术教育研究）",
     "url": "https://wap.cnki.net/touch/web/Journal/Article/MSJY202404025.html",
     "type": "article"
    },
    {
     "title": "技术可供性视角下的故宫博物院数字文物库3D交互设计——以数字多宝阁为例（CNKI）",
     "url": "https://wenyi.cnki.net/detail?sysid=20&filename=DFSC202606039&tablename=CJFVLAST&resid=1",
     "type": "article"
    },
    {
     "title": "故宫网站获得国际博协大会多媒体艺术节网络艺术综合类金奖（故宫博物院）",
     "url": "https://www.dpm.org.cn/classify_detail/167030.html",
     "type": "article"
    },
    {
     "title": "故宫博物院官网",
     "url": "https://www.dpm.org.cn/",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "站酷小薇LOGO体 古典雅致字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/zcoolxiaowei",
     "type": "字体"
    },
    {
     "name": "故宫名画记 高清古画库",
     "url": "https://minghuaji.dpm.org.cn",
     "type": "素材"
    },
    {
     "name": "故宫博物院数字文物库",
     "url": "https://digicol.dpm.org.cn",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/palace-style/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/palace-style/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "dunhuang",
   "zh": "敦煌风",
   "en": "Dunhuang",
   "family": "chinese",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "低饱和",
    "渐变",
    "有机形状"
   ],
   "summary": "莫高窟的千年配色：土红、石青、石绿在风沙里褪成的浑然——飞天飘带与藻井纹样的取色库。王者荣耀与敦煌研究院联名让「敦煌色」成了设计圈的显学。",
   "one": "敦煌风（Dunhuang）：土红石青在风沙里褪了一千年——飞天飘带的颜色，浑然天成。",
   "feel": "苍茫、绚烂、时间的包浆——洞窟里一千年前的画还没干透。",
   "cover": {
    "t": "dunhuang",
    "bg": "#E8D5B0",
    "fg": "#2E7D8A",
    "ac": "#2E7D8A",
    "x2": "#2E7D8A",
    "x3": "#C8553D",
    "x4": "#7A5C3A"
   },
   "visual": "沙土黄底：三条飞天飘带（石青、土红、赭石）从左上飘向右下带弧度，两个矿物色圆点如散落的花钿，底边一条土黄砂带。",
   "origin": "莫高窟 4-14 世纪壁画的矿物颜料体系（土红/石青/石绿/赭石，铅丹氧化变黑的「黑飞天」）；2018 王者荣耀 × 敦煌研究院「遇见飞天」皮肤、2020 敦煌博物馆联名潮牌使其成为设计显学。「敦煌配色卡」在中文设计社区广泛传播。",
   "confuse": [
    {
     "id": "guochao",
     "txt": "国潮是都市街头的红金；敦煌是洞窟里风沙褪过的土色矿彩"
    }
   ],
   "structure": "飞天曲线构图：飘带弧线主导画面动势；藻井放射纹做容器；砂土底纹全覆盖。",
   "fonts": "写经体/魏碑做标题（古朴带隶意）；横竖排皆宜；字像壁画题榜。",
   "colors": [
    {
     "h": "#E8D5B0",
     "name": "沙土黄",
     "use": "底"
    },
    {
     "h": "#2E7D8A",
     "name": "石青",
     "use": "主飘带"
    },
    {
     "h": "#C8553D",
     "name": "土红",
     "use": "次飘带"
    },
    {
     "h": "#7A5C3A",
     "name": "赭石",
     "use": "砂带暗部"
    }
   ],
   "colorNote": "矿彩色板：土红/石青/石绿/赭石/米黄——全部像褪了一千年；禁现代荧光色。",
   "type": "写经体/魏碑大字；字嵌题榜方框；竖排仿壁画题记。",
   "motion": "飘带缓慢飘动、砂粒飘落、矿物色晕染。",
   "donts": "不要鲜艳正红正蓝（要褪色感）、不要现代几何直线、不要光滑质感。",
   "material": "砂土颗粒、矿物颜料肌理、飘带、莲花纹、藻井。",
   "best_for": [
    "文博联名",
    "旅行文旅",
    "民族服饰",
    "游戏皮肤"
   ],
   "avoid_for": [
    "极简现代品牌"
   ],
   "fp": {
    "圆角": "飘带弧",
    "阴影": "土色晕",
    "色数": "矿彩 4-5",
    "渐变": "褪色过渡",
    "飘带": "签名元素",
    "底纹": "砂土必需"
   },
   "prompt": "用敦煌风（Dunhuang）风格设计：沙土黄底 #E8D5B0 覆砂土颗粒纹，飞天飘带三条从左上向右下弧动（石青 #2E7D8A、土红 #C8553D、赭石），矿彩色圆点如花钿散落，底边土黄砂带；写经体标题嵌题榜；飘带缓动砂粒飘落。莫高窟的矿彩在风沙里褪了一千年——苍茫而绚烂。",
   "source": "known",
   "lineage": "莫高窟矿物颜料体系 + 王者荣耀敦煌联名（2018）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://cdn.e-dunhuang.com/guide/images/1.webp",
     "page": "https://www.e-dunhuang.com/",
     "caption": "数字敦煌官方平台界面：洞窟导览视觉（数字敦煌）"
    },
    {
     "img": "https://cdn.e-dunhuang.com/guide/images/2.webp",
     "page": "https://www.e-dunhuang.com/",
     "caption": "数字敦煌素材库界面案例（数字敦煌）"
    },
    {
     "img": "https://cdn.e-dunhuang.com/guide/images/3.webp",
     "page": "https://www.e-dunhuang.com/",
     "caption": "敦煌石窟数字化展示界面（数字敦煌）"
    }
   ],
   "references": [
    {
     "title": "敦煌壁画色彩在UI界面设计中的应用研究（万方）",
     "url": "https://d.wanfangdata.com.cn/periodical/zwxy202523010",
     "type": "article"
    },
    {
     "title": "基于Kano-AHP模型的敦煌主题展览类APP界面设计（维普）",
     "url": "https://www.cqvip.com/doc/journal/7202062357",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "数字敦煌素材库",
     "url": "https://www.e-dunhuang.com",
     "type": "素材"
    },
    {
     "name": "敦煌研究院官网",
     "url": "https://www.dha.ac.cn",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/dunhuang/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/dunhuang/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "wuxia",
   "zh": "武侠风",
   "en": "Wuxia",
   "family": "chinese",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "低饱和",
    "手绘",
    "高对比"
   ],
   "summary": "刀光竹影的江湖：泼墨、飞白、一撇剑意——《卧虎藏龙》竹林与金庸封面的视觉总和。留白处全是故事，一笔就是一场打斗。",
   "one": "武侠风（Wuxia）：泼墨一笔就是一场打斗——竹影里剑还没出鞘，故事已经开始了。",
   "feel": "写意、凌厉、恩怨江湖——风过竹林，刀光比声音快。",
   "cover": {
    "t": "wuxia",
    "bg": "#EDE8DC",
    "fg": "#2B2B2B",
    "ac": "#B3402E",
    "x2": "#3E6B4F",
    "x3": "#B3402E"
   },
   "visual": "宣纸底：一道横贯画面的泼墨剑痕（墨线飞白带朱红内芯），三片竹叶从右上飘落，一枚朱砂圆印，「江湖」二字收在右下。",
   "origin": "金庸古龙封面装帧（1960s-）与胡金铨《侠女》（1971）竹林战的视觉遗产；《卧虎藏龙》（2000）与《一代宗师》（2013）的水墨美学让「武侠视觉」国际化。游戏《太吾绘卷》《下一站江湖》延续。",
   "confuse": [
    {
     "id": "ink-wash",
     "txt": "水墨是山水气质；武侠取其笔法专写「刀剑恩怨」——多了凌厉少了苍润"
    }
   ],
   "structure": "一笔构图：主笔触（剑痕/泼墨）对角贯穿 + 飞白细节 + 竹叶/衣袂点缀 + 朱印落款；留白即对手。",
   "fonts": "行草书法大字 + 题跋小楷；竖排；字带剑气（瘦长竖画拉长）。",
   "colors": [
    {
     "h": "#EDE8DC",
     "name": "旧宣纸",
     "use": "底"
    },
    {
     "h": "#2B2B2B",
     "name": "松烟墨",
     "use": "剑痕主笔"
    },
    {
     "h": "#B3402E",
     "name": "朱砂",
     "use": "印与剑芯"
    },
    {
     "h": "#3E6B4F",
     "name": "竹青",
     "use": "竹叶"
    }
   ],
   "colorNote": "墨+纸白为体，朱砂一枚，竹青点缀；凌厉感靠飞白留白，不靠色彩堆。",
   "type": "行草大字竖排；题跋小楷横排；字与画互不抢。",
   "motion": "剑痕一挥而就（快）、竹叶缓落（慢）、墨点溅开；快慢相济。",
   "donts": "不要写实渲染、不要满构图、不要现代几何元素。",
   "material": "宣纸、竹、剑、衣袂、酒壶剪影、斗笠。",
   "best_for": [
    "武侠游戏",
    "茶酒品牌",
    "影视海报",
    "出版封面"
   ],
   "avoid_for": [
    "儿童教育",
    "快消电商"
   ],
   "fp": {
    "圆角": "笔触飞白",
    "阴影": "墨晕",
    "色数": "墨+朱+青",
    "渐变": "泼墨",
    "主笔": "对角贯穿",
    "密度": "留白为主"
   },
   "prompt": "用武侠风（Wuxia）风格设计：旧宣纸底 #EDE8DC，一道泼墨剑痕对角贯穿（松烟墨 #2B2B2B 飞白带朱砂内芯 #B3402E），三片竹青 #3E6B4F 竹叶缓落，朱砂圆印与「江湖」行草收角，大量留白；剑痕一挥而就、竹叶缓落的快慢动效。刀光竹影——一笔就是一场打斗。",
   "source": "known",
   "lineage": "金庸封面与胡金铨《侠女》竹林视觉；《卧虎藏龙》国际化；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2013/10/dragon-oathll.jpg",
     "page": "https://www.uisdc.com/dragon-oathll",
     "caption": "《天龙八部》武侠中文官网设计：水墨江湖气质（优设）"
    },
    {
     "img": "https://image.uisdc.com/wp-content/uploads/2013/10/024.jpg",
     "page": "https://www.uisdc.com/dragon-oathll",
     "caption": "武侠官网界面细节：卷轴与书法元素（优设）"
    },
    {
     "img": "https://dia.dmcdn.com/data/work/photo/2025/06/16/03_10_24_aphs4de5fk8i0ph6.jpg",
     "page": "https://www.di-award.org/zh/collections/detail/2929.html",
     "caption": "《燕云十六声》沉浸式江湖开放世界视觉（中国设计智造大奖）"
    }
   ],
   "references": [
    {
     "title": "前端武侠风格游戏UI设计案例（程序聚合）",
     "url": "https://devlg.com/caseinfo/11635",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Ma Shan Zheng 马善政毛笔楷书",
     "url": "https://github.com/google/fonts/tree/main/ofl/mashanzheng",
     "type": "字体"
    },
    {
     "name": "Zhi Mang Xing 志莽行书",
     "url": "https://github.com/google/fonts/tree/main/ofl/zhimangxing",
     "type": "字体"
    },
    {
     "name": "庞门正道粗书体 免费商用毛笔标题字",
     "url": "https://freepd.cn/fonts/pangmen-zhengdao-cushu",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/wuxia/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/wuxia/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "retro-state",
   "zh": "国营复古",
   "en": "Retro State-Owned",
   "family": "chinese",
   "era": "1950s",
   "mode": "both",
   "tags": [
    "高饱和",
    "几何",
    "拼贴"
   ],
   "summary": "工业年代的宣传画：劳动者的笑容、齿轮麦穗、红旗与标语字——1950-80 年代美术印刷的集体记忆。搪瓷缸、铁皮暖壶和供销社包装纸的颜色。",
   "one": "国营复古（Retro State-Owned）：齿轮麦穗加标语字——搪瓷缸上的年代，颜色亮得理直气壮。",
   "feel": "火热、昂扬、集体感——食堂窗口飘出来的饭香和广播声。",
   "cover": {
    "t": "retrostate",
    "bg": "#E8542A",
    "fg": "#5C2E1A",
    "ac": "#F2B705",
    "x2": "#F2B705",
    "x3": "#B3402E"
   },
   "visual": "橘红底上黄太阳放出光芒，中央一名握拳劳动者的剪影（棕红），红星炸开，底部几道黄色斜线像作业的犁痕；顶边一条红封条。",
   "origin": "1950-80 年代美术印刷宣传画（哈琼文、钱大昕等）与国营厂包装（搪瓷/暖壶/饼干盒）；「国营复古/中式复古」2018 年后由复古餐饮（文和友类）、国潮细分与老字号焕新带动。上海美影厂动画配色同源。",
   "confuse": [
    {
     "id": "guochao",
     "txt": "国潮引用传统文化符号；国营复古引用工业年代集体记忆——红旗与祥云的分野"
    },
    {
     "id": "post-soviet",
     "txt": "苏联宣传画是它的表亲：同样的几何与昂扬，不同的文字与器物"
    }
   ],
   "structure": "宣传画构图：中心人物/齿轮太阳放射 + 底部斜线群体 + 标语横幅；版画平涂无渐变。",
   "fonts": "标语美术字（仿宋变体/黑体加粗）横幅排；数字用印刷体。",
   "colors": [
    {
     "h": "#E8542A",
     "name": "建设橘红",
     "use": "主底"
    },
    {
     "h": "#F2B705",
     "name": "丰收黄",
     "use": "太阳麦穗"
    },
    {
     "h": "#5C2E1A",
     "name": "酱棕",
     "use": "人物剪影"
    },
    {
     "h": "#B3402E",
     "name": "旗红",
     "use": "封条"
    }
   ],
   "colorNote": "橘红黄三原宣传色 + 深棕剪影；平涂无渐变像胶印；一切颜色亮得理直气壮。",
   "type": "美术字标语横幅；可加仿宋小字说明；全大写拼音点缀。",
   "motion": "齿轮转动、旗帜飘、光芒放射脉冲；昂扬的循环。",
   "donts": "不要低饱和性冷淡、不要个人化小情绪（这是集体美学）、不要精致渐变。",
   "material": "齿轮、麦穗、搪瓷、铁皮、作业工具、广播喇叭。",
   "best_for": [
    "复古餐饮",
    "怀旧主题店",
    "老字号焕新",
    "文创市集"
   ],
   "avoid_for": [
    "国际商务",
    "奢侈品牌"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无（平涂）",
    "色数": "3-4 宣传色",
    "渐变": "禁（版画平涂）",
    "构图": "放射+横幅",
    "密度": "中"
   },
   "prompt": "用国营复古（Retro State-Owned）风格设计：建设橘红底 #E8542A，丰收黄 #F2B705 放射太阳与麦穗斜线，酱棕 #5C2E1A 劳动者剪影握拳居中，旗红 #B3402E 顶边封条；标语美术字横幅排版，版画平涂无渐变；齿轮转动与光芒脉冲的昂扬动效。搪瓷缸上的年代——颜色亮得理直气壮。",
   "source": "known",
   "lineage": "1950-80 美术印刷宣传画（哈琼文等）与国营厂包装；复古餐饮带动复兴；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "http://dingyue.ws.126.net/2026/0807/f35f417cj00tjdhdj00lcd000fn00jzm.jpg",
     "page": "https://m.163.com/dy/article/L3NCN6EK05504DOQ.html",
     "caption": "经典国货糖纸怀旧视觉案例（网易号）"
    }
   ],
   "references": [
    {
     "title": "这只大白兔，装过谁的童年？（常州网）",
     "url": "https://www.cz001.com.cn/article/389480",
     "type": "article"
    },
    {
     "title": "上市七十周年，贵州茅台五星商标重现历史经典（搜狐）",
     "url": "https://www.sohu.com/a/921652520_121873450",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "ZCOOL QingKe HuangYou 站酷庆科黄油体",
     "url": "https://github.com/google/fonts/tree/main/ofl/zcoolqingkehuangyou",
     "type": "字体"
    },
    {
     "name": "jaywcjlove/free-font 可商用免费字体合集",
     "url": "https://github.com/jaywcjlove/free-font",
     "type": "字体"
    }
   ]
  },
  {
   "id": "blue-porcelain",
   "zh": "青花瓷韵",
   "en": "Blue Porcelain",
   "family": "chinese",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "低饱和",
    "几何",
    "有机形状"
   ],
   "summary": "一件白瓷上的三百年：钴蓝缠枝纹在素白上生长——从元青花到周杰伦《青花瓷》的审美接力。极简的两个颜色，撑起最繁复的纹样。",
   "one": "青花瓷韵（Blue Porcelain）：钴蓝缠枝爬满素白——两个颜色，讲了三百年。",
   "feel": "素雅、幽蓝、温润如玉——釉色里泡着的月光。",
   "cover": {
    "t": "porcelain",
    "bg": "#F7F6F2",
    "fg": "#1E4E8C",
    "ac": "#1E4E8C",
    "x2": "#1E4E8C"
   },
   "visual": "素白瓷底上一只青花盘：两条钴蓝缠枝纹上下对称生长（S 形枝上开花果），三颗蓝果居中，外围一圈细蓝弦纹。",
   "origin": "元代青花（14 世纪景德镇钴蓝料）确立的纹样体系：缠枝/莲瓣/海水纹；2008 周杰伦《青花瓷》使其成为国民审美词；APEC 水立方.submit? ——可靠案例：2014 APEC 领导人服装「新中装」引用青花蓝；故宫文创瓷器线持续输出。",
   "confuse": [
    {
     "id": "delft-blue",
     "txt": "荷兰代尔夫特蓝陶源自对青花瓷的模仿（17 世纪）；判断在纹样语法与器形"
    },
    {
     "id": "neo-chinese",
     "txt": "新中式是文人留白；青花是匠人满工缠枝——一空一满"
    }
   ],
   "structure": "满工与留白平衡：缠枝纹做主视觉（S 形生长），弦纹圈层分隔；可满盘可开光（留白开窗）。",
   "fonts": "细宋/仿宋竖排题字（像瓷器底款）；小字印章式排版。",
   "colors": [
    {
     "h": "#F7F6F2",
     "name": "素瓷白",
     "use": "底（釉白）"
    },
    {
     "h": "#1E4E8C",
     "name": "钴蓝",
     "use": "全部纹样"
    },
    {
     "h": "#5A85B5",
     "name": "淡青",
     "use": "晕散处"
    }
   ],
   "colorNote": "一色青花纪律：钴蓝的浓淡（头浓/二浓/淡水）做层次；白色必须「釉」感温润。",
   "type": "细宋竖排小字如底款；标题可用青花书法体；字少而精。",
   "motion": "缠枝纹沿 S 线生长开花、釉光流转扫过。",
   "donts": "不要第二彩色（青花只有蓝）、不要直线几何（缠枝是生命曲线）、不要粗糙纹理。",
   "material": "釉面光、缠枝莲、海水泥、回纹边、茶盏。",
   "best_for": [
    "茶器品牌",
    "中式婚礼",
    "文创瓷器",
    "雅集空间"
   ],
   "avoid_for": [
    "电竞娱乐",
    "快餐品牌"
   ],
   "fp": {
    "圆角": "圆形器",
    "阴影": "釉光",
    "色数": "1 色浓淡",
    "渐变": "钴蓝晕散",
    "纹样": "缠枝 S 线",
    "密度": "可满可空"
   },
   "prompt": "用青花瓷韵（Blue Porcelain）风格设计：素瓷白底 #F7F6F2，钴蓝 #1E4E8C 缠枝纹沿 S 线生长开花做主视觉，弦纹圈层分隔，三颗蓝果居中，浓淡做层次（头浓/二浓/淡水）；细宋竖排小字如底款；缠枝生长与釉光流转动效。两个颜色，讲了三百年。",
   "source": "known",
   "lineage": "元代青花纹样体系 + 2008《青花瓷》与 2014 APEC 新中装脉络；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://i-blog.csdnimg.cn/direct/3b4e66fd120746288882aad4470f1a57.png",
     "page": "https://blog.csdn.net/2501_94669463/article/details/156136301",
     "caption": "青花瓷风 UI 个人中心页面：青白配色瓷纹装饰（CSDN）"
    },
    {
     "img": "https://i-blog.csdnimg.cn/direct/237deebdc853422db3f7570943627eeb.png",
     "page": "https://blog.csdn.net/2501_94669463/article/details/156136301",
     "caption": "青花瓷韵界面组件设计案例（CSDN）"
    }
   ],
   "references": [
    {
     "title": "传统文化理念下青花瓷元素在UI设计中的应用研究（鞋类工艺与设计）",
     "url": "https://wap-cnki-net-443.webvpn.imac.edu.cn/touch/web/Journal/Article/ZWXE202305039.html",
     "type": "article"
    },
    {
     "title": "传统文化理念下青花瓷元素在UI设计中的应用研究（OA 期刊平台）",
     "url": "https://opaj.napstic.cn/periodicalArticle/0120230402984814",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "霞鹜文楷 LXGW WenKai 开源中文字体",
     "url": "https://github.com/lxgw/LxgwWenKai",
     "type": "字体"
    },
    {
     "name": "中国传统纹样图库 chinese-traditional-patterns",
     "url": "https://github.com/dososo/chinese-traditional-patterns",
     "type": "素材"
    },
    {
     "name": "思源宋体 Source Han Serif",
     "url": "https://github.com/adobe-fonts/source-han-serif",
     "type": "字体"
    },
    {
     "name": "爱给网青花瓷矢量元素素材",
     "url": "https://www.aigei.com/design/assets/blue_and_white_porce_1/",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/blue-porcelain/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/blue-porcelain/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "organic-biophilic",
   "zh": "有机自然",
   "en": "Organic Biophilic",
   "family": "nature-wellness",
   "era": "2020s",
   "mode": "light",
   "tags": [
    "低饱和",
    "大圆角",
    "有机形状",
    "柔影"
   ],
   "summary": "把自然搬进界面：圆润的有机曲线、大地色、植物意象与呼吸感留白。亲生命设计（Biophilic Design）的屏幕版——可持续品牌与冥想应用的标配。",
   "one": "有机自然（Organic Biophilic）：界面长出了圆润的山坡和叶子——像素第一次学会深呼吸。",
   "feel": "温润、松弛、有植物在生长——晨光穿过亚麻窗帘落在绿叶上。",
   "cover": {
    "t": "organic",
    "bg": "#F0F5EA",
    "fg": "#3E7C4F",
    "ac": "#F4B860",
    "x2": "#8FBC5A"
   },
   "visual": "淡绿天空底：两座圆润草丘互相依偎，一片大叶子斜出带着叶脉细线，奶油色太阳挂在一角——全是曲线，没有一根直线。",
   "origin": "亲生命设计（Biophilic Design）源自 1984 年 Wilson 的「亲生命假说」（人类天然亲近自然），建筑界先应用（绿墙/木饰/水景）；2018-2022 年环保意识潮将其引进 UI：有机 blob 形、大地色、自然摄影。CSV #42（Organic Biophilic）记录其指纹。",
   "confuse": [
    {
     "id": "scandinavian",
     "txt": "北欧是自然色的功能性极简；有机自然强调曲线形体与生命意象"
    },
    {
     "id": "mid-century",
     "txt": "中古现代是复古俏皮几何；有机自然是当代环保叙事"
    }
   ],
   "structure": "有机 blob 分区（border-radius 八值法）；曲线分隔代替直线；留白像草地一样铺开。",
   "fonts": "圆润人文无衬线（Nunito Sans / 思源黑体）配衬线点缀；字重温和。",
   "colors": [
    {
     "h": "#F0F5EA",
     "name": "晨雾绿白",
     "use": "底"
    },
    {
     "h": "#3E7C4F",
     "name": "森林绿",
     "use": "主层"
    },
    {
     "h": "#8FBC5A",
     "name": "嫩叶绿",
     "use": "次层"
    },
    {
     "h": "#F4B860",
     "name": "暖阳黄",
     "use": "点缀"
    }
   ],
   "colorNote": "大地色系：绿米棕+一点暖阳；饱和度中低像真实植物；禁荧光。",
   "type": "左对齐短句；行高 1.8；标题 600 不压场。",
   "motion": "叶片轻摆、blob 缓慢形变、滚动视差如徒步——慢是它的美德。",
   "donts": "不要直线网格骨架裸露、不要霓虹色、不要快节奏动效。",
   "material": "自然摄影（晨光/叶脉/水汽）、手绘植物插画、纸张肌理。",
   "best_for": [
    "环保品牌",
    "冥想健康",
    "有机食品",
    "可持续电商"
   ],
   "avoid_for": [
    "电竞",
    "硬核工具"
   ],
   "fp": {
    "圆角": "blob 曲线",
    "阴影": "柔影",
    "色数": "大地 4 色",
    "渐变": "自然光",
    "形状": "有机曲线",
    "密度": "低"
   },
   "prompt": "用有机自然（Organic Biophilic）风格设计：晨雾绿白底 #F0F5EA，圆润 blob 分区（森林绿 #3E7C4F、嫩叶绿 #8FBC5A），暖阳黄 #F4B860 点缀，植物摄影与手绘叶片，全部曲线无直线骨架；Nunito Sans/思源黑体温和字重；叶片轻摆与缓慢形变动效。像素第一次学会深呼吸。",
   "source": "csv",
   "lineage": "styles.csv #42（Organic Biophilic）；Biophilic 假说（Wilson 1984）为通识。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/07/07/99595/99595-2256788-20260707141915.png",
     "page": "https://artdesign.org.cn/article/view/id/99595",
     "caption": "自然主义 UI 设计案例：绿意材质与有机曲线（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/07/07/99595/99595-2256789-20260707141915.png",
     "page": "https://artdesign.org.cn/article/view/id/99595",
     "caption": "自然主义界面中的植物元素运用（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2026/07/07/99595/99595-2256790-20260707141915.png",
     "page": "https://artdesign.org.cn/article/view/id/99595",
     "caption": "有机形态排版与大地色系界面案例（《艺术与设计》）"
    }
   ],
   "references": [
    {
     "title": "设计如何“有机”？（《艺术与设计》）",
     "url": "http://www.artdesign.org.cn/article/view/id/33085",
     "type": "article"
    },
    {
     "title": "MOOOOR 自然风网站精选（Communication Arts）",
     "url": "https://www.commarts.com/webpicks/moooor",
     "type": "article"
    },
    {
     "title": "有机现代主义（百度百科）",
     "url": "https://baike.baidu.com/item/%e6%9c%89%e6%a9%9f%e7%8f%be%e4%bb%a3%e4%b8%bb%e7%be%a9/1576077",
     "type": "wiki"
    }
   ],
   "resources": [
    {
     "name": "Haikei 有机形状/波浪 SVG 生成器",
     "url": "https://haikei.app/",
     "type": "工具"
    },
    {
     "name": "GetWaves 波浪 SVG 生成器",
     "url": "https://getwaves.io/",
     "type": "工具"
    },
    {
     "name": "Fraunces 有机感衬线字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/fraunces",
     "type": "字体"
    }
   ]
  },
  {
   "id": "biomimetic",
   "zh": "仿生有机 2.0",
   "en": "Biomimetic / Organic 2.0",
   "family": "nature-wellness",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "渐变",
    "有机形状",
    "柔影"
   ],
   "summary": "向生命形态学习的生成美学：细胞、菌丝、呼吸般的流动形变——算法模仿生命的生长逻辑。CSV #58 记录的 2024+ 前沿：界面像活物一样轻轻搏动。",
   "one": "仿生有机（Biomimetic）：界面像菌丝一样生长——算法学会的第一件事是呼吸。",
   "feel": "蠕动、温热、生成中的生命感——培养皿里的算法发芽了。",
   "cover": {
    "t": "bio",
    "bg": "#0E1F16",
    "fg": "#5EE6A8",
    "ac": "#A7F3D0",
    "x2": "#34D399"
   },
   "visual": "深绿夜色里：几圈细胞圆环带着内核，荧光菌丝脉络贯穿，孢子微光漂浮——有机但由算法生成，边缘在缓慢变形。",
   "origin": "生成艺术与生物形态算法（噪声场、生长模拟）进入品牌视觉；CSV #58（Biomimetic / Organic 2.0, 2024+）记录其指纹（breathing animations、generative growth、physics-based）。与 biopunk 的区别：benign 生命感而非恐怖感。",
   "confuse": [
    {
     "id": "organic-biophilic",
     "txt": "有机自然是手绘的静态植物感；仿生有机 2.0 是算法生成的活体形变"
    },
    {
     "id": "biopunk",
     "txt": "生化朋克是湿冷危险叙事；仿生是良性生命礼赞"
    }
   ],
   "structure": "生成式形态：噪声驱动的 blob、细胞阵列、菌丝网络为布局骨架；内容浮在生长层上。",
   "fonts": "几何无衬线配大量留白（Inter/SF Pro）——生命形态自己说话。",
   "colors": [
    {
     "h": "#0E1F16",
     "name": "培育夜绿",
     "use": "底"
    },
    {
     "h": "#5EE6A8",
     "name": "菌丝荧光",
     "use": "脉络"
    },
    {
     "h": "#A7F3D0",
     "name": "孢子薄荷",
     "use": "点缀"
    }
   ],
   "colorNote": "深底荧光绿系生命色（也可换珊瑚橙暖系）；透明度分层模拟生物组织。",
   "type": "极简短句；文字避让生长主体；数据用等宽像观测记录。",
   "motion": "呼吸式形变（8-12s）、脉络生长蔓延、孢子漂浮——物理感运动。",
   "donts": "不要直线框架、不要机械对称、不要静止（生命必须动）。",
   "material": "生成纹理、显微摄影意象、流体渐变、噪声场。",
   "best_for": [
    "生物科技",
    "生成艺术项目",
    "健康监测",
    "前沿品牌"
   ],
   "avoid_for": [
    "传统金融",
    "政务"
   ],
   "fp": {
    "圆角": "生成 blob",
    "阴影": "组织透光",
    "色数": "生命绿系",
    "渐变": "流体",
    "动效": "呼吸必需",
    "密度": "低"
   },
   "prompt": "用仿生有机（Biomimetic）风格设计：培育夜绿底 #0E1F16，噪声驱动的生成 blob 与细胞圆环阵列（菌丝荧光绿 #5EE6A8、孢子薄荷 #A7F3D0），脉络缓慢生长蔓延，一切形体 8-12 秒呼吸式形变；内容极简浮于生长层，等宽观测记录式小字。算法学 GenericConstraint 的第一课：像生命一样轻轻搏动。",
   "source": "csv",
   "lineage": "styles.csv #58（Biomimetic / Organic 2.0, 2024+）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2023/07/23/33085/33085-1189953-20230723063312.jpeg",
     "page": "http://www.artdesign.org.cn/article/view/id/33085",
     "caption": "设计如何“有机”：仿生形态设计案例（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2023/07/23/33085/33085-1189954-20230723063312.jpeg",
     "page": "http://www.artdesign.org.cn/article/view/id/33085",
     "caption": "生物肌理启发的造型与视觉设计（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2023/07/23/33085/33085-1189955-20230723063312.jpeg",
     "page": "http://www.artdesign.org.cn/article/view/id/33085",
     "caption": "仿生有机形态在设计中的转译案例（《艺术与设计》）"
    }
   ],
   "references": [
    {
     "title": "Research on Emotional UI Design Based on Biological Morphology（Semantic Scholar）",
     "url": "https://development.semanticscholar.org/paper/Research-on-Emotional-UI-Design-Based-on-Biological-Zhang/8fbc56f8046c6c55eb33d1617837f253b4c18a46",
     "type": "article"
    },
    {
     "title": "仿生学（百度百科）",
     "url": "https://baike.baidu.com/item/%E4%BB%BF%E7%94%9F%E5%AD%A6",
     "type": "wiki"
    }
   ],
   "color_variants": [
    {
     "name": "珊瑚橙暖系",
     "colors": [
      {
       "h": "#1F1410",
       "name": "暖夜棕",
       "use": "底"
      },
      {
       "h": "#FF8A5C",
       "name": "珊瑚荧光",
       "use": "主荧光"
      },
      {
       "h": "#FFD1B8",
       "name": "孢子杏",
       "use": "辅荧光"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "Blob Maker SVG（Figma 社区）",
     "url": "https://www.figma.com/community/file/1611805559496330286/blob-maker-svg",
     "type": "Figma Kit"
    },
    {
     "name": "Blobmixer WebGL 有机形态混合器",
     "url": "https://blobmixer.14islands.com/",
     "type": "工具"
    },
    {
     "name": "CSS Blob Recipes 有机形状技法库",
     "url": "https://techreport.ngo/frontend/css-blob-recipes/",
     "type": "素材"
    }
   ]
  },
  {
   "id": "cottagecore",
   "zh": "田园风",
   "en": "Cottagecore",
   "family": "nature-wellness",
   "era": "2020s",
   "mode": "light",
   "tags": [
    "低饱和",
    "手绘",
    "大量留白"
   ],
   "summary": "对乡下小屋的集体想象：烘焙面包、野花、棉麻围裙、 overwrite 的乡村小屋——疫情居家潮孵化的治愈幻想。逃离都市的像素版农舍。",
   "one": "田园风（Cottagecore）：小屋、野花和刚出炉的面包——把日子过成绘本的理想主义。",
   "feel": "暖烘烘、慢悠悠、面包味——窗台上的果酱在阳光下发亮。",
   "cover": {
    "t": "cottage",
    "bg": "#F6F1E4",
    "fg": "#7FA06B",
    "ac": "#D98E73",
    "x2": "#FFF7E0",
    "x3": "#F4A7B9",
    "x4": "#7FA06B"
   },
   "visual": "奶油底上一座小屋：橘红屋顶、奶白窗框透着暖光、草绿屋脊，屋前野花粉点与青草地，太阳是一颗绿绿的苹果。",
   "origin": "「Cottagecore」2018 年 Tumblr 定名，2020 疫情 lockdown 中爆发（#cottagecore 数十亿浏览）；美学祖源是英国乡村浪漫主义（Beatrix Potter 插画、田园文学）+ 日式森女系。中文语境与「向往的生活」式叙事同频。",
   "confuse": [
    {
     "id": "handcrafted",
     "txt": "手作是工艺质感；田园是生活方式幻想，常带小屋与食物意象"
    },
    {
     "id": "scandinavian",
     "txt": "北欧是功能性极简；田园是收藏式的温暖杂货感"
    }
   ],
   "structure": "插画化场景分区：小屋/厨房/花园为主体的插画卡片；手写标注与贴纸感元素；柔和格子底纹。",
   "fonts": "手写体（Caveat/站酷快乐体）+ 圆润衬线；像食谱手账的字。",
   "colors": [
    {
     "h": "#F6F1E4",
     "name": "奶油底",
     "use": "底"
    },
    {
     "h": "#7FA06B",
     "name": "牧场绿",
     "use": "植物"
    },
    {
     "h": "#D98E73",
     "name": "陶土橘",
     "use": "屋顶砖"
    },
    {
     "h": "#F4A7B9",
     "name": "野花粉",
     "use": "点缀"
    }
   ],
   "colorNote": "暖调粉彩：奶油、牧场绿、陶土、野花粉；像水彩绘本不加滤镜。",
   "type": "手写短句 + 圆点符号；标题像手账标题划波浪线。",
   "motion": "炊烟飘动、花草摇曳、光斑移动；午后的速度。",
   "donts": "不要都市感、不要冷色荧光、不要锐利直线。",
   "material": "水彩插画、刺绣质感、干花、陶器、格子布。",
   "best_for": [
    "烘焙餐饮",
    "民宿农场",
    "亲子内容",
    "手作文创"
   ],
   "avoid_for": [
    "硬核科技",
    "夜生活"
   ],
   "fp": {
    "圆角": "柔和",
    "阴影": "暖阳影",
    "色数": "粉彩 4-5",
    "渐变": "水彩",
    "插画": "场景必需",
    "密度": "中"
   },
   "prompt": "用田园风（Cottagecore）风格设计：奶油底 #F6F1E4 上插画小屋（陶土橘 #D98E73 屋顶、牧场绿 #7FA06B 草地、奶白暖窗），野花粉 #F4A7B9 点缀，手写体短句像食谱手账；炊烟飘动花草摇曳的午后动效。把日子过成绘本——面包味的安全感。",
   "source": "known",
   "lineage": "2018 Tumblr 定名与 2020 疫情爆发；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://s3-alpha.figma.com/hub/file/2296177233653884753/7537b5d8-b8f0-4738-a023-b4e1c08e6b23-cover.png",
     "page": "https://www.figma.com/community/file/1580830351630891788/cottagecore-graphic-design-portfolio",
     "caption": "Cottagecore 田园风平面作品集模板封面：碎花与暖木色调（Figma 社区）"
    }
   ],
   "references": [
    {
     "title": "2025 Design Trend: Organic Matter（Squarespace Circle）",
     "url": "https://pros.squarespace.com/blog/organic-matter-design-trend",
     "type": "article"
    },
    {
     "title": "说说日式网站代表性的设计理念（Dminorstudio）",
     "url": "https://dminorstudio.com/zh/blog/japanese-webdesign-concept",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Homemade Apple 手写字体",
     "url": "https://github.com/fontsource/font-files/tree/main/fonts/google/homemade-apple",
     "type": "字体"
    },
    {
     "name": "Caveat 手写体",
     "url": "https://github.com/google/fonts/tree/main/ofl/caveat",
     "type": "字体"
    },
    {
     "name": "Pexels Cottagecore 免费图库",
     "url": "https://www.pexels.com/search/cottagecore/",
     "type": "素材"
    },
    {
     "name": "Openclipart 公有领域矢量插画",
     "url": "https://openclipart.org/",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/cottagecore/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/cottagecore/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "lo-fi",
   "zh": "Lo-fi 慢生活",
   "en": "Lo-fi / Chill",
   "family": "nature-wellness",
   "era": "2010s",
   "mode": "dark",
   "tags": [
    "低饱和",
    "渐变",
    "柔影"
   ],
   "summary": "学习陪伴频道的视觉遗产：雨夜窗边、台灯暖光、猫咪和咖啡——lo-fi hip hop radio 把「安静的房间」做成了一百万人共享的书房。低保真即安全感。",
   "one": "Lo-fi 慢生活（Lo-fi / Chill）：雨夜窗边一盏台灯——一百万人共享同一间安静书房。",
   "feel": "温热、困意、被雨声包住——猫在键盘旁边睡着，你还在写。",
   "cover": {
    "t": "lofi",
    "bg": "#2B2E4A",
    "fg": "#8A8FC8",
    "ac": "#FF9A76",
    "x2": "#FF9A76"
   },
   "visual": "暮蓝底上一扇大窗：四格窗里橘粉与紫蓝的夜色交错，窗棂分割，窗外两点星光，窗下桌上蹲着一盏台灯的弧线剪影。",
   "origin": "2017 年 YouTube「lofi hip hop radio - beats to relax/study to」（Lofi Girl 直播间）确立视觉：动画女孩+猫+雨窗循环；美学源头是 Nujabes 时代的 jazzy hip-hop 封面与《克罗地亚狂想曲》式深夜书桌。中文 B 站自习室直播同构。",
   "confuse": [
    {
     "id": "city-pop",
     "txt": "城市流行是 80s 的浪漫夜生活；lo-fi 是当下安静的书桌夜"
    },
    {
     "id": "cinematic-noir",
     "txt": "黑色电影有侦探叙事；lo-fi 只有安心"
    }
   ],
   "structure": "窗景构图：大窗占画面主体（4-6 格），格内暮色渐变；前景桌面剪影（台灯/植物/猫）；雨丝或星点。",
   "fonts": "圆润无衬线小字（Quicksand/思源黑体）；字少，像深夜的心情签名。",
   "colors": [
    {
     "h": "#2B2E4A",
     "name": "暮蓝",
     "use": "夜底"
    },
    {
     "h": "#8A8FC8",
     "name": "雾紫蓝",
     "use": "窗色"
    },
    {
     "h": "#FF9A76",
     "name": "台灯橘",
     "use": "暖光"
    }
   ],
   "colorNote": "暮蓝紫底 + 台灯橘暖光对撞；一切像隔着毛玻璃看夜。",
   "type": "短句心情文；字号小；可竖排一列像窗边贴的字条。",
   "motion": "雨丝下落、台灯光晕呼吸、猫尾轻摆；无限循环不催促。",
   "donts": "不要高饱和、不要快节奏、不要白昼场景。",
   "material": "雨窗、台灯、猫、植物、咖啡杯、耳机。",
   "best_for": [
    "学习工具",
    "白噪音应用",
    "播客电台",
    "陪伴型内容"
   ],
   "avoid_for": [
    "促销转化页",
    "高能娱乐"
   ],
   "fp": {
    "圆角": "柔和",
    "阴影": "光晕",
    "色数": "暮蓝+暖橘",
    "渐变": "夜色",
    "窗景": "签名构图",
    "密度": "低"
   },
   "prompt": "用 Lo-fi 慢生活风格设计：暮蓝底 #2B2E4A，大窗四格构图（雾紫蓝 #8A8FC8 与台灯橘 #FF9A76 夜色交错），窗棂分割，前景台灯与猫的剪影，星点雨丝；圆润小字心情签名，光晕呼吸与雨丝循环动效。一百万人共享的书房——安静，且有猫。",
   "source": "known",
   "lineage": "Lofi Girl 直播间（2017-）视觉定型；Nujabes 谱系为通识；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "https://abduzeedo.com/api/img?url=https%3A%2F%2Fcms.abduzeedo.com%2Fsites%2Fdefault%2Ffiles%2Foriginals%2Fgallery_lofi-threads-rebranding-anna-merkulova_0.jpg",
     "page": "https://abduzeedo.com/lofi-threads-rebranding-interface-anna-merkulova",
     "caption": "Lo-fi Threads 品牌界面重设计：低保和暖调与复古排版（Abduzeedo）"
    },
    {
     "img": "https://abduzeedo.com/api/img?url=https%3A%2F%2Fcms.abduzeedo.com%2Fsites%2Fdefault%2Ffiles%2Foriginals%2Fgallery_lofi-threads-rebranding-anna-merkulova_1.jpg",
     "page": "https://abduzeedo.com/lofi-threads-rebranding-interface-anna-merkulova",
     "caption": "Lo-fi 慢生活风品牌界面案例（Abduzeedo）"
    }
   ],
   "references": [
    {
     "title": "什么是 Lo-fi Hip Hop / Chillhop？设计风格指南（Curio）",
     "url": "https://designbycurio.com/zh/learn/lofi-hip-hop-chillhop",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "lofi-music-website React 音乐站模板",
     "url": "https://github.com/menoc61/lofi-music-website",
     "type": "模板"
    },
    {
     "name": "lofi-chill-website 休闲网站模板",
     "url": "https://github.com/dungng1321/lofi-chill-website",
     "type": "模板"
    },
    {
     "name": "Grainy Gradients 噪点渐变技法",
     "url": "https://css-tricks.com/grainy-gradients/",
     "type": "工具"
    }
   ]
  },
  {
   "id": "storybook",
   "zh": "童话绘本",
   "en": "Storybook",
   "family": "nature-wellness",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "手绘",
    "低饱和",
    "大圆角"
   ],
   "summary": "翻开一本旧童话：手绘线条、暖色小屋、once upon a time 的开场白——绘本插画的语言做 UI，儿童内容与睡前故事的天生载体。",
   "one": "童话绘本（Storybook）：手绘小屋加一句 once upon a time——界面是一页翻开的旧童话。",
   "feel": "柔软、好奇、被窝里的手电筒光——下一页会有会说话的兔子。",
   "cover": {
    "t": "storybook",
    "bg": "#FDF8EE",
    "fg": "#4A5568",
    "ac": "#E8956D",
    "x2": "#C0392B",
    "x3": "#F2B705"
   },
   "visual": "奶油纸底：手绘线条描出书本中缝（像翻开的两页），一座橘红屋顶小屋立在右侧，黄月亮挂左上，底部两丛波浪草，顶部斜体小字「once upon a time」。",
   "origin": "绘本传统（Sendak《野兽国》、ESO escape？——可靠谱系：Maurice Sendak、Arnold Lobel 的手绘叙事传统）+ 儿童应用插画化（Khan Academy Kids、Marble Math 一代）；「storybook UI」作为儿童交互范式被 Nielsen Norman 讨论。",
   "confuse": [
    {
     "id": "cottagecore",
     "txt": "田园是生活方式幻想；绘本是叙事页——有一点点故事性"
    }
   ],
   "structure": "翻开的双页/手绘场景框：手绘线描 + 水彩上色 + 文字气泡；翻页动效组织流程。",
   "fonts": "手写衬线（Georgia Italic 童书感）+ 圆体中文（站酷快乐体）；像大人念给孩子听的字。",
   "colors": [
    {
     "h": "#FDF8EE",
     "name": "书页米",
     "use": "底"
    },
    {
     "h": "#E8956D",
     "name": "绘本橘",
     "use": "主形"
    },
    {
     "h": "#C0392B",
     "name": "故事红",
     "use": "线描强调"
    },
    {
     "h": "#F2B705",
     "name": "灯黄",
     "use": "月亮"
    }
   ],
   "colorNote": "暖纸色 + 水彩暖色；线描是深灰不是纯黑（铅笔感）。",
   "type": "短句叙事体；开头可用斜体 once upon a time 惯例；文字在场景下方像图注。",
   "motion": "翻页、手绘线描生长、元素从书页里弹出。",
   "donts": "不要精密矢量感（要手绘抖动）、不要暗黑色、不要复杂信息层级。",
   "material": "铅笔线稿、水彩、纸纹、书脊、贴纸。",
   "best_for": [
    "儿童教育",
    "睡前故事",
    "亲子阅读",
    "童书出版"
   ],
   "avoid_for": [
    "硬核工具",
    "金融"
   ],
   "fp": {
    "圆角": "手绘",
    "阴影": "铅笔排线",
    "色数": "暖 4 色",
    "渐变": "水彩",
    "线稿": "必需语言",
    "密度": "低"
   },
   "prompt": "用童话绘本（Storybook）风格设计：书页米底 #FDF8EE，手绘线描（深灰铅笔感）+ 水彩上色的场景（绘本橘 #E8956D 小屋、故事红 #C0392B 线描、灯黄 #F2B705 月亮），书本中缝翻开构图，斜体「once upon a time」开场；翻页与线描生长动效。翻开一本旧童话——下一页有会说话的兔子。",
   "source": "known",
   "lineage": "绘本传统（Sendak 等）与儿童应用插画化；待核验。",
   "gui_tier": "na",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://devpress.csdnimg.cn/693c9bf9991147caa0afd67485aa13d2.png",
     "page": "https://gitcode.csdn.net/6a30032810ee7a33f27d8e11.html",
     "caption": "童话绘本生成器前端界面：绘本风格视觉（GitCode）"
    },
    {
     "img": "https://devpress.csdnimg.cn/b2c4a9a5c0b948a5885e5e9fa16f9dad.png",
     "page": "https://gitcode.csdn.net/6a30032810ee7a33f27d8e11.html",
     "caption": "童话绘本风界面美化案例（GitCode）"
    },
    {
     "img": "https://devpress.csdnimg.cn/8bc8dd1a2bc24184a16a142654c4a49e.png",
     "page": "https://gitcode.csdn.net/6a30032810ee7a33f27d8e11.html",
     "caption": "绘本风格前端页面设计展示（GitCode）"
    }
   ],
   "references": [
    {
     "title": "AI 编程真香！我用 Next.js + AI 助手，给孩子们做了个专属绘本网站（掘金）",
     "url": "https://juejin.cn/post/7542786291713949747",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "CocoMaterial 手绘插画库",
     "url": "https://cocomaterial.com/",
     "type": "素材"
    },
    {
     "name": "Book Template with Fuzzy Friends（Figma 社区）",
     "url": "https://www.figma.com/community/file/984024125873977389",
     "type": "Figma Kit"
    },
    {
     "name": "站酷快乐体 ZCOOL KuaiLe",
     "url": "https://github.com/google/fonts/tree/main/ofl/zcoolkuaile",
     "type": "字体"
    },
    {
     "name": "马善政毛笔楷书 Ma Shan Zheng",
     "url": "https://github.com/google/fonts/tree/main/ofl/mashanzheng",
     "type": "字体"
    }
   ]
  },
  {
   "id": "dark-academia",
   "zh": "暗黑学院",
   "en": "Dark Academia",
   "family": "postmodern-pop",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "低饱和",
    "高对比",
    "渐变"
   ],
   "summary": "旧图书馆的黄昏：书脊棕、烛光黄、哥特拱窗与拉丁文——对古典学术时代的浪漫化怀旧。TikTok 2020 年把它做成了千禧一代的精神贵族 cosplay。",
   "one": "暗黑学院（Dark Academia）：书架深处的烛光——为了美，甘愿重读一遍拉丁文。",
   "feel": "沉静、怀旧、微旧的纸页味——走廊尽头有一点危险的书卷气。",
   "cover": {
    "t": "academia",
    "bg": "#2B1B10",
    "fg": "#6B4226",
    "ac": "#D4A017",
    "x2": "#6B4226",
    "x3": "#2B1B10"
   },
   "visual": "深褐书房：一排暖棕书脊立在架上层，下方一个哥特拱形壁龛里一支蜡烛（金色火苗），微光照亮一小圈。",
   "origin": "「Dark Academia」2015 年 Tumblr 出现、2020 年 TikTok 爆发；美学祖源：哥特学院小说（《死亡诗社》《故园风雨后》）+ 牛津剑桥古典学院视觉 + 哥特复兴建筑。它是一种「学术生活浪漫化」的身份表演。",
   "confuse": [
    {
     "id": "victorian",
     "txt": "维多利亚是时代底板；暗黑学院是当代亚文化的再浪漫化（更暗更旧更戏剧）"
    },
    {
     "id": "library-warm",
     "txt": "与普通暖书房的区别：必须有哥特/古典学术符号（拉丁文/拱窗/烛光）"
    }
   ],
   "structure": "纵深构图：书架/拱窗/走廊的透视层次；烛光为唯一光源点；文字像藏书票与扉页题字。",
   "fonts": "衬线古典体（Cormorant/Playfair）+ 手写花体题字；拉丁文/希腊文点缀可用。",
   "colors": [
    {
     "h": "#2B1B10",
     "name": "书房深褐",
     "use": "底"
    },
    {
     "h": "#6B4226",
     "name": "书脊暖棕",
     "use": "层次"
    },
    {
     "h": "#D4A017",
     "name": "烛光金",
     "use": "唯一光源"
    }
   ],
   "colorNote": "深褐棕阶 + 烛金单光源；像老油画的明暗法（chiaroscuro）。",
   "type": "衬线斜体引文式排版；扉页题字居中；拉丁文格言可做眉标。",
   "motion": "烛光摇曳、尘埃在光柱中漂浮、翻书页；缓慢如阅读。",
   "donts": "不要现代亮色、不要高饱和荧光、不要直白照明（要烛光的局部）。",
   "material": "旧书脊、羊皮纸、羽毛笔、蜡封、拱窗、藤蔓。",
   "best_for": [
    "书店出版",
    "咖啡馆",
    "文学内容",
    "秋季营销"
   ],
   "avoid_for": [
    "儿童",
    "运动品牌"
   ],
   "fp": {
    "圆角": "拱形",
    "阴影": "烛光明暗法",
    "色数": "棕阶+金",
    "渐变": "烛光",
    "光源": "单点暖光",
    "密度": "中"
   },
   "prompt": "【定位】用暗黑学院风（Dark Academia）设计：深夜图书馆与老牌学府——羊皮纸、哥特衬线、油灯暖光。\n【结构】居中单栏长文优先，区块如书页章节，分隔用细双线与花饰。\n【字体】EB Garamond / Cormorant 衬线为魂，标题可用小型大写字母，正文衬线 18px 行高 1.7。\n【颜色】墨黑底 #1A1714 或羊皮纸底 #F4EFE4 二选一、金铜强调 #B08D4F 只给链接与分隔纹样、文字暖白或深棕。\n【排版】居中标题＋正文两端对齐，段落间距克制，可做花体首字下沉。\n【质感】纸张肌理、雕版插图、蜡封徽章；杜绝现代扁平图标。\n【动效】几乎静止，仅链接下划线过渡；不要弹跳、不要霓虹、不要无衬线正文。\n【边界】适合独立出版、人文课程、咖啡馆品牌；不适合 SaaS 工具与儿童应用。",
   "source": "known",
   "lineage": "2015 Tumblr / 2020 TikTok 亚文化脉络；哥特学院电影视觉源；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "prompt_negative": "不要无衬线正文；不要高饱和色（蓝紫粉一律排除）；不要扁平现代图标；不要渐变；不要圆角卡片；不要极简大留白排版；不要科技感光效与霓虹。",
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/dark-academia/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/dark-academia/mobile.html",
     "device": "mobile"
    }
   ],
   "case_images": [
    {
     "img": "https://webclips.jp/design/wp-content/uploads/dark-academia.jpg",
     "page": "https://webclips.jp/design/dark-academia/",
     "caption": "Dark Academia 暗黑学院风视觉与网页应用案例（webclips）"
    },
    {
     "img": "https://webclips.jp/design/wp-content/uploads/gothic-design-400x264.jpg",
     "page": "https://webclips.jp/design/dark-academia/",
     "caption": "同族的哥特风网页视觉参考（webclips）"
    }
   ],
   "references": [
    {
     "title": "Beyond the Aesthetic: A Critical Look at Dark Academia（IUPUI LibGuides 研究指南）",
     "url": "https://iui-lis.libguides.com/c.php?g=1462140&p=10874678",
     "type": "wiki"
    },
    {
     "title": "The dark academia trend is returning（Vogue Singapore）",
     "url": "https://vogue.sg/dark-academia-style/",
     "type": "article"
    },
    {
     "title": "14 Editorial Web Design and Art-Inspired UI Trends（daisyUI）",
     "url": "https://trends.daisyui.com/editorial-art-inspired-ui/",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "羊皮纸日间",
     "colors": [
      {
       "h": "#F4EFE4",
       "name": "羊皮纸",
       "use": "底"
      },
      {
       "h": "#2B1B10",
       "name": "深棕",
       "use": "文字"
      },
      {
       "h": "#B08D4F",
       "name": "金铜",
       "use": "链接与纹样"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "EB Garamond 古典衬线字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/ebgaramond",
     "type": "字体"
    },
    {
     "name": "Cormorant Garamond 书卷衬线字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/cormorantgaramond",
     "type": "字体"
    },
    {
     "name": "Writer Landing Page 作家落地页（Figma 社区）",
     "url": "https://www.figma.com/community/file/1489267213008793641/writer-landing-page",
     "type": "Figma Kit"
    },
    {
     "name": "Academic Jekyll 学术主题",
     "url": "https://github.com/LeNPaul/academic",
     "type": "模板"
    }
   ]
  },
  {
   "id": "quiet-luxury",
   "zh": "静奢风",
   "en": "Quiet Luxury",
   "family": "swiss-minimal",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "低饱和",
    "大量留白",
    "无阴影"
   ],
   "summary": "2023 年起的奢侈品新语法：logo 消失、色板收进燕麦米灰驼、面料质感靠光说话——「不张扬的昂贵」。继承 Jil Sander/The Row 的衣钵，反对大 logo 时代。",
   "one": "静奢风（Quiet Luxury）：把 logo 摘掉之后，昂贵靠材质的光泽自己说话。",
   "feel": "收敛、温润、闭口不言的贵——摸得到的羊绒感。",
   "cover": {
    "t": "quietlux",
    "bg": "#E9E2D5",
    "fg": "#4A443A",
    "ac": "#B08D57",
    "x2": "#F5F0E8"
   },
   "visual": "燕麦灰底上一块奶白矩形（像叠好的羊绒衫特写），中央「MAISON」衬线大字距拉开，下方一颗小金点，顶部一道细金线——全部内容仅此而已。",
   "origin": "2023 年《继承之战》第四季造型与 Bottega Veneta「去 logo 化」策略引爆的潮流命名；可上溯 1990s Jil Sander、Hermès 的静默 luxury 传统。中文时尚媒体译「静奢风/老钱风」（old money aesthetic 为其亚支）。",
   "confuse": [
    {
     "id": "minimalism",
     "txt": "极简是设计方法论；静奢是奢侈品的极简，材质成本是隐藏前提"
    },
    {
     "id": "scandinavian",
     "txt": "北欧亲民 functional；静奢的面料与工艺是身份信号"
    }
   ],
   "structure": "大留白 + 单件主体（产品悬浮居中）；无装饰框；信息层级少到三行以内。",
   "fonts": "细衬线（Didot/Cormorant Light）或极简无衬线大写字距拉开（+8px）；中文细宋。",
   "colors": [
    {
     "h": "#E9E2D5",
     "name": "燕麦灰",
     "use": "底"
    },
    {
     "h": "#F5F0E8",
     "name": "奶白",
     "use": "主体"
    },
    {
     "h": "#4A443A",
     "name": "炭驼",
     "use": "文字"
    },
    {
     "h": "#B08D57",
     "name": "哑金",
     "use": "唯一点缀"
    }
   ],
   "colorNote": "低饱和中性色板（燕麦/米/驼/炭）+ 哑金点缀；颜色全部像天然纤维。",
   "type": "大写字距 +8px 的克制标题；正文极少；数字用衬线老式。",
   "motion": "产品缓慢悬浮旋转、光影随角度流动；慢到几乎察觉不到。",
   "donts": "不要 logo 大字、不要渐变彩色、不要促销感的一切。",
   "material": "羊绒、真丝、小牛皮、哑光金属的摄影质感。",
   "best_for": [
    "奢侈品牌",
    "高端地产",
    "私人银行",
    "高级成衣"
   ],
   "avoid_for": [
    "促销零售",
    "大众快消"
   ],
   "fp": {
    "圆角": "0-4px",
    "阴影": "无",
    "色数": "中性 3-4",
    "渐变": "禁",
    "留白": "极大",
    "字距": "+8px"
   },
   "prompt": "用静奢风（Quiet Luxury）风格设计：燕麦灰底 #E9E2D5，单件产品悬浮居中（奶白 #F5F0E8 主体），Didot/Cormorant 细衬线大写字距 +8px「MAISON」，哑金 #B08D57 一颗小点做唯一点缀；无 logo 无渐变无促销感，产品缓慢悬浮光影流动。把 logo 摘掉——昂贵靠材质自己说话。",
   "source": "known",
   "lineage": "2023《继承之战》/Bottega 去 logo 潮命名；Jil Sander 谱系为通识；待核验。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://files.nowre.com/articles/2025/05/435345345.png",
     "page": "https://nowre.com/editorial/962874/zhuliushechipinpaizhengduijingshefengzuochulingleihuiying/",
     "caption": "主流奢侈品牌对静奢风的视觉回应案例（NOWRE）"
    }
   ],
   "references": [
    {
     "title": "Auren: Inside tubik studio's New UI UX Design（Abduzeedo）",
     "url": "https://abduzeedo.com/auren-inside-tubik-studios-new-ui-ux-design",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "夜金",
     "colors": [
      {
       "h": "#101418",
       "name": "深夜蓝黑",
       "use": "底"
      },
      {
       "h": "#C9A96A",
       "name": "金",
       "use": "点缀"
      },
      {
       "h": "#E8E2D6",
       "name": "香槟白",
       "use": "主文字"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "Marcellus 罗马碑刻衬线字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/marcellus",
     "type": "字体"
    },
    {
     "name": "Italiana 优雅展示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/italiana",
     "type": "字体"
    },
    {
     "name": "beautiful_web_template 精美落地页模板合集",
     "url": "https://github.com/luoqianshi/beautiful_web_template",
     "type": "模板"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/quiet-luxury/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/quiet-luxury/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "concrete-minimal",
   "zh": "混凝土极简",
   "en": "Concrete Minimalism",
   "family": "brutalist",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "低饱和",
    "直角",
    "无阴影"
   ],
   "summary": "粗野主义的安静表弟：清水混凝土的灰阶、板材分割缝、骨料颗粒——安藤忠雄的教堂和 Zara Home 的展示墙。极简但不冷，因为材质在说话。",
   "one": "混凝土极简（Concrete Minimalism）：清水混凝土的灰，安静得能听见回声。",
   "feel": "素净、厚重、禅意——手贴上墙面能感到颗粒的凉。",
   "cover": {
    "t": "concrete",
    "bg": "#D5D2CB",
    "fg": "#55524C",
    "ac": "#55524C",
    "x2": "#55524C"
   },
   "visual": "浅灰混凝土底：三块深浅不一的板材以分割缝拼接，板上散着细小骨料孔，一束光斜过留下柔和明暗。",
   "origin": "清水混凝土（béton brut）从粗野主义建筑（柯布西耶马赛公寓）到安藤忠雄的诗性极简（光之教堂 1989）完成了气质蜕变；UI/品牌界 2019 后把「水泥灰+分割缝」做成高级极简的材质语言（Zara Home、COS 类视觉）。",
   "confuse": [
    {
     "id": "web-brutalism",
     "txt": "网页粗野糙而吵闹；混凝土极简是同一材质的禅意静音版"
    },
    {
     "id": "swiss-style",
     "txt": "瑞士靠排版网格；这里靠材质接缝与骨料颗粒"
    }
   ],
   "structure": "板材分割：大块面被分割缝（8px 凹缝）切成不规则矩形；骨料颗粒肌理；光影斜切制造时间感。",
   "fonts": "细无衬线大写字距拉开（Inter Light/思源黑体 Light）或衬线；字像刻在墙上。",
   "colors": [
    {
     "h": "#D5D2CB",
     "name": "水泥浅灰",
     "use": "底板"
    },
    {
     "h": "#55524C",
     "name": "深板灰",
     "use": "次板"
    },
    {
     "h": "#B8B4AC",
     "name": "缝影灰",
     "use": "分割缝"
    }
   ],
   "colorNote": "灰阶 3-5 档（像水泥本身的色差）；至多一处暖光或一株绿植打破。",
   "type": "细字重大写字距排版；文字像建筑编号贴在板上；留白极大。",
   "motion": "光斑随时间斜移（日晷感）、板材不动——动的是光。",
   "donts": "不要彩色、不要圆润、不要密集信息（一屏一深刻短句）。",
   "material": "混凝土肌理、骨料孔、模板缝、苔痕。",
   "best_for": [
    "建筑事务所",
    "家居品牌",
    "美术馆",
    "摄影集"
   ],
   "avoid_for": [
    "儿童",
    "促销内容"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "板材明暗",
    "色数": "灰阶",
    "渐变": "禁",
    "分割": "板材缝",
    "密度": "极低"
   },
   "prompt": "用混凝土极简（Concrete Minimalism）风格设计：水泥浅灰底 #D5D2CB，深浅板材 #55524C 以凹分割缝拼接成不规则块面，骨料颗粒肌理，光斑斜移如日晷；Inter Light 大写字距排版如建筑编号，一屏一句深刻短句。清水混凝土的禅——安静得能听见回声。",
   "source": "known",
   "lineage": "粗野主义建筑到安藤忠雄的诗性化脉络；快时尚家居视觉引用；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2025/08/05/95159/95159-2121223-20250805123632.jpeg",
     "page": "http://artdesign.org.cn/article/view/id/95159",
     "caption": "如何用「混凝土」做设计：清水混凝土空间案例（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2025/08/05/95159/95159-2121224-20250805123632.jpeg",
     "page": "http://artdesign.org.cn/article/view/id/95159",
     "caption": "混凝土肌理与极简构成设计案例（《艺术与设计》）"
    },
    {
     "img": "https://oss.artdesign.org.cn/Upload/article/2025/08/05/95159/95159-2121225-20250805123632.jpeg",
     "page": "http://artdesign.org.cn/article/view/id/95159",
     "caption": "灰色水泥质感在视觉设计中的应用（《艺术与设计》）"
    }
   ],
   "references": [
    {
     "title": "清水混凝土之家，理性亦随性 / 泛域设计（建筑позиция archiposition）",
     "url": "https://www.archiposition.com/items/a53fa644bf",
     "type": "article"
    },
    {
     "title": "Examples & Best Practices of Brutalism in Web Design（DesignLab）",
     "url": "https://designlab.com/blog/examples-brutalism-in-web-design",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Neobrutalism Components 粗野风组件库",
     "url": "https://github.com/ekmas/neobrutalism-components",
     "type": "组件库"
    },
    {
     "name": "Archivo 灰调工业无衬线字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/archivo",
     "type": "字体"
    },
    {
     "name": "ShareTextures 免费 PBR 混凝土纹理",
     "url": "https://www.sharetextures.com/",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/concrete-minimal/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/concrete-minimal/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "cinematic-noir",
   "zh": "黑色电影",
   "en": "Film Noir / Cinematic",
   "family": "postmodern-pop",
   "era": "1940s",
   "mode": "dark",
   "tags": [
    "高对比",
    "渐变",
    "等宽字"
   ],
   "summary": "百叶窗的光切开雨夜：高对比黑白、伦勃朗光、帽檐下的眼睛与一句旁白「那是个黑暗的夜晚」——1940s 侦探片的视觉语法，戏剧性光影的教科书。",
   "one": "黑色电影（Film Noir）：百叶窗把光切成刀——侦探的脸藏在阴影里，只露一只眼睛。",
   "feel": "冷峻、宿命、烟雾缭绕——钢琴键上落着一支没抽完的烟。",
   "cover": {
    "t": "noir",
    "bg": "#0A0A0A",
    "fg": "#D8D8D8",
    "ac": "#D8D8D8",
    "x2": "#D8D8D8"
   },
   "visual": "黑底上五道灰白斜光（百叶窗投影）切开画面，中央一顶费多拉帽的黑剪影（帽檐压到眼睛），只留一点反光；左下斜体小字「it was a dark night」。",
   "origin": "1940-50s 好莱坞黑色电影（The Big Sleep、《马耳他之鹰》）：德国表现主义灯光 + 雷蒙德·钱德勒叙事；法语评论家 Nino Frank 1946 年命名「film noir」。当代引用：Sin City、《爱死机》各集、无数侦探游戏。",
   "confuse": [
    {
     "id": "monochrome",
     "txt": "黑白单色是配色纪律；noir 是叙事光影语法——必须有心怀不轨的光"
    },
    {
     "id": "analog-horror",
     "txt": "模拟恐怖用劣质录像；noir 用胶片高对比"
    }
   ],
   "structure": "光影切分：百叶窗/窗棂的条状光投影在人物与墙上；主体剪影化（只露轮廓与一点高光）；烟雾做介质。",
   "fonts": "衬线斜体旁白（像小说开场白）+ Art Deco 标题；字距正常优雅。",
   "colors": [
    {
     "h": "#0A0A0A",
     "name": "胶片黑",
     "use": "底与剪影"
    },
    {
     "h": "#D8D8D8",
     "name": "银盐白",
     "use": "光带"
    },
    {
     "h": "#CFCFCF",
     "name": "烟雾灰",
     "use": "过渡"
    }
   ],
   "colorNote": "严格黑白（可留一抹红唇/绿灯做致命符号）；对比度拉到极限——黑夜就该黑透。",
   "type": "斜体衬线旁白开场；标题 Art Deco；对白像小说引文。",
   "motion": "百叶窗光条缓慢移动（风/人走过）、烟雾飘散、雨落窗上。",
   "donts": "不要平光（无影不成 noir）、不要彩色大面积、不要明亮情绪。",
   "material": "百叶窗、雨、烟雾、老式轿车、威士忌杯。",
   "best_for": [
    "侦探游戏",
    "爵士酒吧",
    "纪录片开场",
    "手表男士品牌"
   ],
   "avoid_for": [
    "儿童",
    "医疗健康"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "硬切光影",
    "色数": "黑白",
    "渐变": "烟雾过渡",
    "光影": "百叶窗签名",
    "密度": "低"
   },
   "prompt": "用黑色电影（Film Noir）风格设计：胶片黑底 #0A0A0A，五道银盐白 #D8D8D8 百叶窗斜光切开画面，中央费多拉帽侦探剪影帽檐压眼只留一点反光，烟雾介质飘散，左下衬线斜体旁白「it was a dark night」；光条随人影缓慢移动。那是个黑暗的夜晚——光是唯一的主角。",
   "source": "known",
   "lineage": "1940s 好莱坞黑色电影与表现主义灯光；Nino Frank 1946 命名；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://cdn.designmunk.com/2026/08/16084647/dg-cinema-com-featured.webp",
     "page": "https://designmunk.com/dg-cinema/",
     "caption": "DG Cinema 电影感官网设计案例：黑金高对比（DesignMunk）"
    },
    {
     "img": "https://cms.dandad.org/images/NDDMQS8ExZ5yvv2NfC45yAr1ODc=/46006/fill-1x1%7Cformat-jpeg/3000x2400_4Y32CXa.jpg",
     "page": "https://www.dandad.org/work/d-ad-awards-archive/inferno",
     "caption": "《Inferno》暗黑电影感片头视觉（D&AD）"
    }
   ],
   "references": [
    {
     "title": "Film Noir 风格色卡与视觉档案（Color Archive）",
     "url": "https://colorarchive.org/collections/film-noir/",
     "type": "article"
    },
    {
     "title": "身体状态·空间强度：对香港新黑色电影的感觉美学分析（美与时代）",
     "url": "https://wap-cnki-net-443.webvpn.imac.edu.cn/touch/web/Journal/Article/MYSD202411033.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Limelight 老电影展示字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/limelight",
     "type": "字体"
    },
    {
     "name": "Oswald 海报压缩字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/oswald",
     "type": "字体"
    },
    {
     "name": "grained.js 动态噪点颗粒",
     "url": "https://github.com/sarathsaleem/grained",
     "type": "组件库"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/cinematic-noir/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/cinematic-noir/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "ai-native",
   "zh": "AI 原生界面",
   "en": "AI-Native UI",
   "family": "ai-spatial",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "大圆角",
    "柔影",
    "低饱和",
    "等宽字"
   ],
   "summary": "为对话而生的新界面：聊天气泡即画布、流式输出、打字点、上下文卡片。ChatGPT 定型后两年内成为所有产品的第二层皮肤——界面从「点击」变成「说话」。",
   "one": "AI 原生界面（AI-Native UI）：打字点先说话，界面再跟上——对话就是新的操作系统。",
   "feel": "即时、轻盈、被理解的安心——它正在打字，像有人在认真听。",
   "cover": {
    "t": "chat",
    "bg": "#16161E",
    "fg": "#3F3F5A",
    "ac": "#7C7CF0",
    "x2": "#7C7CF0"
   },
   "visual": "深底上一组对话：左上灰色气泡（用户的问句轮廓），右下靛蓝气泡（AI 的回答轮廓），下方三点打字指示灯从淡到实依次亮起——界面只有对话。",
   "origin": "2022 年 11 月 ChatGPT 发布后「对话式界面」爆发：流式输出（streaming）、markdown 实时渲染、上下文引用卡片成为新语法；CSV #43（AI-Native UI）记录其指纹（typing indicators、streaming、ambient）。Perplexity/Claude/Gemini 各自演化但共享语法。",
   "confuse": [
    {
     "id": "notion-style",
     "txt": "Notion 块是人写的静态；AI 气泡是流式生成的活字"
    }
   ],
   "structure": "对话流为主画布：用户气泡（右）+ AI 回复块（左，可含 markdown/表格/代码）；顶部极简导航；输入框常驻底部。",
   "fonts": "系统无衬线正文（15-16px）+ 等宽代码块；AI 文本行高 1.7 便于流式阅读。",
   "colors": [
    {
     "h": "#16161E",
     "name": "暗夜底",
     "use": "底（或纯白亮版）"
    },
    {
     "h": "#3F3F5A",
     "name": "用户灰",
     "use": "用户气泡"
    },
    {
     "h": "#7C7CF0",
     "name": "AI 靛",
     "use": "AI 气泡与强调"
    }
   ],
   "colorNote": "AI 品牌色只给 AI 气泡与强调；用户气泡中性灰；打字点用 AI 色。",
   "type": "正文 15-16px 流式排；代码块等宽深底；提示词示例用浅色卡片。",
   "motion": "流式逐字输出、打字点三点脉冲、气泡滑入；思考中可显示推理摘要条。",
   "donts": "不要满屏按钮（对话优先）、不要把 AI 文本一次性甩出（流式是信任感来源）、不要无中断的长输出。",
   "material": "极简；头像可用几何生成图；卡片为上下文引用件。",
   "best_for": [
    "AI 助手",
    "知识工具",
    "创作辅助",
    "客服自动化"
   ],
   "avoid_for": [
    "无 AI 能力的普通产品硬蹭"
   ],
   "fp": {
    "圆角": "16px 气泡",
    "阴影": "极淡",
    "色数": "中性+1 AI 色",
    "渐变": "微",
    "流式": "必需语法",
    "密度": "对话流"
   },
   "prompt": "用 AI 原生界面（AI-Native UI）风格设计：深底 #16161E 对话流画布——用户灰气泡 #3F3F5A 在右、AI 靛蓝气泡 #7C7CF0 在左，回复支持流式逐字输出与 markdown 渲染，底部输入框常驻，三点打字指示灯脉冲；正文 15px 行高 1.7，代码块等宽深底。对话就是操作系统——它正在打字，像有人在认真听。",
   "source": "csv",
   "lineage": "styles.csv #43（AI-Native UI）；ChatGPT 2022 后的对话范式为通识。",
   "gui_tier": "main",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "https://developer.qcloudimg.com/http-save/yehe-8165035/8371f9ebae3bef3b0b8bb90f9c480e79.png",
     "page": "https://cloud.tencent.com/developer/article/2646438",
     "caption": "AI 原生应用构想与设计思路图解（腾讯云开发者社区）"
    },
    {
     "img": "https://developer.qcloudimg.com/http-save/yehe-8165035/501b35c42ced094d83ac045c3b454f11.png",
     "page": "https://cloud.tencent.com/developer/article/2653809",
     "caption": "AI原生应用UI建模规范与原型实践配图（腾讯云开发者社区）"
    },
    {
     "img": "https://developer.qcloudimg.com/http-save/yehe-8165035/15065810e5367eea778415c19526d341.png",
     "page": "https://cloud.tencent.com/developer/article/2653809",
     "caption": "AI 原生界面本体模型建模示意图（腾讯云开发者社区）"
    }
   ],
   "references": [
    {
     "title": "Google adds vibe design to Stitch UI design tool（InfoWorld）",
     "url": "https://www.infoworld.com/article/4147898/google-adds-vibe-design-to-stitch-ui-design-tool.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "shadcn/ui AI 时代默认组件库",
     "url": "https://github.com/shadcn-ui/ui",
     "type": "组件库"
    },
    {
     "name": "Vercel AI SDK",
     "url": "https://github.com/vercel/ai",
     "type": "组件库"
    },
    {
     "name": "Geist 字体",
     "url": "https://github.com/vercel/geist-font",
     "type": "字体"
    },
    {
     "name": "v0 AI 生成界面工具",
     "url": "https://v0.dev/",
     "type": "工具"
    }
   ]
  },
  {
   "id": "spatial-ui",
   "zh": "空间计算界面",
   "en": "Spatial UI / VisionOS",
   "family": "ai-spatial",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "玻璃透明",
    "大圆角",
    "柔影",
    "渐变"
   ],
   "summary": "visionOS 的空间语言：界面不再是平面，是悬浮在房间里的玻璃板——有厚度、有景深、随头移动。苹果 2023 WWDC 发布，把「3D 界面」从科幻拉进 HIG。",
   "one": "空间计算界面（Spatial UI）：玻璃板悬浮在房间里——界面有了景深，你的目光就是光标。",
   "feel": "悬浮、通透、未来已戴在脸上——窗外的光线会落在界面上。",
   "cover": {
    "t": "spatial",
    "bg": "#2B3A55",
    "fg": "#8FA8C8",
    "ac": "#D8E4F0",
    "x2": "#D8E4F0"
   },
   "visual": "暮蓝空间里三块玻璃板错落悬浮（不同深度、微微倾斜），板间连线提示空间关系，白色粒子光点漂浮，最前一块更亮更实。",
   "origin": "2023 年 6 月 Apple Vision Pro 与 visionOS 发布：Ornament/Glass 材质、眼球注视+捏合交互、窗口有真实空间投影。CSV #55（Spatial UI VisionOS）记录其指纹（frosted glass 15-30%、gaze-hover、depth）。Meta Quest 的 Horizon 界面同赛道。",
   "confuse": [
    {
     "id": "glassmorphism",
     "txt": "玻璃拟态是平面上的玻璃贴图；空间 UI 的玻璃真的有景深与投影"
    },
    {
     "id": "liquid-glass",
     "txt": "液态玻璃是 2D 系统的折射进化；空间 UI 是三维放置"
    }
   ],
   "structure": "深度层级：背景环境 → 中景玻璃面板 → 前景控件；窗口可缩放远近；注视态高亮（hover=gaze）。",
   "fonts": "SF Pro 动态字阶（随距离缩放）；文字永在面板上不在空间里飘。",
   "colors": [
    {
     "h": "#2B3A55",
     "name": "空间暮蓝",
     "use": "环境底"
    },
    {
     "h": "#8FA8C8",
     "name": "远景灰蓝",
     "use": "远层面板"
    },
    {
     "h": "#D8E4F0",
     "name": "近景冰白",
     "use": "近层面板"
    }
   ],
   "colorNote": "面板磨砂白 15-30% + 环境色透出；深度靠透明度与模糊差，不靠描边。",
   "type": "大字号（3 米外可读）；标题 600+；信息密度刻意低（空间昂贵）。",
   "motion": "面板随头部微视差、目光注视高亮、捏合缩放弹性；一切动效需「物理可信」。",
   "donts": "不要小字（阅读距离远）、不要平面思维排布、不要无深度的贴图玻璃。",
   "material": "磨砂玻璃、微光粒子、环境光反射。",
   "best_for": [
    "VR/AR 应用",
    "visionOS 开发",
    "沉浸式展览",
    "未来概念演示"
   ],
   "avoid_for": [
    "传统平面产品照搬",
    "信息密集工具"
   ],
   "fp": {
    "圆角": "20px+",
    "阴影": "空间投影",
    "色数": "玻璃中性",
    "模糊": "15-30%",
    "注视": "gaze hover",
    "密度": "刻意低"
   },
   "prompt": "用空间计算界面（Spatial UI / visionOS）风格设计：暮蓝环境 #2B3A55 中三块磨砂玻璃面板错落悬浮（15-30% 白透明、20px+ 圆角、不同深度带真实投影），近层亮远层暗，微光粒子漂浮；面板随头部视差、目光注视高亮、捏合缩放弹性；大字低密度——3 米外可读。界面是悬浮在房间里的玻璃板。",
   "source": "csv",
   "lineage": "styles.csv #55（Spatial UI VisionOS）；Apple WWDC 2023 发布为通识。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://www.apple.com/v/apple-vision-pro/l/images/overview/hero/hero__cvgr5aj1ttsi_large.jpg",
     "page": "https://www.apple.com/apple-vision-pro/",
     "caption": "Apple Vision Pro 官网页面：空间计算设备视觉（Apple）"
    },
    {
     "img": "https://www.apple.com/v/apple-vision-pro/l/images/overview/design/foundation_startframe__e3e7yqbgyvue_large.jpg",
     "page": "https://www.apple.com/apple-vision-pro/",
     "caption": "Vision Pro 设计语言展示：玻璃质感空间界面（Apple）"
    }
   ],
   "references": [
    {
     "title": "Designing for visionOS（Apple 人机界面指南，官方）",
     "url": "https://developer.apple.com/design/human-interface-guidelines/designing-for-visionos",
     "type": "official"
    },
    {
     "title": "Design widgets for visionOS（WWDC25 官方视频）",
     "url": "https://developer.apple.com/videos/play/wwdc2025/255/",
     "type": "official"
    },
    {
     "title": "Reimagining Home: A New Home Interface Framework for the Apple Vision Pro（Princeton 学位论文）",
     "url": "https://theses-dissertations.princeton.edu/entities/publication/63431840-503a-4f74-9a79-bcc1ae63f647/full",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Apple Design Resources for visionOS（Figma 官方）",
     "url": "https://www.figma.com/ja-jp/community/file/1253443272911187215/apple-design-resources-visionos",
     "type": "Figma Kit"
    },
    {
     "name": "Apple 官方设计资源下载",
     "url": "https://developer.apple.com/design/resources/",
     "type": "Figma Kit"
    }
   ]
  },
  {
   "id": "generative-art",
   "zh": "生成艺术",
   "en": "Generative Art",
   "family": "ai-spatial",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "渐变",
    "等宽字",
    "像素"
   ],
   "summary": "算法的笔迹：粒子流场、噪声地形、分形生长——艺术家写规则，系统长出结果，每一帧都独一无二。从 Processing 社区到 NFT（Art Blocks）的十年，算法成了新的画笔。",
   "one": "生成艺术（Generative Art）：艺术家写规则，算法来作画——每一帧都是限量款。",
   "feel": "流动、精密、意外之喜——公式里长出了浪花。",
   "cover": {
    "t": "genart",
    "bg": "#101423",
    "fg": "#4FD1C5",
    "ac": "#F687B3",
    "x2": "#F2B705"
   },
   "visual": "深蓝夜空底：40 颗三色粒子（青、粉、黄）按看不见的韵律散布，七条细流线从底部蜿蜒上升——像风穿过一片发光的孢子田。",
   "origin": "1960s 计算机图形实验（Béla Julesz 等）→ 2001 Processing 语言（Casey Reas/Fry） democratize → 2021 Art Blocks 生成平台引爆市场。p5.js/TD/blender geometry nodes 是当代工具链；噪声函数（Perlin/Simplex）是公共语法。",
   "confuse": [
    {
     "id": "glitch-art",
     "txt": "故障是破坏现成图像；生成是从零按规则生长"
    },
    {
     "id": "kinetic-adjacent",
     "txt": "动态排版动的是字；生成艺术动的是形态系统"
    }
   ],
   "structure": "参数化构图：算法主体（流场/分形/粒子）占满画面 + 极小的参数签名（seed/版本号）；随机但受控。",
   "fonts": "等宽注释（seed 号、参数）像科学仪器读数；标题可有可无。",
   "colors": [
    {
     "h": "#101423",
     "name": "参数夜蓝",
     "use": "底"
    },
    {
     "h": "#4FD1C5",
     "name": "流场青",
     "use": "主生成色"
    },
    {
     "h": "#F687B3",
     "name": "扰动粉",
     "use": "对撞色"
    },
    {
     "h": "#F2B705",
     "name": "采样黄",
     "use": "点缀"
    }
   ],
   "colorNote": "2-4 色由算法插值生成；色彩随参数变化——同一个系统换个 seed 就是新配色。",
   "type": "文字即参数注释：seed、版本、日期；像科学仪器的署名。",
   "motion": "即作品本体：流场流动、粒子受噪声驱动、分形生长；60fps 实时或逐帧渲染。",
   "donts": "不要手绘痕迹混入（纯算法纯净度）、不要无意义随机（规则是灵魂）、不要重复粘贴同一帧。",
   "material": "粒子、噪声场、分形、流线、网格变形。",
   "best_for": [
    "数字艺术",
    "品牌动态资产",
    "音乐可视化",
    "科技发布会"
   ],
   "avoid_for": [
    "传统行业正式场合",
    "儿童内容"
   ],
   "fp": {
    "圆角": "无定",
    "阴影": "粒子辉光",
    "色数": "算法插值",
    "渐变": "参数生成",
    "seed": "签名必需",
    "密度": "算法决定"
   },
   "prompt": "用生成艺术（Generative Art）手法设计：深蓝夜空底 #101423，Perlin 噪声驱动的粒子流场（流场青 #4FD1C5 主色、扰动粉 #F687B3 对撞、采样黄点缀）40 颗粒子沿流线蜿蜒，七条细流线从底部上升；左下角等宽注释 seed 号与参数签名。艺术家写规则，算法作画——每一帧都独一无二。",
   "source": "known",
   "lineage": "Processing（2001）社区与 Art Blocks（2021）平台脉络；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://image0.commarts.com/images1/8/2/7/1/1/1172861_102_600_LTEzMDc4ODY2MTAxOTk4MTc5OTU3_f.jpg",
     "page": "https://www.commarts.com/webpicks/yza-voku",
     "caption": "YZA Voku 生成艺术网站案例：算法生成视觉（Communication Arts）"
    },
    {
     "img": "https://image.commarts.com/images1/0/9/8/1/1/1189088_0_0_NDYzNzExMTQ3LTExNzYyMjgwNTc.jpg",
     "page": "https://www.commarts.com/webpicks/yza-voku",
     "caption": "生成艺术网页作品精选（Communication Arts）"
    }
   ],
   "references": [
    {
     "title": "DOM1 生成艺术藏品档案（HEK House of Electronic Arts）",
     "url": "https://hek.ch/en/collection/artworks/dom1-184/",
     "type": "article"
    },
    {
     "title": "生成藝術在圖形設計中的應用研究（CNKI）",
     "url": "https://cnki.sris.com.tw/KCMS/detail/detail.aspx?filename=1023078805.nh&dbcode=CMFD&dbname=CMFD2026",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "p5.js 创意编程库",
     "url": "https://p5js.org/",
     "type": "组件库"
    },
    {
     "name": "OpenProcessing 创意编程社区",
     "url": "https://openprocessing.org/",
     "type": "素材"
    },
    {
     "name": "awesome-generative-art 资源清单",
     "url": "https://github.com/kosmos/awesome-generative-art",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/generative-art/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/generative-art/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "corporate-memphis",
   "zh": "企业孟菲斯",
   "en": "Corporate Memphis / Alegria",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "高饱和",
    "手绘",
    "有机形状"
   ],
   "summary": "科技公司人手一套的扁平小人：超长手脚、五颜六色的皮肤、无关节的舞蹈姿势——Facebook 的 Alegria 系统（Buck 设计）发明，十年间统治了所有「关于我们」页面。",
   "one": "企业孟菲斯（Corporate Memphis）：手脚超长的小人在跳舞——每家科技公司的「关于我们」页都是他们。",
   "feel": "轻快、友善、过度乐观——一群没有膝盖的人在快乐工作。",
   "cover": {
    "t": "corpmem",
    "bg": "#FFF3E2",
    "fg": "#3E5C76",
    "ac": "#E8743B",
    "x2": "#F2A65E",
    "x3": "#4CAF50"
   },
   "visual": "奶油底上两个扁平小人：一位蓝皮肤大步走（头是圆的、没有关节），一位橙皮肤挥手，身后的绿植叶子像笑脸——全部无描边纯色块。",
   "origin": "2017 年 Facebook 委托 Buck 工作室设计「Alegria」插画系统（葡语「快乐」），随 FB 全线铺开被业界复制；「Corporate Memphis」是设计社区给它的讽刺别名（廉价、去个性化）。2022 年起 backlash 明显（「扁平小人疲劳」），但仍是企业插画默认值。",
   "confuse": [
    {
     "id": "memphis-design",
     "txt": "80s 孟菲斯有几何纹样与反叛；企业孟菲斯只剩扁平人物与无邪乐观"
    },
    {
     "id": "flat-design",
     "txt": "扁平设计是 UI 控件语法；企业孟菲斯是插画人物语法"
    }
   ],
   "structure": "场景插画：2-4 个无关节小人 + 大色块环境（植物/屏幕/几何物）；人物比例夸张（小头长四肢）；无描边纯色。",
   "fonts": "圆润无衬线（Poppins/思源黑体）；标题友好不严肃。",
   "colors": [
    {
     "h": "#FFF3E2",
     "name": "奶油底",
     "use": "底"
    },
    {
     "h": "#3E5C76",
     "name": "人物蓝",
     "use": "皮肤色一"
    },
    {
     "h": "#E8743B",
     "name": "活力橘",
     "use": "皮肤色二"
    },
    {
     "h": "#4CAF50",
     "name": "植物绿",
     "use": "环境"
    }
   ],
   "colorNote": "皮肤可以是任何颜色（蓝绿紫橙都行）——刻意去种族化的乌托邦配色；饱和度中高、明度亮。",
   "type": "友好短句；标题粗圆；按钮胶囊形。",
   "motion": "人物无关节摆动（像纸片木偶）、植物轻晃、元素漂浮。",
   "donts": "不要写实解剖（关节是禁忌）、不要描边、不要负面情绪场景。",
   "material": "扁平纯色形状、几何植物、大色块背景。",
   "best_for": [
    "企业官网",
    "招聘页",
    "SaaS 营销",
    "社区产品"
   ],
   "avoid_for": [
    "追求差异化的品牌（已是默认脸）"
   ],
   "fp": {
    "圆角": "全圆",
    "阴影": "无",
    "色数": "4-5 明快",
    "渐变": "禁",
    "人物": "无关节扁平",
    "密度": "中"
   },
   "prompt": "用企业孟菲斯（Corporate Memphis / Alegria）风格设计：奶油底 #FFF3E2，两个扁平无关节小人（蓝皮肤 #3E5C76 大步走、橙皮肤 #E8743B 挥手，小头长四肢无描边），几何绿植 #4CAF50 与大色块环境；Poppins 友好短句；人物纸片木偶式摆动。每家科技公司「关于我们」页的快乐小人。",
   "source": "known",
   "lineage": "Facebook Alegria 系统（Buck 2017）与业界复制；「Corporate Memphis」为社区讽刺命名；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "flat-design",
   "case_images": [
    {
     "img": "https://designbycurio.com/samples/corporate-memphis-alegria-2019.png",
     "page": "https://www.designbycurio.com/zh/learn/corporate-memphis-alegria-2019",
     "caption": "Corporate Memphis / Alegria 风格图例：夸张比例扁平人物（Curio）"
    },
    {
     "img": "https://designbycurio.com/samples-cases/corporate-memphis-alegria-2019/article.png",
     "page": "https://www.designbycurio.com/zh/learn/corporate-memphis-alegria-2019",
     "caption": "企业孟菲斯插画风格案例拆解配图（Curio）"
    }
   ],
   "references": [
    {
     "title": "Why does every advert look the same? Blame Corporate Memphis（WIRED）",
     "url": "https://www.wired.com/story/corporate-memphis-design-tech/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Open Peeps 手绘人物库",
     "url": "https://www.openpeeps.com/",
     "type": "素材"
    },
    {
     "name": "Humaaans 人物拼插",
     "url": "https://www.humaaans.com/",
     "type": "素材"
    },
    {
     "name": "Storyset 免费插画库",
     "url": "https://storyset.com/",
     "type": "素材"
    }
   ]
  },
  {
   "id": "sketch-wireframe",
   "zh": "手绘线框",
   "en": "Sketch / Wireframe",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "手绘",
    "无阴影",
    "等宽字"
   ],
   "summary": "还没被实现的想法的样子：铅笔抖动的线框、手写体标注、故意歪的按钮。Balsamiq 把它做成产品——用「未完成感」让所有人聚焦结构而不是纠结颜色。",
   "one": "手绘线框（Sketch / Wireframe）：界面还没生出来——先用铅笔把骨架画给你看。",
   "feel": "草稿、专注、可能性——每个方框都在问「这里该放什么」。",
   "cover": {
    "t": "wire",
    "bg": "#FBF9F2",
    "fg": "#3A3A3A",
    "ac": "#3A3A3A",
    "x2": "#3A3A3A"
   },
   "visual": "米白稿纸上：铅笔画的歪按钮、圆圈占位、抖动矩形框、手写「v0.1 sketch」，虚线像撕裁线。",
   "origin": "纸笔原型是交互设计的千年老传统；2008 年 Balsamiq Mockups 把「手绘感线框」工具化并确立美学：故意的手绘抖动线防止客户误把线框当设计稿。Excalidraw（2020）把这套语言搬上白板工具。",
   "confuse": [
    {
     "id": "notion-style",
     "txt": "Notion 是完成态文档；线框是未完成态草图——一个交付一个讨论"
    },
    {
     "id": "blueprint",
     "txt": "蓝图是精确制图；手绘线框是故意的不精确"
    }
   ],
   "structure": "盒线图语法：矩形=容器、圆=头像、波浪线=文字、叉框=图片；标注手写批注与箭头。",
   "fonts": "手写体标注（Segoe Print/Comic 类）+ 草书标题；正文位置用波浪线代替。",
   "colors": [
    {
     "h": "#FBF9F2",
     "name": "稿纸米",
     "use": "底"
    },
    {
     "h": "#3A3A3A",
     "name": "铅笔灰",
     "use": "全部线条"
    }
   ],
   "colorNote": "单色铅笔灰即可成立；红色只用于批注「这里改」。",
   "type": "标注手写体；占位文字用波浪线或叉线；标题可圈可划。",
   "motion": "线条按手绘顺序生长；纸面微转。几乎静止。",
   "donts": "不要上色、不要精确对齐（抖动是身份）、不要真实质感。",
   "material": "纸纹、铅笔颗粒、便签、回形针。",
   "best_for": [
    "需求评审",
    "早期原型",
    "工作坊白板",
    "教学演示"
   ],
   "avoid_for": [
    "正式交付物",
    "营销物料"
   ],
   "fp": {
    "圆角": "手绘抖动",
    "阴影": "无",
    "色数": "1",
    "渐变": "禁",
    "线条": "故意抖动",
    "密度": "中"
   },
   "prompt": "用手绘线框（Sketch/Wireframe）风格设计：米白稿纸 #FBF9F2，铅笔灰 #3A3A3A 线条——矩形框容器、圆圈头像、波浪线占位文字、叉框占位图片，故意手绘抖动不精确；手写体标注与箭头批注；线条按手绘顺序生长。用「未完成感」把讨论聚焦在结构上。",
   "source": "known",
   "lineage": "Balsamiq（2008）确立语言 + Excalidraw（2020）延续；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://data.skillui.com/data/image/2026/02/25/9295_azwf_5928.png",
     "page": "https://skillui.com/zh/skill/show/nexu-io/open-design/wireframe-sketch",
     "caption": "手绘低保真线框草图界面案例（SkillUI）"
    }
   ],
   "references": [
    {
     "title": "Hand-drawn wireframe 手绘线框组件（Figma 社区）",
     "url": "https://www.figma.com/ja-jp/community/file/1503538639582936779/hand-drawn-wireframe",
     "type": "article"
    },
    {
     "title": "线框图标签文章合集（Genie Chen）",
     "url": "https://www.geniechen.me/tag/wireframe/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Wired Elements 手绘风组件",
     "url": "https://github.com/rough-stuff/wired-elements",
     "type": "组件库"
    },
    {
     "name": "Rough.js 手绘图形引擎",
     "url": "https://github.com/rough-stuff/rough",
     "type": "组件库"
    },
    {
     "name": "Excalidraw 手绘白板",
     "url": "https://github.com/excalidraw/excalidraw",
     "type": "工具"
    },
    {
     "name": "Wireframe.cc 在线线框工具",
     "url": "https://wireframe.cc/",
     "type": "工具"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/sketch-wireframe/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/sketch-wireframe/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "letterpress",
   "zh": "活版印刷",
   "en": "Letterpress",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "低饱和",
    "高对比",
    "手绘"
   ],
   "summary": "铅字压进棉纸的凹陷美学：字有重量、纸有纹理、油墨有边界——数码时代的触觉怀旧。婚礼请柬与精品咖啡包装的最爱。",
   "one": "活版印刷（Letterpress）：铅字深深压进棉纸——字是有重量的，摸得到。",
   "feel": "厚实、讲究、压痕的立体——闭上眼摸字母的凹槽。",
   "cover": {
    "t": "press",
    "bg": "#F1EDE2",
    "fg": "#3E3A32",
    "ac": "#3E3A32",
    "x2": "#3E3A32"
   },
   "visual": "棉纸米底上「PRESS」衬线大字（边缘微微洇墨、带纸纹噪点），下方斜体小字「letterpress · cotton paper」，一条细线同样带压痕颗粒。",
   "origin": "铅活字印刷 1450 年古腾堡起家，1960s 被胶印淘汰后 1990s 末在精品印刷工作室复活（ NA 工作室与婚礼市场带动）；数字模拟靠压痕阴影+纸纹滤镜。中文语境的「letterpress 文创」同期兴起。",
   "confuse": [
    {
     "id": "risograph",
     "txt": "riso 是速印机的荧光误差；letterpress 是慢印机的凹痕质感"
    },
    {
     "id": "victorian",
     "txt": "维多利亚是装饰风格；letterpress 是印刷工艺"
    }
   ],
   "structure": "纸品排版：大字居中 + 细线分隔 + 小注；一切元素带压痕（内阴影模拟凹陷）。",
   "fonts": "古典衬线（Georgia/Caslon）特粗 + 意体；字重越重压痕越深。",
   "colors": [
    {
     "h": "#F1EDE2",
     "name": "棉纸米",
     "use": "底"
    },
    {
     "h": "#3E3A32",
     "name": "油墨黑褐",
     "use": "文字"
    },
    {
     "h": "#B3402E",
     "name": "朱砂印",
     "use": "可选第二色"
    }
   ],
   "colorNote": "一两色专色印刷感：油墨厚实不透明；纸色透进墨里（印 95% 不印 100%）。",
   "type": "衬线特粗大字距；小注意体；一切文字都该「压」出凹槽感（text-shadow 反向）。",
   "motion": "按压式入场（元素凹进再回弹）；纸纹静止。",
   "donts": "不要亮色荧光、不要数码渐变、不要发光。",
   "material": "棉纸纹理、压痕、油墨不匀边缘、老铅字磨损。",
   "best_for": [
    "婚礼请柬",
    "精品包装",
    "名片",
    "高端菜单"
   ],
   "avoid_for": [
    "屏幕动效主导的产品"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "反向压痕",
    "色数": "1-2 专色",
    "渐变": "禁",
    "纸纹": "必需",
    "密度": "低"
   },
   "prompt": "用活版印刷（Letterpress）风格设计：棉纸米底 #F1EDE2 带纸纹噪点，油墨黑褐 #3E3A32 衬线特粗大字「PRESS」带边缘洇墨与凹槽压痕感（内阴影反向），斜体小注与细线同质感；一两色专色、按压回弹入场动效。铅字压进棉纸——字是有重量的。",
   "source": "known",
   "lineage": "1990s 末 letterpress 复兴（婚礼/精品市场）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "https://chiaki.ch/assets/blog/letterpress-on-the-web/01.webp",
     "page": "https://chiaki.ch/blog/letterpress-on-the-web",
     "caption": "网页上重现铅字印刷质感的案例：活版压凹效果（Chiaki Blog）"
    },
    {
     "img": "https://chiaki.ch/assets/blog/letterpress-on-the-web/02.webp",
     "page": "https://chiaki.ch/blog/letterpress-on-the-web",
     "caption": "Letterpress 文字阴影与纹理实现示例（Chiaki Blog）"
    }
   ],
   "references": [
    {
     "title": "Simulating The Letterpress: From Live Filters In Fireworks To CSS Code（Smashing Magazine）",
     "url": "https://shop.smashingmagazine.com/2012/07/letterpress-effect-fireworks-css/",
     "type": "article"
    },
    {
     "title": "凸版文久体字体发布新闻（Toppan 凸版印刷官方）",
     "url": "https://www.holdings.toppan.com/ja/news/2014/01/newsrelease140127.html",
     "type": "official"
    },
    {
     "title": "精选10款时尚大气的活版风格名片设计作品欣赏（06PS）",
     "url": "http://m.06ps.com/zuopin/2602/366.html",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "Thought Provoking 活版演示配色（Smashing Magazine 凸版效果教程示例页，源自文中引用的 COLOURlovers 色板）",
     "colors": [
      {
       "h": "#53777A",
       "name": "灰松绿",
       "use": "纸面背景"
      },
      {
       "h": "#ECD078",
       "name": "米黄",
       "use": "压凹文字"
      },
      {
       "h": "#542437",
       "name": "深梅紫",
       "use": "凸起文字"
      },
      {
       "h": "#222222",
       "name": "炭黑",
       "use": "正文文字"
      }
     ],
     "src": "doc"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/letterpress/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/letterpress/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "IM Fell English 17世纪活版字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/imfellenglish",
     "type": "字体"
    },
    {
     "name": "思印宋 活字印刷质感字体",
     "url": "https://www.maoken.com/freefonts/27122.html",
     "type": "字体"
    },
    {
     "name": "Letterpress 凹凸文字效果生成器",
     "url": "https://en.ud5.com/tool/css-letterpress-text-generator",
     "type": "工具"
    }
   ]
  },
  {
   "id": "bbs",
   "zh": "电子公告板",
   "en": "BBS",
   "family": "neon-nostalgia",
   "era": "1980s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "直角",
    "高对比",
    "禁渐变"
   ],
   "summary": "拨号上网前的村庄布告栏：ANSI 字符画、菜单制论坛、250 字/秒的传输速度。中国 1990s 拨号 BBS（水木清华）与欧美 WWW 之前的社交网络全部历史。",
   "one": "电子公告板（BBS）：拨号声之后是字符的世界——发一帖要等 250 波特。",
   "feel": "吱啦、耐心、小众社群——一封站内信要等三分钟才能看完。",
   "cover": {
    "t": "terminal",
    "bg": "#0A1428",
    "fg": "#5AB4FF",
    "ac": "#FFD23F"
   },
   "visual": "深蓝屏：亮蓝 ANSI 线框菜单（┌─┐ 画框），黄色高亮选项，字符画的欢迎横幅；底部一行状态「[C]hat [P]ost [X]it」。",
   "origin": "1978 年 Ward Christensen 写下第一个 CBBS（芝加哥），ASCII/ANSI 字符界面 + 电话线拨号统治到 1995；中文 BBS 史：1994-2005（水木清华、天涯、猫扑）。ANSI 码是它的通用语——字符画与彩码闪烁。",
   "confuse": [
    {
     "id": "terminal-aesthetic",
     "txt": "终端风是命令行操作；BBS 是菜单制社区——字符即内容也是导航"
    },
    {
     "id": "web2-retro",
     "txt": "Web 2.0 有浏览器；BBS 是万维网之前的世界"
    }
   ],
   "structure": "字符画布局：┌─┐ 线框菜单 + 色码高亮 + 底部快捷键行；一切对齐到 80×25 字符网格。",
   "fonts": "等宽点阵（Courier/IBM VGA 8x16）；中文用 16 点阵宋。",
   "colors": [
    {
     "h": "#0A1428",
     "name": "调制解调蓝",
     "use": "底"
    },
    {
     "h": "#5AB4FF",
     "name": "ANSI 亮蓝",
     "use": "框线文字"
    },
    {
     "h": "#FFD23F",
     "name": "高亮黄",
     "use": "选中项"
    }
   ],
   "colorNote": "ANSI 16 色板纪律：蓝底亮蓝字，黄绿红做高亮；颜色是功能码不是装饰。",
   "type": "等宽全大写；快捷键 [C]hat 括号式；字符画横幅可做欢迎页。",
   "motion": "光标块闪烁、逐行输出（波特率延迟感）；菜单翻页瞬时。",
   "donts": "不要图形元素、不要非等宽、不要超过 80 列。",
   "material": "字符画、ANSI 色码、拨号音、点阵字。",
   "best_for": [
    "复古社区项目",
    "开发者彩蛋",
    "怀旧论坛"
   ],
   "avoid_for": [
    "现代大众产品"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "ANSI 16 色",
    "渐变": "禁",
    "网格": "80×25 字符",
    "密度": "行高密"
   },
   "prompt": "用 BBS 电子公告板风格设计：调制解调深蓝底 #0A1428，ANSI 亮蓝 #5AB4FF 字符线框菜单（┌─┐ 画框），高亮黄 #FFD23F 选中项，字符画欢迎横幅，底部快捷键行「[C]hat [P]ost [X]it」；等宽点阵字对齐 80×25 网格，光标闪烁、逐行波特率输出。拨号声之后的世界。",
   "source": "known",
   "lineage": "CBBS 1978（Ward Christensen）与中文 BBS 史（水木清华）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/bbs/bbs-1.jpg",
     "page": "https://news.sina.cn/2019-10-22/detail-iicezuev3881408.d.html",
     "caption": "北京大学未名BBS的终端字符登录界面（新浪新闻）"
    },
    {
     "img": "../assets/cases/bbs/bbs-2.jpg",
     "page": "https://news.sina.cn/2019-10-22/detail-iicezuev3881408.d.html",
     "caption": "上海交大饮水思源BBS站字符终端界面（新浪新闻）"
    },
    {
     "img": "../assets/cases/bbs/bbs-3.jpg",
     "page": "https://news.sina.cn/2019-10-22/detail-iicezuev3881408.d.html",
     "caption": "水木清华SMTH站BBS字符登录欢迎屏（新浪新闻）"
    }
   ],
   "references": [
    {
     "title": "“我爱南开”BBS：创新平台服务师生（南开大学报）",
     "url": "https://news.nankai.edu.cn/nkdxb/system/2014/01/10/000162945.shtml",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Renegade BBS 源码",
     "url": "https://github.com/Renegade-Exodus/Renegade",
     "type": "脚手架"
    },
    {
     "name": "Discuz! X 论坛系统",
     "url": "https://gitee.com/Discuz/DiscuzX",
     "type": "脚手架"
    },
    {
     "name": "unscii 复古点阵字体",
     "url": "https://pelulamu.net/unscii/",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/bbs/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/bbs/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "teletext",
   "zh": "图文电视",
   "en": "Teletext",
   "family": "neon-nostalgia",
   "era": "1970s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "直角",
    "高对比",
    "禁渐变"
   ],
   "summary": "电视里的互联网祖先：黑白电视机上的彩色块字页码（Ceefax 1974），40×25 字符网格，颜色少但信息全世界。翻页数字就是那个时代的「点击链接」。",
   "one": "图文电视（Teletext）：在电视上输入页码看新闻——1974 年的互联网，慢得可爱。",
   "feel": "块状、复古、信息即 ALL CAPS——一页看完明天的天气和今天的赛果。",
   "cover": {
    "t": "teletext",
    "bg": "#000000",
    "fg": "#3B7BE8",
    "ac": "#3B7BE8",
    "x2": "#FFFF00",
    "x3": "#00FF00",
    "x4": "#FF69B4"
   },
   "visual": "黑屏：顶部蓝色条「CEEFAX 100」白字，下面彩色粗体菜单行逐行排（黄 Weather、绿 Sport、粉 Finance、蓝 TV Listings），右侧灰块模拟未加载内容区。",
   "origin": "BBC Ceefax（1974，世界首个图文电视）与法国 Antiope、德国 Videotext：40×25 字符网格 + 8 色块字，通过电视信号间歇行传输；2012 年 Ceefax 关闭（数字电视替代），成为完整的数字化石。荷兰 NRW/德国还有遗产用户。",
   "confuse": [
    {
     "id": "bbs",
     "txt": "BBS 双向通信；teletext 单向广播——只能看不能回"
    },
    {
     "id": "terminal-aesthetic",
     "txt": "终端是绿/琥珀单色；teletext 是 8 色块彩字"
    }
   ],
   "structure": "页码网格：页眉页码条 + 彩色行块菜单 + 信息区；一切 40 列对齐，色块即层级。",
   "fonts": "点阵等宽特粗（Mullard SAA5050 风格）；全大写。",
   "colors": [
    {
     "h": "#000000",
     "name": "显像管黑",
     "use": "底"
    },
    {
     "h": "#3B7BE8",
     "name": "teletext 蓝",
     "use": "页眉主色"
    },
    {
     "h": "#FFFF00",
     "name": "块黄",
     "use": "行块"
    }
   ],
   "colorNote": "teletext 8 色（黑白红绿蓝黄青品红）全大写块字；颜色即分类功能码。",
   "type": "全大写等宽粗体；数字页码 100/200 分区；无小写无圆角。",
   "motion": "页码翻页瞬时、行块轮流高亮；像素级块状切换。",
   "donts": "不要渐变抗锯齿（点阵是身份）、不要小写、不要图片。",
   "material": "块状像素、扫描线、页码数字。",
   "best_for": [
    "复古项目",
    "新闻索引彩蛋",
    "艺术家站"
   ],
   "avoid_for": [
    "现代产品正篇"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "8 色",
    "渐变": "禁",
    "网格": "40×25",
    "密度": "行高密"
   },
   "prompt": "用图文电视（Teletext）风格设计：显像管黑底 #000000，40×25 字符网格——顶部蓝条 #3B7BE8「CEEFAX 100」白字，彩色粗体菜单行（黄 Weather、绿 Sport、粉 Finance、蓝 TV Listings）逐行排，右侧灰块模拟未加载区；点阵特粗全大写无小写，翻页瞬时。1974 年的互联网。",
   "source": "known",
   "lineage": "BBC Ceefax 1974-2012 史实；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/teletext/teletext-1.jpg",
     "page": "https://www.4-tonline.uk/teletext.html",
     "caption": "英国Ceefax图文电视页面索引界面，色块大字排版（4-T Online）"
    },
    {
     "img": "../assets/cases/teletext/teletext-2.jpg",
     "page": "https://www.digitalspy.com/tv/a787941/ceefax-and-teletext-from-bamboozle-to-mega-zine-why-they-were-way-better-than-the-internet/",
     "caption": "Ceefax图文电视新闻页实拍，广播界面经典四色（Digital Spy，外链失效仅存本地）"
    },
    {
     "img": "../assets/cases/teletext/teletext-3.jpg",
     "page": "https://www.tvwhirl.co.uk/teletext/bbc-ceefax/",
     "caption": "BBC Ceefax图文电视节目单页（TV Whirl）"
    }
   ],
   "references": [
    {
     "title": "BBC Ceefax 专题档案（TVARK）",
     "url": "https://tvark.org/features/teletext/ceefax",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "edit.tf 图文电视帧编辑器",
     "url": "https://github.com/rawles/edit.tf",
     "type": "工具"
    },
    {
     "name": "Bedstead Teletext50 点阵字体",
     "url": "https://github.com/glxxyz/bedstead",
     "type": "字体"
    },
    {
     "name": "@techandsoftware/teletext-fonts",
     "url": "https://registry.npmjs.org/@techandsoftware/teletext-fonts",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/teletext/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/teletext/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "ascii-art",
   "zh": "ASCII 艺术",
   "en": "ASCII Art",
   "family": "neon-nostalgia",
   "era": "1970s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "像素",
    "高对比",
    "禁渐变"
   ],
   "summary": "字符做画笔：用 @#$% 拼出一切——从打印机时代的猫脸到现在的代码注释彩蛋。纯粹主义者认为这是计算机艺术的正统起点。",
   "one": "ASCII 艺术（ASCII Art）：用 @#$% 拼出整个世界——字符即像素的鼻祖。",
   "feel": "极客、耐心、复古的浪漫——一行行字符里藏着一只猫。",
   "cover": {
    "t": "terminal",
    "bg": "#050505",
    "fg": "#E8E8E8",
    "ac": "#E8E8E8",
    "x2": "#E8E8E8"
   },
   "visual": "纯黑屏上用白色等宽字符拼的猫脸（/\\_/\\ 表情符号风格放大版），旁边一行小字注释；字符的行距紧凑成画。",
   "origin": "1960s 打印机艺术（ANDREW (?)——可靠谱系：1960s Bell Labs 与早期 hacker 文化用行打印机画乳头？——准确说：1960s-70s ARPANET 与 BBS 文化用字符画绕过无图形界面；日本 2ch AA（アスキーアート）在 2000s 把它发展成独立艺术（yaa 氏的モナー）。Unicode颜文字是它的直系后代。",
   "confuse": [
    {
     "id": "pixel-art-ui",
     "txt": "像素用方块图形；ASCII 用字符本身做图——文字即像素"
    }
   ],
   "structure": "字符网格构图：全部元素由字符拼成（@ 密、. 疏、| 斜线）；等宽字体锁死对齐。",
   "fonts": "等宽是宪法：Consolas/Menlo/Courier；字号行距精确匹配字符格。",
   "colors": [
    {
     "h": "#050505",
     "name": "纯黑",
     "use": "底"
    },
    {
     "h": "#E8E8E8",
     "name": "字符白",
     "use": "全部内容"
    }
   ],
   "colorNote": "单色纯白即可成立；彩色 ASCII（ANSI art）是进阶变体。",
   "type": "无传统文字；说明也用 ASCII 框起来；标题字符化。",
   "motion": "逐字符打字、字符动画帧切换（如 ASCII 猫甩尾）。",
   "donts": "不要非等宽字体（画就塌了）、不要抗锯齿、不要混入矢量图形。",
   "material": "字符本身即素材；@#*. 疏密做灰度。",
   "best_for": [
    "开发者彩蛋",
    "代码注释",
    "极客签名",
    "复古社区"
   ],
   "avoid_for": [
    "大众消费产品"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "无",
    "色数": "1-2",
    "渐变": "禁",
    "对齐": "等宽锁死",
    "密度": "字符级"
   },
   "prompt": "用 ASCII 艺术（ASCII Art）手法设计：纯黑底 #050505 等宽白字 #E8E8E8，全部视觉元素由字符拼成（@ 密部、. 疏部、|_ 斜线结构），标题与说明也用字符框包裹；等宽字体锁死对齐，逐字符打字动效。字符即像素的鼻祖——用 @#$% 拼出整个世界。",
   "source": "known",
   "lineage": "ARPANET/BBS 字符画传统与日本 2ch AA 文化；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/ascii-art/ascii-art-1.jpg",
     "page": "https://blog.csdn.net/weixin_43825761/article/details/134844051",
     "caption": "网页工具中图片转字符画的界面演示（CSDN博客）"
    },
    {
     "img": "../assets/cases/ascii-art/ascii-art-2.jpg",
     "page": "http://www.linuxeden.com/a/126657",
     "caption": "Linux终端里的ASCII字符画输出效果（LinuxEden）"
    },
    {
     "img": "../assets/cases/ascii-art/ascii-art-3.jpg",
     "page": "https://blog.csdn.net/cumai3211/article/details/109034634",
     "caption": "ASCII艺术生成器界面，多字体字符画预览（CSDN博客）"
    }
   ],
   "references": [
    {
     "title": "在线ASCII艺术生成器盘点（CSDN）",
     "url": "https://blog.csdn.net/qq_21698189/article/details/160275689",
     "type": "article"
    },
    {
     "title": "bitblock：交互式ASCII艺术生成器（GitHub）",
     "url": "https://github.com/OmPreetham/bitblock",
     "type": "official"
    }
   ],
   "color_variants": [
    {
     "name": "ANSI 彩色",
     "colors": [
      {
       "h": "#050505",
       "name": "纯黑",
       "use": "底"
      },
      {
       "h": "#FF5F56",
       "name": "ANSI 红",
       "use": "强调"
      },
      {
       "h": "#27C93F",
       "name": "ANSI 绿",
       "use": "次强调"
      },
      {
       "h": "#FFBD2E",
       "name": "ANSI 黄",
       "use": "高亮"
      },
      {
       "h": "#5F9EE8",
       "name": "ANSI 蓝",
       "use": "链接"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "figlet.js ASCII 大字生成库",
     "url": "https://github.com/patorjk/figlet.js",
     "type": "组件库"
    },
    {
     "name": "TAAG ASCII 文字生成器",
     "url": "https://patorjk.com/software/taag/",
     "type": "工具"
    },
    {
     "name": "ASCIIFlow 在线 ASCII 画板",
     "url": "https://asciiflow.com/",
     "type": "工具"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/ascii-art/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/ascii-art/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "isometric",
   "zh": "等距 2.5D",
   "en": "Isometric",
   "family": "postmodern-pop",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "几何",
    "渐变",
    "高饱和"
   ],
   "summary": "不打透视的立体：所有线保持 30° 夹角，城市、房间、工厂像积木一样展开——既立体又保持矢量整洁。智能手机时代的科技插画默认视角。",
   "one": "等距 2.5D（Isometric）：把世界斜过来 30 度——立体感与秩序感的一次握手。",
   "feel": "工整、立体、微型世界——像俯瞰一座刚搭好的积木城。",
   "cover": {
    "t": "iso",
    "bg": "#EAF0F6",
    "fg": "#3E4C66",
    "ac": "#5B8DEF",
    "x2": "#3E4C66"
   },
   "visual": "浅蓝灰底上一座等距平台：顶面亮蓝、左面深蓝、右面暗蓝三面棱台，微透视虚线像蓝图辅助线。",
   "origin": "等距投影是 19 世纪工程制图的规范（不透视变形利于测量）；游戏《模拟城市 2000》《帝国时代》确立其数字审美；2014-2020 年科技插画圈（streams of isometric city illustrations）把它做成 SaaS 插画默认视角。",
   "confuse": [
    {
     "id": "low-poly",
     "txt": "低多边形是真 3D 渲染；等距是 2D 绘制的伪立体（30° 锁死）"
    },
    {
     "id": "voxel",
     "txt": "体素是立方体堆叠；等距可以是任意形状的平台"
    }
   ],
   "structure": "30° 等距网格：顶面/左面/右面三面受光逻辑（顶最亮、右最暗）；元素沿网格对齐堆叠。",
   "fonts": "几何无衬线小注（Inter/Montserrat）；文字可沿等距轴倾斜排布。",
   "colors": [
    {
     "h": "#EAF0F6",
     "name": "蓝图蓝白",
     "use": "底"
    },
    {
     "h": "#5B8DEF",
     "name": "等距蓝",
     "use": "顶面"
    },
    {
     "h": "#3E4C66",
     "name": "暗蓝",
     "use": "右面阴影面"
    }
   ],
   "colorNote": "三面三色明度阶梯（顶 100%、左 75%、右 50%）构成立体感；色相可全光谱但明度纪律不变。",
   "type": "文字沿等距轴倾斜或水平放在平台上方；标签像地图图例。",
   "motion": "元素沿等距轴滑入堆叠、平台升降；建筑生长感。",
   "donts": "不要透视消失点（那是 3D 透视不是等距）、不要破坏 30° 锁定、不要平面元素混入。",
   "material": "纯色棱面、细描边、微渐变棱面光。",
   "best_for": [
    "科技 SaaS 插画",
    "城市规划展示",
    "流程图解",
    "游戏地图"
   ],
   "avoid_for": [
    "摄影向品牌",
    "手作感产品"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "面块明度",
    "色数": "3 面阶",
    "渐变": "棱面微光",
    "角度": "30° 锁死",
    "密度": "中"
   },
   "prompt": "用等距 2.5D（Isometric）风格设计：蓝图蓝白底 #EAF0F6，30° 等距平台——顶面亮蓝 #5B8DEF、左面中蓝、右面暗蓝 #3E4C66 三面明度阶梯构成立体感，元素沿网格堆叠，虚线蓝图辅助线；几何小注沿轴倾斜；元素滑入堆叠动效。把世界斜过来 30 度——立体与秩序握手。",
   "source": "known",
   "lineage": "工程制图规范 + 模拟城市 2000 数字审美 + 2014 后科技插画潮；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "references": [
    {
     "title": "快速实现2.5D等距插画风（新浪）",
     "url": "https://k.sina.cn/article_5702432561_153e4373102700a52s.html",
     "type": "article"
    },
    {
     "title": "2.5D图标拟物设计（站酷ZCOOL）",
     "url": "https://www.zcool.com.cn/work/ZNzMxNTg4MTY=.html",
     "type": "article"
    },
    {
     "title": "移动应用等距2.5D banner UI插画（幕后Muhou）",
     "url": "https://muhou.net/222256.html",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "蓝紫天空粉墙小屋（顺叔 2.5D 等距插画教程示例场景，站酷原作/新浪转载）",
     "colors": [
      {
       "h": "#A7CEF3",
       "name": "天空蓝",
       "use": "背景渐变上段"
      },
      {
       "h": "#DAC6F4",
       "name": "薰衣草紫",
       "use": "背景渐变下段"
      },
      {
       "h": "#F1E9EC",
       "name": "云石白",
       "use": "底座顶面"
      },
      {
       "h": "#AF97D8",
       "name": "浅藤紫",
       "use": "底座侧面渐变"
      },
      {
       "h": "#F9F4D5",
       "name": "奶油黄",
       "use": "屋盖顶面"
      },
      {
       "h": "#F2C0A0",
       "name": "陶土杏",
       "use": "屋盖侧面"
      },
      {
       "h": "#FD9383",
       "name": "珊瑚粉",
       "use": "墙体左面渐变"
      },
      {
       "h": "#653D71",
       "name": "深茄紫",
       "use": "门与深色点缀"
      }
     ],
     "src": "doc"
    }
   ],
   "case_images": [
    {
     "img": "../assets/cases/isometric/isometric-3.jpg",
     "page": "https://isocity.netlify.app/",
     "caption": "IsoCity Builder 网页应用：等距视角城市搭建器，2.5D 瓦片场景配侧边素材库"
    },
    {
     "img": "../assets/cases/isometric/isometric-4.jpg",
     "page": "https://github.com/jasonlong/isometric-contributions",
     "caption": "GitHub 贡献图等距视图插件：一年提交记录立起 3D 楼块城市"
    }
   ],
   "resources": [
    {
     "name": "Kenney Isometric Blocks CC0 等距素材",
     "url": "https://kenney.nl/assets/isometric-blocks",
     "type": "素材"
    },
    {
     "name": "IsoFlow 等距架构图工具",
     "url": "https://isoflow.io/",
     "type": "工具"
    }
   ]
  },
  {
   "id": "low-poly",
   "zh": "低多边形",
   "en": "Low Poly",
   "family": "ai-spatial",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "几何",
    "渐变",
    "高饱和"
   ],
   "summary": "3D 的删繁就简：用最少的三角形拼出山川湖海——2013 年从独立游戏美学升格为品牌插画语言。棱面之间的色差就是它的全部光影。",
   "one": "低多边形（Low Poly）：用一百个三角形画一座山——少，就是立体感的全部秘密。",
   "feel": "利落、晶莹、几何的浪漫——钻石切面堆出来的风景。",
   "cover": {
    "t": "lowpoly",
    "bg": "#DDEBF5",
    "fg": "#4A7BA6",
    "ac": "#E8734A",
    "x2": "#6FA8DC",
    "x3": "#8FBC5A"
   },
   "visual": "浅蓝底上三角形拼成的山脉：蓝、橘、绿三色棱面互相咬合，每个三角形单色，山脚一片绿林棱面，一颗绿苹果圆悬空。",
   "origin": "3D 游戏硬件限制的美学遗产（PS1 时代多边形预算），2013 年独立游戏（Monument Valley 前夜）与 Behance 插画潮将其变成品牌语言；C4D/Blender 的「low poly style」教程工业化生产。它与等距风共霸 2015 科技插画。",
   "confuse": [
    {
     "id": "origami",
     "txt": "折纸是平面折叠语言（有折线）；低多边形是 3D 网格渲染（无折痕线）"
    },
    {
     "id": "isometric",
     "txt": "等距锁 30° 视角；低多边形可任意相机角度"
    }
   ],
   "structure": "三角剖分构图：形体由 50-300 个三角形拼成，相邻面明度/色相差异构成立体；无平滑着色。",
   "fonts": "几何无衬线（Montserrat）；文字与棱面世界保持「另一个次元」的干净。",
   "colors": [
    {
     "h": "#DDEBF5",
     "name": "冰空蓝",
     "use": "底"
    },
    {
     "h": "#4A7BA6",
     "name": "山蓝",
     "use": "主棱面"
    },
    {
     "h": "#E8734A",
     "name": "棱橘",
     "use": "受光面"
    },
    {
     "h": "#8FBC5A",
     "name": "林绿",
     "use": "地面"
    }
   ],
   "colorNote": "相邻三角形 2-3 档明度差；色相可跨光谱但同面纯色不渐变（flat shading）。",
   "type": "大字极简（Montserrat 700）；文字不参与棱面化，悬在场景外。",
   "motion": "镜头缓慢环绕、棱面随光照角度闪变、三角依次拼合入场。",
   "donts": "不要平滑渐变（flat shading 是身份）、不要细分过多（失去「低」）、不要曲线。",
   "material": "纯色棱面、微妙环境光、无纹理。",
   "best_for": [
    "游戏宣传",
    "科技品牌插画",
    "地产可视化",
    "数据艺术"
   ],
   "avoid_for": [
    "手作感品牌",
    "摄影向"
   ],
   "fp": {
    "圆角": "棱面",
    "阴影": "面差即影",
    "色数": "相邻面 2-3 档",
    "渐变": "禁（flat shading）",
    "面数": "50-300",
    "密度": "中"
   },
   "prompt": "用低多边形（Low Poly）风格设计：冰空蓝底 #DDEBF5，100 个左右三角形拼成山脉（山蓝 #4A7BA6 主体、棱橘 #E8734A 受光面、林绿 #8FBC5A 地面），相邻棱面明度差构成立体，flat shading 禁平滑渐变；Montserrat 大字悬场景外；镜头缓慢环绕棱面闪变。一百个三角形画一座山。",
   "source": "known",
   "lineage": "PS1 时代美学遗产 + 2013 插画潮；Monument Valley 同期脉络；待核验。",
   "gui_tier": "main",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/low-poly/low-poly-1.jpg",
     "page": "http://www.missyuan.net/xinshang/201406/15005.html",
     "caption": "低多边形风格网站“WE ARE AKARU”首页设计（PS教程网）"
    },
    {
     "img": "../assets/cases/low-poly/low-poly-2.jpg",
     "page": "https://www.sj33.cn/digital/wysj/201505/44049.html",
     "caption": "低多边形低面风格网页设计欣赏案例（设计之家，外链已404仅存本地）"
    }
   ],
   "resources": [
    {
     "name": "Poly Pizza 低多边形模型库",
     "url": "https://poly.pizza/",
     "type": "素材"
    },
    {
     "name": "Kenney 免费游戏素材库",
     "url": "https://kenney.nl/assets",
     "type": "素材"
    }
   ]
  },
  {
   "id": "voxel",
   "zh": "体素风",
   "en": "Voxel",
   "family": "neon-nostalgia",
   "era": "2010s",
   "mode": "both",
   "tags": [
    "像素",
    "直角",
    "高饱和"
   ],
   "summary": "三维的像素画：小立方体堆出角色与世界——《我的世界》把它变成一代人的视觉母语。像素的立体化升级，每个方块都是可以挖掉的一格。",
   "one": "体素风（Voxel）：小方块堆出大世界——《我的世界》之后，方块成了通用的想象力单位。",
   "feel": "方块、可挖掘、无穷搭建——世界是一格一格拼出来的。",
   "cover": {
    "t": "voxel",
    "bg": "#BFE3F2",
    "fg": "#5A9E6F",
    "ac": "#C9784A",
    "x2": "#FF9A3D"
   },
   "visual": "浅蓝天底：十个彩色等距小立方体错落堆成小塔（绿、棕、橘三色），每个立方体三面明暗分明（顶亮、侧暗），像悬浮的《我的世界》方块。",
   "origin": "体素（voxel=volume+pixel）研究始于 1980s 医学成像；《我的世界》（2009）与《Crossy Road》（2014）把它做成大众美学；MagicaVoxel 工具（2015）让独立创作者批量生产体素插画，成为游戏与应用插画主力风格之一。",
   "confuse": [
    {
     "id": "pixel-art-ui",
     "txt": "像素是 2D 方格；体素是 3D 立方堆叠——像素的立体化"
    },
    {
     "id": "isometric",
     "txt": "等距是画出来的伪立体；体素是真 3D 渲染的立方"
    }
   ],
   "structure": "立方堆叠构图：等距视角的 cube 群（三面明暗：顶亮/侧中/底暗）；主体居中，环境可留白或堆地形。",
   "fonts": "像素/方角字体（Press Start 2P 缩小版）；与方块的机械感一致。",
   "colors": [
    {
     "h": "#BFE3F2",
     "name": "天幕蓝",
     "use": "底"
    },
    {
     "h": "#5A9E6F",
     "name": "草方块绿",
     "use": "主体"
    },
    {
     "h": "#C9784A",
     "name": "土方块棕",
     "use": "次体"
    }
   ],
   "colorNote": "每面单色三档明度（顶/侧/底）；色板像《我的世界》材质包——饱和但不刺眼。",
   "type": "短句大字；文字也可体素化（方字块）。",
   "motion": "方块逐个落位堆叠、整体缓慢旋转、单方块悬浮跳动。",
   "donts": "不要曲面（体素拒绝圆滑）、不要高频细节（单方块一色）、不要打乱网格。",
   "material": "立方体三面光影、颗粒材质（草顶/石纹可像素化）。",
   "best_for": [
    "沙盒游戏",
    "儿童教育",
    "玩具品牌",
    "数据可视化积木"
   ],
   "avoid_for": [
    "奢侈品",
    "极简风品牌"
   ],
   "fp": {
    "圆角": "0（方块）",
    "阴影": "三面明暗",
    "色数": "材质色板",
    "渐变": "禁",
    "网格": "立方锁死",
    "密度": "中"
   },
   "prompt": "用体素风（Voxel）风格设计：天幕蓝底 #BFE3F2，等距视角的小立方体群（草绿 #5A9E6F、土棕 #C9784A、橘 #FF9A3D）错落堆成小塔，每块三面明暗分明（顶亮/侧中/底暗），像悬浮的《我的世界》；方角像素字短句；方块逐个落位堆叠与缓慢旋转动效。方块是想象力单位——一格一格拼出世界。",
   "source": "known",
   "lineage": "《我的世界》2009 与 MagicaVoxel 2015 创作潮；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/voxel/voxel-1.jpg",
     "page": "https://www.thegamer.com/best-voxel-games/",
     "caption": "体素风游戏《Voxel Tycoon》游戏界面截图（TheGamer）"
    },
    {
     "img": "../assets/cases/voxel/voxel-2.jpg",
     "page": "https://www.avoyd.com/",
     "caption": "Avoyd体素编辑器软件界面（Avoyd官网）"
    }
   ],
   "references": [
    {
     "title": "独立游戏美术风格欣赏：体素篇（GameRes游资网）",
     "url": "https://www.gameres.com/800712.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "MagicaVoxel 体素编辑器",
     "url": "https://ephtracy.github.io/",
     "type": "工具"
    },
    {
     "name": "Kenney Voxel Pack 体素素材",
     "url": "https://kenney.nl/assets/voxel-pack",
     "type": "素材"
    }
   ]
  },
  {
   "id": "wireframe-lineart",
   "zh": "线框透视",
   "en": "Wireframe / Line Art",
   "family": "ai-spatial",
   "era": "2020s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "直角",
    "禁渐变",
    "霓虹发光"
   ],
   "summary": "只画骨骼不上色的 3D：线框透出形体的全部逻辑——从 CAD 工程图到 Tron 光线，科技感的最简公式。少到只剩线，反而什么都看清了。",
   "one": "线框透视（Wireframe）：只留骨架的 3D——看不见皮肤，才看得见结构。",
   "feel": "精密、透明、工程的美——像戴上了 X 光眼镜。",
   "cover": {
    "t": "wireframe",
    "bg": "#0B1220",
    "fg": "#6EE7F9",
    "ac": "#F0ABFC",
    "x2": "#F0ABFC"
   },
   "visual": "深蓝底上一颗青色线框球（经纬线全画出），外圈虚线轨道，一条粉色斜线穿过表示视角轴线，一个粉色小点标注观测点。",
   "origin": "线框显示是 3D 图形的原始形态（1960s Sketchpad 即线框）；《Tron》（1982）与《战争游戏》把它浪漫化；当代 UI 引用在 CAD、加密货币官网（polygon 线框地球）与 Figma 类工具的空状态。",
   "confuse": [
    {
     "id": "hud-fui",
     "txt": "HUD 有全息辉光与数据；线框只有结构线——克制得多"
    },
    {
     "id": "blueprint",
     "txt": "蓝图是二维制图；线框是三维形体的骨架显示"
    }
   ],
   "structure": "结构线构图：形体的边线与关键环线全画（含背面线），辅助虚线做轨道/轴线；标注点用小圆+等宽字。",
   "fonts": "等宽小注（JetBrains Mono）像 CAD 标注；标题可用宽体大写。",
   "colors": [
    {
     "h": "#0B1220",
     "name": "CAD 深蓝",
     "use": "底"
    },
    {
     "h": "#6EE7F9",
     "name": "结构青",
     "use": "主线条"
    },
    {
     "h": "#F0ABFC",
     "name": "测量粉",
     "use": "辅助线"
    }
   ],
   "colorNote": "单色结构线 + 一色辅助线；线是唯一元素，粗细 1-2px 分层级。",
   "type": "等宽标注小字（尺寸/角度/编号）；标题宽体大写字距开。",
   "motion": "线框缓慢旋转、线段描边生长（stroke-dashoffset）、顶点闪烁。",
   "donts": "不要填色、不要阴影、不要曲线粗糙（线要精准）。",
   "material": "结构线、虚线、节点圆点、标注引线。",
   "best_for": [
    "科技品牌",
    "CAD 工具",
    "加密项目",
    "3D 产品展示"
   ],
   "avoid_for": [
    "温暖生活方式品牌"
   ],
   "fp": {
    "圆角": "无",
    "阴影": "无",
    "色数": "1-2 线色",
    "渐变": "禁",
    "线宽": "1-2px",
    "密度": "中（线）"
   },
   "prompt": "用线框透视（Wireframe/Line Art）风格设计：CAD 深蓝底 #0B1220，青色 #6EE7F9 结构线勾出球体全部经纬（含背面线），虚线轨道与粉色 #F0ABFC 观测轴线小点标注，等宽小字（Ø、角度）像 CAD 图；线框缓慢旋转、描边生长动效。只留骨架的 3D——看不见皮肤，才看得见结构。",
   "source": "known",
   "lineage": "1960s Sketchpad 起源 +《Tron》1982 浪漫化 + CAD/加密官网引用；待核验。",
   "gui_tier": "main",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/wireframe-lineart/wireframe-lineart-1.jpg",
     "page": "https://stockcake.com/i/holographic-design-interface_3041507_1628426",
     "caption": "全息线框HUD界面概念渲染（StockCake，AI生成素材）"
    },
    {
     "img": "../assets/cases/wireframe-lineart/wireframe-lineart-2.jpg",
     "page": "https://www.freepik.com/premium-ai-image/virtual-interface-hologram-3d-design_333442189.htm",
     "caption": "3D全息虚拟界面线框渲染（Freepik，AI生成素材）"
    },
    {
     "img": "../assets/cases/wireframe-lineart/wireframe-lineart-3.jpg",
     "page": "https://stockcake.com/i/holographic-data-interface_2183084_1380316",
     "caption": "发光线框数据界面概念图（StockCake，AI生成素材）"
    }
   ],
   "references": [
    {
     "title": "Top Web Design Trends（Figma官方资源库）",
     "url": "https://www.figma.com/resource-library/web-design-trends/",
     "type": "official"
    },
    {
     "title": "UI设计线框图怎么画？概念、步骤和工具（Pixso）",
     "url": "https://pixso.cn/designskills/how-to-create-a-ui-wireframe/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Feather 线性图标库",
     "url": "https://github.com/feathericons/feather",
     "type": "图标"
    },
    {
     "name": "Lucide 开源线性图标库",
     "url": "https://github.com/lucide-icons/lucide",
     "type": "图标"
    },
    {
     "name": "tldraw 无限画布白板",
     "url": "https://github.com/tldraw/tldraw",
     "type": "工具"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/wireframe-lineart/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/wireframe-lineart/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "inflated-3d",
   "zh": "充气质感",
   "en": "Inflated / Puffy 3D",
   "family": "skeuomorph",
   "era": "2020s",
   "mode": "both",
   "tags": [
    "3D 质感",
    "大圆角",
    "高饱和",
    "柔影"
   ],
   "summary": "给万物吹气：字体、图标、表情都变成充了氦气的胖软形体——2021-2023 年 3D 排版大潮。压力、橡胶和气球的历史，成为「可爱且昂贵」的新语法。",
   "one": "充气质感（Inflated / Puffy 3D）：给字母打气——每个字都胖得能弹起来。",
   "feel": "Q 弹、饱满、想捏——气球捏爆前那一秒的手感。",
   "cover": {
    "t": "inflated",
    "bg": "#FFF0F5",
    "fg": "#E8608A",
    "ac": "#FF8FB5",
    "x2": "#FFD1DC",
    "x3": "#E8608A"
   },
   "visual": "粉白底上一团充气的胖桃粉形体（像吹起的气球云），左上一道长椭圆白高光（塑料反光），旁边一颗小气球圆——边缘鼓胀、光泽水润。",
   "origin": "C4D/Blender 的 softbody 与 Cloth 模拟普及后，「充气字」成为 2021-2023 年 3D 排版潮（Balenciaga 气球卫衣、Spotify 年度包装同族）；「inflated type/puffy 3D」为设计社区命名。",
   "confuse": [
    {
     "id": "claymorphism",
     "txt": "黏土是哑光磨砂的软；充气是高光泽橡胶的弹——高光是分界线"
    },
    {
     "id": "toy-3d",
     "txt": "玩具 3D 是硬塑料；充气是软橡胶——会凹陷的那种"
    }
   ],
   "structure": "充气形体：主体文字/图标做软体膨胀（轮廓鼓起、边缘圆化），长条高光 + 边缘环境反光；投影柔而近。",
   "fonts": "任意字体做「充气化」处理（3D extrude+bevel 大圆角），或选胖圆字体直接 3D 化。",
   "colors": [
    {
     "h": "#FF8FB5",
     "name": "气球粉",
     "use": "主体亮面"
    },
    {
     "h": "#E8608A",
     "name": "橡胶深粉",
     "use": "暗部"
    },
    {
     "h": "#FFD1DC",
     "name": "高光白粉",
     "use": "反光条"
    }
   ],
   "colorNote": "主体单色三阶（亮面/中间调/暗部）+ 白色长高光；高光越长越「塑料」，越点越「橡胶」。",
   "type": "3D 大字为主角；正文极简小字压角；数字可做气球数字。",
   "motion": "挤压回弹（softbody 摆动）、漂浮轻晃、按压缩扁。",
   "donts": "不要锐利边缘、不要哑光（要光泽）、不要平面版本冒充（鼓胀感是灵魂）。",
   "material": "橡胶光泽、软体形变、气球纹理、微透明感。",
   "best_for": [
    "派对活动",
    "儿童品牌",
    "音乐封面",
    "大促视觉"
   ],
   "avoid_for": [
    "严肃金融",
    "极简高奢"
   ],
   "fp": {
    "圆角": "鼓胀",
    "阴影": "软近影",
    "色数": "单色三阶",
    "渐变": "橡胶光泽",
    "高光": "长条必需",
    "密度": "低"
   },
   "prompt": "用充气质感（Inflated/Puffy 3D）风格设计：粉白底 #FFF0F5，主体文字/图形做软体膨胀——轮廓鼓起边缘圆化（气球粉 #FF8FB5 亮面、橡胶深粉 #E8608A 暗部），左上长椭圆白色高光条，软体挤压回弹漂浮动效，柔近投影。给字母打气——胖得能弹起来。",
   "source": "known",
   "lineage": "2021-2023 3D 排版潮（softbody 渲染普及）；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/inflated-3d/inflated-3d-1.jpg",
     "page": "https://699pic.com/tupian-402574931.html",
     "caption": "充气膨胀风3D商务图标组（摄图网）"
    },
    {
     "img": "../assets/cases/inflated-3d/inflated-3d-2.jpg",
     "page": "https://699pic.com/tupian-402573495.html",
     "caption": "充气质感WiFi图标设计（摄图网）"
    },
    {
     "img": "../assets/cases/inflated-3d/inflated-3d-3.jpg",
     "page": "https://www.design006.com/detail-71131725526",
     "caption": "3D微立体充气UI图标集（享设计）"
    }
   ],
   "references": [
    {
     "title": "2026年值得关注的8个UX/UI设计新趋势（优设）",
     "url": "https://www.uisdc.com/2026-ui-design-2",
     "type": "article"
    },
    {
     "title": "俏皮块状3D：充气感/磨砂材质/散射光的底层逻辑（nano-banana）",
     "url": "https://www.nano-banana.cn/blog/nanobanana-playful-chunky-3d-aesthetic-design-guide/",
     "type": "article"
    },
    {
     "title": "100款3D立体膨胀充气效果UI图标素材（Hoslin）",
     "url": "https://www.hoslin.cn/102615.html",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "标准哑光充气 3D 图标配色（nano-banana 俏皮块状 3D 指南标准提示词色板）",
     "colors": [
      {
       "h": "#F6F6F6",
       "name": "哑光浅灰",
       "use": "主体材质浅色（dominant）"
      },
      {
       "h": "#3A3A3A",
       "name": "哑光深灰",
       "use": "主体材质深色（dominant）"
      },
      {
       "h": "#F05423",
       "name": "活力橘",
       "use": "强调色 accent"
      },
      {
       "h": "#FF875D",
       "name": "珊瑚橙",
       "use": "次强调 accent"
      },
      {
       "h": "#F9F9F9",
       "name": "极简灰白",
       "use": "纯色背景"
      }
     ],
     "src": "doc"
    },
    {
     "name": "赛博霓虹充气融合（同指南 Chunky 3D × 赛博朋克嫁接色板）",
     "colors": [
      {
       "h": "#0A0A1A",
       "name": "午夜蓝黑",
       "use": "深色背景（dominant）"
      },
      {
       "h": "#1A1A2E",
       "name": "暗夜紫蓝",
       "use": "深色次底（dominant）"
      },
      {
       "h": "#00FFF7",
       "name": "电光青",
       "use": "霓虹 LED 灯带"
      },
      {
       "h": "#FF00FF",
       "name": "霓虹品红",
       "use": "霓虹点缀光"
      }
     ],
     "src": "doc"
    }
   ],
   "resources": [
    {
     "name": "Abstract Inflatable Icon Designs（Figma 社区）",
     "url": "https://www.figma.com/community/file/1309519130253096758/12-demo-abstract-inflatable-icon-designs-the-rlvnt-studios",
     "type": "Figma Kit"
    },
    {
     "name": "ShapeFest 免费 3D 素材库",
     "url": "https://shapefest.com/",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/inflated-3d/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/inflated-3d/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "ukiyo-e",
   "zh": "浮世绘",
   "en": "Ukiyo-e",
   "family": "postmodern-pop",
   "era": "1600s",
   "mode": "light",
   "tags": [
    "低饱和",
    "手绘",
    "高对比"
   ],
   "summary": "江户Tokyo的浮世百绘：普鲁士蓝的巨浪、朱红富士、歌妓与相扑力士——木刻套色版画把日常浮世做成永恒。《神奈川冲浪里》可能是全球最著名的一张「插画」。",
   "one": "浮世绘（Ukiyo-e）：一块木板一层色——巨浪的普鲁士蓝，三百年不过时。",
   "feel": "平静、湛蓝、宿命的浪——浪花像爪子，富士山在远处不管。",
   "cover": {
    "t": "ukiyoe",
    "bg": "#EFE7D5",
    "fg": "#1E3A5F",
    "ac": "#C8102E",
    "x2": "#4A6FA5",
    "x3": "#C8102E"
   },
   "visual": "米纸底：靛蓝大浪从右侧卷起（浪爪尖是手绘波纹），中央红日（或富士），左侧竖排「神奈川」题字；远山铅灰，浪下三条深蓝水线。",
   "origin": "江户时代（1603-1868）木刻套色版画：喜多川歌麿的美人、葛饰北斋《富岳三十六景》（1831 引入普鲁士蓝）、歌川广重的风景；印象派（莫奈、梵高）被其深刻影响（Japonisme）。数字引用：游戏《对马岛之魂》全篇视觉。",
   "confuse": [
    {
     "id": "watercolor",
     "txt": "水彩晕染无边界；浮世绘是木刻硬边+色块分层"
    },
    {
     "id": "flat-2x",
     "txt": "扁平 2.0 是它的当代远亲：色块+描边语法相同，题材语法全不同"
    }
   ],
   "structure": "木刻套色构图：主形体色块分层（每色一版）+ 硬边无渐变 + 题字竖排 + 印章落款；波纹/云纹做节奏。",
   "fonts": "书法题字竖排（草/行）+ 印章；文字是构图的一部分（如《名所江户百景》的题框）。",
   "colors": [
    {
     "h": "#EFE7D5",
     "name": "越前纸",
     "use": "底"
    },
    {
     "h": "#1E3A5F",
     "name": "普鲁士蓝",
     "use": "浪与主色"
    },
    {
     "h": "#C8102E",
     "name": "朱红",
     "use": "日/印章"
    }
   ],
   "colorNote": "普鲁士蓝（1831 北斋引入的进口颜料）为身份色；米纸白+朱红印章三色即可成立；色块平涂硬边。",
   "type": "竖排题字（地名/系列名）+ 朱印；字体带刀刻感。",
   "motion": "浪缓慢卷动、雁群掠过；木刻的静带动。",
   "donts": "不要渐变（套色是分层的）、不要高饱和大红大绿、不要现代几何混入。",
   "material": "木刻纹理、和纸纤维、套色错位（1px 可容忍的美）、海浪爪纹。",
   "best_for": [
    "日料品牌",
    "文旅项目",
    "出版封面",
    "和风游戏"
   ],
   "avoid_for": [
    "赛博科技"
   ],
   "fp": {
    "圆角": "色块硬边",
    "阴影": "色块分层",
    "色数": "3-5 矿物色",
    "渐变": "禁（套色）",
    "题字": "竖排必需",
    "密度": "中"
   },
   "prompt": "用浮世绘（Ukiyo-e）风格设计：越前纸米底 #EFE7D5，普鲁士蓝 #1E3A5F 大浪从右卷起（浪爪手绘波纹、色块硬边分层套色），朱红 #C8102E 红日与印章，左侧竖排题字「神奈川」；浪缓慢卷动雁群掠过；木刻纹理与套色错位。一块木板一层色——三百年不过时的蓝。",
   "source": "known",
   "lineage": "江户木刻套色版画（北斋 1831 普鲁士蓝）；Japonisme 影响；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/ukiyo-e/ukiyo-e-1.jpg",
     "page": "https://coliss.com/articles/build-websites/operation/work/hinomaru-ink-ui-kit.html",
     "caption": "浮世绘风“Paper Ink Sun”UI套件的和纸质感界面（COLISS）"
    },
    {
     "img": "../assets/cases/ukiyo-e/ukiyo-e-2.jpg",
     "page": "https://coliss.com/articles/build-websites/operation/work/hinomaru-ink-ui-kit.html",
     "caption": "浮世绘风格UI套件组件页，墨色与朱印配色（COLISS）"
    },
    {
     "img": "../assets/cases/ukiyo-e/ukiyo-e-3.jpg",
     "page": "https://crage.co.jp/works/web-toppan-shinukiyoe/",
     "caption": "浮世绘展览官网LP的浮世绘版式网页设计（crage株式会社）"
    }
   ],
   "resources": [
    {
     "name": "Ukiyo-e.org 浮世绘公有领域数据库",
     "url": "https://ukiyo-e.org/",
     "type": "素材"
    },
    {
     "name": "Met Museum Open Access API",
     "url": "https://metmuseum.github.io/",
     "type": "素材"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/ukiyo-e/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/ukiyo-e/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "japanese-magazine",
   "zh": "日系杂志风",
   "en": "Japanese Magazine",
   "family": "swiss-minimal",
   "era": "2010s",
   "mode": "light",
   "tags": [
    "网格",
    "低饱和",
    "高对比"
   ],
   "summary": "《POPEYE》《BRUTUS》的排版魔法：竖排大标题横贯版面、细线网格、大量小字注音般的说明、一张留白照片——信息密但不乱，读起来有呼吸的节奏感。",
   "one": "日系杂志风（Japanese Magazine）：竖排大字压网格——密密麻麻，但每个字都喘着气。",
   "feel": "清爽、克制、翻页的手感——像在原宿书店站着看完一整本。",
   "cover": {
    "t": "jmaga",
    "bg": "#F7F6F2",
    "fg": "#2B2B2B",
    "ac": "#D0342C",
    "x2": "#D0342C"
   },
   "visual": "纸白网格版面：左上红色小标签贴角，细线分行栏目，灰色小字行，右侧竖排大字「暮らしの本」，一颗红圆点收尾。",
   "origin": "讲谈社《POPEYE》（1976-）与《BRUTUS》确立的 City Boy 排版体系：网格严谨、竖排标题、注音假名小字、余白大方；杉本贵人等艺术总监的「杂志 grammar」影响整个东亚设计教育（台湾《诚品阅读》、中国独立杂志模仿）。",
   "confuse": [
    {
     "id": "swiss-style",
     "txt": "同是网格信条：瑞士冷峻客观；日系多竖排与假名注音的呼吸感"
    },
    {
     "id": "editorial",
     "txt": "欧美杂志重大图叙事；日系重文字密度与细线秩序"
    }
   ],
   "structure": "细线网格：12 栏细分割线可见 + 竖排大标题 + 密集小字注（假名注音式）+ 留白照片；角标/标签贴纸。",
   "fonts": "明朝体标题（竖排）+ 黑体小字（9-10px）+ 假名注音；中西混排严格基线。",
   "colors": [
    {
     "h": "#F7F6F2",
     "name": "志纸白",
     "use": "底"
    },
    {
     "h": "#2B2B2B",
     "name": "活字黑",
     "use": "文字"
    },
    {
     "h": "#D0342C",
     "name": "朱印红",
     "use": "标签点缀"
    }
   ],
   "colorNote": "黑白 + 一红（日本国旗色的排版化）；照片本身是唯一「彩色区域」。",
   "type": "竖排明朝大字 + 9px 黑体小字密集注 + 细线分隔；行距紧但字距松。",
   "motion": "翻页感轻扫、图片淡入；克制如纸。",
   "donts": "不要粗黑重线、不要大色块、不要破坏网格（细线是骨架）。",
   "material": "志纸、细线、竖排、贴纸标签、大量小字。",
   "best_for": [
    "生活方式品牌",
    "书店出版",
    "杂志化电商",
    "摄影集"
   ],
   "avoid_for": [
    "游戏娱乐",
    "大促页面"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "黑白+1 红",
    "渐变": "禁",
    "网格": "细线可见",
    "密度": "高但透气"
   },
   "prompt": "用日系杂志风（Japanese Magazine）排版设计：志纸白底 #F7F6F2 细线网格可见，竖排明朝体大字「暮らしの本」压右侧，密集 9px 黑体小字分行如假名注音，左上朱红 #D0342C 标签贴角与红圆点收尾；信息密但留白透气。像在原宿书店站着看完一整本《POPEYE》。",
   "source": "known",
   "lineage": "《POPEYE》/《BRUTUS》City Boy 排版体系（1976-）；待核验。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/japanese-magazine/japanese-magazine-1.jpg",
     "page": "https://blog.csdn.net/Miaogujiguji/article/details/122649314",
     "caption": "日系网页设计参考站点合集截图（CSDN博客）"
    },
    {
     "img": "../assets/cases/japanese-magazine/japanese-magazine-2.jpg",
     "page": "https://pixso.cn/designskills/web-layout-skills/index.html",
     "caption": "日式留白排版的网页布局案例（Pixso）"
    },
    {
     "img": "../assets/cases/japanese-magazine/japanese-magazine-3.jpg",
     "page": "https://blog.csdn.net/Miaogujiguji/article/details/122649314",
     "caption": "日系杂志风网页版式设计参考（CSDN博客）"
    }
   ],
   "references": [
    {
     "title": "日系写真杂志风排版模板合集（大树平面设计）",
     "url": "https://dashu56.com/3074.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Free Magazine & News 模板（Figma 社区）",
     "url": "https://www.figma.com/community/file/1380528452055893043/free-template-magazine-news",
     "type": "Figma Kit"
    },
    {
     "name": "Magazine Template / Book / Journal（Figma 社区）",
     "url": "https://www.figma.com/community/file/1600920987967297257/magazine-template-book-journal-catalog-printable-design",
     "type": "Figma Kit"
    },
    {
     "name": "tategaki 縦書き CSS 排版工具",
     "url": "https://github.com/youichi-uda/tategaki",
     "type": "工具"
    },
    {
     "name": "Zen Antique 和风衬线字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/zenantique",
     "type": "字体"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/japanese-magazine/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/japanese-magazine/mobile.html",
     "device": "mobile"
    }
   ]
  },
  {
   "id": "mac-platinum",
   "zh": "Mac 白金时代",
   "en": "Mac Platinum",
   "family": "retrofuture",
   "era": "1990s",
   "mode": "light",
   "tags": [
    "直角",
    "等宽字",
    "低饱和",
    "高对比"
   ],
   "summary": "System 7 时代的浅灰典雅：白金面板、细阴影窗口、Chicago 字体——比 Win95 更早的 GUI 成熟态。苹果在变成苹果之前的样子：安静、精密、有点冷淡。",
   "one": "Mac 白金时代（Mac Platinum）：浅灰面板加 Chicago 字——苹果还没学会微笑时的精密。",
   "feel": "素净、精密、安静的贵——软盘插进去那一声轻响。",
   "cover": {
    "t": "platinum",
    "bg": "#D6D6DE",
    "fg": "#5A5A66",
    "ac": "#6E7BD9",
    "x2": "#E8E8EC",
    "x3": "#F4F4F8"
   },
   "visual": "白金灰面板：顶部菜单条（File/Edit/View/Special），一个浮动的浅灰窗口——灰标题条带关闭/缩放格、一张蓝紫色小图卡与三行灰字；所有控件带 1px 高光暗双边。",
   "origin": "Apple System 7（1991）引入「Platinum」找到 GUI 成熟语法（1994 Copland 计划命名 Platinum），Chicago/Bitmap 字体 + 1px 双边框控件；1998-2001 Aqua 取代。它是拟物之前、扁平之前的「第三条路」：功能主义的优雅。",
   "confuse": [
    {
     "id": "win95-retro",
     "txt": "Win95 同期更蓝更硬；白金更浅灰更柔（细阴影）"
    },
    {
     "id": "aqua",
     "txt": "Aqua 的水滴高光取代了白金的平面细边"
    }
   ],
   "structure": "菜单条+浮动窗口：1px 高光暗双边框控件、8px 滚动条、条纹标题条可拖拽；一切直角。",
   "fonts": "Chicago 点阵标题 + Geneva/monaco 正文 9-12px；中文用 Taipei 点阵。",
   "colors": [
    {
     "h": "#D6D6DE",
     "name": "白金灰",
     "use": "面板"
    },
    {
     "h": "#F4F4F8",
     "name": "窗口白",
     "use": "窗口体"
    },
    {
     "h": "#6E7BD9",
     "name": "系统紫蓝",
     "use": "选中与高亮"
    }
   ],
   "colorNote": "白金灰阶 + 系统紫蓝高亮（Apple 当时品牌色）；黑字非纯黑（#222 级）。",
   "type": "Chicago 点阵菜单；Geneva 正文；全角标点窄排。",
   "motion": "窗口拖拽跟手、条纹标题拖动、打开弹缩放。无惯性。",
   "donts": "不要渐变彩色、不要圆角大、不要动画平滑（那个年代 60Hz 都奢侈）。",
   "material": "铂灰面板、1px 双边、点阵字、软盘。",
   "best_for": [
    "复古工具",
    "怀旧彩蛋页",
    "开发者文档"
   ],
   "avoid_for": [
    "现代消费正篇"
   ],
   "fp": {
    "圆角": "0-6px",
    "阴影": "1px 双边",
    "色数": "灰阶+紫蓝",
    "渐变": "禁",
    "控件": "双边框",
    "密度": "中"
   },
   "prompt": "用 Mac 白金时代（Mac Platinum）风格设计：白金灰面板 #D6D6DE 顶部菜单条（Chicago 点阵 File/Edit/View/Special），浮动浅灰窗口 #F4F4F8 带 1px 高光暗双边框与条纹标题条，系统紫蓝 #6E7BD9 做选中高亮；Geneva 9-12px 正文；窗口跟手拖拽无惯性。苹果还没学会微笑时的精密。",
   "source": "known",
   "lineage": "Apple System 7（1991）Platinum 设计语言史实；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "evolves_from": "classic-mac-1bit",
   "case_images": [
    {
     "img": "../assets/cases/mac-platinum/mac-platinum-1.jpg",
     "page": "https://ucdchina.com/snap/1002",
     "caption": "Mac OS 8/9 Platinum白金主题桌面截图（UCD大社区）"
    },
    {
     "img": "../assets/cases/mac-platinum/mac-platinum-2.jpg",
     "page": "https://blog.csdn.net/chenzyoyuan/article/details/106467846",
     "caption": "Mac OS 9“Mac帮助”窗口的白金灰阶层级质感（CSDN博客，带站内水印）"
    },
    {
     "img": "../assets/cases/mac-platinum/mac-platinum-3.jpg",
     "page": "https://blog.csdn.net/liaowenxiong/article/details/116854257",
     "caption": "Mac OS 9.2关于窗口与白金外观（CSDN博客，带站内水印）"
    }
   ],
   "references": [
    {
     "title": "Mac视觉史vol.1：从Macintosh到Mac OS（优设）",
     "url": "https://www.uisdc.com/mac-visual-histroy-vol01",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Infinite Mac 浏览器里的经典 Mac",
     "url": "https://github.com/mihaip/infinite-mac",
     "type": "工具"
    },
    {
     "name": "infinitemac.org 经典 Mac 在线体验",
     "url": "https://infinitemac.org/",
     "type": "素材"
    },
    {
     "name": "System 7 Today 档案站",
     "url": "https://system7today.com/",
     "type": "素材"
    }
   ]
  },
  {
   "id": "classic-mac-1bit",
   "zh": "初代 Mac 黑白",
   "en": "Classic Macintosh 1-bit",
   "family": "retrofuture",
   "era": "1980s",
   "mode": "dark",
   "tags": [
    "像素",
    "等宽字",
    "高对比",
    "禁渐变"
   ],
   "summary": "1984 年那台米色方盒子的世界：512×342 像素、纯黑白两色、Susan Kare 的笑脸与垃圾篓——用 1bit 定义了个人电脑的友好。像素设计的创世纪。",
   "one": "初代 Mac 黑白（Classic Macintosh 1-bit）：512×342 个像素点——计算机第一次对你微笑。",
   "feel": "方块、亲切、开创感——Happy Mac 在软盘咔哒声里亮起。",
   "cover": {
    "t": "mac1bit",
    "bg": "#F6F6F2",
    "fg": "#000000",
    "ac": "#000000",
    "x2": "#000000"
   },
   "visual": "白底黑框（虚线像点阵边界）：Happy Mac 方脸（黑框白脸、两颗点眼、微笑嘴），旁边等宽字「HELLO. I AM MACINTOSH.」，一个白底黑框 OK 按钮，下方一个墨点。",
   "origin": "1984 年 Macintosh 512×342 1-bit 屏幕 + Susan Kare 的图标系统（Happy Mac、垃圾篓、Command 键花形——从瑞典地图上的营地符号找来）；字体 Chicago、Geneva、Monaco 同期诞生。《1984》广告导演 Ridley Scott。它是 GUI 民主化的创世章。",
   "confuse": [
    {
     "id": "win95-retro",
     "txt": "Win95 有 16 色灰面板；初代 Mac 纯黑白且更早（1984 vs 1995）"
    },
    {
     "id": "ascii-art",
     "txt": "ASCII 用字符拼；1-bit Mac 用像素点阵（有图标系统）"
    }
   ],
   "structure": "点阵构图：1px 网格对齐、黑白棋盘抖动做灰、图标 16/32px 网格手工设计；窗口直角双线框。",
   "fonts": "Chicago（标题/菜单）+ Geneva/Monaco（正文）+ Cairo（花体彩蛋）——全部点阵。",
   "colors": [
    {
     "h": "#F6F6F2",
     "name": "荧光白",
     "use": "亮部"
    },
    {
     "h": "#000000",
     "name": "像素黑",
     "use": "暗部"
    }
   ],
   "colorNote": "严格 1bit：只有黑白，灰度用棋盘抖动（dithering）模拟。",
   "type": "点阵字全大写标题；对话框居中；文字像打字机逐字。",
   "motion": "光标眨眼、Happy Mac 眨眼、逐字打出；磁带咔哒。",
   "donts": "不要灰度抗锯齿（1bit 无中间色）、不要曲线平滑、不要彩色。",
   "material": "点阵、棋盘抖动、米色外壳想象、软盘。",
   "best_for": [
    "复古彩蛋",
    "开发者致敬",
    "极客品牌"
   ],
   "avoid_for": [
    "大众消费正篇"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "棋盘抖动",
    "色数": "2（1-bit）",
    "渐变": "禁",
    "网格": "1px 点阵",
    "密度": "像素级"
   },
   "prompt": "用初代 Mac 黑白（Classic Macintosh 1-bit）风格设计：荧光白底 #F6F6F2 像素黑 #000000，严格 1-bit 两色——Happy Mac 方脸图标（点眼微笑）、虚线点阵边框、等宽字「HELLO. I AM MACINTOSH.」逐字打出，白底黑框 OK 按钮；棋盘抖动模拟灰度，光标眨眼。512×342 个像素点——计算机第一次微笑。",
   "source": "known",
   "lineage": "Macintosh 1984 + Susan Kare 图标系统史实；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/classic-mac-1bit/classic-mac-1bit-1.jpg",
     "page": "https://www.uisdc.com/mac-visual-histroy-vol01",
     "caption": "初代Macintosh黑白1-bit Finder磁盘界面（优设·Mac视觉史）"
    },
    {
     "img": "../assets/cases/classic-mac-1bit/classic-mac-1bit-2.jpg",
     "page": "https://www.uisdc.com/mac-visual-histroy-vol01",
     "caption": "System 1控制面板与启动画面，纯黑白像素图标（优设·Mac视觉史）"
    },
    {
     "img": "../assets/cases/classic-mac-1bit/classic-mac-1bit-3.jpg",
     "page": "https://blog.csdn.net/liaowenxiong/article/details/116854257",
     "caption": "System 7控制面板窗口，黑白点阵图标（CSDN博客，带站内水印）"
    }
   ],
   "resources": [
    {
     "name": "Chicago Kare 1-bit 字体",
     "url": "https://github.com/KingDuane/Chicago-Kare",
     "type": "字体"
    },
    {
     "name": "Chicago Kare 像素字体下载（修设网）",
     "url": "https://www.xiusheji.com/freebies/8528.html",
     "type": "字体"
    },
    {
     "name": "Susan Kare 图标档案",
     "url": "https://peoplesgdarchive.org/creative/708/susan-kare",
     "type": "素材"
    }
   ]
  },
  {
   "id": "blueprint",
   "zh": "工程蓝图",
   "en": "Blueprint",
   "family": "retrofuture",
   "era": "1930s",
   "mode": "dark",
   "tags": [
    "等宽字",
    "直角",
    "高对比",
    "禁渐变"
   ],
   "summary": "白线画在普鲁士蓝上：尺寸标注、剖面线、图框图号——工程制图的百年规范变成了「精密感」的视觉速记。图纸一摊开，认真的人最帅。",
   "one": "工程蓝图（Blueprint）：白线画在普鲁士蓝上——每个尺寸都标好了，认真是会发光的。",
   "feel": "精确、冷静、可施工——图纸角上的签字栏比签名本身更庄重。",
   "cover": {
    "t": "blueprint",
    "bg": "#114084",
    "fg": "#EAF2FF",
    "ac": "#EAF2FF",
    "x2": "#EAF2FF"
   },
   "visual": "普鲁士蓝底白细线网格：中央一个带圆孔的机械面板轮廓（矩形+圆+十字中心线），右侧引线标注「Ø68」，左上图框标签「FIG. 7-A」，全部白线像晒图。",
   "origin": "1842 年蓝图工艺（John Herschel 晒图法：蓝底白线）统治工程制图一百年；1930s 被白底蓝图（diazo）替代但「blueprint」已成「精密计划」的代名词。UI 引用：建筑/工业品牌与「规划中」页面的默认修辞。",
   "confuse": [
    {
     "id": "wireframe-lineart",
     "txt": "线框是 3D 结构显示；蓝图是 2D 制图规范（有图框/比例/标注体系）"
    }
   ],
   "structure": "制图规范构图：图框（内外双线）+ 标题栏（图号/比例/日期）+ 主体白线图形 + 尺寸标注引线；网格底。",
   "fonts": "等宽工程字（ISO 3098 风）：全大写、窄体；数字带公差符号。",
   "colors": [
    {
     "h": "#114084",
     "name": "普鲁士蓝",
     "use": "晒图底"
    },
    {
     "h": "#EAF2FF",
     "name": "晒线白",
     "use": "全部线条"
    }
   ],
   "colorNote": "严格蓝白双色；线宽分级（轮廓粗/标注细/网格淡）。",
   "type": "等宽全大写工程字；标注带引线与箭头；比例尺 1:1 声明。",
   "motion": "描图笔按绘制顺序画出、标注依次弹出；滚筒展开图纸。",
   "donts": "不要渐变、不要圆角图形（机械是直的）、不要手绘感。",
   "material": "晒图纸、网格、图框、比例尺。",
   "best_for": [
    "建筑工业",
    "规划类页面",
    "开发者文档",
    "产品路线图"
   ],
   "avoid_for": [
    "婚礼儿童"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "蓝白",
    "渐变": "禁",
    "标注": "引线必需",
    "密度": "中高"
   },
   "prompt": "用工程蓝图（Blueprint）风格设计：普鲁士蓝晒图底 #114084，白色 #EAF2FF 细线网格打底，中央机械面板轮廓（矩形+圆孔+十字中心线）带引线标注「Ø68」，左上双线图框标签「FIG. 7-A」，等宽全大写工程字；描图笔按序绘制动效。每个尺寸都标好了——认真是会发光的。",
   "source": "known",
   "lineage": "John Herschel 1842 晒图法与工程制图规范；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/blueprint/blueprint-1.jpg",
     "page": "https://stockcake.com/i/website-design-blueprints_1816975_1226338",
     "caption": "蓝底白线的网站蓝图式设计图（StockCake，AI生成素材）"
    },
    {
     "img": "../assets/cases/blueprint/blueprint-2.jpg",
     "page": "https://stockcake.com/i/technical-blueprint-design_1771627_1242306",
     "caption": "工程蓝图风格的界面图纸（StockCake，AI生成素材）"
    },
    {
     "img": "../assets/cases/blueprint/blueprint-3.jpg",
     "page": "https://www.vecteezy.com/vector-art/5232580-flat-vector-design-of-website-blueprint",
     "caption": "扁平化网站蓝图矢量设计（Vecteezy）"
    }
   ],
   "references": [
    {
     "title": "什么是蓝图UI设计？（即时设计）",
     "url": "https://js.design/special/article/blueprint-ui-design.html",
     "type": "article"
    },
    {
     "title": "A complete guide to Blueprint Grid design（Setproduct）",
     "url": "https://www.setproduct.com/blog/complete-guide-to-blueprint-grid-design",
     "type": "article"
    }
   ],
   "color_variants": [
    {
     "name": "反白蓝图",
     "colors": [
      {
       "h": "#FAFAF8",
       "name": "纸白",
       "use": "底"
      },
      {
       "h": "#1B4B8F",
       "name": "工程蓝",
       "use": "线与文字"
      },
      {
       "h": "#C9D6EA",
       "name": "淡蓝",
       "use": "面"
      }
     ]
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/blueprint/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/blueprint/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Routed Gothic 蓝图工程字体",
     "url": "https://github.com/dse/routed-gothic",
     "type": "字体"
    },
    {
     "name": "Blueprint Design System（Figma 社区）",
     "url": "https://www.figma.com/community/file/1558225502606177621/blueprint-design-system-modern-auto-layout-ui-kit-free",
     "type": "Figma Kit"
    }
   ]
  },
  {
   "id": "high-tech",
   "zh": "高科技风",
   "en": "High-Tech Industrial",
   "family": "retrofuture",
   "era": "1980s",
   "mode": "dark",
   "tags": [
    "直角",
    "等宽字",
    "低饱和",
    "高对比"
   ],
   "summary": "机器直接长出来的美：拉丝铝板、外露螺丝、荧光指示灯、黑底琥珀数码管——1980s 音响与《异形》诺史莫号商船的实用主义。不装饰，因为工业本身就是风格。",
   "one": "高科技风（High-Tech Industrial）：拉丝铝板加琥珀数码管——不装饰，工业本身就是风格。",
   "feel": "冷硬、可靠、嗡嗡运转——机柜的指示灯在黑暗里排成星系。",
   "cover": {
    "t": "hitech",
    "bg": "#9AA1AA",
    "fg": "#2A2E34",
    "ac": "#FF9E3D",
    "x2": "#7FE3D4",
    "x3": "#FF9E3D"
   },
   "visual": "拉丝铝面板（垂直细丝纹）上嵌一块黑屏模块：三颗琥珀 LED（从亮到暗）、一行青绿数码字「SYS 87%」、一条橙色电平条；四角沉头螺丝。",
   "origin": "1970-80s 工业设计（Braun/Dieter Rams 的工具理性 + 日本音响面板）与科幻电影船舱（Alien 号的「用旧的未来」）合流；「industrial design aesthetic」在 UI 里常指这种面板语法。Rams 的「Less but better」是其精神宣言。",
   "confuse": [
    {
     "id": "nasa-punk",
     "txt": "NASA 朋克是航天白+涂装；高科技是铝板黑屏+LED——同期不同材质"
    },
    {
     "id": "terminal-aesthetic",
     "txt": "终端是屏幕内的文字；高科技连面板螺丝一起做"
    }
   ],
   "structure": "面板嵌入：拉丝金属底 + 凹槽黑屏模块 + LED 阵列 + 电平条 + 铭牌丝印；四角螺丝收尾。",
   "fonts": "等宽数码字（DSEG 七段管风格）+ 工业丝印大写标签。",
   "colors": [
    {
     "h": "#9AA1AA",
     "name": "铝板灰",
     "use": "面板"
    },
    {
     "h": "#1A1D22",
     "name": "屏窗黑",
     "use": "凹槽屏"
    },
    {
     "h": "#FF9E3D",
     "name": "琥珀 LED",
     "use": "指示灯"
    },
    {
     "h": "#7FE3D4",
     "name": "数码青绿",
     "use": "读数"
    }
   ],
   "colorNote": "金属灰阶 + 琥珀/青绿双指示色（LED 是唯一亮色来源）；黑屏模块是视觉锚点。",
   "type": "数码管数字 + 丝印全大写标签；数据右对齐；单位不可省。",
   "motion": "LED 呼吸闪烁、电平条步进跳动、读数刷新；指示灯偶尔故障闪。",
   "donts": "不要圆角有机形、不要鲜艳多彩（LED 只两色）、不要塑料感。",
   "material": "拉丝铝、沉头螺丝、亚克力屏窗、贴膜丝印。",
   "best_for": [
    "音频设备",
    "工业品牌",
    "开发者硬件",
    "车库工作台主题"
   ],
   "avoid_for": [
    "婴童产品",
    "轻食餐饮"
   ],
   "fp": {
    "圆角": "2-4px",
    "阴影": "凹槽",
    "色数": "金属灰+双 LED",
    "渐变": "拉丝纹理",
    "面板": "嵌入必需",
    "密度": "中"
   },
   "prompt": "用高科技风（High-Tech Industrial）风格设计：拉丝铝面板 #9AA1AA（垂直细丝纹）嵌入黑屏模块 #1A1D22——三颗琥珀 LED #FF9E3D 从亮到暗、青绿数码管字 #7FE3D4「SYS 87%」、橙色电平条步进、四角沉头螺丝丝印标签；LED 呼吸闪烁读数刷新。不装饰——工业本身就是风格。",
   "source": "known",
   "lineage": "Dieter Rams 工具理性 + 80s 音响面板 + Alien 船舱美学；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/high-tech/high-tech-1.jpg",
     "page": "https://www.zhutiwo.com/pbootcms/352",
     "caption": "重工业钢铁机械主题企业官网设计（主题我）"
    },
    {
     "img": "../assets/cases/high-tech/high-tech-2.jpg",
     "page": "https://www.mobanwang.com/mb/202208/19765.html",
     "caption": "金属合金加工工业风响应式网页模板（模板王）"
    },
    {
     "img": "../assets/cases/high-tech/high-tech-3.jpg",
     "page": "https://www.17sucai.com/pins/51872.html",
     "caption": "制造业大气工业风网站整页设计稿（17素材网）"
    }
   ],
   "references": [
    {
     "title": "高科技风格（中国大百科全书数据库）",
     "url": "https://www.zgbk.com/ecph/words?ID=132710&SiteID=1&Type=bkzyb",
     "type": "wiki"
    }
   ],
   "resources": [
    {
     "name": "Rajdhani 科技感字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/rajdhani",
     "type": "字体"
    },
    {
     "name": "Saira 工业科技字体",
     "url": "https://github.com/google/fonts/tree/main/ofl/saira",
     "type": "字体"
    },
    {
     "name": "CGBookcase 免费 PBR 材质贴图",
     "url": "https://www.cgbookcase.com/",
     "type": "素材"
    }
   ]
  },
  {
   "id": "dark-fantasy",
   "zh": "暗黑奇幻",
   "en": "Dark Fantasy",
   "family": "scifi-fui",
   "era": "2010s",
   "mode": "dark",
   "tags": [
    "低饱和",
    "渐变",
    "几何"
   ],
   "summary": "宫崎英高式的受苦美学：哥特尖拱、余烬金、褪色的圣徽——《黑暗之魂》《血源诅咒》的界面语感。华美与衰败并存，连按钮都像从坟墓里挖出来的。",
   "one": "暗黑奇幻（Dark Fantasy）：哥特尖拱下一点余烬金——连菜单都像从坟墓里请出来的。",
   "feel": "苍凉、庄严、疲惫的神圣——篝火是唯一的光，也快熄了。",
   "cover": {
    "t": "darkfantasy",
    "bg": "#141210",
    "fg": "#8A7A5C",
    "ac": "#E8A13D",
    "x2": "#E8A13D"
   },
   "visual": "近黑底上哥特尖拱轮廓（石色粗线内描金边），拱心一颗余烬橙圆（像远处的篝火），两侧石柱线，底边石台横带；一颗金星在左上角微光。",
   "origin": "FromSoftware《恶魔之魂》（2009）至《艾尔登法环》（2022）确立的 UI 气质：哥特建筑框架+褪色金+衬线字；《血源》的维多利亚哥特与《老头环》的黄金律法各有变体。桌游与 dark academia 的视觉远亲。",
   "confuse": [
    {
     "id": "rpg-fantasy-ui",
     "txt": "经典 RPG 羊皮纸明亮饱满；暗黑奇幻褪色衰败——同一职业的两个时代"
    },
    {
     "id": "dark-academia",
     "txt": "暗黑学院是书桌的怀旧；暗黑奇幻是墓穴的神圣"
    }
   ],
   "structure": "哥特框架：尖拱/石柱/铁艺纹做 UI 容器；中央徽章或火光焦点；边缘暗角极重。",
   "fonts": "衬线刻印体（Cinzel/EB Garamond）大写字距开；中文用宋体刻本风；字像石碑铭文。",
   "colors": [
    {
     "h": "#141210",
     "name": "墓穴黑",
     "use": "底"
    },
    {
     "h": "#8A7A5C",
     "name": "石 金",
     "use": "框架石色"
    },
    {
     "h": "#E8A13D",
     "name": "余烬金",
     "use": "火光与强调"
    }
   ],
   "colorNote": "近黑底+石色框架+余烬金火光；金色永远像快熄灭的——明亮即破功。",
   "type": "刻印衬线大写；文字嵌石框；数字像损耗的铭文。",
   "motion": "火光呼吸摇曳、金边缓慢描画、尘埃上浮；沉重缓慢。",
   "donts": "不要明亮鲜艳、不要圆润可爱、不要快节奏动效。",
   "material": "石纹、铁艺、羊皮、余烬、雾。",
   "best_for": [
    "魂类游戏",
    "暗黑主题活动",
    "金属乐",
    "威士忌品牌"
   ],
   "avoid_for": [
    "儿童",
    "轻快消费品"
   ],
   "fp": {
    "圆角": "哥特尖拱",
    "阴影": "重暗角",
    "色数": "黑+石+烬金",
    "渐变": "火光",
    "框架": "尖拱必需",
    "密度": "低"
   },
   "prompt": "用暗黑奇幻（Dark Fantasy）风格设计：墓穴黑底 #141210，哥特尖拱轮廓石色粗线 #8A7A5C 内描褪金边，拱心余烬橙 #E8A13D 火光呼吸，两侧石柱线，底边石台，左上微光金星；刻印衬线大写字距开如碑文；火光摇曳尘埃上浮的沉重动效。连菜单都像从坟墓里请出来的。",
   "source": "known",
   "lineage": "FromSoftware《恶魔之魂》2009-《艾尔登法环》2022 UI 气质；待核验。",
   "gui_tier": "pers",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/dark-fantasy/dark-fantasy-1.jpg",
     "page": "https://www.yswgame.com/2421.html",
     "caption": "暗黑破坏神风格游戏UI界面设计（游素网）"
    },
    {
     "img": "../assets/cases/dark-fantasy/dark-fantasy-2.jpg",
     "page": "https://www.yswgame.com/2249.html",
     "caption": "暗黑质感游戏UI套件界面设计稿（游素网）"
    },
    {
     "img": "../assets/cases/dark-fantasy/dark-fantasy-3.jpg",
     "page": "https://www.yswgame.com/2249.html",
     "caption": "暗黑系游戏UI血球与技能图标设计（游素网）"
    }
   ],
   "references": [
    {
     "title": "9组恶灵骑士UI界面风格探索（优设）",
     "url": "https://www.uisdc.com/group/619041.html",
     "type": "article"
    }
   ],
   "demo_pages": [
    {
     "label": "Web 演示",
     "path": "demos/dark-fantasy/web.html",
     "device": "web"
    },
    {
     "label": "移动演示",
     "path": "demos/dark-fantasy/mobile.html",
     "device": "mobile"
    }
   ],
   "resources": [
    {
     "name": "Game-icons.net 4000+ 免费奇幻图标",
     "url": "https://game-icons.net/",
     "type": "图标"
    },
    {
     "name": "Grenze Gotisch 哥特黑体",
     "url": "https://github.com/Omnibus-Type/Grenze-Gotisch",
     "type": "字体"
    }
   ]
  },
  {
   "id": "material-design",
   "zh": "Material Design",
   "en": "Material Design",
   "family": "reference",
   "era": "2014",
   "mode": "both",
   "tags": [
    "柔影",
    "大圆角",
    "网格",
    "高饱和"
   ],
   "summary": "Google 的系统语言：纸质层级、FAB 悬浮按钮、波纹反馈、Material You 动态取色。安卓世界的宪法——影子的深浅就是信息的轻重。",
   "one": "Material Design：界面是一叠会发光的纸——影子的深浅，就是信息的轻重。",
   "cover": {
    "t": "flat",
    "bg": "#F5F3F7",
    "fg": "#5E35B1",
    "ac": "#00BFA5",
    "x2": "#7C4DFF"
   },
   "visual": "浅紫灰底上：紫色应用条、圆角卡片带柔影、一颗绿色 FAB 悬浮右下、点按时有墨水波纹扩散。",
   "origin": "Google 2014 I/O 发布（Matias Duarte 主导），2021 进化 Material You（动态取色 Material 3）；官方规范 material.io 持续维护。它是安卓生态的强制美学底座。",
   "confuse": [
    {
     "id": "flat-2x",
     "txt": "Material 是扁平 2.0 思想的系统化规范版（层级阴影有严格规则）"
    }
   ],
   "structure": "纸张层级：应用条 z1 / 卡片 z2 / FAB z3+，影深与层级绑定；8dp 网格；波纹反馈。",
   "fonts": "Roboto / Google Sans / Noto 思源系列。",
   "colors": [
    {
     "h": "#6750A4",
     "name": "M3 主紫",
     "use": "主操作"
    },
    {
     "h": "#00BFA5",
     "name": "teal",
     "use": "次强调"
    },
    {
     "h": "#F5F3F7",
     "name": "M3 面",
     "use": "表面"
    }
   ],
   "colorNote": "M3 动态取色从壁纸生成色板；语义色 role 制（primary/secondary/tertiary/surface）。",
   "type": "左对齐；按钮大写字母间距 +0.5px；行高 1.5。",
   "motion": "波纹扩散、共享轴转场、层级浮动 200-300ms 强缓动曲线。",
   "donts": "不要违反层级影规则、不要乱用 z 轴。",
   "material": "纸张隐喻、墨水波纹、插画色块。",
   "best_for": [
    "安卓应用",
    "Google 生态产品",
    "跨平台工具"
   ],
   "avoid_for": [
    "拟物/复古项目"
   ],
   "fp": {
    "圆角": "4-28px",
    "阴影": "层级影 z1-z24",
    "色数": "动态色板",
    "网格": "8dp",
    "波纹": "签名反馈",
    "密度": "常规"
   },
   "prompt": "用 Material Design 3 风格设计：8dp 网格，纸面层级（应用条/卡片/FAB 影深分级），主色 #6750A4 配动态取色语义色板；Roboto/Noto 字体；波纹反馈与共享轴转场，200-300ms 强缓动。影子深浅就是信息轻重。",
   "source": "ref",
   "lineage": "官方规范 material.io；CSV 相邻条目佐证。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "evolves_from": "flat-2x",
   "case_images": [
    {
     "img": "../assets/cases/material-design/material-design-1.jpg",
     "page": "https://blog.csdn.net/u014799603/article/details/147687039",
     "caption": "Material 3 Expressive组件界面示例（CSDN博客）"
    },
    {
     "img": "../assets/cases/material-design/material-design-2.jpg",
     "page": "https://codesign.qq.com/hc/resource/14b8fdf8027b17f7/",
     "caption": "Material 3 Design Kit设计套件组件页（CoDesign·腾讯）"
    },
    {
     "img": "../assets/cases/material-design/material-design-3.jpg",
     "page": "https://blog.csdn.net/weixin_44008788/article/details/134540021",
     "caption": "Material 3设计系统组件总览（CSDN博客）"
    }
   ],
   "references": [
    {
     "title": "安卓Android Material Design使用教程（Pixso）",
     "url": "https://pixso.cn/designskills/android-material-design/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Material 3 官网（组件/令牌/指南）",
     "url": "https://m3.material.io/",
     "type": "组件库"
    },
    {
     "name": "M3 Design Kit（官方 Figma 套件）",
     "url": "https://www.figma.com/community/file/1035203688168086460",
     "type": "Figma Kit"
    }
   ]
  },
  {
   "id": "fluent",
   "zh": "Fluent 设计",
   "en": "Microsoft Fluent",
   "family": "reference",
   "era": "2017",
   "mode": "both",
   "tags": [
    "玻璃透明",
    "柔影",
    "大圆角"
   ],
   "summary": "微软的全家桶语言：Mica 材质透壁纸、Acrylic 磨砂、光影层次与秒懂的 Fluent 图标。Windows 11 的脸——把 Aero 的玻璃魂装进了现代规范。",
   "one": "Fluent：光、深度、动、材质、缩放五要素——Windows 11 的现代玻璃魂。",
   "cover": {
    "t": "vista",
    "bg": "#1B3A5C",
    "fg": "#9CD6FF",
    "ac": "#4CC2FF",
    "x2": "#4CC2FF"
   },
   "visual": "深蓝底上一块 Mica 面板（微微透出壁纸色），圆角卡片带柔影与高光描边，Fluent 细线图标。",
   "origin": "2017 Microsoft Build 发布 Fluent Design System（五要素：Light/Depth/Motion/Material/Scale），Windows 11（2021）Mica 材质定型；官方 fluent.microsoft.com。前身是 Metro/MDL2。",
   "confuse": [
    {
     "id": "aero-glass",
     "txt": "Aero 是它的 2006 祖父：同样的玻璃直觉，Fluent 用 Mica 更克制"
    }
   ],
   "structure": "窗口层叠 + Mica/Acrylic 材质分区；圆角 8px；reveal 高光描边随指针。",
   "fonts": "Segoe UI Variable（可变字重）。",
   "colors": [
    {
     "h": "#0078D4",
     "name": "微软蓝",
     "use": "主操作"
    },
    {
     "h": "#1B3A5C",
     "name": "Mica 暗",
     "use": "暗色面"
    }
   ],
   "colorNote": "主题色+材质透色；亮暗模式一等公民。",
   "type": "Segoe 排版梯（12/14/20/28px 级）；左对齐。",
   "motion": "connected animation（元素跨页连续）、reveal 高光、微视差。",
   "donts": "不要滥用 Acrylic（性能与可读性）。",
   "material": "Mica/Acrylic 材质、Fluent 图标（细线→填充态）。",
   "best_for": [
    "Windows 应用",
    "跨平台微软生态",
    "企业桌面"
   ],
   "avoid_for": [
    "强品牌个性产品"
   ],
   "fp": {
    "圆角": "8px",
    "阴影": "柔和景深",
    "色数": "主题色+材质",
    "材质": "Mica/Acrylic",
    "reveal": "签名交互",
    "密度": "常规"
   },
   "prompt": "用 Fluent Design 风格设计：Mica 材质透底、8px 圆角卡片带 reveal 高光描边（随指针点亮）、微软蓝 #0078D4 主操作；Segoe UI Variable；connected animation 跨页连续动效。光、深度、动、材质——现代玻璃魂。",
   "source": "ref",
   "lineage": "官方 fluent.microsoft.com；Aero 传承脉络。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "evolves_from": "metro",
   "case_images": [
    {
     "img": "../assets/cases/fluent/fluent-1.jpg",
     "page": "https://tech.sina.cn/2017-05-12/detail-ifyfecvz1089953.d.html?vt=4",
     "caption": "Fluent Design设计语言宣传图（新浪科技）"
    },
    {
     "img": "../assets/cases/fluent/fluent-2.jpg",
     "page": "https://www.leiphone.com/category/industrynews/xyfSVoQjUMife1n7.html",
     "caption": "Windows Fluent Design体系界面概念图（雷峰网）"
    },
    {
     "img": "../assets/cases/fluent/fluent-3.jpg",
     "page": "https://www.uxlib.net/content/resources/design-system-res.html",
     "caption": "Fluent设计系统资源封面（UXLib）"
    }
   ],
   "references": [
    {
     "title": "Fluent 2 design principles（Microsoft Learn官方）",
     "url": "https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/design-principles",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Fluent 2 设计体系官网",
     "url": "https://fluent2.microsoft.design/",
     "type": "组件库"
    },
    {
     "name": "Fluent UI React（GitHub 开源）",
     "url": "https://github.com/microsoft/fluentui",
     "type": "组件库"
    }
   ],
   "color_variants": [
    {
     "name": "暗色主题",
     "colors": [
      {
       "h": "#1B1A19",
       "name": "烟黑",
       "use": "底"
      },
      {
       "h": "#282828",
       "name": "岩灰",
       "use": "卡面"
      },
      {
       "h": "#60CDFF",
       "name": "暗色主蓝",
       "use": "主色"
      },
      {
       "h": "#FFFFFF",
       "name": "白",
       "use": "主文字"
      }
     ]
    }
   ]
  },
  {
   "id": "apple-hig",
   "zh": "苹果 HIG",
   "en": "Apple Human Interface Guidelines",
   "family": "reference",
   "era": "2007",
   "mode": "both",
   "tags": [
    "大圆角",
    "柔影",
    "大量留白",
    "玻璃透明"
   ],
   "summary": "iOS/macOS 的宪法：Clarity/Deference/Depth 三原则——界面退后让内容当主角。从 1987 年第一本 HIG 到 visionOS，苹果把「克制」做成了专利。",
   "one": "苹果 HIG：界面退后，内容当主角——克制是最好的高级。",
   "cover": {
    "t": "minimal",
    "bg": "#F5F5F7",
    "fg": "#1D1D1F",
    "ac": "#0071E3",
    "x2": "#1D1D1F"
   },
   "visual": "苹果灰白底：一枚蓝色胶囊按钮（#0071E3）、一行 SF 排版大标题、极简导航——没有第四个元素。",
   "origin": "1987 年首本 Macintosh HIG 问世；2007 iPhone HIG 确立三原则；2023 visionOS 扩展到空间。官方 developer.apple.com/design。SF Pro/SF Symbols 排版系统构成苹果护城河。",
   "confuse": [
    {
     "id": "quiet-luxury",
     "txt": "静奢是奢侈品修辞；HIG 是工程化的克制（有明确规范条文）"
    }
   ],
   "structure": "安全区+导航层级（nav bar/tab bar）；iOS 大标题模式；动态字阶。",
   "fonts": "SF Pro / SF Compact / PingFang SC（简中官配）；Dynamic Type 无障碍字阶。",
   "colors": [
    {
     "h": "#0071E3",
     "name": "苹果蓝",
     "use": "交互"
    },
    {
     "h": "#F5F5F7",
     "name": "苹果灰白",
     "use": "底"
    },
    {
     "h": "#1D1D1F",
     "name": "近黑",
     "use": "文字"
    }
   ],
   "colorNote": "系统语义色（systemBlue 等）+ Dynamic Type + 暗色模式自动适配。",
   "type": "Large Title 折叠导航；正文 17px 基准；行高 1.47。",
   "motion": "spring 物理曲线、转场空间连续性；120Hz 流畅。",
   "donts": "不要抢内容的装饰、不要非系统弹窗、不要破坏手势语义。",
   "material": "毛玻璃 nav bar、SF Symbols 图标。",
   "best_for": [
    "iOS/macOS 应用",
    "苹果生态产品"
   ],
   "avoid_for": [
    "跨平台差异化需求强的产品"
   ],
   "fp": {
    "圆角": "10-16px 连续曲率",
    "阴影": "柔",
    "色数": "语义色",
    "字体": "SF 系",
    "大标题": "签名模式",
    "密度": "舒适"
   },
   "prompt": "用 Apple HIG 风格设计：苹果灰白底 #F5F5F7、SF Pro 排版（Large Title 折叠导航、正文 17px）、苹果蓝 #0071E3 胶囊按钮、SF Symbols 图标；Clarity/Deference/Depth——界面退后内容当主角，spring 物理动效。",
   "source": "ref",
   "lineage": "官方 developer.apple.com/design；1987 首本 HIG 脉络。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/apple-hig/apple-hig-1.jpg",
     "page": "https://www.netologiste.com/ui-ux/",
     "caption": "Apple《Human Interface Guidelines》官方页面（Netologiste）"
    },
    {
     "img": "../assets/cases/apple-hig/apple-hig-2.jpg",
     "page": "https://developer.apple.com/news/?id=yyz8lqtw",
     "caption": "Apple官方文章《HIG开发者指南》头图（Apple开发者）"
    },
    {
     "img": "../assets/cases/apple-hig/apple-hig-3.jpg",
     "page": "https://www.macstories.net/news/apple-updates-its-human-interface-guidelines/",
     "caption": "Apple HIG官网“New and updated”页面（MacStories）"
    }
   ],
   "references": [
    {
     "title": "Human Interface Guidelines（Apple官方）",
     "url": "https://developer.apple.com/design/human-interface-guidelines/",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Apple Design Resources（官方模板包）",
     "url": "https://developer.apple.com/design/resources/",
     "type": "模板"
    },
    {
     "name": "Human Interface Guidelines（官方规范）",
     "url": "https://developer.apple.com/design/human-interface-guidelines/",
     "type": "组件库"
    }
   ],
   "color_variants": [
    {
     "name": "暗色模式",
     "colors": [
      {
       "h": "#000000",
       "name": "纯黑",
       "use": "底"
      },
      {
       "h": "#1C1C1E",
       "name": "系统深灰",
       "use": "卡面"
      },
      {
       "h": "#0A84FF",
       "name": "暗色 systemBlue",
       "use": "主色"
      },
      {
       "h": "#FFFFFF",
       "name": "白",
       "use": "主文字"
      }
     ]
    }
   ]
  },
  {
   "id": "metro",
   "zh": "Metro",
   "en": "Metro / MDL2",
   "family": "reference",
   "era": "2010",
   "mode": "light",
   "tags": [
    "直角",
    "高饱和",
    "网格",
    "无阴影"
   ],
   "summary": "Windows Phone 的 mosaic：纯色方块瓦片、横滑分区、Segoe 细字大标题——2010 年领先时代十年的扁平化，可惜生错了平台。",
   "one": "Metro：色块即界面——比扁平化潮流早了三年，可惜只有 Windows Phone 用户见过。",
   "cover": {
    "t": "metro",
    "bg": "#FFFFFF",
    "fg": "#333333",
    "ac": "#E81123",
    "x2": "#0063B1"
   },
   "visual": "白底上六块纯色矩形瓦片（红蓝绿紫橙）无缝拼贴，左下 Segoe 细字「start」小写——没有边框没有阴影没有圆角。",
   "origin": "微软 2010 Windows Phone 7 发布（源自 Zune/西雅图公交标识设计语言），2012 Windows 8 全线押注；「Metro」名因商标争议改名 MDL2。iOS 7（2013）的扁平化被认为受其启发。",
   "confuse": [
    {
     "id": "flat-design",
     "txt": "Metro 是扁平化的先声且更纯粹（零圆角零阴影零渐变）"
    }
   ],
   "structure": "瓦片网格：纯色矩形无缝拼贴 + 横滑分区；内容即色块（图片直接填充瓦片）。",
   "fonts": "Segoe UI Light 大标题（细字重大字号是签名）+ Segoe UI 正文。",
   "colors": [
    {
     "h": "#E81123",
     "name": "瓦片红",
     "use": "强调"
    },
    {
     "h": "#0063B1",
     "name": "瓦片蓝",
     "use": "主瓦片"
    },
    {
     "h": "#333333",
     "name": "文字深灰",
     "use": "标题"
    }
   ],
   "colorNote": "瓦片色即分类；纯色无渐变；白底黑字 Segoe 细字。",
   "type": "全小写标题（start 式）；细字重大字号；左边缘切断对齐。",
   "motion": "瓦片翻转、视差横滑；利落无弹。",
   "donts": "不要圆角阴影渐变（三大禁忌）、不要拟物。",
   "material": "纯色块、Segoe MDL2 图标。",
   "best_for": [
    "信息聚合",
    "工具启动器",
    "复古微软主题"
   ],
   "avoid_for": [
    "拟物内容",
    "游戏"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "无",
    "色数": "纯色瓦片",
    "渐变": "禁",
    "细字大字": "签名",
    "密度": "瓦片级"
   },
   "prompt": "用 Metro 风格设计：白底纯色矩形瓦片无缝拼贴（红 #E81123、蓝 #0063B1、绿、紫、橙），无圆角无阴影无渐变；Segoe UI Light 细字重大标题全小写「start」式排版；瓦片翻转与视差横滑。比扁平化早三年的纯粹。",
   "source": "ref",
   "lineage": "Windows Phone 7（2010）/ Windows 8（2012）史实；官方 MDL2。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "evolves_from": "swiss-style",
   "case_images": [
    {
     "img": "../assets/cases/metro/metro-1.jpg",
     "page": "https://www.techulator.com/resources/5090-how-use-metro-interface-windows-os",
     "caption": "Windows 8 Metro开始屏幕磁贴界面（Techulator）"
    },
    {
     "img": "../assets/cases/metro/metro-2.jpg",
     "page": "https://www.bleepingcomputer.com/tutorials/how-to-use-windows-8-start-screen/",
     "caption": "Windows 8开始屏幕磁贴设置界面（BleepingComputer）"
    },
    {
     "img": "../assets/cases/metro/metro-3.jpg",
     "page": "https://www.techadvisor.com/article/727694/how-to-display-more-tiles-in-windows-8-1-on-the-start-screen.html",
     "caption": "Windows 8.1开始屏幕磁贴调整（Tech Advisor）"
    }
   ],
   "references": [
    {
     "title": "Metro UI是什么？如何评价Metro UI设计风格？（FACEUI）",
     "url": "http://www.faceui.com/ui/detail/176.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Metro UI CSS 组件库",
     "url": "https://github.com/olton/Metro-UI-CSS",
     "type": "组件库"
    },
    {
     "name": "WinJS 微软官方 UI 库",
     "url": "https://github.com/winjs/winjs",
     "type": "组件库"
    },
    {
     "name": "Segoe MDL2 Assets 图标官方文档",
     "url": "https://learn.microsoft.com/en-us/windows/apps/design/iconography/segoe-ui-symbol-font",
     "type": "图标"
    }
   ]
  },
  {
   "id": "ant-design",
   "zh": "Ant Design",
   "en": "Ant Design",
   "family": "reference",
   "era": "2015",
   "mode": "both",
   "tags": [
    "小圆角",
    "网格",
    "低饱和",
    "大量留白"
   ],
   "summary": "蚂蚁的企业级设计系统：中性灰阶 + 一抹拂晓蓝的克制、完整的中后台组件宇宙、中文语境最深的本地化。国内中后台的默认母语。",
   "one": "Ant Design：中性灰加一抹蓝——国内中后台的普通话。",
   "cover": {
    "t": "dash",
    "bg": "#F0F2F5",
    "fg": "#434343",
    "ac": "#1677FF",
    "x2": "#FFFFFF"
   },
   "visual": "浅灰底白卡片：蓝色 #1677FF 主按钮、表格行、侧边菜单——标准 antd 中后台一屏。",
   "origin": "蚂蚁金服 2015 年开源，现由 Ant Group 维护 ant.design；中文文档与中文设计语汇深度绑定，GitHub 90k+ star。",
   "structure": "24 栅格 + 8/12px 间距梯；容器白底圆角 6-8px；页面=菜单+面包屑+卡片区。",
   "fonts": "-apple-system 栈 + HarmonyOS Sans。",
   "colors": [
    {
     "h": "#1677FF",
     "name": "拂晓蓝",
     "use": "主操作"
    },
    {
     "h": "#F0F2F5",
     "name": "页面灰",
     "use": "底"
    },
    {
     "h": "#434343",
     "name": "标题黑",
     "use": "文字"
    }
   ],
   "colorNote": "中性色板（12 灰阶）+ 功能色 + 一主色；v5 支持算法换肤。",
   "type": "标题 20px/正文 14px；数字对齐表格。",
   "motion": "0.3s 圆滑缓动；波纹按钮。",
   "donts": "不要乱上彩色破坏中性阶。",
   "material": "@ant-design/icons。",
   "best_for": [
    "中后台系统",
    "B 端 SaaS",
    "数据密集工具"
   ],
   "avoid_for": [
    "品牌向 C 端营销页"
   ],
   "fp": {
    "圆角": "6-8px",
    "阴影": "轻",
    "色数": "中性+蓝",
    "网格": "24 栅格",
    "密度": "中高"
   },
   "prompt": "用 Ant Design 风格设计：#F0F2F5 页面底白卡片 6-8px 圆角，拂晓蓝 #1677FF 主按钮与链接，中性 12 灰阶文字层级，24 栅格布局；标题 20px 正文 14px；0.3s 圆滑缓动。中后台普通话——克制、完整、好上手。",
   "source": "ref",
   "lineage": "官方 ant.design；蚂蚁 2015 开源。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/ant-design/ant-design-1.jpg",
     "page": "https://blog.csdn.net/chensuifeng/article/details/106156346",
     "caption": "Ant Design Pro分析页仪表盘（CSDN博客，带站内水印）"
    },
    {
     "img": "../assets/cases/ant-design/ant-design-2.jpg",
     "page": "https://blog.csdn.net/chensuifeng/article/details/106156346",
     "caption": "Ant Design Pro工作台页面（CSDN博客，带站内水印）"
    },
    {
     "img": "../assets/cases/ant-design/ant-design-3.jpg",
     "page": "https://blog.csdn.net/chensuifeng/article/details/106156346",
     "caption": "Ant Design Pro基础表格列表页（CSDN博客，带站内水印）"
    }
   ],
   "references": [
    {
     "title": "Ant Design 设计价值观（官方规范）",
     "url": "https://ant.design/docs/spec/introduce-cn",
     "type": "official"
    },
    {
     "title": "Ant Design Pro 概述（官方）",
     "url": "https://pro.ant.design/zh-CN/docs/overview/",
     "type": "official"
    },
    {
     "title": "Ant Design Pro入门（CSDN）",
     "url": "https://blog.csdn.net/MC_666/article/details/129161924",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Ant Design 组件库",
     "url": "https://ant.design/",
     "type": "组件库"
    },
    {
     "name": "Ant Design Pro 中后台脚手架",
     "url": "https://pro.ant.design/",
     "type": "脚手架"
    },
    {
     "name": "Ant Design Mobile 移动端组件库",
     "url": "https://mobile.ant.design/",
     "type": "组件库"
    }
   ],
   "color_variants": [
    {
     "name": "系统色板 12 基础色（Ant Design 官方规范色彩页）",
     "colors": [
      {
       "h": "#F5222D",
       "name": "尘红",
       "use": "基础色板-红"
      },
      {
       "h": "#FA541C",
       "name": "火山橙",
       "use": "基础色板-火山"
      },
      {
       "h": "#FA8C16",
       "name": "日落橙",
       "use": "基础色板-橙"
      },
      {
       "h": "#FAAD14",
       "name": "金盏黄",
       "use": "基础色板-金"
      },
      {
       "h": "#FADB14",
       "name": "明黄",
       "use": "基础色板-黄"
      },
      {
       "h": "#A0D911",
       "name": "青柠",
       "use": "基础色板-柠"
      },
      {
       "h": "#52C41A",
       "name": "极光绿",
       "use": "基础色板-绿/成功"
      },
      {
       "h": "#13C2C2",
       "name": "明青",
       "use": "基础色板-青"
      },
      {
       "h": "#1677FF",
       "name": "拂晓蓝",
       "use": "基础色板-蓝/信息"
      },
      {
       "h": "#2F54EB",
       "name": "极客蓝",
       "use": "基础色板-极客蓝"
      },
      {
       "h": "#722ED1",
       "name": "酱紫",
       "use": "基础色板-紫"
      },
      {
       "h": "#EB2F96",
       "name": "洋红",
       "use": "基础色板-洋红"
      }
     ],
     "src": "official"
    },
    {
     "name": "拂晓蓝 10 阶色板（Ant Design 官方规范色彩页）",
     "colors": [
      {
       "h": "#E6F4FF",
       "name": "蓝-1",
       "use": "浅底/选中底"
      },
      {
       "h": "#BAE0FF",
       "name": "蓝-2",
       "use": "悬停底"
      },
      {
       "h": "#91CAFF",
       "name": "蓝-3",
       "use": "禁用"
      },
      {
       "h": "#69B1FF",
       "name": "蓝-4",
       "use": "悬浮"
      },
      {
       "h": "#4096FF",
       "name": "蓝-5",
       "use": "悬停主色"
      },
      {
       "h": "#1677FF",
       "name": "蓝-6",
       "use": "主色"
      },
      {
       "h": "#0958D9",
       "name": "蓝-7",
       "use": "点击态"
      },
      {
       "h": "#003EB3",
       "name": "蓝-8",
       "use": "深悬停"
      },
      {
       "h": "#002C8C",
       "name": "蓝-9",
       "use": "深底"
      },
      {
       "h": "#001D66",
       "name": "蓝-10",
       "use": "最深底"
      }
     ],
     "src": "official"
    }
   ]
  },
  {
   "id": "arco",
   "zh": "Arco Design",
   "en": "Arco Design",
   "family": "reference",
   "era": "2020",
   "mode": "both",
   "tags": [
    "小圆角",
    "网格",
    "低饱和"
   ],
   "summary": "字节跳动的企业级系统：比 AntD 更轻的字重、更松的间距、字节系产品的底座。年轻一代的中后台语法。",
   "one": "Arco Design：字节系的中后台口音——轻一点的字重，松一点的间距。",
   "cover": {
    "t": "dash",
    "bg": "#F2F3F5",
    "fg": "#1D2129",
    "ac": "#165DFF",
    "x2": "#FFFFFF"
   },
   "visual": "浅灰底白卡片：字节蓝 #165DFF 按钮、轻字重标题、圆角开关——抖音企业后台的一屏。",
   "origin": "字节跳动 2020 年开源 arco.design；伴随飞书/Lark 生态推广。与 AntD 差异主要在字重（更轻）、间距（更松）与暗色模式。",
   "confuse": [
    {
     "id": "ant-design",
     "txt": "同赛道：Arco 字重更轻、暗色更成熟；AntD 生态更深"
    }
   ],
   "structure": "栅格+卡片化；圆角 2/4/8px 梯；暗色模式一等公民。",
   "fonts": "PingFang SC / Inter；light+regular 组合。",
   "colors": [
    {
     "h": "#165DFF",
     "name": "字节蓝",
     "use": "主操作"
    },
    {
     "h": "#F2F3F5",
     "name": "底灰",
     "use": "页面"
    },
    {
     "h": "#1D2129",
     "name": "文字",
     "use": "标题"
    }
   ],
   "colorNote": "12 级色板 + 中性阶；暗色模式完备。",
   "type": "标题 20px regular（非 bold）——轻字重是身份；正文 14px。",
   "motion": "偏快的匀速缓动；不抢戏。",
   "donts": "不要粗字重标题。",
   "material": "Arco 图标库。",
   "best_for": [
    "字节系产品",
    "新一代中后台",
    "飞书生态"
   ],
   "avoid_for": [
    "重品牌 C 端"
   ],
   "fp": {
    "圆角": "2-8px",
    "阴影": "轻",
    "色数": "中性+arcoblue",
    "字重": "light 签名",
    "密度": "中"
   },
   "prompt": "用 Arco Design 风格设计：#F2F3F5 底白卡片、字节蓝 #165DFF 主操作、轻字重标题（regular 不 bold）+ 2/4/8px 圆角梯，暗色模式一等公民；匀速利落动效。字节系中后台口音——轻、松、年轻。",
   "source": "ref",
   "lineage": "官方 arco.design；字节 2020 开源。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/arco/arco-1.jpg",
     "page": "https://blog.csdn.net/tianlu930/article/details/127243584",
     "caption": "Arco Design Pro中后台仪表盘（CSDN博客）"
    },
    {
     "img": "../assets/cases/arco/arco-2.jpg",
     "page": "http://xmsumi.com/detail/262",
     "caption": "ArcoDesign官网“设计原则”页面（苏米客）"
    },
    {
     "img": "../assets/cases/arco/arco-3.jpg",
     "page": "https://blog.csdn.net/weixin_45583710/article/details/121710046",
     "caption": "ArcoDesign企业级产品设计系统界面（CSDN博客）"
    }
   ],
   "references": [
    {
     "title": "ArcoDesign官网（字节跳动）",
     "url": "https://arco.design/",
     "type": "official"
    },
    {
     "title": "基于react18+vite4+arco.design搭建后台管理模板（博客园）",
     "url": "https://www.cnblogs.com/xiaoyan2017/p/17734786.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Arco Design 组件库",
     "url": "https://arco.design/",
     "type": "组件库"
    },
    {
     "name": "Arco Pro 中后台脚手架",
     "url": "https://pro.arco.design/",
     "type": "脚手架"
    }
   ],
   "color_variants": [
    {
     "name": "暗色主题",
     "colors": [
      {
       "h": "#17171A",
       "name": "墨黑",
       "use": "底"
      },
      {
       "h": "#232324",
       "name": "石墨",
       "use": "卡面"
      },
      {
       "h": "#4080FF",
       "name": "暗色主蓝",
       "use": "主色"
      },
      {
       "h": "#F6F6F6",
       "name": "白",
       "use": "主文字"
      }
     ]
    }
   ]
  },
  {
   "id": "tdesign",
   "zh": "TDesign",
   "en": "TDesign",
   "family": "reference",
   "era": "2021",
   "mode": "both",
   "tags": [
    "小圆角",
    "网格",
    "低饱和"
   ],
   "summary": "腾讯的企业级设计系统：T 系蓝、克制的圆角、腾讯云与企业微信生态的底座。稳字当头的平衡尝试。",
   "one": "TDesign：腾讯系的中后台音色——克制的 T 蓝，稳字当头。",
   "cover": {
    "t": "dash",
    "bg": "#F3F3F3",
    "fg": "#333333",
    "ac": "#0052D9",
    "x2": "#FFFFFF"
   },
   "visual": "浅灰底白卡片：T 蓝 #0052D9 主按钮、稳重表格、品牌蓝顶栏——腾讯会议后台一屏。",
   "origin": "腾讯 2021 年开源 tdesign.tencent.com，整合 CDC 与各 BG 设计资产；伴随腾讯云生态推广。",
   "confuse": [
    {
     "id": "ant-design",
     "txt": "同赛道：TDesign 更克制保守；AntD 组件更全"
    }
   ],
   "structure": "栅格+容器；圆角 3/6/9px 梯；亮暗双模式。",
   "fonts": "PingFang SC / system-ui。",
   "colors": [
    {
     "h": "#0052D9",
     "name": "品牌蓝",
     "use": "主操作"
    },
    {
     "h": "#F3F3F3",
     "name": "底灰",
     "use": "页面"
    }
   ],
   "colorNote": "品牌蓝+中性灰阶；功能色齐全。",
   "type": "标题 20px；正文 14px；数字等宽对齐。",
   "motion": "标准缓动 0.2s。",
   "donts": "不要过度动效。",
   "material": "TDesign 图标。",
   "best_for": [
    "腾讯云生态",
    "企业微信应用",
    "中后台"
   ],
   "avoid_for": [
    "强个性 C 端"
   ],
   "fp": {
    "圆角": "3-9px",
    "阴影": "轻",
    "色数": "中性+品牌蓝",
    "密度": "中"
   },
   "prompt": "用 TDesign 风格设计：#F3F3F3 底白卡片、品牌蓝 #0052D9 主操作、3/6/9px 圆角梯、稳重表格布局；0.2s 标准缓动。腾讯系中后台——克制的 T 蓝，稳字当头。",
   "source": "ref",
   "lineage": "官方 tdesign.tencent.com；腾讯 2021 开源。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/tdesign/tdesign-1.jpg",
     "page": "https://pixso.cn/designskills/tdesign-guide/",
     "caption": "TDesign设计指南官网界面（Pixso）"
    },
    {
     "img": "../assets/cases/tdesign/tdesign-2.jpg",
     "page": "https://www.csdn.net/article/2021-12-23/122107020",
     "caption": "TDesign Starter企业级解决方案界面（CSDN）"
    },
    {
     "img": "../assets/cases/tdesign/tdesign-3.jpg",
     "page": "https://blog.csdn.net/weixin_44070413/article/details/134064592",
     "caption": "TDesign桌面端组件库变体设计稿（CSDN博客）"
    }
   ],
   "references": [
    {
     "title": "TDesign 设计指南（腾讯官方）",
     "url": "https://tdesign.tencent.com/design/source",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "TDesign 组件库",
     "url": "https://tdesign.tencent.com/",
     "type": "组件库"
    },
    {
     "name": "TDesign Starter 解决方案",
     "url": "https://tdesign.tencent.com/starter/",
     "type": "脚手架"
    }
   ]
  },
  {
   "id": "linear-style",
   "zh": "Linear 风",
   "en": "Linear Style",
   "family": "reference",
   "era": "2020",
   "mode": "dark",
   "tags": [
    "暗色",
    "渐变",
    "等宽字",
    "网格"
   ],
   "summary": "把暗色工具做到极致的审美标杆：深邃黑紫渐变、发丝描边、键盘优先——2020 年后所有开发者工具的颜值天花板与模仿对象。",
   "one": "Linear 风：深邃黑加发丝描边——开发者工具的颜值天花板。",
   "cover": {
    "t": "genart",
    "bg": "#08090D",
    "fg": "#5E6AD2",
    "ac": "#8A8FF0",
    "x2": "#2A2C35"
   },
   "visual": "近黑底上紫蓝渐变光晕从顶部渗下，发丝描边卡片排布紧凑工具界面，等宽快捷键标签 ⌘K。",
   "origin": "Linear（2019-）由前 Airbnb 设计师 Karri Saarinen 创立；「Linear 风格」成为 2020 后 SaaS 官网与工具的模仿模板。",
   "structure": "三栏紧凑布局：侧栏+列表+详情；发丝描边（1px rgba white 8%）；渐变光晕氛围。",
   "fonts": "Inter Variable 紧字距 + 等宽快捷键标签。",
   "colors": [
    {
     "h": "#08090D",
     "name": "Linear 黑",
     "use": "底"
    },
    {
     "h": "#5E6AD2",
     "name": "Linear 紫",
     "use": "品牌强调"
    },
    {
     "h": "#2A2C35",
     "name": "面板",
     "use": "容器"
    }
   ],
   "colorNote": "近黑多阶 + 品牌紫渐变光；描边 8% 白；文字 #F7F8F8。",
   "type": "13-14px 紧凑正文；快捷键 ⌘ 标签等宽。",
   "motion": "150-200ms 快速微动；键盘零延迟感。",
   "donts": "不要亮色主模式、不要大圆角、不要慢动效。",
   "material": "渐变光晕、发丝边框、kbd 键帽。",
   "best_for": [
    "开发者工具",
    "项目管理",
    "效率应用",
    "技术品牌官网"
   ],
   "avoid_for": [
    "儿童",
    "生活方式"
   ],
   "fp": {
    "圆角": "4-8px",
    "阴影": "光晕",
    "色数": "近黑+紫",
    "描边": "发丝 8% 白",
    "快捷键": "⌘ 标签",
    "密度": "紧凑"
   },
   "prompt": "用 Linear 风格设计：近黑底 #08090D 紫蓝渐变光晕氛围，发丝描边（rgba(255,255,255,.08)）卡片三栏紧凑布局，品牌紫 #5E6AD2 强调，Inter Variable 紧字距 + ⌘K 快捷键标签；150ms 快速微动。开发者工具的颜值天花板。",
   "source": "ref",
   "lineage": "linear.app（2019-）与 2020 后 SaaS 模仿潮。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/linear-style/linear-style-1.jpg",
     "page": "https://geekdaxue.co/read/yoyo24777@vst2c1/bdedcaec-5441-4b3d-9ca6-32f0d7563c02",
     "caption": "Linear官网“更好的产品构建方式”首页（极客文档·少数派专栏）"
    },
    {
     "img": "../assets/cases/linear-style/linear-style-2.jpg",
     "page": "https://geekdaxue.co/read/yoyo24777@vst2c1/bdedcaec-5441-4b3d-9ca6-32f0d7563c02",
     "caption": "Linear Insights产品页暗色渐变风格（极客文档·少数派专栏）"
    },
    {
     "img": "../assets/cases/linear-style/linear-style-3.jpg",
     "page": "https://geekdaxue.co/read/yoyo24777@vst2c1/bdedcaec-5441-4b3d-9ca6-32f0d7563c02",
     "caption": "Linear应用深色任务界面（极客文档·少数派专栏）"
    }
   ],
   "references": [
    {
     "title": "Linear官网",
     "url": "https://linear.app/",
     "type": "official"
    },
    {
     "title": "Linear Method（官方方法论）",
     "url": "https://linear.app/method",
     "type": "official"
    }
   ],
   "color_variants": [
    {
     "name": "亮色",
     "colors": [
      {
       "h": "#F7F8F8",
       "name": "浅灰白",
       "use": "底"
      },
      {
       "h": "#FFFFFF",
       "name": "白",
       "use": "卡面"
      },
      {
       "h": "#5E6AD2",
       "name": "Linear 紫蓝",
       "use": "主色"
      }
     ]
    }
   ],
   "resources": [
    {
     "name": "Linear Template Next.js 落地页",
     "url": "https://github.com/Dhruv7Tripathi/linear-template",
     "type": "模板"
    },
    {
     "name": "Linear Landing Page 克隆模板",
     "url": "https://github.com/anoopraju31/linear-landing-page",
     "type": "模板"
    }
   ]
  },
  {
   "id": "vercel-geist",
   "zh": "Vercel Geist",
   "en": "Vercel Geist",
   "family": "reference",
   "era": "2020",
   "mode": "dark",
   "tags": [
    "高对比",
    "等宽字",
    "无阴影",
    "大量留白"
   ],
   "summary": "极简黑白加一个三角：纯黑白灰、Geist 字体族、几何三角 logo——Vercel 把「部署」做成了性冷淡高级感的代名词。前端圈的身份图腾。",
   "one": "Vercel Geist：黑白灰加一个三角形——部署界面的性冷淡图腾。",
   "cover": {
    "t": "vercel",
    "bg": "#000000",
    "fg": "#FFFFFF",
    "ac": "#FFFFFF",
    "x2": "#FFFFFF"
   },
   "visual": "纯黑底白色三角 logo，一行等宽小字「▲ DEPLOY」，一条半透白线——全部内容。",
   "origin": "Vercel（前身 ZEIT）2020 年发布 Geist 设计系统（字体/UI/图标三件套开源）；Next.js 生态加持使其成为前端圈审美关键词。",
   "confuse": [
    {
     "id": "monochrome",
     "txt": "同黑白纪律；Geist 是有完整组件系统的工程化版本"
    }
   ],
   "structure": "黑白极简布局：黑底白字白三角；1px #333 边框分区；无影。",
   "fonts": "Geist Sans（紧字距）+ Geist Mono。",
   "colors": [
    {
     "h": "#000000",
     "name": "纯黑",
     "use": "底"
    },
    {
     "h": "#FFFFFF",
     "name": "纯白",
     "use": "字与三角"
    },
    {
     "h": "#333333",
     "name": "边框灰",
     "use": "分区线"
    }
   ],
   "colorNote": "严格黑白灰；状态色只在语义出现。",
   "type": "紧凑无衬线与等宽混排；大写小标签。",
   "motion": "几乎无；hover 变灰即止。",
   "donts": "不要彩色大面积、不要大圆角、不要阴影。",
   "material": "几何三角、细边框。",
   "best_for": [
    "部署平台",
    "开发者品牌",
    "极简工具"
   ],
   "avoid_for": [
    "亲子",
    "娱乐"
   ],
   "fp": {
    "圆角": "6px",
    "阴影": "无",
    "色数": "黑白灰",
    "字体": "Geist 系",
    "三角": "图腾",
    "密度": "低"
   },
   "prompt": "用 Vercel Geist 风格设计：纯黑底 #000000 白色三角图腾，Geist Sans 紧字距 + Geist Mono 等宽，1px #333 边框分区，无阴影无彩色；hover 变灰即止。部署界面的性冷淡图腾。",
   "source": "ref",
   "lineage": "vercel.com/geist；ZEIT 三角史。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/vercel-geist/vercel-geist-1.jpg",
     "page": "https://www.cnblogs.com/zktww/p/18822514",
     "caption": "Vercel控制台导入仓库界面，Geist极简黑白（博客园）"
    },
    {
     "img": "../assets/cases/vercel-geist/vercel-geist-2.jpg",
     "page": "https://blog.csdn.net/juemuren444/article/details/127585333",
     "caption": "Vercel项目设置界面（CSDN博客）"
    },
    {
     "img": "../assets/cases/vercel-geist/vercel-geist-3.jpg",
     "page": "https://blog.csdn.net/hoaxxcj/article/details/136206503",
     "caption": "Vercel V0 AI生成界面（CSDN博客）"
    }
   ],
   "references": [
    {
     "title": "Geist — Vercel设计系统（官方）",
     "url": "https://vercel.com/geist/introduction",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Geist 设计系统（官方）",
     "url": "https://vercel.com/geist/introduction",
     "type": "组件库"
    },
    {
     "name": "Geist 字体 npm 包",
     "url": "https://www.npmjs.com/package/geist",
     "type": "字体"
    }
   ],
   "color_variants": [
    {
     "name": "Geist 蓝色阶 100-1000（Vercel Geist 官方 Colors 文档色板）",
     "colors": [
      {
       "h": "#F0F7FF",
       "name": "blue-100",
       "use": "最浅底"
      },
      {
       "h": "#EAF4FF",
       "name": "blue-200",
       "use": "浅底"
      },
      {
       "h": "#E0EFFF",
       "name": "blue-300",
       "use": "组件底"
      },
      {
       "h": "#CCE7FF",
       "name": "blue-400",
       "use": "边框/浅强调"
      },
      {
       "h": "#97CCFF",
       "name": "blue-500",
       "use": "浅强调"
      },
      {
       "h": "#51AEFF",
       "name": "blue-600",
       "use": "中强调"
      },
      {
       "h": "#0070F7",
       "name": "blue-700",
       "use": "主强调/链接"
      },
      {
       "h": "#005EDC",
       "name": "blue-800",
       "use": "深强调/悬停"
      },
      {
       "h": "#0064E2",
       "name": "blue-900",
       "use": "深强调"
      },
      {
       "h": "#002453",
       "name": "blue-1000",
       "use": "最深/深文本"
      }
     ],
     "src": "official"
    },
    {
     "name": "Geist 各色阶 700 号核心强调色（Vercel Geist 官方 Colors 文档色板）",
     "colors": [
      {
       "h": "#0070F7",
       "name": "blue-700",
       "use": "品牌蓝强调"
      },
      {
       "h": "#FC0035",
       "name": "red-700",
       "use": "错误/警示"
      },
      {
       "h": "#FFB200",
       "name": "amber-700",
       "use": "警告/琥珀"
      },
      {
       "h": "#28A948",
       "name": "green-700",
       "use": "成功"
      },
      {
       "h": "#00A694",
       "name": "teal-700",
       "use": "辅助青绿"
      },
      {
       "h": "#9F00F4",
       "name": "purple-700",
       "use": "辅助紫"
      },
      {
       "h": "#F22782",
       "name": "pink-700",
       "use": "辅助粉"
      }
     ],
     "src": "official"
    }
   ]
  },
  {
   "id": "shadcn",
   "zh": "shadcn/ui",
   "en": "shadcn/ui",
   "family": "reference",
   "era": "2023",
   "mode": "both",
   "tags": [
    "无阴影",
    "直角",
    "低饱和",
    "等宽字"
   ],
   "summary": "不是组件库是「复制粘贴的代码集」：Radix 无障碍内核 + Tailwind 原子样式 + 你自己的代码——2023 年起 React 圈的默认审美。",
   "one": "shadcn/ui：设计系统变成你自己的代码——黑白灰，加一个 accent。",
   "cover": {
    "t": "minimal",
    "bg": "#FFFFFF",
    "fg": "#09090B",
    "ac": "#09090B",
    "x2": "#09090B"
   },
   "visual": "纯白底：黑字黑按钮（8px 圆角）、细边框卡片、等宽 kbd 键帽——Tailwind 默认灰阶的一切。",
   "origin": "shadcn 2023 年 1 月发布：反 npm 模式（代码复制进项目）；基于 Radix UI + Tailwind CSS，两年 GitHub 70k+ star。",
   "confuse": [
    {
     "id": "vercel-geist",
     "txt": "同黑白气质：shadcn 是代码分发模式，Geist 是品牌系统"
    }
   ],
   "structure": "Tailwind 约定：4px 基数、1px 边框、radius 8px；组件即代码可改。",
   "fonts": "Inter + JetBrains Mono。",
   "colors": [
    {
     "h": "#09090B",
     "name": "zinc-950",
     "use": "主字主按钮"
    },
    {
     "h": "#FFFFFF",
     "name": "白",
     "use": "底"
    },
    {
     "h": "#E4E4E7",
     "name": "zinc-200",
     "use": "边框"
    }
   ],
   "colorNote": "Tailwind zinc 灰阶 + HSL 主题变量一键换肤。",
   "type": "14px 正文；text-sm 界面字；kbd 等宽。",
   "motion": "微过渡。",
   "donts": "不要重阴影、不要默认蓝。",
   "material": "lucide-react 图标。",
   "best_for": [
    "React 应用",
    "SaaS 内部工具",
    "独立开发者"
   ],
   "avoid_for": [
    "非 React 栈"
   ],
   "fp": {
    "圆角": "8px",
    "阴影": "无（边框为主）",
    "色数": "灰阶+accent",
    "代码": "复制即用",
    "密度": "紧凑"
   },
   "prompt": "用 shadcn/ui 风格设计：白底 zinc 灰阶（#09090B 主字、#E4E4E7 边框），8px 圆角 1px 边框无阴影卡片按钮，Inter + JetBrains Mono kbd，accent 一键换肤；微过渡。设计系统就是你自己的代码。",
   "source": "ref",
   "lineage": "官方 ui.shadcn.com；2023 发布。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/shadcn/shadcn-1.jpg",
     "page": "https://next.jqueryscript.net/shadcn-ui/admin-dashboard-shadcn-ui/",
     "caption": "shadcn/ui深色管理后台仪表盘（jQueryScript，外链403仅存本地）"
    },
    {
     "img": "../assets/cases/shadcn/shadcn-2.jpg",
     "page": "https://next.jqueryscript.net/shadcn-ui/dashboard-template-components-pages/",
     "caption": "shadcn/ui组件仪表盘模板（jQueryScript，外链403仅存本地）"
    },
    {
     "img": "../assets/cases/shadcn/shadcn-3.jpg",
     "page": "https://www.creative-tim.com/templates/shadcn-ui",
     "caption": "Material shadcn/vue仪表盘模板（Creative Tim）"
    }
   ],
   "references": [
    {
     "title": "shadcn/ui 官方文档",
     "url": "https://ui.shadcn.com/",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "shadcn/ui 组件库（复制粘贴制）",
     "url": "https://ui.shadcn.com/",
     "type": "组件库"
    },
    {
     "name": "shadcn/ui 主题编辑器",
     "url": "https://ui.shadcn.com/themes",
     "type": "工具"
    }
   ],
   "color_variants": [
    {
     "name": "暗色 zinc",
     "colors": [
      {
       "h": "#09090B",
       "name": "zinc-950",
       "use": "底"
      },
      {
       "h": "#18181B",
       "name": "zinc-900",
       "use": "卡面"
      },
      {
       "h": "#FAFAFA",
       "name": "zinc-50",
       "use": "主文字"
      }
     ]
    }
   ]
  },
  {
   "id": "stripe",
   "zh": "Stripe 风",
   "en": "Stripe Style",
   "family": "reference",
   "era": "2016",
   "mode": "light",
   "tags": [
    "渐变",
    "网格",
    "大量留白"
   ],
   "summary": "支付公司的审美逆袭：顶部渐变光带、网格背景、精炼的文档排版——2016 年 Stripe 把「金融科技也可以好看」变成共识。SaaS 官网被它统治了十年。",
   "one": "Stripe 风：顶部一条渐变极光带——支付公司教会全行业什么叫好看。",
   "cover": {
    "t": "aurora",
    "bg": "#0A2540",
    "fg": "#00D4FF",
    "ac": "#635BFF",
    "x2": "#00D4FF"
   },
   "visual": "深蓝底上青紫渐变光带斜向流动，白色网格线条，一枚简洁按钮——文档级排版。",
   "origin": "Stripe 2016 前后官网改版确立：mesh 渐变顶带 + 网格背景 + 极致文档排版体系；「Stripe-style gradient」成为 CSS 圈专有名词。",
   "confuse": [
    {
     "id": "aurora",
     "txt": "极光渐变是它的核心手法之一；Stripe 风还包括网格底与文档排版体系"
    }
   ],
   "structure": "渐变顶带 + 网格背景 + 三栏文档排版；代码示例卡是主角。",
   "fonts": "Sohne（定制）/ Inter；代码等宽。",
   "colors": [
    {
     "h": "#0A2540",
     "name": "深蓝",
     "use": "文字与底"
    },
    {
     "h": "#635BFF",
     "name": "blurple",
     "use": "渐变起"
    },
    {
     "h": "#00D4FF",
     "name": "cyan",
     "use": "渐变终"
    }
   ],
   "colorNote": "深蓝白为体，渐变只在顶带与按钮；文档区纯白。",
   "type": "文档排版标杆：层级清晰行距宽；代码块一等公民。",
   "motion": "渐变缓慢流动；滚动揭示。",
   "donts": "不要把渐变用到正文区。",
   "material": "网格 SVG、渐变 mesh、代码卡。",
   "best_for": [
    "开发者产品官网",
    "API 文档",
    "金融科技"
   ],
   "avoid_for": [
    "游戏娱乐"
   ],
   "fp": {
    "圆角": "6px",
    "阴影": "淡",
    "色数": "深蓝+渐变带",
    "渐变": "顶带签名",
    "文档": "标杆",
    "密度": "中"
   },
   "prompt": "用 Stripe 风格设计：深蓝 #0A2540 底顶部多色渐变光带（#635BFF→#00D4FF 斜向流动），网格背景线，纯白文档区三栏排版，代码块一等公民；渐变缓慢流动。支付公司教会全行业什么叫好看。",
   "source": "ref",
   "lineage": "stripe.com 2016 改版脉络。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "mobile"
   ],
   "case_images": [
    {
     "img": "../assets/cases/stripe/stripe-1.jpg",
     "page": "https://docs.stripe.com/stripe-apps/design",
     "caption": "Stripe官方文档中的应用界面设计（Stripe Docs）"
    },
    {
     "img": "../assets/cases/stripe/stripe-2.jpg",
     "page": "https://www.gomahamaya.com/best-stripe-payment-gateway-plugin-wordpress/",
     "caption": "Stripe支付仪表盘界面（Gomahamaya）"
    },
    {
     "img": "../assets/cases/stripe/stripe-3.jpg",
     "page": "https://docs.stripe.com/payments/accept-a-payment?payment-ui=mobile&platform=android",
     "caption": "Stripe移动端支付UI流程（Stripe Docs）"
    }
   ],
   "references": [
    {
     "title": "Stripe支付流程（CSDN）",
     "url": "https://blog.csdn.net/qq_24884955/article/details/86689626",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Stripe Elements 支付组件",
     "url": "https://docs.stripe.com/payments/elements",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "carbon",
   "zh": "IBM Carbon",
   "en": "IBM Carbon",
   "family": "reference",
   "era": "2019",
   "mode": "both",
   "tags": [
    "网格",
    "直角",
    "低饱和"
   ],
   "summary": "IBM 的企业系统：2×2 网格圣经、IBM Plex 字体、蓝黑配色的工程严谨——百年企业把自己重构成一套可计算的秩序。",
   "one": "IBM Carbon：2×2 网格是圣经——百年 IBM 的可计算秩序。",
   "cover": {
    "t": "dash",
    "bg": "#F4F4F4",
    "fg": "#161616",
    "ac": "#0F62FE",
    "x2": "#FFFFFF"
   },
   "visual": "IBM 灰底黑字卡片：IBM 蓝 #0F62FE 按钮、Plex 字体标题、直角直线的绝对秩序。",
   "origin": "IBM Design Language（2012）→ Carbon Design System（2019 开源 carbon.design）；IBM Plex 字体（2017）专属；64 色板网格化色彩系统是行业参考。",
   "confuse": [
    {
     "id": "ant-design",
     "txt": "同赛道：Carbon 网格纪律更严（2×2）、字重更工程"
    }
   ],
   "structure": "2×2 网格（间距 8 倍数纪律）；直角容器；图标 32px 网格。",
   "fonts": "IBM Plex Sans/Serif/Mono 全家桶。",
   "colors": [
    {
     "h": "#0F62FE",
     "name": "IBM 蓝",
     "use": "主操作"
    },
    {
     "h": "#F4F4F4",
     "name": "Gray 10",
     "use": "底"
    },
    {
     "h": "#161616",
     "name": "Gray 100",
     "use": "文字"
    }
   ],
   "colorNote": "64 色板 + 语义 token；灰阶 10 档命名。",
   "type": "Plex 排版梯；大字可变。",
   "motion": "生产性动效（不做装饰）。",
   "donts": "不要脱离 2×2 网格。",
   "material": "Carbon 图标。",
   "best_for": [
    "企业级 IBM 生态",
    "大型 B 端",
    "数据平台"
   ],
   "avoid_for": [
    "轻快 C 端"
   ],
   "fp": {
    "圆角": "0",
    "阴影": "轻",
    "色数": "64 色板",
    "网格": "2×2 圣经",
    "密度": "可计算"
   },
   "prompt": "用 IBM Carbon 风格设计：#F4F4F4 底直角容器、IBM 蓝 #0F62FE 主操作、IBM Plex 全家桶、2×2 网格纪律；64 色板语义 token；生产性动效不装饰。百年企业的可计算秩序。",
   "source": "ref",
   "lineage": "官方 carbon.design；IBM 2019 开源。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/carbon/carbon-1.jpg",
     "page": "https://motiff.com/design-system-wiki/design-systems-overview/carbon-design-system-overview-ibm-framework-consistent-scalable-ui-ux",
     "caption": "IBM Carbon设计系统的IBM产品仪表盘集（Motiff设计系统维基）"
    },
    {
     "img": "../assets/cases/carbon/carbon-2.jpg",
     "page": "https://motiff.com/design-system-wiki/design-systems-overview/carbon-design-system-overview-ibm-framework-consistent-scalable-ui-ux",
     "caption": "Carbon Components组件概览（Motiff设计系统维基）"
    },
    {
     "img": "../assets/cases/carbon/carbon-3.jpg",
     "page": "https://design.gothe.se/category/design-portfolio/ibmdesign/",
     "caption": "Carbon风格的IBM企业数据仪表盘（DESIGN.GOTHE.SE）"
    }
   ],
   "references": [
    {
     "title": "Carbon Design System（UI Guideline）",
     "url": "https://www.uiguideline.com/systems/carbon-design-system",
     "type": "article"
    },
    {
     "title": "Carbon Design System UI Kit（UI Store Design）",
     "url": "https://www.uistore.design/items/carbon-design-system/",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Carbon Design System 官网",
     "url": "https://carbondesignsystem.com/",
     "type": "组件库"
    },
    {
     "name": "Carbon Components（GitHub 开源）",
     "url": "https://github.com/carbon-design-system/carbon",
     "type": "组件库"
    }
   ],
   "color_variants": [
    {
     "name": "Carbon v10 灰阶 9 档（IBM Carbon 官方 v10 色彩规范页色板）",
     "colors": [
      {
       "h": "#F4F4F4",
       "name": "Gray 10",
       "use": "最浅底"
      },
      {
       "h": "#E0E0E0",
       "name": "Gray 20",
       "use": "浅底"
      },
      {
       "h": "#C6C6C6",
       "name": "Gray 30",
       "use": "边框"
      },
      {
       "h": "#8D8D8D",
       "name": "Gray 50",
       "use": "辅助文本"
      },
      {
       "h": "#6F6F6F",
       "name": "Gray 60",
       "use": "次级文本"
      },
      {
       "h": "#525252",
       "name": "Gray 70",
       "use": "深次级"
      },
      {
       "h": "#393939",
       "name": "Gray 80",
       "use": "深灰面"
      },
      {
       "h": "#262626",
       "name": "Gray 90",
       "use": "暗色底"
      },
      {
       "h": "#161616",
       "name": "Gray 100",
       "use": "最深底"
      }
     ],
     "src": "official"
    },
    {
     "name": "Carbon v10 蓝 90 阶加语义色（官方 v10 色彩规范页色板）",
     "colors": [
      {
       "h": "#EDF5FF",
       "name": "Blue 10",
       "use": "选中浅底"
      },
      {
       "h": "#D0E2FF",
       "name": "Blue 20",
       "use": "浅底"
      },
      {
       "h": "#A6C8FF",
       "name": "Blue 30",
       "use": "边框蓝"
      },
      {
       "h": "#78A9FF",
       "name": "Blue 40",
       "use": "悬停浅"
      },
      {
       "h": "#4589FF",
       "name": "Blue 50",
       "use": "支持色（白底）"
      },
      {
       "h": "#0F62FE",
       "name": "Blue 60",
       "use": "主操作"
      },
      {
       "h": "#0353E9",
       "name": "Blue 70",
       "use": "悬停主"
      },
      {
       "h": "#0043CE",
       "name": "Blue 80",
       "use": "按下主"
      },
      {
       "h": "#002D9C",
       "name": "Blue 90",
       "use": "深蓝底"
      },
      {
       "h": "#42BE65",
       "name": "Green 50",
       "use": "成功/在线"
      },
      {
       "h": "#198038",
       "name": "Green 70",
       "use": "成功深"
      },
      {
       "h": "#F1C21B",
       "name": "Yellow 30",
       "use": "警告黄"
      },
      {
       "h": "#DA1E28",
       "name": "Red 60",
       "use": "错误/危险"
      },
      {
       "h": "#8A3FFC",
       "name": "Purple 60",
       "use": "信息紫"
      }
     ],
     "src": "official"
    }
   ]
  },
  {
   "id": "polaris",
   "zh": "Polaris",
   "en": "Shopify Polaris",
   "family": "reference",
   "era": "2017",
   "mode": "light",
   "tags": [
    "小圆角",
    "网格",
    "低饱和"
   ],
   "summary": "Shopify 的商家工具语言：墨绿品牌色、温和排版、为「不会设计的商家」兜底的强约束——电商后台的温柔范式。",
   "one": "Polaris：墨绿加暖白——给不会设计的商家兜底的温柔后台。",
   "cover": {
    "t": "dash",
    "bg": "#F1F1F1",
    "fg": "#303030",
    "ac": "#008060",
    "x2": "#FFFFFF"
   },
   "visual": "浅灰底白卡片：墨绿 #008060 主按钮、Polaris 表格与导航、温和的圆角与阴影。",
   "origin": "Shopify 2017 开源 polaris.shopify.com；伴随 Shopify Admin 与 App 生态强制使用。其文案规范（content guidelines）与组件规范同级。",
   "confuse": [
    {
     "id": "ant-design",
     "txt": "同赛道：Polaris 墨绿更温和，文案规范是独门"
    }
   ],
   "structure": "Admin 框架：顶导航+卡片 Page；圆角 8px；间距 base 16px。",
   "fonts": "Inter。",
   "colors": [
    {
     "h": "#008060",
     "name": "Shopify 墨绿",
     "use": "主操作"
    },
    {
     "h": "#F1F1F1",
     "name": "底灰",
     "use": "页面"
    }
   ],
   "colorNote": "墨绿主色+中性阶；语义色齐全。",
   "type": "标题 20px；正文 13-14px；文案语气友好规范。",
   "motion": "柔和 0.2s。",
   "donts": "不要刺眼色。",
   "material": "Polaris 图标。",
   "best_for": [
    "电商后台",
    "商家工具",
    "SaaS Admin"
   ],
   "avoid_for": [
    "娱乐"
   ],
   "fp": {
    "圆角": "8px",
    "阴影": "轻",
    "色数": "墨绿+中性",
    "文案": "友好规范",
    "密度": "舒适"
   },
   "prompt": "用 Shopify Polaris 风格设计：#F1F1F1 底白卡片、墨绿 #008060 主按钮、8px 圆角温和阴影、Inter 排版 + 友好文案语气；0.2s 柔和动效。给不会设计的商家兜底的后台。",
   "source": "ref",
   "lineage": "官方 polaris.shopify.com；2017 开源。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/polaris/polaris-1.jpg",
     "page": "https://www.uxlib.net/content/resources/design-system-res.html",
     "caption": "Shopify Polaris设计系统官方页面（UXLib）"
    },
    {
     "img": "../assets/cases/polaris/polaris-2.jpg",
     "page": "https://www.idcspy.com/13315.html",
     "caption": "Shopify后台（Polaris）入驻引导界面（美国主机侦探）"
    },
    {
     "img": "../assets/cases/polaris/polaris-3.jpg",
     "page": "https://www.kehan.cc/7276.html",
     "caption": "Shopify后台订单管理界面（可汗网）"
    }
   ],
   "references": [
    {
     "title": "Polaris（Shopify官方设计系统）",
     "url": "https://polaris.shopify.com/",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Shopify Polaris 设计系统",
     "url": "https://polaris.shopify.com/",
     "type": "组件库"
    }
   ],
   "color_variants": [
    {
     "name": "全局色板 12 色相基色（Polaris 全局色板，官方 @shopify/polaris-tokens token 数据）",
     "colors": [
      {
       "h": "#DFE3E8",
       "name": "Sky 天空灰蓝",
       "use": "中性底/分隔"
      },
      {
       "h": "#212B36",
       "name": "Ink 墨黑",
       "use": "主文本"
      },
      {
       "h": "#007ACE",
       "name": "Blue 品牌蓝",
       "use": "主操作/链接"
      },
      {
       "h": "#5C6AC4",
       "name": "Indigo 靛蓝",
       "use": "品牌强调"
      },
      {
       "h": "#9C6ADE",
       "name": "Purple 紫",
       "use": "辅助强调"
      },
      {
       "h": "#47C1BF",
       "name": "Teal 青绿",
       "use": "信息状态"
      },
      {
       "h": "#50B83C",
       "name": "Green 绿",
       "use": "成功状态"
      },
      {
       "h": "#EEC200",
       "name": "Yellow 黄",
       "use": "注意状态"
      },
      {
       "h": "#F49342",
       "name": "Orange 橙",
       "use": "警示状态"
      },
      {
       "h": "#DE3618",
       "name": "Red 红",
       "use": "危险/错误"
      },
      {
       "h": "#000000",
       "name": "Black 黑",
       "use": "纯黑"
      },
      {
       "h": "#FFFFFF",
       "name": "White 白",
       "use": "页面底"
      }
     ],
     "src": "official"
    },
    {
     "name": "Blue 品牌蓝完整明暗阶（Polaris 全局色板蓝色族，官方 token 数据）",
     "colors": [
      {
       "h": "#EBF5FA",
       "name": "blue-lighter",
       "use": "最浅底"
      },
      {
       "h": "#B4E1FA",
       "name": "blue-light",
       "use": "浅底/选中"
      },
      {
       "h": "#007ACE",
       "name": "blue（基色）",
       "use": "品牌主色"
      },
      {
       "h": "#084E8A",
       "name": "blue-dark",
       "use": "深色状态"
      },
      {
       "h": "#001429",
       "name": "blue-darker",
       "use": "最深底"
      },
      {
       "h": "#3E4E57",
       "name": "blue-text",
       "use": "蓝底上的可读文本"
      }
     ],
     "src": "official"
    }
   ]
  },
  {
   "id": "atlassian-design",
   "zh": "Atlassian 设计",
   "en": "Atlassian Design System",
   "family": "reference",
   "era": "2016",
   "mode": "light",
   "tags": [
    "小圆角",
    "网格",
    "低饱和"
   ],
   "summary": "Jira/Confluence 的语言：Atlassian 蓝、信息密集的表格文化、为「复杂工作流」服务的克制——企业协作的硬核务实。",
   "one": "Atlassian：Jira 蓝加密集表格——复杂工作流里的硬核务实。",
   "cover": {
    "t": "dash",
    "bg": "#F4F5F7",
    "fg": "#172B4D",
    "ac": "#0052CC",
    "x2": "#FFFFFF"
   },
   "visual": "浅灰底白卡片：Atlassian 蓝 #0052CC 主按钮、密集表格与看板、深海军蓝标题。",
   "origin": "Atlassian 2016 年整合 Atlaskit 与设计指南为 atlassian.design；Jira（2002-）产品语言沉淀。",
   "confuse": [
    {
     "id": "carbon",
     "txt": "同为 B 端硬核：Atlassian 表格文化更密；Carbon 网格仪式更重"
    }
   ],
   "structure": "密集表格与看板（拖拽卡）；顶栏+侧栏+主区；信息密度高。",
   "fonts": "system-ui + Charlie Display（定制展示体）。",
   "colors": [
    {
     "h": "#0052CC",
     "name": "Atlassian 蓝",
     "use": "主操作"
    },
    {
     "h": "#F4F5F7",
     "name": "底灰",
     "use": "中性面"
    },
    {
     "h": "#172B4D",
     "name": "海军蓝",
     "use": "标题"
    }
   ],
   "colorNote": "N 系列 17 灰阶 + 品牌蓝；Lozenge 状态签。",
   "type": "14px 密集正文；表格数字右对齐。",
   "motion": "120ms 快速；拖拽物理。",
   "donts": "不要装饰性动画。",
   "material": "@atlaskit/icons。",
   "best_for": [
    "项目管理",
    "企业协作",
    "开发者平台"
   ],
   "avoid_for": [
    "轻消费"
   ],
   "fp": {
    "圆角": "3px",
    "阴影": "轻",
    "色数": "N 灰阶+蓝",
    "表格": "密集文化",
    "密度": "高"
   },
   "prompt": "用 Atlassian 设计风格设计：#F4F5F7 底白卡片、Atlassian 蓝 #0052CC 主操作、N 灰阶、密集表格与看板拖拽、海军蓝 #172B4D 标题；120ms 快速动效。复杂工作流里的硬核务实。",
   "source": "ref",
   "lineage": "官方 atlassian.design；2016 整合。",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "case_images": [
    {
     "img": "../assets/cases/atlassian-design/atlassian-design-1.jpg",
     "page": "https://www.uxpin.com/studio/blog/atlassian-design-system-creating-design-harmony-scale/",
     "caption": "Jira看板界面，Atlassian设计体系（UXPin，外链308仅存本地）"
    },
    {
     "img": "../assets/cases/atlassian-design/atlassian-design-2.jpg",
     "page": "https://atlassian.design/whats-new/atlassian-ui-refresh-updates",
     "caption": "Atlassian官方Jira新UI样式截图（atlassian.design）"
    },
    {
     "img": "../assets/cases/atlassian-design/atlassian-design-3.jpg",
     "page": "https://support.atlassian.com/navigation/docs/what-is-the-new-navigation-in-jira/",
     "caption": "Jira新导航官方功能页（Atlassian支持）"
    }
   ],
   "references": [
    {
     "title": "Atlassian Design System（官方）",
     "url": "https://atlassian.design/",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Atlassian Design System 官网",
     "url": "https://atlassian.design/",
     "type": "组件库"
    },
    {
     "name": "Atlaskit 组件库",
     "url": "https://atlassian.design/components/",
     "type": "组件库"
    }
   ]
  },
  {
   "id": "figma-style",
   "zh": "Figma 风",
   "en": "Figma Style",
   "family": "reference",
   "era": "2016",
   "mode": "both",
   "tags": [
    "几何",
    "高饱和",
    "网格"
   ],
   "summary": "设计工具自己的设计：多彩几何 logo、暗色画布上的亮色选中框、无限缩放的丝滑——「让设计工具看起来像设计过的」的当代标杆。",
   "one": "Figma 风：暗画布上亮色选中框——设计工具终于长得像设计过的。",
   "cover": {
    "t": "figma",
    "bg": "#1E1E1E",
    "fg": "#E8E8E8",
    "ac": "#A259FF",
    "x2": "#A259FF"
   },
   "visual": "暗灰画布上 Figma 五彩 logo 几何件，旁边亮色选择框与锚点，等宽小字坐标。",
   "origin": "Figma（2016-）产品 UI 与五色几何品牌（源自 boolean 运算叙事）成为设计工具审美标杆；FigJam/auto layout 语汇反向影响设计教育。",
   "confuse": [
    {
     "id": "sketch-adjacent",
     "txt": "Sketch 是前代对手：Figma 以协作与网页化胜出"
    }
   ],
   "structure": "画布思维：暗灰画布 + 图层左栏 + 属性右栏 + 工具栏；选中框 2px 品牌色+锚点方块。",
   "fonts": "Inter（Figma 定制版）。",
   "colors": [
    {
     "h": "#A259FF",
     "name": "Figma 紫",
     "use": "品牌"
    },
    {
     "h": "#1E1E1E",
     "name": "画布灰",
     "use": "底"
    },
    {
     "h": "#0ACF83",
     "name": "协作绿",
     "use": "光标"
    }
   ],
   "colorNote": "画布深灰 + 多彩品牌几何；协作光标每人一色。",
   "type": "11-12px 紧凑 UI 字；面板数值等宽。",
   "motion": "无限缩放丝滑、光标实时、auto layout 呼吸。",
   "donts": "不要亮色画布。",
   "material": "几何 logo 件、锚点、协作光标。",
   "best_for": [
    "设计工具",
    "协作产品",
    "创意软件"
   ],
   "avoid_for": [
    "阅读产品"
   ],
   "fp": {
    "圆角": "2-4px",
    "阴影": "画布投影",
    "色数": "画布灰+多彩",
    "选中框": "2px 签名",
    "密度": "工具级"
   },
   "prompt": "用 Figma 风格设计：暗灰画布 #1E1E1E 上五彩几何 logo 件（红橙紫蓝绿），亮色选中框带四角锚点，等宽坐标小字，三栏工具布局；无限缩放丝滑与协作光标。设计工具终于长得像设计过的。",
   "source": "ref",
   "lineage": "figma.com 2016- 产品语言。",
   "gui_tier": "main",
   "platforms": [
    "web"
   ],
   "case_images": [
    {
     "img": "../assets/cases/figma-style/figma-style-1.jpg",
     "page": "https://blog.csdn.net/qq_46123200/article/details/154410338",
     "caption": "Figma编辑器与开发工具链界面（CSDN博客）"
    },
    {
     "img": "../assets/cases/figma-style/figma-style-2.jpg",
     "page": "https://pixso.cn/designskills/what-is-the-use-of-figma-software/",
     "caption": "Figma软件界面与功能分区（Pixso）"
    },
    {
     "img": "../assets/cases/figma-style/figma-style-3.jpg",
     "page": "https://www.oschina.net/news/299407/figma-ai-tools-app-redesign-slides",
     "caption": "Figma AI与Slides发布界面（OSCHINA）"
    }
   ],
   "references": [
    {
     "title": "Figma官网",
     "url": "https://www.figma.com/",
     "type": "official"
    },
    {
     "title": "Figma是干什么用的？Figma使用教程（墨刀）",
     "url": "https://modao.cc/ad/blog/figma-features.html",
     "type": "article"
    }
   ],
   "resources": [
    {
     "name": "Figma 官网",
     "url": "https://www.figma.com/",
     "type": "工具"
    }
   ]
  },
  {
   "id": "element-plus",
   "zh": "Element Plus",
   "en": "Element Plus",
   "family": "reference",
   "era": "2021-",
   "mode": "component-system",
   "source": "ref",
   "gui_tier": "main",
   "platforms": [
    "web",
    "web-admin"
   ],
   "tags": [
    "栅格",
    "大量留白",
    "无阴影",
    "低饱和"
   ],
   "summary": "Element Plus：Element UI 的 Vue 3 重制版——饿了么系中后台的桌面端默认脸，#409EFF 主蓝、4px 圆角、表单表格密排。",
   "one": "把 Vue 生态的中后台做成了流水线——你只管拼表单和表格。",
   "feel": "规整、工业、可预期——像一辆永远准点的班车。",
   "visual": "白底灰框的桌面后台：#409EFF 主蓝按钮、4px 圆角、浅灰分隔线；表单与表格是绝对主角，组件密度高但秩序井然。",
   "origin": "饿了么前端团队 2016 年推出 Element（Vue 2），2021 年随 Vue 3 重制为 Element Plus；中文世界装机量最大的组件体系。",
   "structure": "左侧导航 + 顶栏 + 标签页缓存 + 内容卡片区；表单用栅格分栏，列表页=筛选区+表格+分页三段式。",
   "fonts": "Helvetica Neue / Arial / PingFang SC / Microsoft YaHei——系统字体栈，正文 14px，标题加粗不加族。",
   "colors": [
    {
     "h": "#409EFF",
     "name": "品牌蓝",
     "use": "主按钮/链接/选中"
    },
    {
     "h": "#ECF5FF",
     "name": "浅蓝",
     "use": "选中底"
    },
    {
     "h": "#F5F7FA",
     "name": "底灰",
     "use": "页面底与禁用"
    },
    {
     "h": "#303133",
     "name": "主文字",
     "use": "标题正文"
    },
    {
     "h": "#67C23A",
     "name": "成功绿",
     "use": "状态"
    },
    {
     "h": "#E6A23C",
     "name": "警告橙",
     "use": "状态"
    },
    {
     "h": "#F56C6C",
     "name": "危险红",
     "use": "状态"
    }
   ],
   "colorNote": "语义色四件套（success/warning/danger/info）是体系招牌；主蓝只给主按钮与链接，出现第二次即贬值。",
   "color_variants": [
    {
     "name": "暗色主题",
     "src": "doc",
     "colors": [
      {
       "h": "#141414",
       "name": "碳黑",
       "use": "底"
      },
      {
       "h": "#1D1E1F",
       "name": "深灰",
       "use": "卡面"
      },
      {
       "h": "#409EFF",
       "name": "品牌蓝",
       "use": "主色"
      },
      {
       "h": "#E5EAF3",
       "name": "暗色文字",
       "use": "主文字"
      }
     ]
    }
   ],
   "type": "标题 20px 加粗、正文 14px、辅助 12px；数字与英文用系统栈；表格内 12-13px。",
   "motion": "0.2-0.3s 缓入缓出；下拉/弹层 fade+scale；不要花哨转场。",
   "donts": "不要超过一个主色；不要自定义圆角；不要在表格里塞装饰插画；不要移动端布局。",
   "material": "浅灰分隔线、极浅阴影、无边框输入框——组件自带质感，页面不加装饰。",
   "best_for": [
    "中后台管理系统",
    "B 端 SaaS",
    "数据表格类产品",
    "企业内部工具"
   ],
   "avoid_for": [
    "品牌官网",
    "营销落地页",
    "儿童产品"
   ],
   "fp": {
    "圆角": "4px",
    "阴影": "极浅",
    "色数": "语义四色+中性",
    "密度": "高",
    "组件": "表格/表单"
   },
   "prompt": "【定位】用 Element Plus 风格设计：Vue 生态中后台的默认脸——规整、工业、可预期，像一辆永远准点的班车。\n【结构】左侧导航 + 顶栏 + 内容卡片区；表单栅格分栏，列表页=筛选区+表格+分页三段式。\n【字体】Helvetica Neue / PingFang SC 系统栈，正文 14px，标题 20px 加粗，辅助 12px。\n【颜色】白底 #FFFFFF、底灰 #F5F7FA、主蓝 #409EFF 只给主按钮与链接、语义色 #67C23A/#E6A23C/#F56C6C 仅表状态、主文字 #303133。\n【排版】左对齐、4px 圆角、8px 间距刻度；辅助文字 12px 灰。\n【质感】浅灰分隔线、极浅阴影（0 1px 2px）；组件自带质感，页面零装饰。\n【动效】0.2-0.3s 缓入缓出，下拉 fade+scale；不要花哨转场。\n【边界】适合中后台、B 端 SaaS、数据表格类产品；不适合品牌官网与营销页。桌面优先体系：移动端仅响应式降级、非最佳舞台，表格与复杂表单必须桌面。",
   "prompt_negative": "不要第二主色；不要重阴影与强渐变；不要衬线或手写字体；不要装饰插画；不要巨字标题；不要圆角超过 8px；不要整页深色（除非明确暗色主题）。",
   "references": [
    {
     "title": "Element Plus 官网（组件文档）",
     "url": "https://element-plus.org/zh-CN/",
     "type": "official"
    },
    {
     "title": "Element Plus 设计指南",
     "url": "https://element-plus.org/zh-CN/guide/design.html",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Element Plus 组件总览",
     "url": "https://element-plus.org/zh-CN/component/overview.html",
     "type": "组件库"
    },
    {
     "name": "Plus-UI 后台脚手架（RuoYi-Vue-Plus）",
     "url": "https://gitee.com/JavaLionLi/plus-ui",
     "type": "脚手架"
    }
   ],
   "confuse": [
    {
     "id": "ant-design",
     "txt": "同为中后台组件体系：AntD 是 React 系、圆角 6px、图形更几何；Element Plus 是 Vue 系、4px 圆角、表格密度更高"
    },
    {
     "id": "tdesign",
     "txt": "TDesign 也是浅灰蓝中后台：主色偏靛蓝、组件命名空间不同"
    }
   ],
   "cover": {
    "bg": "#ECF5FF",
    "fg": "#303133",
    "ac": "#409EFF"
   }
  },
  {
   "id": "vant",
   "zh": "Vant",
   "en": "Vant",
   "family": "reference",
   "era": "2017-",
   "mode": "component-system",
   "source": "ref",
   "gui_tier": "main",
   "platforms": [
    "mobile"
   ],
   "tags": [
    "圆角",
    "柔影",
    "低饱和",
    "手势"
   ],
   "summary": "Vant：有赞出品的 Vue 移动组件库——国内移动 H5 的事实标准，#1989FA 轻量蓝、4px 圆角、为触摸与商城场景而生。",
   "one": "国内移动 H5 的事实标准——商城、营销、轻应用的开箱积木。",
   "feel": "轻快、清爽、手势友好——像一台顺滑的自动售货机。",
   "visual": "白底轻蓝的移动界面：#1989FA 主蓝按钮、4px 圆角、卡片式列表与底部标签栏；为触摸优化的大点击区与安全区留白。",
   "origin": "有赞前端团队 2017 年开源，服务移动商城场景起家；Vue 生态移动端装机量第一。",
   "structure": "移动单列流：顶部导航栏 + 滚动内容 + 底部标签栏；列表卡片化，弹层从底部滑入（action-sheet/popup）。",
   "fonts": "-apple-system / PingFang SC / Helvetica Neue 系统栈；正文 14px，标题 16px 加粗。",
   "colors": [
    {
     "h": "#1989FA",
     "name": "Vant 蓝",
     "use": "主按钮/链接/选中"
    },
    {
     "h": "#FFFFFF",
     "name": "白",
     "use": "卡面"
    },
    {
     "h": "#F7F8FA",
     "name": "浅灰",
     "use": "页面底"
    },
    {
     "h": "#323233",
     "name": "深灰",
     "use": "主文字"
    },
    {
     "h": "#969799",
     "name": "灰",
     "use": "辅助文字"
    },
    {
     "h": "#EE0A24",
     "name": "危险红",
     "use": "状态/价签"
    }
   ],
   "colorNote": "红 #EE0A24 只给价格与删除等强动作；信息层级靠灰阶，不靠彩色。",
   "type": "标题 16px 加粗、正文 14px、辅助 12px；价格数字等宽突出。",
   "motion": "0.2-0.3s；弹层底部滑入+遮罩淡入；列表无动画；手势返回系统级。",
   "donts": "不要桌面布局（侧栏/宽表格）；不要重阴影拟物；不要超过一个主色；不要 PC 端字号（正文≥14px）。",
   "material": "1px 分割线、轻投影卡片、触摸反馈按压变灰。",
   "best_for": [
    "移动 H5 商城",
    "营销活动页",
    "轻应用",
    "内容资讯流"
   ],
   "avoid_for": [
    "桌面后台",
    "复杂表格系统",
    "PC 官网"
   ],
   "fp": {
    "圆角": "4px",
    "阴影": "轻",
    "色数": "单主色+灰阶",
    "密度": "移动单列",
    "手势": "底部弹层"
   },
   "prompt": "【定位】用 Vant 风格设计移动 H5：国内移动商城的事实标准——轻快、清爽、手势友好，像一台顺滑的自动售货机。\n【结构】移动单列流：顶部导航栏 + 滚动内容 + 底部标签栏；列表卡片化，弹层从底部滑入。\n【字体】系统栈（PingFang SC），标题 16px 加粗、正文 14px、辅助 12px，价格数字等宽突出。\n【颜色】白底 #FFFFFF、浅灰底 #F7F8FA、主蓝 #1989FA 只给主按钮与选中、危险红 #EE0A24 只给价格与删除、主文字 #323233、辅助 #969799。\n【排版】左对齐、4px 圆角、卡片间距 8-12px；触摸点击区不小于 44px。\n【质感】1px 分割线、轻投影卡片、触摸反馈按压变灰；不做重拟物。\n【动效】0.2-0.3s：弹层底部滑入+遮罩淡入；列表不做动画。\n【负面】不要桌面布局；不要第二主色；不要重拟物阴影。\n【边界】适合移动 H5 商城、营销页、轻应用、资讯流；不适合桌面后台与复杂表格系统。",
   "prompt_negative": "不要桌面布局（侧栏/宽表格）；不要重阴影拟物；不要第二主色；不要 PC 端字号（正文≥14px）；不要 hover 依赖交互；不要圆角超过 8px。",
   "references": [
    {
     "title": "Vant 官方文档",
     "url": "https://vant-ui.org/",
     "type": "official"
    }
   ],
   "resources": [
    {
     "name": "Vant 组件库官方",
     "url": "https://vant-ui.org/",
     "type": "组件库"
    },
    {
     "name": "youzan/vant（GitHub 开源）",
     "url": "https://github.com/youzan/vant",
     "type": "组件库"
    }
   ],
   "confuse": [
    {
     "id": "element-plus",
     "txt": "同为 Vue 系但轴不同：Element Plus 是桌面中后台组件，Vant 是移动 H5 组件——别拿 Vant 做后台、也别拿 Element 做 H5"
    }
   ],
   "cover": {
    "bg": "#E8F3FF",
    "fg": "#323233",
    "ac": "#1989FA"
   }
  }
 ],
 "families": [
  {
   "id": "swiss-minimal",
   "zh": "瑞士-极简系",
   "en": "Swiss & Minimal",
   "color": "#111111",
   "desc": "网格与留白是骨骼：克制、秩序、少即是多。从包豪斯到瑞士学派再到扁平化，一脉相承的理性传统。"
  },
  {
   "id": "grid-module",
   "zh": "模块-网格系",
   "en": "Grid & Module",
   "color": "#0369A1",
   "desc": "把信息装进圆角模块的拼格逻辑：Bento、仪表盘、卡片化界面。信息密度与秩序感并重。"
  },
  {
   "id": "skeuomorph",
   "zh": "拟物-材质系",
   "en": "Skeuomorph & Material",
   "color": "#D97706",
   "desc": "用高光、阴影和纹理模拟真实材质：从皮革缝线到软软的凸起，让界面摸起来像实物。"
  },
  {
   "id": "glass-gloss",
   "zh": "透明-光泽系",
   "en": "Glass & Gloss",
   "color": "#0D9488",
   "desc": "毛玻璃、水润高光、透明塑料感：让内容浮在发光的彩色世界之上。"
  },
  {
   "id": "brutalist",
   "zh": "粗野-反设计系",
   "en": "Brutalist & Anti-design",
   "color": "#E11D48",
   "desc": "故意违反好看惯例：粗黑描边、实心硬影、原生感、生猛排版——用糙表达态度。"
  },
  {
   "id": "retrofuture",
   "zh": "复古未来-硬件系",
   "en": "Retro-future Hardware",
   "color": "#854D0E",
   "desc": "想象过去的人如何造未来机器：显像管、面板、拨杆、铆钉，把科幻片道具搬进界面。"
  },
  {
   "id": "neon-nostalgia",
   "zh": "数字怀旧-霓虹系",
   "en": "Digital Nostalgia",
   "color": "#DB2777",
   "desc": "千禧年与 80 年代数字文化的乡愁：霓虹、铬金属、像素、故障、蒸汽波滤镜。"
  },
  {
   "id": "scifi-fui",
   "zh": "科幻功能界面系",
   "en": "Sci-fi FUI",
   "color": "#4338CA",
   "desc": "影视与游戏里的未来操作台：全息线框、战术标注、叙事内嵌——科技感的极限演绎。"
  },
  {
   "id": "postmodern-pop",
   "zh": "后现代-波普系",
   "en": "Postmodern & Pop",
   "color": "#CA8A04",
   "desc": "打破现代主义严肃性的装饰回归：孟菲斯的碎点、波普的撞色、装饰艺术的几何华丽。"
  },
  {
   "id": "chinese",
   "zh": "本土风格系",
   "en": "Chinese Vernacular",
   "color": "#B91C1C",
   "desc": "中文文化圈的当代视觉语言：国潮、新中式、港风、赛博国风——英文世界不覆盖的一支。"
  },
  {
   "id": "nature-wellness",
   "zh": "自然疗愈系",
   "en": "Nature & Wellness",
   "color": "#2F7D4F",
   "desc": "有机曲线与治愈氛围：自然材质、慢节奏、环保叙事——对抗屏幕疲劳的温柔一派。"
  },
  {
   "id": "ai-spatial",
   "zh": "AI 与空间系",
   "en": "AI & Spatial Era",
   "color": "#5B6BD6",
   "desc": "2020s 新介质原生：对话式 AI 界面、空间计算、生成艺术——为对话、眼神与算法而生的界面。"
  },
  {
   "id": "reference",
   "zh": "参考系统",
   "en": "Reference Systems",
   "color": "#475569",
   "desc": "有官方规范的真实设计系统：不重写规范，只提供识别指纹、风味倾向与官方文档指针。"
  }
 ],
 "scenes": [
  {
   "id": "youth-brand",
   "zh": "年轻品牌",
   "desc": "Gen Z 生意、潮牌、新消费——要态度、要生猛、要一眼记住",
   "kw": [
    "Gen Z",
    "年轻",
    "潮",
    "创意",
    "年轻品牌"
   ]
  },
  {
   "id": "finance",
   "zh": "金融后台",
   "desc": "银行、证券、企业服务——要稳、要可信、要盯三小时不累",
   "kw": [
    "金融",
    "企业",
    "后台",
    "数据",
    "专业"
   ]
  },
  {
   "id": "game-scifi",
   "zh": "游戏与科幻",
   "desc": "游戏 UI、科幻应用、开发者工具——要世界观、要沉浸、要帅",
   "kw": [
    "游戏",
    "科幻",
    "赛博",
    "机甲",
    "开发者"
   ]
  },
  {
   "id": "guochao",
   "zh": "国货品牌",
   "desc": "国潮、新中式、文化 IP——要有中国气派又能打电商",
   "kw": [
    "国潮",
    "新中式",
    "国货",
    "文化",
    "茶"
   ]
  },
  {
   "id": "kids-edu",
   "zh": "儿童教育",
   "desc": "教育、亲子、启蒙——要圆润、安全、好玩不吓人",
   "kw": [
    "儿童",
    "教育",
    "学习",
    "亲子",
    "启蒙"
   ]
  },
  {
   "id": "enterprise",
   "zh": "企业工具",
   "desc": "SaaS、办公、协作——要效率、要信息密度、要耐看",
   "kw": [
    "企业",
    "工具",
    "协作",
    "办公",
    "效率",
    "文档"
   ]
  },
  {
   "id": "creative-folio",
   "zh": "创意作品集",
   "desc": "设计师、摄影师、工作室——要有态度、有版式功底",
   "kw": [
    "作品集",
    "设计师",
    "工作室",
    "艺术",
    "展览"
   ]
  },
  {
   "id": "music-ent",
   "zh": "音乐娱乐",
   "desc": "音乐、演出、潮流娱乐——要气氛、要躁、要有夜感",
   "kw": [
    "音乐",
    "演出",
    "娱乐",
    "夜",
    "俱乐部"
   ]
  },
  {
   "id": "wellness",
   "zh": "健康冥想",
   "desc": "健康、冥想、自然环保——要柔软、呼吸感、治愈",
   "kw": [
    "健康",
    "冥想",
    "瑜伽",
    "自然",
    "有机",
    "环保"
   ]
  },
  {
   "id": "ecommerce",
   "zh": "电商零售",
   "desc": "电商、消费、礼赠——要质感、要转化、要情绪价值",
   "kw": [
    "电商",
    "零售",
    "商品",
    "礼物",
    "店铺"
   ]
  }
 ]
};
