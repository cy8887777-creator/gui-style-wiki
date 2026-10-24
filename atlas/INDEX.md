# 设计风格 Wiki · INDEX

> AI 消费入口。卡片共 150 张，与站点 dashboard/data.js 完全同源（由 scripts/gen_md.py 生成）。

## ① 查询协议（AI 必读，4 步）

1. 先扫下方「② 家族谱系表」建立意识：风格家族是存在的、值得判定的；
2. 把设计源实测值（色数 / 圆角 / 阴影 / 字体族 / 密度）逐项对候选卡片的 `fingerprint`；
3. 脚本化比对取 **top-3**，只读这 3 张 `atlas/cards/<slug>/card.md` 做终审，**禁止全库通读**；
4. 结论必须写明「卡片 fingerprint 第 X 项 = 源实测值 Y」，**禁止凭印象转述卡片**。

## ② 家族谱系表

| 家族 | 定位 |
|---|---|
| 瑞士-极简系 | 网格与留白是骨骼：克制、秩序、少即是多。从包豪斯到瑞士学派再到扁平化，一脉相承的理性传统。 |
| 模块-网格系 | 把信息装进圆角模块的拼格逻辑：Bento、仪表盘、卡片化界面。信息密度与秩序感并重。 |
| 拟物-材质系 | 用高光、阴影和纹理模拟真实材质：从皮革缝线到软软的凸起，让界面摸起来像实物。 |
| 透明-光泽系 | 毛玻璃、水润高光、透明塑料感：让内容浮在发光的彩色世界之上。 |
| 粗野-反设计系 | 故意违反好看惯例：粗黑描边、实心硬影、原生感、生猛排版——用糙表达态度。 |
| 复古未来-硬件系 | 想象过去的人如何造未来机器：显像管、面板、拨杆、铆钉，把科幻片道具搬进界面。 |
| 数字怀旧-霓虹系 | 千禧年与 80 年代数字文化的乡愁：霓虹、铬金属、像素、故障、蒸汽波滤镜。 |
| 科幻功能界面系 | 影视与游戏里的未来操作台：全息线框、战术标注、叙事内嵌——科技感的极限演绎。 |
| 后现代-波普系 | 打破现代主义严肃性的装饰回归：孟菲斯的碎点、波普的撞色、装饰艺术的几何华丽。 |
| 本土风格系 | 中文文化圈的当代视觉语言：国潮、新中式、港风、赛博国风——英文世界不覆盖的一支。 |
| 自然疗愈系 | 有机曲线与治愈氛围：自然材质、慢节奏、环保叙事——对抗屏幕疲劳的温柔一派。 |
| AI 与空间系 | 2020s 新介质原生：对话式 AI 界面、空间计算、生成艺术——为对话、眼神与算法而生的界面。 |
| 参考系统 | 有官方规范的真实设计系统：不重写规范，只提供识别指纹、风味倾向与官方文档指针。 |

## ③ 特征决策树（不知道风格名也能走到对的卡）

```text
主色是不是黑白灰、靠网格与留白？
 ├─ 是 → 字是不是无衬线、版面密不密？
 │        ├─ 网格严整 → 瑞士-极简系（swiss-style / swiss-modernism-2 / editorial…）
 │        └─ 疏朗极简 → minimalism / exaggerated-minimalism / e-ink-paper
 ├─ 不是 → 有描边 + 实心硬阴影？ → 粗野-反设计系（neubrutalism / web-brutalism…）
 │         高光+阴影模拟真实材质？ → 拟物-材质系（skeuomorphism / neumorphism / claymorphism…）
 │         半透明磨砂+彩色底？ → 透明-光泽系（glassmorphism / liquid-glass / frutiger-aero…）
 │         荧光字+扫描线/网格地平线？ → 复古未来-硬件系 或 数字怀旧-霓虹系
 │         （暗底绿字=终端/卡带未来；粉青日落=合成器/蒸汽波；铬字=Y2K）
 │         全息线框+数据标注？ → 科幻功能界面系（hud-fui / diegetic-ui…）
 │         波浪碎点荧光色乱撞？ → 后现代-波普系（memphis / psychedelic…）
 │         朱红鎏金/水墨/繁体霓虹招牌？ → 本土风格系（guochao / ink-wash / retro-hongkong…）
 └── 卡片本身色块拼格、圆角容器？ → 模块-网格系（bento-grid / saas-dashboard…）
再按年代与明暗指纹收窄：era 见总表；mode=dark 优先暗色卡。
```

## ④ 卡片总表（150 行 = 卡片数 = 站点风格数）

| slug | 名称 | 家族 | 一句话 | 指纹摘要 | 验证 |
|---|---|---|---|---|---|
| swiss-style | 瑞士风格（Swiss Style / International Typographic Style） | 瑞士-极简系 | 瑞士风格（Swiss Style）：用看不见的网 | 0-4px·无·2-3 | csv |
| neubrutalism | 新粗野主义（Neubrutalism） | 粗野-反设计系 | 新粗野主义（Neubrutalism）：把街头海 | 0-2px·实心错位 4px·3-4 | csv |
| glassmorphism | 玻璃拟态（Glassmorphism） | 透明-光泽系 | 玻璃拟态（Glassmorphism）：把界面做 | 12-24px·柔影·3+渐变 | csv |
| bento-grid | Bento 网格（Bento Grid） | 模块-网格系 | Bento 网格（Bento Grid）：把界面 | 14-20px·柔影·低饱和+1 强调 | csv |
| cassette-futurism | 卡带未来主义（Cassette Futurism） | 复古未来-硬件系 | 卡带未来主义（Cassette Futurism | 0-6px·硬边·单色屏+米灰 | 待核验 |
| y2k | Y2K 千禧风（Y2K Aesthetic） | 数字怀旧-霓虹系 | Y2K 千禧风（Y2K Aesthetic）：1 | 全圆·柔光晕·4+ 渐变 | csv |
| pixel-art-ui | 像素风（Pixel Art UI） | 数字怀旧-霓虹系 | 像素风（Pixel Art UI）：把界面画在方 | 0（锯齿）·像素阶梯·≤32 色板 | csv |
| neumorphism | 新拟物（Neumorphism / Soft UI） | 拟物-材质系 | 新拟物（Neumorphism）：界面是一块软橡 | 12-20px·双向柔影·1 色系+1 强调 | csv |
| vaporwave | 蒸汽波（Vaporwave） | 数字怀旧-霓虹系 | 蒸汽波（Vaporwave）：像午夜里记不清的旧 | 无规则·辉光·3-4 渐变 | csv |
| hud-fui | HUD / 科幻 FUI（HUD / Sci-Fi FUI） | 科幻功能界面系 | HUD / 科幻 FUI：全息投影出来的操作界面 | 直线/环·辉光·单色+警报色 | csv |
| minimalism | 极简主义（Minimalism） | 瑞士-极简系 | 极简主义（Minimalism）：能删的都删掉， | 4-10px·无·2-3 | csv |
| swiss-modernism-2 | 瑞士现代主义 2.0（Swiss Modernism 2.0） | 瑞士-极简系 | 瑞士现代主义 2.0（Swiss Moderni | 0-4px·无·2-3 | csv |
| flat-design | 扁平设计（Flat Design） | 瑞士-极简系 | 扁平设计（Flat Design）：把所有高光阴 | 0-4px·无·4-6 | csv |
| flat-2x | 扁平 2.0（Flat 2.0 / Flat Design 2.0） | 瑞士-极简系 | 扁平 2.0（Flat 2.0）：还是扁平，但允 | 2-6px·长影 45°·3-5 | csv |
| exaggerated-minimalism | 夸张极简（Exaggerated Minimalism） | 瑞士-极简系 | 夸张极简（Exaggerated Minimal | 无关·无·2 | csv |
| editorial | 编辑排版风（Editorial） | 瑞士-极简系 | 编辑排版风（Editorial）：像一本认真排过 | 0·无·2-3 | 待核验 |
| monochrome | 黑白单色（Monochrome） | 瑞士-极简系 | 黑白单色（Monochrome）：把调色盘扔掉— | 不限·可选·1（灰阶） | csv |
| big-typography | 大字排版（Big Typography / Oversized Type） | 瑞士-极简系 | 大字排版（Big Typography）：字大到 | 无关·无·2-3 | 待核验 |
| newspaper | 报纸风（Newspaper / Print-inspired） | 瑞士-极简系 | 报纸风（Newspaper）：像打开一份严肃日报 | 0·无·2-3 | 待核验 |
| bauhaus | 包豪斯风（Bauhaus） | 瑞士-极简系 | 包豪斯（Bauhaus）：圆、方、三角配红黄蓝— | 0（圆除外）·无·3 原色+黑 | 待核验 |
| mid-century | 中古现代（Mid-Century Modern） | 瑞士-极简系 | 中古现代（Mid-Century Modern） | 有机曲线·无或纸纹·4 暖调 | 待核验 |
| japanese-minimal | 日式极简（Japanese Minimalism / Wabi-Sabi） | 瑞士-极简系 | 日式极简（Japanese Minimalism | 0-4px·无·2-3 暖灰 | 待核验 |
| japandi | Japandi（Japandi） | 瑞士-极简系 | Japandi：日式的静，加上北欧的暖——两拨爱 | 12-20px·极柔·4 大地色 | 待核验 |
| scandinavian | 北欧风（Scandinavian） | 瑞士-极简系 | 北欧风（Scandinavian）：极简里加了一 | 8-16px·极柔·3-4 自然色 | 待核验 |
| e-ink-paper | E-Ink 纸感（E-Ink / Paper） | 瑞士-极简系 | E-Ink 纸感（E-Ink / Paper）： | 0-2px·无·2 | csv |
| saas-dashboard | SaaS 工具风（SaaS Look） | 模块-网格系 | SaaS 工具风（SaaS Look）：浅灰底白 | 8-12px·1px 边+极淡影·灰阶+1 强调 | 待核验 |
| notion-style | Notion 文档风（Notion-style） | 模块-网格系 | Notion 文档风（Notion-style） | 3-6px·无·黑白+点睛 | 待核验 |
| skeuomorphism | 经典拟物（Skeuomorphism） | 拟物-材质系 | 经典拟物（Skeuomorphism）：日历有皮 | 8-16px·多层实体影·材质色系 | csv |
| claymorphism | 黏土拟态（Claymorphism） | 拟物-材质系 | 黏土拟态（Claymorphism）：界面是捏出 | 16-34px·双层软影·3-4 糖果色 | csv |
| toy-3d | 玩具 3D（Toy 3D / Glossy Plastic） | 拟物-材质系 | 玩具 3D（Toy 3D）：亮面塑料质感的圆滚滚 | 全圆·软影·3-4 高饱和 | 待核验 |
| 3d-hyperrealism | 3D 超写实（3D & Hyperrealism） | 拟物-材质系 | 3D 超写实（3D & Hyperrealism | 形体级·物理反射·材质决定 | csv |
| liquid-glass | 液态玻璃（Liquid Glass） | 透明-光泽系 | 液态玻璃（Liquid Glass）：会流动的玻 | 流体形变·折射光·无色玻璃+底层 | 待核验 |
| frutiger-aero | Frutiger Aero（Frutiger Aero） | 透明-光泽系 | Frutiger Aero：蓝天、水珠、亮晶晶的 | 全圆/胶囊·光泽·蓝绿白 | 待核验 |
| aero-glass | Windows Aero 玻璃（Windows Aero Glass） | 透明-光泽系 | Windows Aero：半透明玻璃窗框带发光描 | 8-10px·发光·蓝系 | 待核验 |
| aqua | Mac Aqua（Mac OS X Aqua） | 透明-光泽系 | Mac Aqua：条纹天幕下的果冻按钮——200 | 胶囊/大圆角·果冻高光·蓝白 | 待核验 |
| aurora | 极光渐变（Aurora UI） | 透明-光泽系 | 极光渐变（Aurora UI）：三团模糊的光在暗 | 无关·光晕·3-4 光团 | csv |
| holographic | 全息珠光（Holographic / Iridescent） | 透明-光泽系 | 全息珠光（Holographic）：镭射糖纸的数 | 不限·光泽·5+ 彩虹 | 待核验 |
| chrome-metal | 铬金属字（Chrome / Metallic Type） | 透明-光泽系 | 铬金属字（Chrome Type）：把文字抛成铬 | 无关·金属反光·灰阶 | 待核验 |
| web-brutalism | 网页粗野主义（Web Brutalism） | 粗野-反设计系 | 网页粗野主义（Web Brutalism）：页面 | 0·无·默认色 | csv |
| anti-design | 反设计（Anti-Design） | 粗野-反设计系 | 反设计（Anti-Design）：故意做错——错 | 不定·不定·违和组合 | 待核验 |
| punk-zine | 朋克 Zine（Punk Zine / DIY） | 粗野-反设计系 | 朋克 Zine（Punk Zine）：剪下来贴上 | 无·复印重影·2-3 | 待核验 |
| gen-z-chaos | Gen Z 混乱美学（Gen Z Chaos / Internet Core） | 粗野-反设计系 | Gen Z 混乱美学（Gen Z Chaos）： | 不定·硬边贴纸·4-6 高饱和 | csv |
| maximalism | 极繁主义（Maximalism） | 粗野-反设计系 | 极繁主义（Maximalism）：多才是多——花 | 不限·可选·4-6 | 待核验 |
| swiss-punk | 瑞士朋克排版（Swiss Punk / New Wave Typography） | 粗野-反设计系 | 瑞士朋克排版（Swiss Punk）：拿瑞士网格 | 无·无·2-3 | 待核验 |
| post-soviet | 后苏联拼贴（Post-Soviet Aesthetics） | 粗野-反设计系 | 后苏联拼贴（Post-Soviet）：宣传画的红 | 0·无·3 | 待核验 |
| nasa-punk | NASA 朋克（NASA Punk） | 复古未来-硬件系 | NASA 朋克（NASA Punk）：白色机身、 | 2-4px·无·白+黑+红蓝条 | 待核验 |
| atomic-punk | 原子朋克（Atompunk / Atomic Age） | 复古未来-硬件系 | 原子朋克（Atompunk）：轨道环绕着星爆转— | 几何弧·漆面·4 复古色 | 待核验 |
| dieselpunk | 柴油朋克（Dieselpunk） | 复古未来-硬件系 | 柴油朋克（Dieselpunk）：铆钉钢板加黄铜 | 少（机械方）·油污深影·褐+铜+锈 | 待核验 |
| steampunk | 蒸汽朋克（Steampunk） | 复古未来-硬件系 | 蒸汽朋克（Steampunk）：黄铜齿轮加蒸汽阀 | 圆形仪表·暖调深影·铜金系 | 待核验 |
| terminal-aesthetic | 终端风（Terminal Aesthetics） | 复古未来-硬件系 | 终端风（Terminal Aesthetics） | 0·辉光·单色磷光 | 待核验 |
| raygun-gothic | 射线枪哥特（Raygun Gothic） | 复古未来-硬件系 | 射线枪哥特（Raygun Gothic）：流线火 | 流线·漆面高光·3-4 | 待核验 |
| solarpunk | 太阳能朋克（Solarpunk） | 复古未来-硬件系 | 太阳能朋克（Solarpunk）：藤蔓爬满太阳能 | 有机曲线·柔光·绿黄蓝 | 待核验 |
| biopunk | 生化朋克（Biopunk） | 复古未来-硬件系 | 生化朋克（Biopunk）：培养舱里长出机器—— | 圆形培养窗·湿冷反光·黑+发光绿 | 待核验 |
| synthwave | 合成器浪潮（Synthwave / Outrun） | 数字怀旧-霓虹系 | 合成器浪潮（Synthwave）：霓虹地平线上开 | 无·霓虹辉光·紫粉青橙 | csv |
| cyberpunk-ui | 赛博朋克界面（Cyberpunk UI） | 数字怀旧-霓虹系 | 赛博朋克界面（Cyberpunk UI）：霓虹雨 | 0-2px·故障辉光·黑+双霓虹 | csv |
| glitch-art | 故障艺术（Glitch Art） | 数字怀旧-霓虹系 | 故障艺术（Glitch Art）：把系统崩溃的瞬 | 无关·无·原色+分离色 | 待核验 |
| web2-retro | Web 2.0 复古（Web 2.0 Retro） | 数字怀旧-霓虹系 | Web 2.0 复古（Web 2.0 Retro | 8-24px·果冻高光·单色渐变系 | 待核验 |
| win95-retro | Win95 复古（Windows 95 Retro） | 数字怀旧-霓虹系 | Win95 复古（Windows 95 Retr | 0·双边框 3D·16 色 | 待核验 |
| dark-oled | 暗色 OLED（Dark Mode (OLED)） | 数字怀旧-霓虹系 | 暗色 OLED（Dark Mode OLED）： | 0-12px·微光·#000 纯黑 | csv |
| acid-graphics | 酸性设计（Acid Graphics） | 数字怀旧-霓虹系 | 酸性设计（Acid Graphics）：液态铬字 | blob·铬面反光·2-3 荧光 | 待核验 |
| neon-sign | 霓虹灯牌（Neon Signage） | 数字怀旧-霓虹系 | 霓虹灯牌（Neon Signage）：玻璃管弯出 | 灯管曲线·辉光·2-3 灯色 | 待核验 |
| city-pop | 城市流行（City Pop） | 数字怀旧-霓虹系 | 城市流行（City Pop）：80 年代东京的落 | 无定·柔光晕·日落三段 | 待核验 |
| seapunk | 海洋朋克（Seapunk） | 数字怀旧-霓虹系 | 海洋朋克（Seapunk）：青绿海水里游着像素海 | 波浪·水波折射·青+粉 | 待核验 |
| weirdcore | 怪核（Weirdcore） | 数字怀旧-霓虹系 | 怪核（Weirdcore）：空走廊上飘着一只眼睛 | 无·过曝·日常色+违和色 | 待核验 |
| y2k-pro | Y2K Pro（Y2K Pro / Millennium Futurism） | 数字怀旧-霓虹系 | Y2K Pro（Y2K Pro / Millen | 2-6px·面板投影·钢蓝系 | 待核验 |
| diegetic-ui | 叙事内嵌界面（Diegetic UI） | 科幻功能界面系 | 叙事内嵌界面（Diegetic UI）：界面不在 | 随材质·场景光·材质色 | 待核验 |
| scifi-panel | CRT 战术屏（Sci-fi CRT Panel） | 科幻功能界面系 | CRT 战术屏（Sci-fi CRT Panel | 0（屏弧除外）·磷光辉光·单色 | 待核验 |
| rpg-fantasy-ui | 奇幻 RPG 界面（Fantasy RPG UI） | 科幻功能界面系 | 奇幻 RPG 界面（Fantasy RPG UI | 雕花·暖调厚影·暗底+金+语义色 | 待核验 |
| esports-hud | 电竞 HUD（Esports / Gaming HUD） | 科幻功能界面系 | 电竞 HUD（Esports HUD）：斜切面板 | 斜切·爆发辉光·对抗双色+白 | 待核验 |
| mecha-ui | 机甲界面（Mecha UI） | 科幻功能界面系 | 机甲界面（Mecha UI）：板材、斜纹、编号灯 | 0（板材）·硬投影·灰阶+黄红 | 待核验 |
| analog-horror | 模拟恐怖（Analog Horror） | 科幻功能界面系 | 模拟恐怖（Analog Horror）：本地新闻 | 无·噪点·黑白+红 | 待核验 |
| memphis-design | 孟菲斯（Memphis Design） | 后现代-波普系 | 孟菲斯（Memphis Design）：粉色的桌 | 形状无定·无或硬边·3-4 荧光 | csv |
| psychedelic | 迷幻设计（Psychedelic） | 后现代-波普系 | 迷幻设计（Psychedelic）：字在融化，颜 | 涡旋·无·互补震动 | 待核验 |
| art-deco | 装饰艺术（Art Deco） | 后现代-波普系 | 装饰艺术（Art Deco）：金线扇形从地平线升 | 0·金光·黑金 | 待核验 |
| art-nouveau | 新艺术运动（Art Nouveau） | 后现代-波普系 | 新艺术运动（Art Nouveau）：整栋建筑长 | 有机曲线·柔·3 自然色 | 待核验 |
| pop-art | 波普艺术（Pop Art） | 后现代-波普系 | 波普艺术（Pop Art）：漫画气泡和印刷网点— | 气泡·硬边·4 印刷色 | 待核验 |
| retro-70s | 复古 70s（Retro 70s / Groovy） | 后现代-波普系 | 复古 70s（Retro 70s / Groov | 拱形·柔·4-5 大地色 | 待核验 |
| risograph | Riso 印刷风（Risograph） | 后现代-波普系 | Riso 印刷风（Risograph）：双色套印 | 无定·无·2-3 专色 | 待核验 |
| collage | 拼贴（Collage） | 后现代-波普系 | 拼贴（Collage）：从五个世界撕来的纸片讲一 | 纸片自定·纸边微影·碎片决定 | 待核验 |
| dada | 达达主义（Dada） | 后现代-波普系 | 达达（Dada）：随机把字母扔在纸上——战争把世 | 无·无·黑白红 | 待核验 |
| handcrafted | 手作质感（Handcrafted / Artisanal） | 后现代-波普系 | 手作质感（Handcrafted / Artis | 纸边·压痕·3-4 天然色 | 待核验 |
| papercut | 剪纸风（Papercut / Layered Paper） | 后现代-波普系 | 剪纸风（Papercut）：一层层彩纸叠出山谷和 | 纸形·层间投影·4-6 彩纸 | 待核验 |
| origami | 折纸风（Origami） | 后现代-波普系 | 折纸风（Origami）：一纸不剪，千折成鹤—— | 0（棱面）·面块明度差·3-4 干净色 | 待核验 |
| street-graffiti | 街头涂鸦（Street Graffiti） | 后现代-波普系 | 街头涂鸦（Street Graffiti）：喷漆 | 笔触·喷晕·2-3 荧光漆 | 待核验 |
| comic-halftone | 美式漫画（Comic / Halftone） | 后现代-波普系 | 美式漫画（Comic / Halftone）：粗 | 格框直角·网点·4 印刷色 | 待核验 |
| kawaii-pastel | 可爱粉彩（Kawaii / Pastel） | 后现代-波普系 | 可爱粉彩（Kawaii / Pastel）：圆脸 | 全圆·极柔·3-4 马卡龙 | 待核验 |
| neo-fauvism | 新野兽派（Neo-Fauvism / Wild Color） | 后现代-波普系 | 新野兽派（Neo-Fauvism）：颜色不讲道理 | 笔触端·无·3-4 猛色 | 待核验 |
| op-art | 欧普艺术（Op Art） | 后现代-波普系 | 欧普艺术（Op Art）：黑白波浪线骗过视网膜— | 无·无·2（黑白） | 待核验 |
| victorian | 维多利亚风（Victorian） | 后现代-波普系 | 维多利亚风（Victorian）：双线细框包着对 | 0（直框）·无·3 古典色 | 待核验 |
| baroque | 巴洛克（Baroque） | 后现代-波普系 | 巴洛克（Baroque）：黄金涡卷加贝壳纹——隆 | 涡卷·烛光影·暗底+金 | 待核验 |
| wild-west | 西部风（Wild West / Wanted） | 后现代-波普系 | 西部风（Wild West）：木纹纸上的通缉令— | 0·纸板投影·风沙三色 | 待核验 |
| grunge | 垃圾摇滚（Grunge） | 后现代-波普系 | 垃圾摇滚（Grunge）：撕碎的纸边和油渍污点— | 撕裂·无·褪色+红 | 待核验 |
| rave-flyer | 锐舞传单（Rave Flyer） | 后现代-波普系 | 锐舞传单（Rave Flyer）：荧光大字砸下来 | 0·无·黑+双荧光 | 待核验 |
| chalkboard | 黑板粉笔（Chalkboard） | 后现代-波普系 | 黑板粉笔（Chalkboard）：粉笔手写今日特 | 笔触·粉尘·板底+白+彩 | 待核验 |
| watercolor | 水彩晕染（Watercolor） | 后现代-波普系 | 水彩晕染（Watercolor）：颜色在湿纸上自 | 晕开·无（晕即影）·3-4 透明色 | 待核验 |
| guochao | 国潮（Guochao / China-Chic） | 本土风格系 | 国潮（Guochao）：祥云配 oversize | 随纹样·无或版画硬影·红金为主 | 待核验 |
| neo-chinese | 新中式（Neo-Chinese Style） | 本土风格系 | 新中式（Neo-Chinese Style）：一 | 0-2px·无·2+1 点睛 | 待核验 |
| retro-hongkong | 复古港风（Retro Hong Kong） | 本土风格系 | 复古港风（Retro Hong Kong）：密密 | 灯管框·辉光·绿白红黄 | 待核验 |
| cyber-guofeng | 赛博国风（Cyber Guofeng） | 本土风格系 | 赛博国风（Cyber Guofeng）：窗棂格变 | 直角+圆珠·霓虹辉光·玄青+青+橙 | 待核验 |
| ink-wash | 水墨风（Ink Wash） | 本土风格系 | 水墨风（Ink Wash）：墨分五色——焦浓重淡 | 墨晕·墨阶即影·墨五阶+朱印 | 待核验 |
| palace-style | 宫廷风（Palace / Imperial） | 本土风格系 | 宫廷风（Palace / Imperial）：宫 | 0（规整）·檐下影·红金 | 待核验 |
| dunhuang | 敦煌风（Dunhuang） | 本土风格系 | 敦煌风（Dunhuang）：土红石青在风沙里褪了 | 飘带弧·土色晕·矿彩 4-5 | 待核验 |
| wuxia | 武侠风（Wuxia） | 本土风格系 | 武侠风（Wuxia）：泼墨一笔就是一场打斗——竹 | 笔触飞白·墨晕·墨+朱+青 | 待核验 |
| retro-state | 国营复古（Retro State-Owned） | 本土风格系 | 国营复古（Retro State-Owned）： | 0·无（平涂）·3-4 宣传色 | 待核验 |
| blue-porcelain | 青花瓷韵（Blue Porcelain） | 本土风格系 | 青花瓷韵（Blue Porcelain）：钴蓝缠 | 圆形器·釉光·1 色浓淡 | 待核验 |
| organic-biophilic | 有机自然（Organic Biophilic） | 自然疗愈系 | 有机自然（Organic Biophilic）： | blob 曲线·柔影·大地 4 色 | csv |
| biomimetic | 仿生有机 2.0（Biomimetic / Organic 2.0） | 自然疗愈系 | 仿生有机（Biomimetic）：界面像菌丝一样 | 生成 blob·组织透光·生命绿系 | csv |
| cottagecore | 田园风（Cottagecore） | 自然疗愈系 | 田园风（Cottagecore）：小屋、野花和刚 | 柔和·暖阳影·粉彩 4-5 | 待核验 |
| lo-fi | Lo-fi 慢生活（Lo-fi / Chill） | 自然疗愈系 | Lo-fi 慢生活（Lo-fi / Chill） | 柔和·光晕·暮蓝+暖橘 | 待核验 |
| storybook | 童话绘本（Storybook） | 自然疗愈系 | 童话绘本（Storybook）：手绘小屋加一句  | 手绘·铅笔排线·暖 4 色 | 待核验 |
| dark-academia | 暗黑学院（Dark Academia） | 后现代-波普系 | 暗黑学院（Dark Academia）：书架深处 | 拱形·烛光明暗法·棕阶+金 | 待核验 |
| quiet-luxury | 静奢风（Quiet Luxury） | 瑞士-极简系 | 静奢风（Quiet Luxury）：把 logo | 0-4px·无·中性 3-4 | 待核验 |
| concrete-minimal | 混凝土极简（Concrete Minimalism） | 粗野-反设计系 | 混凝土极简（Concrete Minimalis | 0·板材明暗·灰阶 | 待核验 |
| cinematic-noir | 黑色电影（Film Noir / Cinematic） | 后现代-波普系 | 黑色电影（Film Noir）：百叶窗把光切成刀 | 0·硬切光影·黑白 | 待核验 |
| ai-native | AI 原生界面（AI-Native UI） | AI 与空间系 | AI 原生界面（AI-Native UI）：打字 | 16px 气泡·极淡·中性+1 AI 色 | csv |
| spatial-ui | 空间计算界面（Spatial UI / VisionOS） | AI 与空间系 | 空间计算界面（Spatial UI）：玻璃板悬浮 | 20px+·空间投影·玻璃中性 | csv |
| generative-art | 生成艺术（Generative Art） | AI 与空间系 | 生成艺术（Generative Art）：艺术家 | 无定·粒子辉光·算法插值 | 待核验 |
| corporate-memphis | 企业孟菲斯（Corporate Memphis / Alegria） | 后现代-波普系 | 企业孟菲斯（Corporate Memphis） | 全圆·无·4-5 明快 | 待核验 |
| sketch-wireframe | 手绘线框（Sketch / Wireframe） | 后现代-波普系 | 手绘线框（Sketch / Wireframe） | 手绘抖动·无·1 | 待核验 |
| letterpress | 活版印刷（Letterpress） | 后现代-波普系 | 活版印刷（Letterpress）：铅字深深压进 | 0·反向压痕·1-2 专色 | 待核验 |
| bbs | 电子公告板（BBS） | 数字怀旧-霓虹系 | 电子公告板（BBS）：拨号声之后是字符的世界—— | 0·无·ANSI 16 色 | 待核验 |
| teletext | 图文电视（Teletext） | 数字怀旧-霓虹系 | 图文电视（Teletext）：在电视上输入页码看 | 0·无·8 色 | 待核验 |
| ascii-art | ASCII 艺术（ASCII Art） | 数字怀旧-霓虹系 | ASCII 艺术（ASCII Art）：用 @# | 无·无·1-2 | 待核验 |
| isometric | 等距 2.5D（Isometric） | 后现代-波普系 | 等距 2.5D（Isometric）：把世界斜过 | 0·面块明度·3 面阶 | 待核验 |
| low-poly | 低多边形（Low Poly） | AI 与空间系 | 低多边形（Low Poly）：用一百个三角形画一 | 棱面·面差即影·相邻面 2-3 档 | 待核验 |
| voxel | 体素风（Voxel） | 数字怀旧-霓虹系 | 体素风（Voxel）：小方块堆出大世界——《我的 | 0（方块）·三面明暗·材质色板 | 待核验 |
| wireframe-lineart | 线框透视（Wireframe / Line Art） | AI 与空间系 | 线框透视（Wireframe）：只留骨架的 3D | 无·无·1-2 线色 | 待核验 |
| inflated-3d | 充气质感（Inflated / Puffy 3D） | 拟物-材质系 | 充气质感（Inflated / Puffy 3D | 鼓胀·软近影·单色三阶 | 待核验 |
| ukiyo-e | 浮世绘（Ukiyo-e） | 后现代-波普系 | 浮世绘（Ukiyo-e）：一块木板一层色——巨浪 | 色块硬边·色块分层·3-5 矿物色 | 待核验 |
| japanese-magazine | 日系杂志风（Japanese Magazine） | 瑞士-极简系 | 日系杂志风（Japanese Magazine） | 0·无·黑白+1 红 | 待核验 |
| mac-platinum | Mac 白金时代（Mac Platinum） | 复古未来-硬件系 | Mac 白金时代（Mac Platinum）：浅 | 0-6px·1px 双边·灰阶+紫蓝 | 待核验 |
| classic-mac-1bit | 初代 Mac 黑白（Classic Macintosh 1-bit） | 复古未来-硬件系 | 初代 Mac 黑白（Classic Macint | 0·棋盘抖动·2（1-bit） | 待核验 |
| blueprint | 工程蓝图（Blueprint） | 复古未来-硬件系 | 工程蓝图（Blueprint）：白线画在普鲁士蓝 | 0·无·蓝白 | 待核验 |
| high-tech | 高科技风（High-Tech Industrial） | 复古未来-硬件系 | 高科技风（High-Tech Industria | 2-4px·凹槽·金属灰+双 LED | 待核验 |
| dark-fantasy | 暗黑奇幻（Dark Fantasy） | 科幻功能界面系 | 暗黑奇幻（Dark Fantasy）：哥特尖拱下 | 哥特尖拱·重暗角·黑+石+烬金 | 待核验 |
| material-design | Material Design（Material Design） | 参考系统 | Material Design：界面是一叠会发光 | 4-28px·层级影 z1-z24·动态色板 | ref |
| fluent | Fluent 设计（Microsoft Fluent） | 参考系统 | Fluent：光、深度、动、材质、缩放五要素—— | 8px·柔和景深·主题色+材质 | ref |
| apple-hig | 苹果 HIG（Apple Human Interface Guidelines） | 参考系统 | 苹果 HIG：界面退后，内容当主角——克制是最好 | 10-16px 连续曲率·柔·语义色 | ref |
| metro | Metro（Metro / MDL2） | 参考系统 | Metro：色块即界面——比扁平化潮流早了三年， | 0·无·纯色瓦片 | ref |
| ant-design | Ant Design（Ant Design） | 参考系统 | Ant Design：中性灰加一抹蓝——国内中后 | 6-8px·轻·中性+蓝 | ref |
| arco | Arco Design（Arco Design） | 参考系统 | Arco Design：字节系的中后台口音——轻 | 2-8px·轻·中性+arcoblue | ref |
| tdesign | TDesign（TDesign） | 参考系统 | TDesign：腾讯系的中后台音色——克制的 T | 3-9px·轻·中性+品牌蓝 | ref |
| linear-style | Linear 风（Linear Style） | 参考系统 | Linear 风：深邃黑加发丝描边——开发者工具 | 4-8px·光晕·近黑+紫 | ref |
| vercel-geist | Vercel Geist（Vercel Geist） | 参考系统 | Vercel Geist：黑白灰加一个三角形—— | 6px·无·黑白灰 | ref |
| shadcn | shadcn/ui（shadcn/ui） | 参考系统 | shadcn/ui：设计系统变成你自己的代码—— | 8px·无（边框为主）·灰阶+accent | ref |
| stripe | Stripe 风（Stripe Style） | 参考系统 | Stripe 风：顶部一条渐变极光带——支付公司 | 6px·淡·深蓝+渐变带 | ref |
| carbon | IBM Carbon（IBM Carbon） | 参考系统 | IBM Carbon：2×2 网格是圣经——百年 | 0·轻·64 色板 | ref |
| polaris | Polaris（Shopify Polaris） | 参考系统 | Polaris：墨绿加暖白——给不会设计的商家兜 | 8px·轻·墨绿+中性 | ref |
| atlassian-design | Atlassian 设计（Atlassian Design System） | 参考系统 | Atlassian：Jira 蓝加密集表格——复 | 3px·轻·N 灰阶+蓝 | ref |
| figma-style | Figma 风（Figma Style） | 参考系统 | Figma 风：暗画布上亮色选中框——设计工具终 | 2-4px·画布投影·画布灰+多彩 | ref |
